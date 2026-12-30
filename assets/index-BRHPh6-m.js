(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(s){if(s.ep)return;s.ep=!0;const l=t(s);fetch(s.href,l)}})();var Qc={exports:{}},sa={},Jc={exports:{}},ft={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qp;function A0(){if(qp)return ft;qp=1;var o=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function _(D){return D===null||typeof D!="object"?null:(D=g&&D[g]||D["@@iterator"],typeof D=="function"?D:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function y(D,G,Y){this.props=D,this.context=G,this.refs=E,this.updater=Y||S}y.prototype.isReactComponent={},y.prototype.setState=function(D,G){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,G,"setState")},y.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function v(){}v.prototype=y.prototype;function C(D,G,Y){this.props=D,this.context=G,this.refs=E,this.updater=Y||S}var w=C.prototype=new v;w.constructor=C,M(w,y.prototype),w.isPureReactComponent=!0;var b=Array.isArray,z=Object.prototype.hasOwnProperty,N={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function F(D,G,Y){var oe,fe={},ye=null,Me=null;if(G!=null)for(oe in G.ref!==void 0&&(Me=G.ref),G.key!==void 0&&(ye=""+G.key),G)z.call(G,oe)&&!U.hasOwnProperty(oe)&&(fe[oe]=G[oe]);var Re=arguments.length-2;if(Re===1)fe.children=Y;else if(1<Re){for(var Ie=Array(Re),Fe=0;Fe<Re;Fe++)Ie[Fe]=arguments[Fe+2];fe.children=Ie}if(D&&D.defaultProps)for(oe in Re=D.defaultProps,Re)fe[oe]===void 0&&(fe[oe]=Re[oe]);return{$$typeof:o,type:D,key:ye,ref:Me,props:fe,_owner:N.current}}function A(D,G){return{$$typeof:o,type:D.type,key:G,ref:D.ref,props:D.props,_owner:D._owner}}function L(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function re(D){var G={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(Y){return G[Y]})}var ue=/\/+/g;function pe(D,G){return typeof D=="object"&&D!==null&&D.key!=null?re(""+D.key):G.toString(36)}function V(D,G,Y,oe,fe){var ye=typeof D;(ye==="undefined"||ye==="boolean")&&(D=null);var Me=!1;if(D===null)Me=!0;else switch(ye){case"string":case"number":Me=!0;break;case"object":switch(D.$$typeof){case o:case e:Me=!0}}if(Me)return Me=D,fe=fe(Me),D=oe===""?"."+pe(Me,0):oe,b(fe)?(Y="",D!=null&&(Y=D.replace(ue,"$&/")+"/"),V(fe,G,Y,"",function(Fe){return Fe})):fe!=null&&(L(fe)&&(fe=A(fe,Y+(!fe.key||Me&&Me.key===fe.key?"":(""+fe.key).replace(ue,"$&/")+"/")+D)),G.push(fe)),1;if(Me=0,oe=oe===""?".":oe+":",b(D))for(var Re=0;Re<D.length;Re++){ye=D[Re];var Ie=oe+pe(ye,Re);Me+=V(ye,G,Y,Ie,fe)}else if(Ie=_(D),typeof Ie=="function")for(D=Ie.call(D),Re=0;!(ye=D.next()).done;)ye=ye.value,Ie=oe+pe(ye,Re++),Me+=V(ye,G,Y,Ie,fe);else if(ye==="object")throw G=String(D),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.");return Me}function ne(D,G,Y){if(D==null)return D;var oe=[],fe=0;return V(D,oe,"","",function(ye){return G.call(Y,ye,fe++)}),oe}function ae(D){if(D._status===-1){var G=D._result;G=G(),G.then(function(Y){(D._status===0||D._status===-1)&&(D._status=1,D._result=Y)},function(Y){(D._status===0||D._status===-1)&&(D._status=2,D._result=Y)}),D._status===-1&&(D._status=0,D._result=G)}if(D._status===1)return D._result.default;throw D._result}var le={current:null},X={transition:null},Z={ReactCurrentDispatcher:le,ReactCurrentBatchConfig:X,ReactCurrentOwner:N};function j(){throw Error("act(...) is not supported in production builds of React.")}return ft.Children={map:ne,forEach:function(D,G,Y){ne(D,function(){G.apply(this,arguments)},Y)},count:function(D){var G=0;return ne(D,function(){G++}),G},toArray:function(D){return ne(D,function(G){return G})||[]},only:function(D){if(!L(D))throw Error("React.Children.only expected to receive a single React element child.");return D}},ft.Component=y,ft.Fragment=t,ft.Profiler=s,ft.PureComponent=C,ft.StrictMode=r,ft.Suspense=d,ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Z,ft.act=j,ft.cloneElement=function(D,G,Y){if(D==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+D+".");var oe=M({},D.props),fe=D.key,ye=D.ref,Me=D._owner;if(G!=null){if(G.ref!==void 0&&(ye=G.ref,Me=N.current),G.key!==void 0&&(fe=""+G.key),D.type&&D.type.defaultProps)var Re=D.type.defaultProps;for(Ie in G)z.call(G,Ie)&&!U.hasOwnProperty(Ie)&&(oe[Ie]=G[Ie]===void 0&&Re!==void 0?Re[Ie]:G[Ie])}var Ie=arguments.length-2;if(Ie===1)oe.children=Y;else if(1<Ie){Re=Array(Ie);for(var Fe=0;Fe<Ie;Fe++)Re[Fe]=arguments[Fe+2];oe.children=Re}return{$$typeof:o,type:D.type,key:fe,ref:ye,props:oe,_owner:Me}},ft.createContext=function(D){return D={$$typeof:u,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},D.Provider={$$typeof:l,_context:D},D.Consumer=D},ft.createElement=F,ft.createFactory=function(D){var G=F.bind(null,D);return G.type=D,G},ft.createRef=function(){return{current:null}},ft.forwardRef=function(D){return{$$typeof:c,render:D}},ft.isValidElement=L,ft.lazy=function(D){return{$$typeof:m,_payload:{_status:-1,_result:D},_init:ae}},ft.memo=function(D,G){return{$$typeof:h,type:D,compare:G===void 0?null:G}},ft.startTransition=function(D){var G=X.transition;X.transition={};try{D()}finally{X.transition=G}},ft.unstable_act=j,ft.useCallback=function(D,G){return le.current.useCallback(D,G)},ft.useContext=function(D){return le.current.useContext(D)},ft.useDebugValue=function(){},ft.useDeferredValue=function(D){return le.current.useDeferredValue(D)},ft.useEffect=function(D,G){return le.current.useEffect(D,G)},ft.useId=function(){return le.current.useId()},ft.useImperativeHandle=function(D,G,Y){return le.current.useImperativeHandle(D,G,Y)},ft.useInsertionEffect=function(D,G){return le.current.useInsertionEffect(D,G)},ft.useLayoutEffect=function(D,G){return le.current.useLayoutEffect(D,G)},ft.useMemo=function(D,G){return le.current.useMemo(D,G)},ft.useReducer=function(D,G,Y){return le.current.useReducer(D,G,Y)},ft.useRef=function(D){return le.current.useRef(D)},ft.useState=function(D){return le.current.useState(D)},ft.useSyncExternalStore=function(D,G,Y){return le.current.useSyncExternalStore(D,G,Y)},ft.useTransition=function(){return le.current.useTransition()},ft.version="18.3.1",ft}var Yp;function id(){return Yp||(Yp=1,Jc.exports=A0()),Jc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kp;function w0(){if(Kp)return sa;Kp=1;var o=id(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,s=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(c,d,h){var m,g={},_=null,S=null;h!==void 0&&(_=""+h),d.key!==void 0&&(_=""+d.key),d.ref!==void 0&&(S=d.ref);for(m in d)r.call(d,m)&&!l.hasOwnProperty(m)&&(g[m]=d[m]);if(c&&c.defaultProps)for(m in d=c.defaultProps,d)g[m]===void 0&&(g[m]=d[m]);return{$$typeof:e,type:c,key:_,ref:S,props:g,_owner:s.current}}return sa.Fragment=t,sa.jsx=u,sa.jsxs=u,sa}var $p;function R0(){return $p||($p=1,Qc.exports=w0()),Qc.exports}var vt=R0(),bl={},ef={exports:{}},zn={},tf={exports:{}},nf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zp;function C0(){return Zp||(Zp=1,(function(o){function e(X,Z){var j=X.length;X.push(Z);e:for(;0<j;){var D=j-1>>>1,G=X[D];if(0<s(G,Z))X[D]=Z,X[j]=G,j=D;else break e}}function t(X){return X.length===0?null:X[0]}function r(X){if(X.length===0)return null;var Z=X[0],j=X.pop();if(j!==Z){X[0]=j;e:for(var D=0,G=X.length,Y=G>>>1;D<Y;){var oe=2*(D+1)-1,fe=X[oe],ye=oe+1,Me=X[ye];if(0>s(fe,j))ye<G&&0>s(Me,fe)?(X[D]=Me,X[ye]=j,D=ye):(X[D]=fe,X[oe]=j,D=oe);else if(ye<G&&0>s(Me,j))X[D]=Me,X[ye]=j,D=ye;else break e}}return Z}function s(X,Z){var j=X.sortIndex-Z.sortIndex;return j!==0?j:X.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;o.unstable_now=function(){return l.now()}}else{var u=Date,c=u.now();o.unstable_now=function(){return u.now()-c}}var d=[],h=[],m=1,g=null,_=3,S=!1,M=!1,E=!1,y=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function w(X){for(var Z=t(h);Z!==null;){if(Z.callback===null)r(h);else if(Z.startTime<=X)r(h),Z.sortIndex=Z.expirationTime,e(d,Z);else break;Z=t(h)}}function b(X){if(E=!1,w(X),!M)if(t(d)!==null)M=!0,ae(z);else{var Z=t(h);Z!==null&&le(b,Z.startTime-X)}}function z(X,Z){M=!1,E&&(E=!1,v(F),F=-1),S=!0;var j=_;try{for(w(Z),g=t(d);g!==null&&(!(g.expirationTime>Z)||X&&!re());){var D=g.callback;if(typeof D=="function"){g.callback=null,_=g.priorityLevel;var G=D(g.expirationTime<=Z);Z=o.unstable_now(),typeof G=="function"?g.callback=G:g===t(d)&&r(d),w(Z)}else r(d);g=t(d)}if(g!==null)var Y=!0;else{var oe=t(h);oe!==null&&le(b,oe.startTime-Z),Y=!1}return Y}finally{g=null,_=j,S=!1}}var N=!1,U=null,F=-1,A=5,L=-1;function re(){return!(o.unstable_now()-L<A)}function ue(){if(U!==null){var X=o.unstable_now();L=X;var Z=!0;try{Z=U(!0,X)}finally{Z?pe():(N=!1,U=null)}}else N=!1}var pe;if(typeof C=="function")pe=function(){C(ue)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,ne=V.port2;V.port1.onmessage=ue,pe=function(){ne.postMessage(null)}}else pe=function(){y(ue,0)};function ae(X){U=X,N||(N=!0,pe())}function le(X,Z){F=y(function(){X(o.unstable_now())},Z)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_continueExecution=function(){M||S||(M=!0,ae(z))},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_getFirstCallbackNode=function(){return t(d)},o.unstable_next=function(X){switch(_){case 1:case 2:case 3:var Z=3;break;default:Z=_}var j=_;_=Z;try{return X()}finally{_=j}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(X,Z){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var j=_;_=X;try{return Z()}finally{_=j}},o.unstable_scheduleCallback=function(X,Z,j){var D=o.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?D+j:D):j=D,X){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=j+G,X={id:m++,callback:Z,priorityLevel:X,startTime:j,expirationTime:G,sortIndex:-1},j>D?(X.sortIndex=j,e(h,X),t(d)===null&&X===t(h)&&(E?(v(F),F=-1):E=!0,le(b,j-D))):(X.sortIndex=G,e(d,X),M||S||(M=!0,ae(z))),X},o.unstable_shouldYield=re,o.unstable_wrapCallback=function(X){var Z=_;return function(){var j=_;_=Z;try{return X.apply(this,arguments)}finally{_=j}}}})(nf)),nf}var Qp;function b0(){return Qp||(Qp=1,tf.exports=C0()),tf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp;function L0(){if(Jp)return zn;Jp=1;var o=id(),e=b0();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,s={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(s[n]=i,n=0;n<i.length;n++)r.add(i[n])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function _(n){return d.call(g,n)?!0:d.call(m,n)?!1:h.test(n)?g[n]=!0:(m[n]=!0,!1)}function S(n,i,a,f){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return f?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,f){if(i===null||typeof i>"u"||S(n,i,a,f))return!0;if(f)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(n,i,a,f,p,x,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=f,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=x,this.removeEmptyString=T}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new E(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function C(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,C);y[i]=new E(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,C);y[i]=new E(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,C);y[i]=new E(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function w(n,i,a,f){var p=y.hasOwnProperty(i)?y[i]:null;(p!==null?p.type!==0:f||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,p,f)&&(a=null),f||p===null?_(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,f=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,f?n.setAttributeNS(f,i,a):n.setAttribute(i,a))))}var b=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,z=Symbol.for("react.element"),N=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),F=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),L=Symbol.for("react.provider"),re=Symbol.for("react.context"),ue=Symbol.for("react.forward_ref"),pe=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),le=Symbol.for("react.offscreen"),X=Symbol.iterator;function Z(n){return n===null||typeof n!="object"?null:(n=X&&n[X]||n["@@iterator"],typeof n=="function"?n:null)}var j=Object.assign,D;function G(n){if(D===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);D=i&&i[1]||""}return`
`+D+n}var Y=!1;function oe(n,i){if(!n||Y)return"";Y=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(J){var f=J}Reflect.construct(n,[],i)}else{try{i.call()}catch(J){f=J}n.call(i.prototype)}else{try{throw Error()}catch(J){f=J}n()}}catch(J){if(J&&f&&typeof J.stack=="string"){for(var p=J.stack.split(`
`),x=f.stack.split(`
`),T=p.length-1,O=x.length-1;1<=T&&0<=O&&p[T]!==x[O];)O--;for(;1<=T&&0<=O;T--,O--)if(p[T]!==x[O]){if(T!==1||O!==1)do if(T--,O--,0>O||p[T]!==x[O]){var k=`
`+p[T].replace(" at new "," at ");return n.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",n.displayName)),k}while(1<=T&&0<=O);break}}}finally{Y=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?G(n):""}function fe(n){switch(n.tag){case 5:return G(n.type);case 16:return G("Lazy");case 13:return G("Suspense");case 19:return G("SuspenseList");case 0:case 2:case 15:return n=oe(n.type,!1),n;case 11:return n=oe(n.type.render,!1),n;case 1:return n=oe(n.type,!0),n;default:return""}}function ye(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case U:return"Fragment";case N:return"Portal";case A:return"Profiler";case F:return"StrictMode";case pe:return"Suspense";case V:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case re:return(n.displayName||"Context")+".Consumer";case L:return(n._context.displayName||"Context")+".Provider";case ue:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ne:return i=n.displayName||null,i!==null?i:ye(n.type)||"Memo";case ae:i=n._payload,n=n._init;try{return ye(n(i))}catch{}}return null}function Me(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ye(i);case 8:return i===F?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Re(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ie(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Fe(n){var i=Ie(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),f=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,x=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(T){f=""+T,x.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return f},setValue:function(T){f=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function ct(n){n._valueTracker||(n._valueTracker=Fe(n))}function ee(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),f="";return n&&(f=Ie(n)?n.checked?"true":"false":n.value),n=f,n!==a?(i.setValue(n),!0):!1}function Yt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Ge(n,i){var a=i.checked;return j({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function et(n,i){var a=i.defaultValue==null?"":i.defaultValue,f=i.checked!=null?i.checked:i.defaultChecked;a=Re(i.value!=null?i.value:a),n._wrapperState={initialChecked:f,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Be(n,i){i=i.checked,i!=null&&w(n,"checked",i,!1)}function bt(n,i){Be(n,i);var a=Re(i.value),f=i.type;if(a!=null)f==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(f==="submit"||f==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?I(n,i.type,a):i.hasOwnProperty("defaultValue")&&I(n,i.type,Re(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function it(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var f=i.type;if(!(f!=="submit"&&f!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function I(n,i,a){(i!=="number"||Yt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var R=Array.isArray;function Q(n,i,a,f){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&f&&(n[a].defaultSelected=!0)}else{for(a=""+Re(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,f&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function _e(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return j({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function me(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(R(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Re(a)}}function ve(n,i){var a=Re(i.value),f=Re(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),f!=null&&(n.defaultValue=""+f)}function ze(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function we(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ne(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?we(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var We,rt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,f,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,f,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(We=We||document.createElement("div"),We.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=We.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function he(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var gt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ut=["Webkit","ms","Moz","O"];Object.keys(gt).forEach(function(n){ut.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),gt[i]=gt[n]})});function Qe(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||gt.hasOwnProperty(n)&&gt[n]?(""+i).trim():i+"px"}function Ve(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var f=a.indexOf("--")===0,p=Qe(a,i[a],f);a==="float"&&(a="cssFloat"),f?n.setProperty(a,p):n[a]=p}}var Ue=j({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function tt(n,i){if(i){if(Ue[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function xt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=null;function st(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Se=null,B=null,Te=null;function Ae(n){if(n=Wo(n)){if(typeof Se!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Wa(i),Se(n.stateNode,n.type,i))}}function $e(n){B?Te?Te.push(n):Te=[n]:B=n}function Xe(){if(B){var n=B,i=Te;if(Te=B=null,Ae(n),i)for(n=0;n<i.length;n++)Ae(i[n])}}function Tt(n,i){return n(i)}function At(){}var Vt=!1;function rn(n,i,a){if(Vt)return n(i,a);Vt=!0;try{return Tt(n,i,a)}finally{Vt=!1,(B!==null||Te!==null)&&(At(),Xe())}}function St(n,i){var a=n.stateNode;if(a===null)return null;var f=Wa(a);if(f===null)return null;a=f[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(n=n.type,f=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!f;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Qt=!1;if(c)try{var mn={};Object.defineProperty(mn,"passive",{get:function(){Qt=!0}}),window.addEventListener("test",mn,mn),window.removeEventListener("test",mn,mn)}catch{Qt=!1}function Ea(n,i,a,f,p,x,T,O,k){var J=Array.prototype.slice.call(arguments,3);try{i.apply(a,J)}catch(de){this.onError(de)}}var Or=!1,Ii=null,Fr=!1,er=null,Ta={onError:function(n){Or=!0,Ii=n}};function Aa(n,i,a,f,p,x,T,O,k){Or=!1,Ii=null,Ea.apply(Ta,arguments)}function yu(n,i,a,f,p,x,T,O,k){if(Aa.apply(this,arguments),Or){if(Or){var J=Ii;Or=!1,Ii=null}else throw Error(t(198));Fr||(Fr=!0,er=J)}}function Ni(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function wa(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function P(n){if(Ni(n)!==n)throw Error(t(188))}function K(n){var i=n.alternate;if(!i){if(i=Ni(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,f=i;;){var p=a.return;if(p===null)break;var x=p.alternate;if(x===null){if(f=p.return,f!==null){a=f;continue}break}if(p.child===x.child){for(x=p.child;x;){if(x===a)return P(p),n;if(x===f)return P(p),i;x=x.sibling}throw Error(t(188))}if(a.return!==f.return)a=p,f=x;else{for(var T=!1,O=p.child;O;){if(O===a){T=!0,a=p,f=x;break}if(O===f){T=!0,f=p,a=x;break}O=O.sibling}if(!T){for(O=x.child;O;){if(O===a){T=!0,a=x,f=p;break}if(O===f){T=!0,f=x,a=p;break}O=O.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==f)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ie(n){return n=K(n),n!==null?se(n):null}function se(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=se(n);if(i!==null)return i;n=n.sibling}return null}var te=e.unstable_scheduleCallback,Ce=e.unstable_cancelCallback,He=e.unstable_shouldYield,Ye=e.unstable_requestPaint,Le=e.unstable_now,ot=e.unstable_getCurrentPriorityLevel,Je=e.unstable_ImmediatePriority,nt=e.unstable_UserBlockingPriority,It=e.unstable_NormalPriority,En=e.unstable_LowPriority,jt=e.unstable_IdlePriority,Nn=null,_t=null;function at(n){if(_t&&typeof _t.onCommitFiberRoot=="function")try{_t.onCommitFiberRoot(Nn,n,void 0,(n.current.flags&128)===128)}catch{}}var Tn=Math.clz32?Math.clz32:Ra,Ft=Math.log,Di=Math.LN2;function Ra(n){return n>>>=0,n===0?32:31-(Ft(n)/Di|0)|0}var Si=64,tr=4194304;function Gt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function $n(n,i){var a=n.pendingLanes;if(a===0)return 0;var f=0,p=n.suspendedLanes,x=n.pingedLanes,T=a&268435455;if(T!==0){var O=T&~p;O!==0?f=Gt(O):(x&=T,x!==0&&(f=Gt(x)))}else T=a&~p,T!==0?f=Gt(T):x!==0&&(f=Gt(x));if(f===0)return 0;if(i!==0&&i!==f&&(i&p)===0&&(p=f&-f,x=i&-i,p>=x||p===16&&(x&4194240)!==0))return i;if((f&4)!==0&&(f|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=f;0<i;)a=31-Tn(i),p=1<<a,f|=n[a],i&=~p;return f}function wo(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Dn(n,i){for(var a=n.suspendedLanes,f=n.pingedLanes,p=n.expirationTimes,x=n.pendingLanes;0<x;){var T=31-Tn(x),O=1<<T,k=p[T];k===-1?((O&a)===0||(O&f)!==0)&&(p[T]=wo(O,i)):k<=i&&(n.expiredLanes|=O),x&=~O}}function kr(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ca(){var n=Si;return Si<<=1,(Si&4194240)===0&&(Si=64),n}function gs(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Ro(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Tn(i),n[i]=a}function j_(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var f=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-Tn(a),x=1<<p;i[p]=0,f[p]=-1,n[p]=-1,a&=~x}}function Su(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var f=31-Tn(a),p=1<<f;p&i|n[f]&i&&(n[f]|=i),a&=~p}}var wt=0;function Ad(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var wd,Mu,Rd,Cd,bd,Eu=!1,ba=[],nr=null,ir=null,rr=null,Co=new Map,bo=new Map,sr=[],q_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ld(n,i){switch(n){case"focusin":case"focusout":nr=null;break;case"dragenter":case"dragleave":ir=null;break;case"mouseover":case"mouseout":rr=null;break;case"pointerover":case"pointerout":Co.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":bo.delete(i.pointerId)}}function Lo(n,i,a,f,p,x){return n===null||n.nativeEvent!==x?(n={blockedOn:i,domEventName:a,eventSystemFlags:f,nativeEvent:x,targetContainers:[p]},i!==null&&(i=Wo(i),i!==null&&Mu(i)),n):(n.eventSystemFlags|=f,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function Y_(n,i,a,f,p){switch(i){case"focusin":return nr=Lo(nr,n,i,a,f,p),!0;case"dragenter":return ir=Lo(ir,n,i,a,f,p),!0;case"mouseover":return rr=Lo(rr,n,i,a,f,p),!0;case"pointerover":var x=p.pointerId;return Co.set(x,Lo(Co.get(x)||null,n,i,a,f,p)),!0;case"gotpointercapture":return x=p.pointerId,bo.set(x,Lo(bo.get(x)||null,n,i,a,f,p)),!0}return!1}function Pd(n){var i=Br(n.target);if(i!==null){var a=Ni(i);if(a!==null){if(i=a.tag,i===13){if(i=wa(a),i!==null){n.blockedOn=i,bd(n.priority,function(){Rd(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function La(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Au(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var f=new a.constructor(a.type,a);Pt=f,a.target.dispatchEvent(f),Pt=null}else return i=Wo(a),i!==null&&Mu(i),n.blockedOn=a,!1;i.shift()}return!0}function Id(n,i,a){La(n)&&a.delete(i)}function K_(){Eu=!1,nr!==null&&La(nr)&&(nr=null),ir!==null&&La(ir)&&(ir=null),rr!==null&&La(rr)&&(rr=null),Co.forEach(Id),bo.forEach(Id)}function Po(n,i){n.blockedOn===i&&(n.blockedOn=null,Eu||(Eu=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,K_)))}function Io(n){function i(p){return Po(p,n)}if(0<ba.length){Po(ba[0],n);for(var a=1;a<ba.length;a++){var f=ba[a];f.blockedOn===n&&(f.blockedOn=null)}}for(nr!==null&&Po(nr,n),ir!==null&&Po(ir,n),rr!==null&&Po(rr,n),Co.forEach(i),bo.forEach(i),a=0;a<sr.length;a++)f=sr[a],f.blockedOn===n&&(f.blockedOn=null);for(;0<sr.length&&(a=sr[0],a.blockedOn===null);)Pd(a),a.blockedOn===null&&sr.shift()}var _s=b.ReactCurrentBatchConfig,Pa=!0;function $_(n,i,a,f){var p=wt,x=_s.transition;_s.transition=null;try{wt=1,Tu(n,i,a,f)}finally{wt=p,_s.transition=x}}function Z_(n,i,a,f){var p=wt,x=_s.transition;_s.transition=null;try{wt=4,Tu(n,i,a,f)}finally{wt=p,_s.transition=x}}function Tu(n,i,a,f){if(Pa){var p=Au(n,i,a,f);if(p===null)Vu(n,i,f,Ia,a),Ld(n,f);else if(Y_(p,n,i,a,f))f.stopPropagation();else if(Ld(n,f),i&4&&-1<q_.indexOf(n)){for(;p!==null;){var x=Wo(p);if(x!==null&&wd(x),x=Au(n,i,a,f),x===null&&Vu(n,i,f,Ia,a),x===p)break;p=x}p!==null&&f.stopPropagation()}else Vu(n,i,f,null,a)}}var Ia=null;function Au(n,i,a,f){if(Ia=null,n=st(f),n=Br(n),n!==null)if(i=Ni(n),i===null)n=null;else if(a=i.tag,a===13){if(n=wa(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Ia=n,null}function Nd(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ot()){case Je:return 1;case nt:return 4;case It:case En:return 16;case jt:return 536870912;default:return 16}default:return 16}}var or=null,wu=null,Na=null;function Dd(){if(Na)return Na;var n,i=wu,a=i.length,f,p="value"in or?or.value:or.textContent,x=p.length;for(n=0;n<a&&i[n]===p[n];n++);var T=a-n;for(f=1;f<=T&&i[a-f]===p[x-f];f++);return Na=p.slice(n,1<f?1-f:void 0)}function Da(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Ua(){return!0}function Ud(){return!1}function Vn(n){function i(a,f,p,x,T){this._reactName=a,this._targetInst=p,this.type=f,this.nativeEvent=x,this.target=T,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(a=n[O],this[O]=a?a(x):x[O]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?Ua:Ud,this.isPropagationStopped=Ud,this}return j(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ua)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ua)},persist:function(){},isPersistent:Ua}),i}var vs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ru=Vn(vs),No=j({},vs,{view:0,detail:0}),Q_=Vn(No),Cu,bu,Do,Oa=j({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Do&&(Do&&n.type==="mousemove"?(Cu=n.screenX-Do.screenX,bu=n.screenY-Do.screenY):bu=Cu=0,Do=n),Cu)},movementY:function(n){return"movementY"in n?n.movementY:bu}}),Od=Vn(Oa),J_=j({},Oa,{dataTransfer:0}),ev=Vn(J_),tv=j({},No,{relatedTarget:0}),Lu=Vn(tv),nv=j({},vs,{animationName:0,elapsedTime:0,pseudoElement:0}),iv=Vn(nv),rv=j({},vs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),sv=Vn(rv),ov=j({},vs,{data:0}),Fd=Vn(ov),av={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},uv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=uv[n])?!!i[n]:!1}function Pu(){return cv}var fv=j({},No,{key:function(n){if(n.key){var i=av[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Da(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?lv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pu,charCode:function(n){return n.type==="keypress"?Da(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Da(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),dv=Vn(fv),hv=j({},Oa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kd=Vn(hv),pv=j({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pu}),mv=Vn(pv),gv=j({},vs,{propertyName:0,elapsedTime:0,pseudoElement:0}),_v=Vn(gv),vv=j({},Oa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),xv=Vn(vv),yv=[9,13,27,32],Iu=c&&"CompositionEvent"in window,Uo=null;c&&"documentMode"in document&&(Uo=document.documentMode);var Sv=c&&"TextEvent"in window&&!Uo,Bd=c&&(!Iu||Uo&&8<Uo&&11>=Uo),zd=" ",Hd=!1;function Vd(n,i){switch(n){case"keyup":return yv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gd(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var xs=!1;function Mv(n,i){switch(n){case"compositionend":return Gd(i);case"keypress":return i.which!==32?null:(Hd=!0,zd);case"textInput":return n=i.data,n===zd&&Hd?null:n;default:return null}}function Ev(n,i){if(xs)return n==="compositionend"||!Iu&&Vd(n,i)?(n=Dd(),Na=wu=or=null,xs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Bd&&i.locale!=="ko"?null:i.data;default:return null}}var Tv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wd(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Tv[n.type]:i==="textarea"}function Xd(n,i,a,f){$e(f),i=Ha(i,"onChange"),0<i.length&&(a=new Ru("onChange","change",null,a,f),n.push({event:a,listeners:i}))}var Oo=null,Fo=null;function Av(n){uh(n,0)}function Fa(n){var i=Ts(n);if(ee(i))return n}function wv(n,i){if(n==="change")return i}var jd=!1;if(c){var Nu;if(c){var Du="oninput"in document;if(!Du){var qd=document.createElement("div");qd.setAttribute("oninput","return;"),Du=typeof qd.oninput=="function"}Nu=Du}else Nu=!1;jd=Nu&&(!document.documentMode||9<document.documentMode)}function Yd(){Oo&&(Oo.detachEvent("onpropertychange",Kd),Fo=Oo=null)}function Kd(n){if(n.propertyName==="value"&&Fa(Fo)){var i=[];Xd(i,Fo,n,st(n)),rn(Av,i)}}function Rv(n,i,a){n==="focusin"?(Yd(),Oo=i,Fo=a,Oo.attachEvent("onpropertychange",Kd)):n==="focusout"&&Yd()}function Cv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Fa(Fo)}function bv(n,i){if(n==="click")return Fa(i)}function Lv(n,i){if(n==="input"||n==="change")return Fa(i)}function Pv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ui=typeof Object.is=="function"?Object.is:Pv;function ko(n,i){if(ui(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),f=Object.keys(i);if(a.length!==f.length)return!1;for(f=0;f<a.length;f++){var p=a[f];if(!d.call(i,p)||!ui(n[p],i[p]))return!1}return!0}function $d(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Zd(n,i){var a=$d(n);n=0;for(var f;a;){if(a.nodeType===3){if(f=n+a.textContent.length,n<=i&&f>=i)return{node:a,offset:i-n};n=f}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=$d(a)}}function Qd(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Qd(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Jd(){for(var n=window,i=Yt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Yt(n.document)}return i}function Uu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Iv(n){var i=Jd(),a=n.focusedElem,f=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Qd(a.ownerDocument.documentElement,a)){if(f!==null&&Uu(a)){if(i=f.start,n=f.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,x=Math.min(f.start,p);f=f.end===void 0?x:Math.min(f.end,p),!n.extend&&x>f&&(p=f,f=x,x=p),p=Zd(a,x);var T=Zd(a,f);p&&T&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),x>f?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Nv=c&&"documentMode"in document&&11>=document.documentMode,ys=null,Ou=null,Bo=null,Fu=!1;function eh(n,i,a){var f=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Fu||ys==null||ys!==Yt(f)||(f=ys,"selectionStart"in f&&Uu(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),Bo&&ko(Bo,f)||(Bo=f,f=Ha(Ou,"onSelect"),0<f.length&&(i=new Ru("onSelect","select",null,i,a),n.push({event:i,listeners:f}),i.target=ys)))}function ka(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Ss={animationend:ka("Animation","AnimationEnd"),animationiteration:ka("Animation","AnimationIteration"),animationstart:ka("Animation","AnimationStart"),transitionend:ka("Transition","TransitionEnd")},ku={},th={};c&&(th=document.createElement("div").style,"AnimationEvent"in window||(delete Ss.animationend.animation,delete Ss.animationiteration.animation,delete Ss.animationstart.animation),"TransitionEvent"in window||delete Ss.transitionend.transition);function Ba(n){if(ku[n])return ku[n];if(!Ss[n])return n;var i=Ss[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in th)return ku[n]=i[a];return n}var nh=Ba("animationend"),ih=Ba("animationiteration"),rh=Ba("animationstart"),sh=Ba("transitionend"),oh=new Map,ah="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ar(n,i){oh.set(n,i),l(i,[n])}for(var Bu=0;Bu<ah.length;Bu++){var zu=ah[Bu],Dv=zu.toLowerCase(),Uv=zu[0].toUpperCase()+zu.slice(1);ar(Dv,"on"+Uv)}ar(nh,"onAnimationEnd"),ar(ih,"onAnimationIteration"),ar(rh,"onAnimationStart"),ar("dblclick","onDoubleClick"),ar("focusin","onFocus"),ar("focusout","onBlur"),ar(sh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ov=new Set("cancel close invalid load scroll toggle".split(" ").concat(zo));function lh(n,i,a){var f=n.type||"unknown-event";n.currentTarget=a,yu(f,i,void 0,n),n.currentTarget=null}function uh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var f=n[a],p=f.event;f=f.listeners;e:{var x=void 0;if(i)for(var T=f.length-1;0<=T;T--){var O=f[T],k=O.instance,J=O.currentTarget;if(O=O.listener,k!==x&&p.isPropagationStopped())break e;lh(p,O,J),x=k}else for(T=0;T<f.length;T++){if(O=f[T],k=O.instance,J=O.currentTarget,O=O.listener,k!==x&&p.isPropagationStopped())break e;lh(p,O,J),x=k}}}if(Fr)throw n=er,Fr=!1,er=null,n}function Dt(n,i){var a=i[Yu];a===void 0&&(a=i[Yu]=new Set);var f=n+"__bubble";a.has(f)||(ch(i,n,2,!1),a.add(f))}function Hu(n,i,a){var f=0;i&&(f|=4),ch(a,n,f,i)}var za="_reactListening"+Math.random().toString(36).slice(2);function Ho(n){if(!n[za]){n[za]=!0,r.forEach(function(a){a!=="selectionchange"&&(Ov.has(a)||Hu(a,!1,n),Hu(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[za]||(i[za]=!0,Hu("selectionchange",!1,i))}}function ch(n,i,a,f){switch(Nd(i)){case 1:var p=$_;break;case 4:p=Z_;break;default:p=Tu}a=p.bind(null,i,a,n),p=void 0,!Qt||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),f?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function Vu(n,i,a,f,p){var x=f;if((i&1)===0&&(i&2)===0&&f!==null)e:for(;;){if(f===null)return;var T=f.tag;if(T===3||T===4){var O=f.stateNode.containerInfo;if(O===p||O.nodeType===8&&O.parentNode===p)break;if(T===4)for(T=f.return;T!==null;){var k=T.tag;if((k===3||k===4)&&(k=T.stateNode.containerInfo,k===p||k.nodeType===8&&k.parentNode===p))return;T=T.return}for(;O!==null;){if(T=Br(O),T===null)return;if(k=T.tag,k===5||k===6){f=x=T;continue e}O=O.parentNode}}f=f.return}rn(function(){var J=x,de=st(a),ge=[];e:{var ce=oh.get(n);if(ce!==void 0){var be=Ru,De=n;switch(n){case"keypress":if(Da(a)===0)break e;case"keydown":case"keyup":be=dv;break;case"focusin":De="focus",be=Lu;break;case"focusout":De="blur",be=Lu;break;case"beforeblur":case"afterblur":be=Lu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":be=Od;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":be=ev;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":be=mv;break;case nh:case ih:case rh:be=iv;break;case sh:be=_v;break;case"scroll":be=Q_;break;case"wheel":be=xv;break;case"copy":case"cut":case"paste":be=sv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":be=kd}var Oe=(i&4)!==0,qt=!Oe&&n==="scroll",q=Oe?ce!==null?ce+"Capture":null:ce;Oe=[];for(var H=J,$;H!==null;){$=H;var xe=$.stateNode;if($.tag===5&&xe!==null&&($=xe,q!==null&&(xe=St(H,q),xe!=null&&Oe.push(Vo(H,xe,$)))),qt)break;H=H.return}0<Oe.length&&(ce=new be(ce,De,null,a,de),ge.push({event:ce,listeners:Oe}))}}if((i&7)===0){e:{if(ce=n==="mouseover"||n==="pointerover",be=n==="mouseout"||n==="pointerout",ce&&a!==Pt&&(De=a.relatedTarget||a.fromElement)&&(Br(De)||De[Ui]))break e;if((be||ce)&&(ce=de.window===de?de:(ce=de.ownerDocument)?ce.defaultView||ce.parentWindow:window,be?(De=a.relatedTarget||a.toElement,be=J,De=De?Br(De):null,De!==null&&(qt=Ni(De),De!==qt||De.tag!==5&&De.tag!==6)&&(De=null)):(be=null,De=J),be!==De)){if(Oe=Od,xe="onMouseLeave",q="onMouseEnter",H="mouse",(n==="pointerout"||n==="pointerover")&&(Oe=kd,xe="onPointerLeave",q="onPointerEnter",H="pointer"),qt=be==null?ce:Ts(be),$=De==null?ce:Ts(De),ce=new Oe(xe,H+"leave",be,a,de),ce.target=qt,ce.relatedTarget=$,xe=null,Br(de)===J&&(Oe=new Oe(q,H+"enter",De,a,de),Oe.target=$,Oe.relatedTarget=qt,xe=Oe),qt=xe,be&&De)t:{for(Oe=be,q=De,H=0,$=Oe;$;$=Ms($))H++;for($=0,xe=q;xe;xe=Ms(xe))$++;for(;0<H-$;)Oe=Ms(Oe),H--;for(;0<$-H;)q=Ms(q),$--;for(;H--;){if(Oe===q||q!==null&&Oe===q.alternate)break t;Oe=Ms(Oe),q=Ms(q)}Oe=null}else Oe=null;be!==null&&fh(ge,ce,be,Oe,!1),De!==null&&qt!==null&&fh(ge,qt,De,Oe,!0)}}e:{if(ce=J?Ts(J):window,be=ce.nodeName&&ce.nodeName.toLowerCase(),be==="select"||be==="input"&&ce.type==="file")var ke=wv;else if(Wd(ce))if(jd)ke=Lv;else{ke=Cv;var je=Rv}else(be=ce.nodeName)&&be.toLowerCase()==="input"&&(ce.type==="checkbox"||ce.type==="radio")&&(ke=bv);if(ke&&(ke=ke(n,J))){Xd(ge,ke,a,de);break e}je&&je(n,ce,J),n==="focusout"&&(je=ce._wrapperState)&&je.controlled&&ce.type==="number"&&I(ce,"number",ce.value)}switch(je=J?Ts(J):window,n){case"focusin":(Wd(je)||je.contentEditable==="true")&&(ys=je,Ou=J,Bo=null);break;case"focusout":Bo=Ou=ys=null;break;case"mousedown":Fu=!0;break;case"contextmenu":case"mouseup":case"dragend":Fu=!1,eh(ge,a,de);break;case"selectionchange":if(Nv)break;case"keydown":case"keyup":eh(ge,a,de)}var qe;if(Iu)e:{switch(n){case"compositionstart":var Ze="onCompositionStart";break e;case"compositionend":Ze="onCompositionEnd";break e;case"compositionupdate":Ze="onCompositionUpdate";break e}Ze=void 0}else xs?Vd(n,a)&&(Ze="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(Ze="onCompositionStart");Ze&&(Bd&&a.locale!=="ko"&&(xs||Ze!=="onCompositionStart"?Ze==="onCompositionEnd"&&xs&&(qe=Dd()):(or=de,wu="value"in or?or.value:or.textContent,xs=!0)),je=Ha(J,Ze),0<je.length&&(Ze=new Fd(Ze,n,null,a,de),ge.push({event:Ze,listeners:je}),qe?Ze.data=qe:(qe=Gd(a),qe!==null&&(Ze.data=qe)))),(qe=Sv?Mv(n,a):Ev(n,a))&&(J=Ha(J,"onBeforeInput"),0<J.length&&(de=new Fd("onBeforeInput","beforeinput",null,a,de),ge.push({event:de,listeners:J}),de.data=qe))}uh(ge,i)})}function Vo(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ha(n,i){for(var a=i+"Capture",f=[];n!==null;){var p=n,x=p.stateNode;p.tag===5&&x!==null&&(p=x,x=St(n,a),x!=null&&f.unshift(Vo(n,x,p)),x=St(n,i),x!=null&&f.push(Vo(n,x,p))),n=n.return}return f}function Ms(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function fh(n,i,a,f,p){for(var x=i._reactName,T=[];a!==null&&a!==f;){var O=a,k=O.alternate,J=O.stateNode;if(k!==null&&k===f)break;O.tag===5&&J!==null&&(O=J,p?(k=St(a,x),k!=null&&T.unshift(Vo(a,k,O))):p||(k=St(a,x),k!=null&&T.push(Vo(a,k,O)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var Fv=/\r\n?/g,kv=/\u0000|\uFFFD/g;function dh(n){return(typeof n=="string"?n:""+n).replace(Fv,`
`).replace(kv,"")}function Va(n,i,a){if(i=dh(i),dh(n)!==i&&a)throw Error(t(425))}function Ga(){}var Gu=null,Wu=null;function Xu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var ju=typeof setTimeout=="function"?setTimeout:void 0,Bv=typeof clearTimeout=="function"?clearTimeout:void 0,hh=typeof Promise=="function"?Promise:void 0,zv=typeof queueMicrotask=="function"?queueMicrotask:typeof hh<"u"?function(n){return hh.resolve(null).then(n).catch(Hv)}:ju;function Hv(n){setTimeout(function(){throw n})}function qu(n,i){var a=i,f=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(f===0){n.removeChild(p),Io(i);return}f--}else a!=="$"&&a!=="$?"&&a!=="$!"||f++;a=p}while(a);Io(i)}function lr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function ph(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Es=Math.random().toString(36).slice(2),Mi="__reactFiber$"+Es,Go="__reactProps$"+Es,Ui="__reactContainer$"+Es,Yu="__reactEvents$"+Es,Vv="__reactListeners$"+Es,Gv="__reactHandles$"+Es;function Br(n){var i=n[Mi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Ui]||a[Mi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=ph(n);n!==null;){if(a=n[Mi])return a;n=ph(n)}return i}n=a,a=n.parentNode}return null}function Wo(n){return n=n[Mi]||n[Ui],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ts(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Wa(n){return n[Go]||null}var Ku=[],As=-1;function ur(n){return{current:n}}function Ut(n){0>As||(n.current=Ku[As],Ku[As]=null,As--)}function Nt(n,i){As++,Ku[As]=n.current,n.current=i}var cr={},gn=ur(cr),Un=ur(!1),zr=cr;function ws(n,i){var a=n.type.contextTypes;if(!a)return cr;var f=n.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===i)return f.__reactInternalMemoizedMaskedChildContext;var p={},x;for(x in a)p[x]=i[x];return f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function On(n){return n=n.childContextTypes,n!=null}function Xa(){Ut(Un),Ut(gn)}function mh(n,i,a){if(gn.current!==cr)throw Error(t(168));Nt(gn,i),Nt(Un,a)}function gh(n,i,a){var f=n.stateNode;if(i=i.childContextTypes,typeof f.getChildContext!="function")return a;f=f.getChildContext();for(var p in f)if(!(p in i))throw Error(t(108,Me(n)||"Unknown",p));return j({},a,f)}function ja(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||cr,zr=gn.current,Nt(gn,n),Nt(Un,Un.current),!0}function _h(n,i,a){var f=n.stateNode;if(!f)throw Error(t(169));a?(n=gh(n,i,zr),f.__reactInternalMemoizedMergedChildContext=n,Ut(Un),Ut(gn),Nt(gn,n)):Ut(Un),Nt(Un,a)}var Oi=null,qa=!1,$u=!1;function vh(n){Oi===null?Oi=[n]:Oi.push(n)}function Wv(n){qa=!0,vh(n)}function fr(){if(!$u&&Oi!==null){$u=!0;var n=0,i=wt;try{var a=Oi;for(wt=1;n<a.length;n++){var f=a[n];do f=f(!0);while(f!==null)}Oi=null,qa=!1}catch(p){throw Oi!==null&&(Oi=Oi.slice(n+1)),te(Je,fr),p}finally{wt=i,$u=!1}}return null}var Rs=[],Cs=0,Ya=null,Ka=0,Zn=[],Qn=0,Hr=null,Fi=1,ki="";function Vr(n,i){Rs[Cs++]=Ka,Rs[Cs++]=Ya,Ya=n,Ka=i}function xh(n,i,a){Zn[Qn++]=Fi,Zn[Qn++]=ki,Zn[Qn++]=Hr,Hr=n;var f=Fi;n=ki;var p=32-Tn(f)-1;f&=~(1<<p),a+=1;var x=32-Tn(i)+p;if(30<x){var T=p-p%5;x=(f&(1<<T)-1).toString(32),f>>=T,p-=T,Fi=1<<32-Tn(i)+p|a<<p|f,ki=x+n}else Fi=1<<x|a<<p|f,ki=n}function Zu(n){n.return!==null&&(Vr(n,1),xh(n,1,0))}function Qu(n){for(;n===Ya;)Ya=Rs[--Cs],Rs[Cs]=null,Ka=Rs[--Cs],Rs[Cs]=null;for(;n===Hr;)Hr=Zn[--Qn],Zn[Qn]=null,ki=Zn[--Qn],Zn[Qn]=null,Fi=Zn[--Qn],Zn[Qn]=null}var Gn=null,Wn=null,kt=!1,ci=null;function yh(n,i){var a=ni(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Sh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Gn=n,Wn=lr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Gn=n,Wn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Hr!==null?{id:Fi,overflow:ki}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ni(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Gn=n,Wn=null,!0):!1;default:return!1}}function Ju(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ec(n){if(kt){var i=Wn;if(i){var a=i;if(!Sh(n,i)){if(Ju(n))throw Error(t(418));i=lr(a.nextSibling);var f=Gn;i&&Sh(n,i)?yh(f,a):(n.flags=n.flags&-4097|2,kt=!1,Gn=n)}}else{if(Ju(n))throw Error(t(418));n.flags=n.flags&-4097|2,kt=!1,Gn=n}}}function Mh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Gn=n}function $a(n){if(n!==Gn)return!1;if(!kt)return Mh(n),kt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Xu(n.type,n.memoizedProps)),i&&(i=Wn)){if(Ju(n))throw Eh(),Error(t(418));for(;i;)yh(n,i),i=lr(i.nextSibling)}if(Mh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Wn=lr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Wn=null}}else Wn=Gn?lr(n.stateNode.nextSibling):null;return!0}function Eh(){for(var n=Wn;n;)n=lr(n.nextSibling)}function bs(){Wn=Gn=null,kt=!1}function tc(n){ci===null?ci=[n]:ci.push(n)}var Xv=b.ReactCurrentBatchConfig;function Xo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var f=a.stateNode}if(!f)throw Error(t(147,n));var p=f,x=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===x?i.ref:(i=function(T){var O=p.refs;T===null?delete O[x]:O[x]=T},i._stringRef=x,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Za(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Th(n){var i=n._init;return i(n._payload)}function Ah(n){function i(q,H){if(n){var $=q.deletions;$===null?(q.deletions=[H],q.flags|=16):$.push(H)}}function a(q,H){if(!n)return null;for(;H!==null;)i(q,H),H=H.sibling;return null}function f(q,H){for(q=new Map;H!==null;)H.key!==null?q.set(H.key,H):q.set(H.index,H),H=H.sibling;return q}function p(q,H){return q=xr(q,H),q.index=0,q.sibling=null,q}function x(q,H,$){return q.index=$,n?($=q.alternate,$!==null?($=$.index,$<H?(q.flags|=2,H):$):(q.flags|=2,H)):(q.flags|=1048576,H)}function T(q){return n&&q.alternate===null&&(q.flags|=2),q}function O(q,H,$,xe){return H===null||H.tag!==6?(H=jc($,q.mode,xe),H.return=q,H):(H=p(H,$),H.return=q,H)}function k(q,H,$,xe){var ke=$.type;return ke===U?de(q,H,$.props.children,xe,$.key):H!==null&&(H.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===ae&&Th(ke)===H.type)?(xe=p(H,$.props),xe.ref=Xo(q,H,$),xe.return=q,xe):(xe=Sl($.type,$.key,$.props,null,q.mode,xe),xe.ref=Xo(q,H,$),xe.return=q,xe)}function J(q,H,$,xe){return H===null||H.tag!==4||H.stateNode.containerInfo!==$.containerInfo||H.stateNode.implementation!==$.implementation?(H=qc($,q.mode,xe),H.return=q,H):(H=p(H,$.children||[]),H.return=q,H)}function de(q,H,$,xe,ke){return H===null||H.tag!==7?(H=$r($,q.mode,xe,ke),H.return=q,H):(H=p(H,$),H.return=q,H)}function ge(q,H,$){if(typeof H=="string"&&H!==""||typeof H=="number")return H=jc(""+H,q.mode,$),H.return=q,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case z:return $=Sl(H.type,H.key,H.props,null,q.mode,$),$.ref=Xo(q,null,H),$.return=q,$;case N:return H=qc(H,q.mode,$),H.return=q,H;case ae:var xe=H._init;return ge(q,xe(H._payload),$)}if(R(H)||Z(H))return H=$r(H,q.mode,$,null),H.return=q,H;Za(q,H)}return null}function ce(q,H,$,xe){var ke=H!==null?H.key:null;if(typeof $=="string"&&$!==""||typeof $=="number")return ke!==null?null:O(q,H,""+$,xe);if(typeof $=="object"&&$!==null){switch($.$$typeof){case z:return $.key===ke?k(q,H,$,xe):null;case N:return $.key===ke?J(q,H,$,xe):null;case ae:return ke=$._init,ce(q,H,ke($._payload),xe)}if(R($)||Z($))return ke!==null?null:de(q,H,$,xe,null);Za(q,$)}return null}function be(q,H,$,xe,ke){if(typeof xe=="string"&&xe!==""||typeof xe=="number")return q=q.get($)||null,O(H,q,""+xe,ke);if(typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case z:return q=q.get(xe.key===null?$:xe.key)||null,k(H,q,xe,ke);case N:return q=q.get(xe.key===null?$:xe.key)||null,J(H,q,xe,ke);case ae:var je=xe._init;return be(q,H,$,je(xe._payload),ke)}if(R(xe)||Z(xe))return q=q.get($)||null,de(H,q,xe,ke,null);Za(H,xe)}return null}function De(q,H,$,xe){for(var ke=null,je=null,qe=H,Ze=H=0,an=null;qe!==null&&Ze<$.length;Ze++){qe.index>Ze?(an=qe,qe=null):an=qe.sibling;var Mt=ce(q,qe,$[Ze],xe);if(Mt===null){qe===null&&(qe=an);break}n&&qe&&Mt.alternate===null&&i(q,qe),H=x(Mt,H,Ze),je===null?ke=Mt:je.sibling=Mt,je=Mt,qe=an}if(Ze===$.length)return a(q,qe),kt&&Vr(q,Ze),ke;if(qe===null){for(;Ze<$.length;Ze++)qe=ge(q,$[Ze],xe),qe!==null&&(H=x(qe,H,Ze),je===null?ke=qe:je.sibling=qe,je=qe);return kt&&Vr(q,Ze),ke}for(qe=f(q,qe);Ze<$.length;Ze++)an=be(qe,q,Ze,$[Ze],xe),an!==null&&(n&&an.alternate!==null&&qe.delete(an.key===null?Ze:an.key),H=x(an,H,Ze),je===null?ke=an:je.sibling=an,je=an);return n&&qe.forEach(function(yr){return i(q,yr)}),kt&&Vr(q,Ze),ke}function Oe(q,H,$,xe){var ke=Z($);if(typeof ke!="function")throw Error(t(150));if($=ke.call($),$==null)throw Error(t(151));for(var je=ke=null,qe=H,Ze=H=0,an=null,Mt=$.next();qe!==null&&!Mt.done;Ze++,Mt=$.next()){qe.index>Ze?(an=qe,qe=null):an=qe.sibling;var yr=ce(q,qe,Mt.value,xe);if(yr===null){qe===null&&(qe=an);break}n&&qe&&yr.alternate===null&&i(q,qe),H=x(yr,H,Ze),je===null?ke=yr:je.sibling=yr,je=yr,qe=an}if(Mt.done)return a(q,qe),kt&&Vr(q,Ze),ke;if(qe===null){for(;!Mt.done;Ze++,Mt=$.next())Mt=ge(q,Mt.value,xe),Mt!==null&&(H=x(Mt,H,Ze),je===null?ke=Mt:je.sibling=Mt,je=Mt);return kt&&Vr(q,Ze),ke}for(qe=f(q,qe);!Mt.done;Ze++,Mt=$.next())Mt=be(qe,q,Ze,Mt.value,xe),Mt!==null&&(n&&Mt.alternate!==null&&qe.delete(Mt.key===null?Ze:Mt.key),H=x(Mt,H,Ze),je===null?ke=Mt:je.sibling=Mt,je=Mt);return n&&qe.forEach(function(T0){return i(q,T0)}),kt&&Vr(q,Ze),ke}function qt(q,H,$,xe){if(typeof $=="object"&&$!==null&&$.type===U&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case z:e:{for(var ke=$.key,je=H;je!==null;){if(je.key===ke){if(ke=$.type,ke===U){if(je.tag===7){a(q,je.sibling),H=p(je,$.props.children),H.return=q,q=H;break e}}else if(je.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===ae&&Th(ke)===je.type){a(q,je.sibling),H=p(je,$.props),H.ref=Xo(q,je,$),H.return=q,q=H;break e}a(q,je);break}else i(q,je);je=je.sibling}$.type===U?(H=$r($.props.children,q.mode,xe,$.key),H.return=q,q=H):(xe=Sl($.type,$.key,$.props,null,q.mode,xe),xe.ref=Xo(q,H,$),xe.return=q,q=xe)}return T(q);case N:e:{for(je=$.key;H!==null;){if(H.key===je)if(H.tag===4&&H.stateNode.containerInfo===$.containerInfo&&H.stateNode.implementation===$.implementation){a(q,H.sibling),H=p(H,$.children||[]),H.return=q,q=H;break e}else{a(q,H);break}else i(q,H);H=H.sibling}H=qc($,q.mode,xe),H.return=q,q=H}return T(q);case ae:return je=$._init,qt(q,H,je($._payload),xe)}if(R($))return De(q,H,$,xe);if(Z($))return Oe(q,H,$,xe);Za(q,$)}return typeof $=="string"&&$!==""||typeof $=="number"?($=""+$,H!==null&&H.tag===6?(a(q,H.sibling),H=p(H,$),H.return=q,q=H):(a(q,H),H=jc($,q.mode,xe),H.return=q,q=H),T(q)):a(q,H)}return qt}var Ls=Ah(!0),wh=Ah(!1),Qa=ur(null),Ja=null,Ps=null,nc=null;function ic(){nc=Ps=Ja=null}function rc(n){var i=Qa.current;Ut(Qa),n._currentValue=i}function sc(n,i,a){for(;n!==null;){var f=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,f!==null&&(f.childLanes|=i)):f!==null&&(f.childLanes&i)!==i&&(f.childLanes|=i),n===a)break;n=n.return}}function Is(n,i){Ja=n,nc=Ps=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Fn=!0),n.firstContext=null)}function Jn(n){var i=n._currentValue;if(nc!==n)if(n={context:n,memoizedValue:i,next:null},Ps===null){if(Ja===null)throw Error(t(308));Ps=n,Ja.dependencies={lanes:0,firstContext:n}}else Ps=Ps.next=n;return i}var Gr=null;function oc(n){Gr===null?Gr=[n]:Gr.push(n)}function Rh(n,i,a,f){var p=i.interleaved;return p===null?(a.next=a,oc(i)):(a.next=p.next,p.next=a),i.interleaved=a,Bi(n,f)}function Bi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var dr=!1;function ac(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ch(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function zi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function hr(n,i,a){var f=n.updateQueue;if(f===null)return null;if(f=f.shared,(yt&2)!==0){var p=f.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),f.pending=i,Bi(n,a)}return p=f.interleaved,p===null?(i.next=i,oc(f)):(i.next=p.next,p.next=i),f.interleaved=i,Bi(n,a)}function el(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var f=i.lanes;f&=n.pendingLanes,a|=f,i.lanes=a,Su(n,a)}}function bh(n,i){var a=n.updateQueue,f=n.alternate;if(f!==null&&(f=f.updateQueue,a===f)){var p=null,x=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};x===null?p=x=T:x=x.next=T,a=a.next}while(a!==null);x===null?p=x=i:x=x.next=i}else p=x=i;a={baseState:f.baseState,firstBaseUpdate:p,lastBaseUpdate:x,shared:f.shared,effects:f.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function tl(n,i,a,f){var p=n.updateQueue;dr=!1;var x=p.firstBaseUpdate,T=p.lastBaseUpdate,O=p.shared.pending;if(O!==null){p.shared.pending=null;var k=O,J=k.next;k.next=null,T===null?x=J:T.next=J,T=k;var de=n.alternate;de!==null&&(de=de.updateQueue,O=de.lastBaseUpdate,O!==T&&(O===null?de.firstBaseUpdate=J:O.next=J,de.lastBaseUpdate=k))}if(x!==null){var ge=p.baseState;T=0,de=J=k=null,O=x;do{var ce=O.lane,be=O.eventTime;if((f&ce)===ce){de!==null&&(de=de.next={eventTime:be,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var De=n,Oe=O;switch(ce=i,be=a,Oe.tag){case 1:if(De=Oe.payload,typeof De=="function"){ge=De.call(be,ge,ce);break e}ge=De;break e;case 3:De.flags=De.flags&-65537|128;case 0:if(De=Oe.payload,ce=typeof De=="function"?De.call(be,ge,ce):De,ce==null)break e;ge=j({},ge,ce);break e;case 2:dr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,ce=p.effects,ce===null?p.effects=[O]:ce.push(O))}else be={eventTime:be,lane:ce,tag:O.tag,payload:O.payload,callback:O.callback,next:null},de===null?(J=de=be,k=ge):de=de.next=be,T|=ce;if(O=O.next,O===null){if(O=p.shared.pending,O===null)break;ce=O,O=ce.next,ce.next=null,p.lastBaseUpdate=ce,p.shared.pending=null}}while(!0);if(de===null&&(k=ge),p.baseState=k,p.firstBaseUpdate=J,p.lastBaseUpdate=de,i=p.shared.interleaved,i!==null){p=i;do T|=p.lane,p=p.next;while(p!==i)}else x===null&&(p.shared.lanes=0);jr|=T,n.lanes=T,n.memoizedState=ge}}function Lh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var f=n[i],p=f.callback;if(p!==null){if(f.callback=null,f=a,typeof p!="function")throw Error(t(191,p));p.call(f)}}}var jo={},Ei=ur(jo),qo=ur(jo),Yo=ur(jo);function Wr(n){if(n===jo)throw Error(t(174));return n}function lc(n,i){switch(Nt(Yo,i),Nt(qo,n),Nt(Ei,jo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ne(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ne(i,n)}Ut(Ei),Nt(Ei,i)}function Ns(){Ut(Ei),Ut(qo),Ut(Yo)}function Ph(n){Wr(Yo.current);var i=Wr(Ei.current),a=Ne(i,n.type);i!==a&&(Nt(qo,n),Nt(Ei,a))}function uc(n){qo.current===n&&(Ut(Ei),Ut(qo))}var zt=ur(0);function nl(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var cc=[];function fc(){for(var n=0;n<cc.length;n++)cc[n]._workInProgressVersionPrimary=null;cc.length=0}var il=b.ReactCurrentDispatcher,dc=b.ReactCurrentBatchConfig,Xr=0,Ht=null,Jt=null,sn=null,rl=!1,Ko=!1,$o=0,jv=0;function _n(){throw Error(t(321))}function hc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ui(n[a],i[a]))return!1;return!0}function pc(n,i,a,f,p,x){if(Xr=x,Ht=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,il.current=n===null||n.memoizedState===null?$v:Zv,n=a(f,p),Ko){x=0;do{if(Ko=!1,$o=0,25<=x)throw Error(t(301));x+=1,sn=Jt=null,i.updateQueue=null,il.current=Qv,n=a(f,p)}while(Ko)}if(il.current=al,i=Jt!==null&&Jt.next!==null,Xr=0,sn=Jt=Ht=null,rl=!1,i)throw Error(t(300));return n}function mc(){var n=$o!==0;return $o=0,n}function Ti(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Ht.memoizedState=sn=n:sn=sn.next=n,sn}function ei(){if(Jt===null){var n=Ht.alternate;n=n!==null?n.memoizedState:null}else n=Jt.next;var i=sn===null?Ht.memoizedState:sn.next;if(i!==null)sn=i,Jt=n;else{if(n===null)throw Error(t(310));Jt=n,n={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},sn===null?Ht.memoizedState=sn=n:sn=sn.next=n}return sn}function Zo(n,i){return typeof i=="function"?i(n):i}function gc(n){var i=ei(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var f=Jt,p=f.baseQueue,x=a.pending;if(x!==null){if(p!==null){var T=p.next;p.next=x.next,x.next=T}f.baseQueue=p=x,a.pending=null}if(p!==null){x=p.next,f=f.baseState;var O=T=null,k=null,J=x;do{var de=J.lane;if((Xr&de)===de)k!==null&&(k=k.next={lane:0,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),f=J.hasEagerState?J.eagerState:n(f,J.action);else{var ge={lane:de,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null};k===null?(O=k=ge,T=f):k=k.next=ge,Ht.lanes|=de,jr|=de}J=J.next}while(J!==null&&J!==x);k===null?T=f:k.next=O,ui(f,i.memoizedState)||(Fn=!0),i.memoizedState=f,i.baseState=T,i.baseQueue=k,a.lastRenderedState=f}if(n=a.interleaved,n!==null){p=n;do x=p.lane,Ht.lanes|=x,jr|=x,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function _c(n){var i=ei(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var f=a.dispatch,p=a.pending,x=i.memoizedState;if(p!==null){a.pending=null;var T=p=p.next;do x=n(x,T.action),T=T.next;while(T!==p);ui(x,i.memoizedState)||(Fn=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),a.lastRenderedState=x}return[x,f]}function Ih(){}function Nh(n,i){var a=Ht,f=ei(),p=i(),x=!ui(f.memoizedState,p);if(x&&(f.memoizedState=p,Fn=!0),f=f.queue,vc(Oh.bind(null,a,f,n),[n]),f.getSnapshot!==i||x||sn!==null&&sn.memoizedState.tag&1){if(a.flags|=2048,Qo(9,Uh.bind(null,a,f,p,i),void 0,null),on===null)throw Error(t(349));(Xr&30)!==0||Dh(a,i,p)}return p}function Dh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Uh(n,i,a,f){i.value=a,i.getSnapshot=f,Fh(i)&&kh(n)}function Oh(n,i,a){return a(function(){Fh(i)&&kh(n)})}function Fh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ui(n,a)}catch{return!0}}function kh(n){var i=Bi(n,1);i!==null&&pi(i,n,1,-1)}function Bh(n){var i=Ti();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Zo,lastRenderedState:n},i.queue=n,n=n.dispatch=Kv.bind(null,Ht,n),[i.memoizedState,n]}function Qo(n,i,a,f){return n={tag:n,create:i,destroy:a,deps:f,next:null},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(f=a.next,a.next=n,n.next=f,i.lastEffect=n)),n}function zh(){return ei().memoizedState}function sl(n,i,a,f){var p=Ti();Ht.flags|=n,p.memoizedState=Qo(1|i,a,void 0,f===void 0?null:f)}function ol(n,i,a,f){var p=ei();f=f===void 0?null:f;var x=void 0;if(Jt!==null){var T=Jt.memoizedState;if(x=T.destroy,f!==null&&hc(f,T.deps)){p.memoizedState=Qo(i,a,x,f);return}}Ht.flags|=n,p.memoizedState=Qo(1|i,a,x,f)}function Hh(n,i){return sl(8390656,8,n,i)}function vc(n,i){return ol(2048,8,n,i)}function Vh(n,i){return ol(4,2,n,i)}function Gh(n,i){return ol(4,4,n,i)}function Wh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Xh(n,i,a){return a=a!=null?a.concat([n]):null,ol(4,4,Wh.bind(null,i,n),a)}function xc(){}function jh(n,i){var a=ei();i=i===void 0?null:i;var f=a.memoizedState;return f!==null&&i!==null&&hc(i,f[1])?f[0]:(a.memoizedState=[n,i],n)}function qh(n,i){var a=ei();i=i===void 0?null:i;var f=a.memoizedState;return f!==null&&i!==null&&hc(i,f[1])?f[0]:(n=n(),a.memoizedState=[n,i],n)}function Yh(n,i,a){return(Xr&21)===0?(n.baseState&&(n.baseState=!1,Fn=!0),n.memoizedState=a):(ui(a,i)||(a=Ca(),Ht.lanes|=a,jr|=a,n.baseState=!0),i)}function qv(n,i){var a=wt;wt=a!==0&&4>a?a:4,n(!0);var f=dc.transition;dc.transition={};try{n(!1),i()}finally{wt=a,dc.transition=f}}function Kh(){return ei().memoizedState}function Yv(n,i,a){var f=_r(n);if(a={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null},$h(n))Zh(i,a);else if(a=Rh(n,i,a,f),a!==null){var p=wn();pi(a,n,f,p),Qh(a,i,f)}}function Kv(n,i,a){var f=_r(n),p={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null};if($h(n))Zh(i,p);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var T=i.lastRenderedState,O=x(T,a);if(p.hasEagerState=!0,p.eagerState=O,ui(O,T)){var k=i.interleaved;k===null?(p.next=p,oc(i)):(p.next=k.next,k.next=p),i.interleaved=p;return}}catch{}finally{}a=Rh(n,i,p,f),a!==null&&(p=wn(),pi(a,n,f,p),Qh(a,i,f))}}function $h(n){var i=n.alternate;return n===Ht||i!==null&&i===Ht}function Zh(n,i){Ko=rl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Qh(n,i,a){if((a&4194240)!==0){var f=i.lanes;f&=n.pendingLanes,a|=f,i.lanes=a,Su(n,a)}}var al={readContext:Jn,useCallback:_n,useContext:_n,useEffect:_n,useImperativeHandle:_n,useInsertionEffect:_n,useLayoutEffect:_n,useMemo:_n,useReducer:_n,useRef:_n,useState:_n,useDebugValue:_n,useDeferredValue:_n,useTransition:_n,useMutableSource:_n,useSyncExternalStore:_n,useId:_n,unstable_isNewReconciler:!1},$v={readContext:Jn,useCallback:function(n,i){return Ti().memoizedState=[n,i===void 0?null:i],n},useContext:Jn,useEffect:Hh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,sl(4194308,4,Wh.bind(null,i,n),a)},useLayoutEffect:function(n,i){return sl(4194308,4,n,i)},useInsertionEffect:function(n,i){return sl(4,2,n,i)},useMemo:function(n,i){var a=Ti();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var f=Ti();return i=a!==void 0?a(i):i,f.memoizedState=f.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},f.queue=n,n=n.dispatch=Yv.bind(null,Ht,n),[f.memoizedState,n]},useRef:function(n){var i=Ti();return n={current:n},i.memoizedState=n},useState:Bh,useDebugValue:xc,useDeferredValue:function(n){return Ti().memoizedState=n},useTransition:function(){var n=Bh(!1),i=n[0];return n=qv.bind(null,n[1]),Ti().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var f=Ht,p=Ti();if(kt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),on===null)throw Error(t(349));(Xr&30)!==0||Dh(f,i,a)}p.memoizedState=a;var x={value:a,getSnapshot:i};return p.queue=x,Hh(Oh.bind(null,f,x,n),[n]),f.flags|=2048,Qo(9,Uh.bind(null,f,x,a,i),void 0,null),a},useId:function(){var n=Ti(),i=on.identifierPrefix;if(kt){var a=ki,f=Fi;a=(f&~(1<<32-Tn(f)-1)).toString(32)+a,i=":"+i+"R"+a,a=$o++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=jv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Zv={readContext:Jn,useCallback:jh,useContext:Jn,useEffect:vc,useImperativeHandle:Xh,useInsertionEffect:Vh,useLayoutEffect:Gh,useMemo:qh,useReducer:gc,useRef:zh,useState:function(){return gc(Zo)},useDebugValue:xc,useDeferredValue:function(n){var i=ei();return Yh(i,Jt.memoizedState,n)},useTransition:function(){var n=gc(Zo)[0],i=ei().memoizedState;return[n,i]},useMutableSource:Ih,useSyncExternalStore:Nh,useId:Kh,unstable_isNewReconciler:!1},Qv={readContext:Jn,useCallback:jh,useContext:Jn,useEffect:vc,useImperativeHandle:Xh,useInsertionEffect:Vh,useLayoutEffect:Gh,useMemo:qh,useReducer:_c,useRef:zh,useState:function(){return _c(Zo)},useDebugValue:xc,useDeferredValue:function(n){var i=ei();return Jt===null?i.memoizedState=n:Yh(i,Jt.memoizedState,n)},useTransition:function(){var n=_c(Zo)[0],i=ei().memoizedState;return[n,i]},useMutableSource:Ih,useSyncExternalStore:Nh,useId:Kh,unstable_isNewReconciler:!1};function fi(n,i){if(n&&n.defaultProps){i=j({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function yc(n,i,a,f){i=n.memoizedState,a=a(f,i),a=a==null?i:j({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var ll={isMounted:function(n){return(n=n._reactInternals)?Ni(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var f=wn(),p=_r(n),x=zi(f,p);x.payload=i,a!=null&&(x.callback=a),i=hr(n,x,p),i!==null&&(pi(i,n,p,f),el(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var f=wn(),p=_r(n),x=zi(f,p);x.tag=1,x.payload=i,a!=null&&(x.callback=a),i=hr(n,x,p),i!==null&&(pi(i,n,p,f),el(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=wn(),f=_r(n),p=zi(a,f);p.tag=2,i!=null&&(p.callback=i),i=hr(n,p,f),i!==null&&(pi(i,n,f,a),el(i,n,f))}};function Jh(n,i,a,f,p,x,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(f,x,T):i.prototype&&i.prototype.isPureReactComponent?!ko(a,f)||!ko(p,x):!0}function ep(n,i,a){var f=!1,p=cr,x=i.contextType;return typeof x=="object"&&x!==null?x=Jn(x):(p=On(i)?zr:gn.current,f=i.contextTypes,x=(f=f!=null)?ws(n,p):cr),i=new i(a,x),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ll,n.stateNode=i,i._reactInternals=n,f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=x),i}function tp(n,i,a,f){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,f),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,f),i.state!==n&&ll.enqueueReplaceState(i,i.state,null)}function Sc(n,i,a,f){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},ac(n);var x=i.contextType;typeof x=="object"&&x!==null?p.context=Jn(x):(x=On(i)?zr:gn.current,p.context=ws(n,x)),p.state=n.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(yc(n,i,x,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&ll.enqueueReplaceState(p,p.state,null),tl(n,a,p,f),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Ds(n,i){try{var a="",f=i;do a+=fe(f),f=f.return;while(f);var p=a}catch(x){p=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:i,stack:p,digest:null}}function Mc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Ec(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Jv=typeof WeakMap=="function"?WeakMap:Map;function np(n,i,a){a=zi(-1,a),a.tag=3,a.payload={element:null};var f=i.value;return a.callback=function(){ml||(ml=!0,kc=f),Ec(n,i)},a}function ip(n,i,a){a=zi(-1,a),a.tag=3;var f=n.type.getDerivedStateFromError;if(typeof f=="function"){var p=i.value;a.payload=function(){return f(p)},a.callback=function(){Ec(n,i)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(a.callback=function(){Ec(n,i),typeof f!="function"&&(mr===null?mr=new Set([this]):mr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function rp(n,i,a){var f=n.pingCache;if(f===null){f=n.pingCache=new Jv;var p=new Set;f.set(i,p)}else p=f.get(i),p===void 0&&(p=new Set,f.set(i,p));p.has(a)||(p.add(a),n=h0.bind(null,n,i,a),i.then(n,n))}function sp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function op(n,i,a,f,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=zi(-1,1),i.tag=2,hr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var e0=b.ReactCurrentOwner,Fn=!1;function An(n,i,a,f){i.child=n===null?wh(i,null,a,f):Ls(i,n.child,a,f)}function ap(n,i,a,f,p){a=a.render;var x=i.ref;return Is(i,p),f=pc(n,i,a,f,x,p),a=mc(),n!==null&&!Fn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Hi(n,i,p)):(kt&&a&&Zu(i),i.flags|=1,An(n,i,f,p),i.child)}function lp(n,i,a,f,p){if(n===null){var x=a.type;return typeof x=="function"&&!Xc(x)&&x.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=x,up(n,i,x,f,p)):(n=Sl(a.type,null,f,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(x=n.child,(n.lanes&p)===0){var T=x.memoizedProps;if(a=a.compare,a=a!==null?a:ko,a(T,f)&&n.ref===i.ref)return Hi(n,i,p)}return i.flags|=1,n=xr(x,f),n.ref=i.ref,n.return=i,i.child=n}function up(n,i,a,f,p){if(n!==null){var x=n.memoizedProps;if(ko(x,f)&&n.ref===i.ref)if(Fn=!1,i.pendingProps=f=x,(n.lanes&p)!==0)(n.flags&131072)!==0&&(Fn=!0);else return i.lanes=n.lanes,Hi(n,i,p)}return Tc(n,i,a,f,p)}function cp(n,i,a){var f=i.pendingProps,p=f.children,x=n!==null?n.memoizedState:null;if(f.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(Os,Xn),Xn|=a;else{if((a&1073741824)===0)return n=x!==null?x.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Nt(Os,Xn),Xn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=x!==null?x.baseLanes:a,Nt(Os,Xn),Xn|=f}else x!==null?(f=x.baseLanes|a,i.memoizedState=null):f=a,Nt(Os,Xn),Xn|=f;return An(n,i,p,a),i.child}function fp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Tc(n,i,a,f,p){var x=On(a)?zr:gn.current;return x=ws(i,x),Is(i,p),a=pc(n,i,a,f,x,p),f=mc(),n!==null&&!Fn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Hi(n,i,p)):(kt&&f&&Zu(i),i.flags|=1,An(n,i,a,p),i.child)}function dp(n,i,a,f,p){if(On(a)){var x=!0;ja(i)}else x=!1;if(Is(i,p),i.stateNode===null)cl(n,i),ep(i,a,f),Sc(i,a,f,p),f=!0;else if(n===null){var T=i.stateNode,O=i.memoizedProps;T.props=O;var k=T.context,J=a.contextType;typeof J=="object"&&J!==null?J=Jn(J):(J=On(a)?zr:gn.current,J=ws(i,J));var de=a.getDerivedStateFromProps,ge=typeof de=="function"||typeof T.getSnapshotBeforeUpdate=="function";ge||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==f||k!==J)&&tp(i,T,f,J),dr=!1;var ce=i.memoizedState;T.state=ce,tl(i,f,T,p),k=i.memoizedState,O!==f||ce!==k||Un.current||dr?(typeof de=="function"&&(yc(i,a,de,f),k=i.memoizedState),(O=dr||Jh(i,a,O,f,ce,k,J))?(ge||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=f,i.memoizedState=k),T.props=f,T.state=k,T.context=J,f=O):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),f=!1)}else{T=i.stateNode,Ch(n,i),O=i.memoizedProps,J=i.type===i.elementType?O:fi(i.type,O),T.props=J,ge=i.pendingProps,ce=T.context,k=a.contextType,typeof k=="object"&&k!==null?k=Jn(k):(k=On(a)?zr:gn.current,k=ws(i,k));var be=a.getDerivedStateFromProps;(de=typeof be=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==ge||ce!==k)&&tp(i,T,f,k),dr=!1,ce=i.memoizedState,T.state=ce,tl(i,f,T,p);var De=i.memoizedState;O!==ge||ce!==De||Un.current||dr?(typeof be=="function"&&(yc(i,a,be,f),De=i.memoizedState),(J=dr||Jh(i,a,J,f,ce,De,k)||!1)?(de||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(f,De,k),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(f,De,k)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&ce===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ce===n.memoizedState||(i.flags|=1024),i.memoizedProps=f,i.memoizedState=De),T.props=f,T.state=De,T.context=k,f=J):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&ce===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ce===n.memoizedState||(i.flags|=1024),f=!1)}return Ac(n,i,a,f,x,p)}function Ac(n,i,a,f,p,x){fp(n,i);var T=(i.flags&128)!==0;if(!f&&!T)return p&&_h(i,a,!1),Hi(n,i,x);f=i.stateNode,e0.current=i;var O=T&&typeof a.getDerivedStateFromError!="function"?null:f.render();return i.flags|=1,n!==null&&T?(i.child=Ls(i,n.child,null,x),i.child=Ls(i,null,O,x)):An(n,i,O,x),i.memoizedState=f.state,p&&_h(i,a,!0),i.child}function hp(n){var i=n.stateNode;i.pendingContext?mh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&mh(n,i.context,!1),lc(n,i.containerInfo)}function pp(n,i,a,f,p){return bs(),tc(p),i.flags|=256,An(n,i,a,f),i.child}var wc={dehydrated:null,treeContext:null,retryLane:0};function Rc(n){return{baseLanes:n,cachePool:null,transitions:null}}function mp(n,i,a){var f=i.pendingProps,p=zt.current,x=!1,T=(i.flags&128)!==0,O;if((O=T)||(O=n!==null&&n.memoizedState===null?!1:(p&2)!==0),O?(x=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Nt(zt,p&1),n===null)return ec(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=f.children,n=f.fallback,x?(f=i.mode,x=i.child,T={mode:"hidden",children:T},(f&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=T):x=Ml(T,f,0,null),n=$r(n,f,a,null),x.return=i,n.return=i,x.sibling=n,i.child=x,i.child.memoizedState=Rc(a),i.memoizedState=wc,n):Cc(i,T));if(p=n.memoizedState,p!==null&&(O=p.dehydrated,O!==null))return t0(n,i,T,f,O,p,a);if(x){x=f.fallback,T=i.mode,p=n.child,O=p.sibling;var k={mode:"hidden",children:f.children};return(T&1)===0&&i.child!==p?(f=i.child,f.childLanes=0,f.pendingProps=k,i.deletions=null):(f=xr(p,k),f.subtreeFlags=p.subtreeFlags&14680064),O!==null?x=xr(O,x):(x=$r(x,T,a,null),x.flags|=2),x.return=i,f.return=i,f.sibling=x,i.child=f,f=x,x=i.child,T=n.child.memoizedState,T=T===null?Rc(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},x.memoizedState=T,x.childLanes=n.childLanes&~a,i.memoizedState=wc,f}return x=n.child,n=x.sibling,f=xr(x,{mode:"visible",children:f.children}),(i.mode&1)===0&&(f.lanes=a),f.return=i,f.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=f,i.memoizedState=null,f}function Cc(n,i){return i=Ml({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function ul(n,i,a,f){return f!==null&&tc(f),Ls(i,n.child,null,a),n=Cc(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function t0(n,i,a,f,p,x,T){if(a)return i.flags&256?(i.flags&=-257,f=Mc(Error(t(422))),ul(n,i,T,f)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(x=f.fallback,p=i.mode,f=Ml({mode:"visible",children:f.children},p,0,null),x=$r(x,p,T,null),x.flags|=2,f.return=i,x.return=i,f.sibling=x,i.child=f,(i.mode&1)!==0&&Ls(i,n.child,null,T),i.child.memoizedState=Rc(T),i.memoizedState=wc,x);if((i.mode&1)===0)return ul(n,i,T,null);if(p.data==="$!"){if(f=p.nextSibling&&p.nextSibling.dataset,f)var O=f.dgst;return f=O,x=Error(t(419)),f=Mc(x,f,void 0),ul(n,i,T,f)}if(O=(T&n.childLanes)!==0,Fn||O){if(f=on,f!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(f.suspendedLanes|T))!==0?0:p,p!==0&&p!==x.retryLane&&(x.retryLane=p,Bi(n,p),pi(f,n,p,-1))}return Wc(),f=Mc(Error(t(421))),ul(n,i,T,f)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=p0.bind(null,n),p._reactRetry=i,null):(n=x.treeContext,Wn=lr(p.nextSibling),Gn=i,kt=!0,ci=null,n!==null&&(Zn[Qn++]=Fi,Zn[Qn++]=ki,Zn[Qn++]=Hr,Fi=n.id,ki=n.overflow,Hr=i),i=Cc(i,f.children),i.flags|=4096,i)}function gp(n,i,a){n.lanes|=i;var f=n.alternate;f!==null&&(f.lanes|=i),sc(n.return,i,a)}function bc(n,i,a,f,p){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:f,tail:a,tailMode:p}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=f,x.tail=a,x.tailMode=p)}function _p(n,i,a){var f=i.pendingProps,p=f.revealOrder,x=f.tail;if(An(n,i,f.children,a),f=zt.current,(f&2)!==0)f=f&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&gp(n,a,i);else if(n.tag===19)gp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}f&=1}if(Nt(zt,f),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&nl(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),bc(i,!1,p,a,x);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&nl(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}bc(i,!0,a,null,x);break;case"together":bc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function cl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Hi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),jr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=xr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=xr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function n0(n,i,a){switch(i.tag){case 3:hp(i),bs();break;case 5:Ph(i);break;case 1:On(i.type)&&ja(i);break;case 4:lc(i,i.stateNode.containerInfo);break;case 10:var f=i.type._context,p=i.memoizedProps.value;Nt(Qa,f._currentValue),f._currentValue=p;break;case 13:if(f=i.memoizedState,f!==null)return f.dehydrated!==null?(Nt(zt,zt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?mp(n,i,a):(Nt(zt,zt.current&1),n=Hi(n,i,a),n!==null?n.sibling:null);Nt(zt,zt.current&1);break;case 19:if(f=(a&i.childLanes)!==0,(n.flags&128)!==0){if(f)return _p(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Nt(zt,zt.current),f)break;return null;case 22:case 23:return i.lanes=0,cp(n,i,a)}return Hi(n,i,a)}var vp,Lc,xp,yp;vp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Lc=function(){},xp=function(n,i,a,f){var p=n.memoizedProps;if(p!==f){n=i.stateNode,Wr(Ei.current);var x=null;switch(a){case"input":p=Ge(n,p),f=Ge(n,f),x=[];break;case"select":p=j({},p,{value:void 0}),f=j({},f,{value:void 0}),x=[];break;case"textarea":p=_e(n,p),f=_e(n,f),x=[];break;default:typeof p.onClick!="function"&&typeof f.onClick=="function"&&(n.onclick=Ga)}tt(a,f);var T;a=null;for(J in p)if(!f.hasOwnProperty(J)&&p.hasOwnProperty(J)&&p[J]!=null)if(J==="style"){var O=p[J];for(T in O)O.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else J!=="dangerouslySetInnerHTML"&&J!=="children"&&J!=="suppressContentEditableWarning"&&J!=="suppressHydrationWarning"&&J!=="autoFocus"&&(s.hasOwnProperty(J)?x||(x=[]):(x=x||[]).push(J,null));for(J in f){var k=f[J];if(O=p!=null?p[J]:void 0,f.hasOwnProperty(J)&&k!==O&&(k!=null||O!=null))if(J==="style")if(O){for(T in O)!O.hasOwnProperty(T)||k&&k.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in k)k.hasOwnProperty(T)&&O[T]!==k[T]&&(a||(a={}),a[T]=k[T])}else a||(x||(x=[]),x.push(J,a)),a=k;else J==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,O=O?O.__html:void 0,k!=null&&O!==k&&(x=x||[]).push(J,k)):J==="children"?typeof k!="string"&&typeof k!="number"||(x=x||[]).push(J,""+k):J!=="suppressContentEditableWarning"&&J!=="suppressHydrationWarning"&&(s.hasOwnProperty(J)?(k!=null&&J==="onScroll"&&Dt("scroll",n),x||O===k||(x=[])):(x=x||[]).push(J,k))}a&&(x=x||[]).push("style",a);var J=x;(i.updateQueue=J)&&(i.flags|=4)}},yp=function(n,i,a,f){a!==f&&(i.flags|=4)};function Jo(n,i){if(!kt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var f=null;a!==null;)a.alternate!==null&&(f=a),a=a.sibling;f===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:f.sibling=null}}function vn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,f=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,f|=p.subtreeFlags&14680064,f|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,f|=p.subtreeFlags,f|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=f,n.childLanes=a,i}function i0(n,i,a){var f=i.pendingProps;switch(Qu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(i),null;case 1:return On(i.type)&&Xa(),vn(i),null;case 3:return f=i.stateNode,Ns(),Ut(Un),Ut(gn),fc(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(n===null||n.child===null)&&($a(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ci!==null&&(Hc(ci),ci=null))),Lc(n,i),vn(i),null;case 5:uc(i);var p=Wr(Yo.current);if(a=i.type,n!==null&&i.stateNode!=null)xp(n,i,a,f,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!f){if(i.stateNode===null)throw Error(t(166));return vn(i),null}if(n=Wr(Ei.current),$a(i)){f=i.stateNode,a=i.type;var x=i.memoizedProps;switch(f[Mi]=i,f[Go]=x,n=(i.mode&1)!==0,a){case"dialog":Dt("cancel",f),Dt("close",f);break;case"iframe":case"object":case"embed":Dt("load",f);break;case"video":case"audio":for(p=0;p<zo.length;p++)Dt(zo[p],f);break;case"source":Dt("error",f);break;case"img":case"image":case"link":Dt("error",f),Dt("load",f);break;case"details":Dt("toggle",f);break;case"input":et(f,x),Dt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!x.multiple},Dt("invalid",f);break;case"textarea":me(f,x),Dt("invalid",f)}tt(a,x),p=null;for(var T in x)if(x.hasOwnProperty(T)){var O=x[T];T==="children"?typeof O=="string"?f.textContent!==O&&(x.suppressHydrationWarning!==!0&&Va(f.textContent,O,n),p=["children",O]):typeof O=="number"&&f.textContent!==""+O&&(x.suppressHydrationWarning!==!0&&Va(f.textContent,O,n),p=["children",""+O]):s.hasOwnProperty(T)&&O!=null&&T==="onScroll"&&Dt("scroll",f)}switch(a){case"input":ct(f),it(f,x,!0);break;case"textarea":ct(f),ze(f);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(f.onclick=Ga)}f=p,i.updateQueue=f,f!==null&&(i.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=we(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof f.is=="string"?n=T.createElement(a,{is:f.is}):(n=T.createElement(a),a==="select"&&(T=n,f.multiple?T.multiple=!0:f.size&&(T.size=f.size))):n=T.createElementNS(n,a),n[Mi]=i,n[Go]=f,vp(n,i,!1,!1),i.stateNode=n;e:{switch(T=xt(a,f),a){case"dialog":Dt("cancel",n),Dt("close",n),p=f;break;case"iframe":case"object":case"embed":Dt("load",n),p=f;break;case"video":case"audio":for(p=0;p<zo.length;p++)Dt(zo[p],n);p=f;break;case"source":Dt("error",n),p=f;break;case"img":case"image":case"link":Dt("error",n),Dt("load",n),p=f;break;case"details":Dt("toggle",n),p=f;break;case"input":et(n,f),p=Ge(n,f),Dt("invalid",n);break;case"option":p=f;break;case"select":n._wrapperState={wasMultiple:!!f.multiple},p=j({},f,{value:void 0}),Dt("invalid",n);break;case"textarea":me(n,f),p=_e(n,f),Dt("invalid",n);break;default:p=f}tt(a,p),O=p;for(x in O)if(O.hasOwnProperty(x)){var k=O[x];x==="style"?Ve(n,k):x==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,k!=null&&rt(n,k)):x==="children"?typeof k=="string"?(a!=="textarea"||k!=="")&&he(n,k):typeof k=="number"&&he(n,""+k):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(s.hasOwnProperty(x)?k!=null&&x==="onScroll"&&Dt("scroll",n):k!=null&&w(n,x,k,T))}switch(a){case"input":ct(n),it(n,f,!1);break;case"textarea":ct(n),ze(n);break;case"option":f.value!=null&&n.setAttribute("value",""+Re(f.value));break;case"select":n.multiple=!!f.multiple,x=f.value,x!=null?Q(n,!!f.multiple,x,!1):f.defaultValue!=null&&Q(n,!!f.multiple,f.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=Ga)}switch(a){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return vn(i),null;case 6:if(n&&i.stateNode!=null)yp(n,i,n.memoizedProps,f);else{if(typeof f!="string"&&i.stateNode===null)throw Error(t(166));if(a=Wr(Yo.current),Wr(Ei.current),$a(i)){if(f=i.stateNode,a=i.memoizedProps,f[Mi]=i,(x=f.nodeValue!==a)&&(n=Gn,n!==null))switch(n.tag){case 3:Va(f.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Va(f.nodeValue,a,(n.mode&1)!==0)}x&&(i.flags|=4)}else f=(a.nodeType===9?a:a.ownerDocument).createTextNode(f),f[Mi]=i,i.stateNode=f}return vn(i),null;case 13:if(Ut(zt),f=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(kt&&Wn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Eh(),bs(),i.flags|=98560,x=!1;else if(x=$a(i),f!==null&&f.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=i.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Mi]=i}else bs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;vn(i),x=!1}else ci!==null&&(Hc(ci),ci=null),x=!0;if(!x)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(f=f!==null,f!==(n!==null&&n.memoizedState!==null)&&f&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(zt.current&1)!==0?en===0&&(en=3):Wc())),i.updateQueue!==null&&(i.flags|=4),vn(i),null);case 4:return Ns(),Lc(n,i),n===null&&Ho(i.stateNode.containerInfo),vn(i),null;case 10:return rc(i.type._context),vn(i),null;case 17:return On(i.type)&&Xa(),vn(i),null;case 19:if(Ut(zt),x=i.memoizedState,x===null)return vn(i),null;if(f=(i.flags&128)!==0,T=x.rendering,T===null)if(f)Jo(x,!1);else{if(en!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=nl(n),T!==null){for(i.flags|=128,Jo(x,!1),f=T.updateQueue,f!==null&&(i.updateQueue=f,i.flags|=4),i.subtreeFlags=0,f=a,a=i.child;a!==null;)x=a,n=f,x.flags&=14680066,T=x.alternate,T===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=T.childLanes,x.lanes=T.lanes,x.child=T.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=T.memoizedProps,x.memoizedState=T.memoizedState,x.updateQueue=T.updateQueue,x.type=T.type,n=T.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Nt(zt,zt.current&1|2),i.child}n=n.sibling}x.tail!==null&&Le()>Fs&&(i.flags|=128,f=!0,Jo(x,!1),i.lanes=4194304)}else{if(!f)if(n=nl(T),n!==null){if(i.flags|=128,f=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Jo(x,!0),x.tail===null&&x.tailMode==="hidden"&&!T.alternate&&!kt)return vn(i),null}else 2*Le()-x.renderingStartTime>Fs&&a!==1073741824&&(i.flags|=128,f=!0,Jo(x,!1),i.lanes=4194304);x.isBackwards?(T.sibling=i.child,i.child=T):(a=x.last,a!==null?a.sibling=T:i.child=T,x.last=T)}return x.tail!==null?(i=x.tail,x.rendering=i,x.tail=i.sibling,x.renderingStartTime=Le(),i.sibling=null,a=zt.current,Nt(zt,f?a&1|2:a&1),i):(vn(i),null);case 22:case 23:return Gc(),f=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==f&&(i.flags|=8192),f&&(i.mode&1)!==0?(Xn&1073741824)!==0&&(vn(i),i.subtreeFlags&6&&(i.flags|=8192)):vn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function r0(n,i){switch(Qu(i),i.tag){case 1:return On(i.type)&&Xa(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ns(),Ut(Un),Ut(gn),fc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return uc(i),null;case 13:if(Ut(zt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));bs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ut(zt),null;case 4:return Ns(),null;case 10:return rc(i.type._context),null;case 22:case 23:return Gc(),null;case 24:return null;default:return null}}var fl=!1,xn=!1,s0=typeof WeakSet=="function"?WeakSet:Set,Pe=null;function Us(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(f){Wt(n,i,f)}else a.current=null}function Pc(n,i,a){try{a()}catch(f){Wt(n,i,f)}}var Sp=!1;function o0(n,i){if(Gu=Pa,n=Jd(),Uu(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var f=a.getSelection&&a.getSelection();if(f&&f.rangeCount!==0){a=f.anchorNode;var p=f.anchorOffset,x=f.focusNode;f=f.focusOffset;try{a.nodeType,x.nodeType}catch{a=null;break e}var T=0,O=-1,k=-1,J=0,de=0,ge=n,ce=null;t:for(;;){for(var be;ge!==a||p!==0&&ge.nodeType!==3||(O=T+p),ge!==x||f!==0&&ge.nodeType!==3||(k=T+f),ge.nodeType===3&&(T+=ge.nodeValue.length),(be=ge.firstChild)!==null;)ce=ge,ge=be;for(;;){if(ge===n)break t;if(ce===a&&++J===p&&(O=T),ce===x&&++de===f&&(k=T),(be=ge.nextSibling)!==null)break;ge=ce,ce=ge.parentNode}ge=be}a=O===-1||k===-1?null:{start:O,end:k}}else a=null}a=a||{start:0,end:0}}else a=null;for(Wu={focusedElem:n,selectionRange:a},Pa=!1,Pe=i;Pe!==null;)if(i=Pe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Pe=n;else for(;Pe!==null;){i=Pe;try{var De=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(De!==null){var Oe=De.memoizedProps,qt=De.memoizedState,q=i.stateNode,H=q.getSnapshotBeforeUpdate(i.elementType===i.type?Oe:fi(i.type,Oe),qt);q.__reactInternalSnapshotBeforeUpdate=H}break;case 3:var $=i.stateNode.containerInfo;$.nodeType===1?$.textContent="":$.nodeType===9&&$.documentElement&&$.removeChild($.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(xe){Wt(i,i.return,xe)}if(n=i.sibling,n!==null){n.return=i.return,Pe=n;break}Pe=i.return}return De=Sp,Sp=!1,De}function ea(n,i,a){var f=i.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var p=f=f.next;do{if((p.tag&n)===n){var x=p.destroy;p.destroy=void 0,x!==void 0&&Pc(i,a,x)}p=p.next}while(p!==f)}}function dl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var f=a.create;a.destroy=f()}a=a.next}while(a!==i)}}function Ic(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Mp(n){var i=n.alternate;i!==null&&(n.alternate=null,Mp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Mi],delete i[Go],delete i[Yu],delete i[Vv],delete i[Gv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Ep(n){return n.tag===5||n.tag===3||n.tag===4}function Tp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Ep(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Nc(n,i,a){var f=n.tag;if(f===5||f===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Ga));else if(f!==4&&(n=n.child,n!==null))for(Nc(n,i,a),n=n.sibling;n!==null;)Nc(n,i,a),n=n.sibling}function Dc(n,i,a){var f=n.tag;if(f===5||f===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(f!==4&&(n=n.child,n!==null))for(Dc(n,i,a),n=n.sibling;n!==null;)Dc(n,i,a),n=n.sibling}var fn=null,di=!1;function pr(n,i,a){for(a=a.child;a!==null;)Ap(n,i,a),a=a.sibling}function Ap(n,i,a){if(_t&&typeof _t.onCommitFiberUnmount=="function")try{_t.onCommitFiberUnmount(Nn,a)}catch{}switch(a.tag){case 5:xn||Us(a,i);case 6:var f=fn,p=di;fn=null,pr(n,i,a),fn=f,di=p,fn!==null&&(di?(n=fn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):fn.removeChild(a.stateNode));break;case 18:fn!==null&&(di?(n=fn,a=a.stateNode,n.nodeType===8?qu(n.parentNode,a):n.nodeType===1&&qu(n,a),Io(n)):qu(fn,a.stateNode));break;case 4:f=fn,p=di,fn=a.stateNode.containerInfo,di=!0,pr(n,i,a),fn=f,di=p;break;case 0:case 11:case 14:case 15:if(!xn&&(f=a.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){p=f=f.next;do{var x=p,T=x.destroy;x=x.tag,T!==void 0&&((x&2)!==0||(x&4)!==0)&&Pc(a,i,T),p=p.next}while(p!==f)}pr(n,i,a);break;case 1:if(!xn&&(Us(a,i),f=a.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=a.memoizedProps,f.state=a.memoizedState,f.componentWillUnmount()}catch(O){Wt(a,i,O)}pr(n,i,a);break;case 21:pr(n,i,a);break;case 22:a.mode&1?(xn=(f=xn)||a.memoizedState!==null,pr(n,i,a),xn=f):pr(n,i,a);break;default:pr(n,i,a)}}function wp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new s0),i.forEach(function(f){var p=m0.bind(null,n,f);a.has(f)||(a.add(f),f.then(p,p))})}}function hi(n,i){var a=i.deletions;if(a!==null)for(var f=0;f<a.length;f++){var p=a[f];try{var x=n,T=i,O=T;e:for(;O!==null;){switch(O.tag){case 5:fn=O.stateNode,di=!1;break e;case 3:fn=O.stateNode.containerInfo,di=!0;break e;case 4:fn=O.stateNode.containerInfo,di=!0;break e}O=O.return}if(fn===null)throw Error(t(160));Ap(x,T,p),fn=null,di=!1;var k=p.alternate;k!==null&&(k.return=null),p.return=null}catch(J){Wt(p,i,J)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Rp(i,n),i=i.sibling}function Rp(n,i){var a=n.alternate,f=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(hi(i,n),Ai(n),f&4){try{ea(3,n,n.return),dl(3,n)}catch(Oe){Wt(n,n.return,Oe)}try{ea(5,n,n.return)}catch(Oe){Wt(n,n.return,Oe)}}break;case 1:hi(i,n),Ai(n),f&512&&a!==null&&Us(a,a.return);break;case 5:if(hi(i,n),Ai(n),f&512&&a!==null&&Us(a,a.return),n.flags&32){var p=n.stateNode;try{he(p,"")}catch(Oe){Wt(n,n.return,Oe)}}if(f&4&&(p=n.stateNode,p!=null)){var x=n.memoizedProps,T=a!==null?a.memoizedProps:x,O=n.type,k=n.updateQueue;if(n.updateQueue=null,k!==null)try{O==="input"&&x.type==="radio"&&x.name!=null&&Be(p,x),xt(O,T);var J=xt(O,x);for(T=0;T<k.length;T+=2){var de=k[T],ge=k[T+1];de==="style"?Ve(p,ge):de==="dangerouslySetInnerHTML"?rt(p,ge):de==="children"?he(p,ge):w(p,de,ge,J)}switch(O){case"input":bt(p,x);break;case"textarea":ve(p,x);break;case"select":var ce=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!x.multiple;var be=x.value;be!=null?Q(p,!!x.multiple,be,!1):ce!==!!x.multiple&&(x.defaultValue!=null?Q(p,!!x.multiple,x.defaultValue,!0):Q(p,!!x.multiple,x.multiple?[]:"",!1))}p[Go]=x}catch(Oe){Wt(n,n.return,Oe)}}break;case 6:if(hi(i,n),Ai(n),f&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,x=n.memoizedProps;try{p.nodeValue=x}catch(Oe){Wt(n,n.return,Oe)}}break;case 3:if(hi(i,n),Ai(n),f&4&&a!==null&&a.memoizedState.isDehydrated)try{Io(i.containerInfo)}catch(Oe){Wt(n,n.return,Oe)}break;case 4:hi(i,n),Ai(n);break;case 13:hi(i,n),Ai(n),p=n.child,p.flags&8192&&(x=p.memoizedState!==null,p.stateNode.isHidden=x,!x||p.alternate!==null&&p.alternate.memoizedState!==null||(Fc=Le())),f&4&&wp(n);break;case 22:if(de=a!==null&&a.memoizedState!==null,n.mode&1?(xn=(J=xn)||de,hi(i,n),xn=J):hi(i,n),Ai(n),f&8192){if(J=n.memoizedState!==null,(n.stateNode.isHidden=J)&&!de&&(n.mode&1)!==0)for(Pe=n,de=n.child;de!==null;){for(ge=Pe=de;Pe!==null;){switch(ce=Pe,be=ce.child,ce.tag){case 0:case 11:case 14:case 15:ea(4,ce,ce.return);break;case 1:Us(ce,ce.return);var De=ce.stateNode;if(typeof De.componentWillUnmount=="function"){f=ce,a=ce.return;try{i=f,De.props=i.memoizedProps,De.state=i.memoizedState,De.componentWillUnmount()}catch(Oe){Wt(f,a,Oe)}}break;case 5:Us(ce,ce.return);break;case 22:if(ce.memoizedState!==null){Lp(ge);continue}}be!==null?(be.return=ce,Pe=be):Lp(ge)}de=de.sibling}e:for(de=null,ge=n;;){if(ge.tag===5){if(de===null){de=ge;try{p=ge.stateNode,J?(x=p.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(O=ge.stateNode,k=ge.memoizedProps.style,T=k!=null&&k.hasOwnProperty("display")?k.display:null,O.style.display=Qe("display",T))}catch(Oe){Wt(n,n.return,Oe)}}}else if(ge.tag===6){if(de===null)try{ge.stateNode.nodeValue=J?"":ge.memoizedProps}catch(Oe){Wt(n,n.return,Oe)}}else if((ge.tag!==22&&ge.tag!==23||ge.memoizedState===null||ge===n)&&ge.child!==null){ge.child.return=ge,ge=ge.child;continue}if(ge===n)break e;for(;ge.sibling===null;){if(ge.return===null||ge.return===n)break e;de===ge&&(de=null),ge=ge.return}de===ge&&(de=null),ge.sibling.return=ge.return,ge=ge.sibling}}break;case 19:hi(i,n),Ai(n),f&4&&wp(n);break;case 21:break;default:hi(i,n),Ai(n)}}function Ai(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Ep(a)){var f=a;break e}a=a.return}throw Error(t(160))}switch(f.tag){case 5:var p=f.stateNode;f.flags&32&&(he(p,""),f.flags&=-33);var x=Tp(n);Dc(n,x,p);break;case 3:case 4:var T=f.stateNode.containerInfo,O=Tp(n);Nc(n,O,T);break;default:throw Error(t(161))}}catch(k){Wt(n,n.return,k)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function a0(n,i,a){Pe=n,Cp(n)}function Cp(n,i,a){for(var f=(n.mode&1)!==0;Pe!==null;){var p=Pe,x=p.child;if(p.tag===22&&f){var T=p.memoizedState!==null||fl;if(!T){var O=p.alternate,k=O!==null&&O.memoizedState!==null||xn;O=fl;var J=xn;if(fl=T,(xn=k)&&!J)for(Pe=p;Pe!==null;)T=Pe,k=T.child,T.tag===22&&T.memoizedState!==null?Pp(p):k!==null?(k.return=T,Pe=k):Pp(p);for(;x!==null;)Pe=x,Cp(x),x=x.sibling;Pe=p,fl=O,xn=J}bp(n)}else(p.subtreeFlags&8772)!==0&&x!==null?(x.return=p,Pe=x):bp(n)}}function bp(n){for(;Pe!==null;){var i=Pe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:xn||dl(5,i);break;case 1:var f=i.stateNode;if(i.flags&4&&!xn)if(a===null)f.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:fi(i.type,a.memoizedProps);f.componentDidUpdate(p,a.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var x=i.updateQueue;x!==null&&Lh(i,x,f);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Lh(i,T,a)}break;case 5:var O=i.stateNode;if(a===null&&i.flags&4){a=O;var k=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":k.autoFocus&&a.focus();break;case"img":k.src&&(a.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var J=i.alternate;if(J!==null){var de=J.memoizedState;if(de!==null){var ge=de.dehydrated;ge!==null&&Io(ge)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}xn||i.flags&512&&Ic(i)}catch(ce){Wt(i,i.return,ce)}}if(i===n){Pe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Pe=a;break}Pe=i.return}}function Lp(n){for(;Pe!==null;){var i=Pe;if(i===n){Pe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Pe=a;break}Pe=i.return}}function Pp(n){for(;Pe!==null;){var i=Pe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{dl(4,i)}catch(k){Wt(i,a,k)}break;case 1:var f=i.stateNode;if(typeof f.componentDidMount=="function"){var p=i.return;try{f.componentDidMount()}catch(k){Wt(i,p,k)}}var x=i.return;try{Ic(i)}catch(k){Wt(i,x,k)}break;case 5:var T=i.return;try{Ic(i)}catch(k){Wt(i,T,k)}}}catch(k){Wt(i,i.return,k)}if(i===n){Pe=null;break}var O=i.sibling;if(O!==null){O.return=i.return,Pe=O;break}Pe=i.return}}var l0=Math.ceil,hl=b.ReactCurrentDispatcher,Uc=b.ReactCurrentOwner,ti=b.ReactCurrentBatchConfig,yt=0,on=null,Kt=null,dn=0,Xn=0,Os=ur(0),en=0,ta=null,jr=0,pl=0,Oc=0,na=null,kn=null,Fc=0,Fs=1/0,Vi=null,ml=!1,kc=null,mr=null,gl=!1,gr=null,_l=0,ia=0,Bc=null,vl=-1,xl=0;function wn(){return(yt&6)!==0?Le():vl!==-1?vl:vl=Le()}function _r(n){return(n.mode&1)===0?1:(yt&2)!==0&&dn!==0?dn&-dn:Xv.transition!==null?(xl===0&&(xl=Ca()),xl):(n=wt,n!==0||(n=window.event,n=n===void 0?16:Nd(n.type)),n)}function pi(n,i,a,f){if(50<ia)throw ia=0,Bc=null,Error(t(185));Ro(n,a,f),((yt&2)===0||n!==on)&&(n===on&&((yt&2)===0&&(pl|=a),en===4&&vr(n,dn)),Bn(n,f),a===1&&yt===0&&(i.mode&1)===0&&(Fs=Le()+500,qa&&fr()))}function Bn(n,i){var a=n.callbackNode;Dn(n,i);var f=$n(n,n===on?dn:0);if(f===0)a!==null&&Ce(a),n.callbackNode=null,n.callbackPriority=0;else if(i=f&-f,n.callbackPriority!==i){if(a!=null&&Ce(a),i===1)n.tag===0?Wv(Np.bind(null,n)):vh(Np.bind(null,n)),zv(function(){(yt&6)===0&&fr()}),a=null;else{switch(Ad(f)){case 1:a=Je;break;case 4:a=nt;break;case 16:a=It;break;case 536870912:a=jt;break;default:a=It}a=Hp(a,Ip.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Ip(n,i){if(vl=-1,xl=0,(yt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(ks()&&n.callbackNode!==a)return null;var f=$n(n,n===on?dn:0);if(f===0)return null;if((f&30)!==0||(f&n.expiredLanes)!==0||i)i=yl(n,f);else{i=f;var p=yt;yt|=2;var x=Up();(on!==n||dn!==i)&&(Vi=null,Fs=Le()+500,Yr(n,i));do try{f0();break}catch(O){Dp(n,O)}while(!0);ic(),hl.current=x,yt=p,Kt!==null?i=0:(on=null,dn=0,i=en)}if(i!==0){if(i===2&&(p=kr(n),p!==0&&(f=p,i=zc(n,p))),i===1)throw a=ta,Yr(n,0),vr(n,f),Bn(n,Le()),a;if(i===6)vr(n,f);else{if(p=n.current.alternate,(f&30)===0&&!u0(p)&&(i=yl(n,f),i===2&&(x=kr(n),x!==0&&(f=x,i=zc(n,x))),i===1))throw a=ta,Yr(n,0),vr(n,f),Bn(n,Le()),a;switch(n.finishedWork=p,n.finishedLanes=f,i){case 0:case 1:throw Error(t(345));case 2:Kr(n,kn,Vi);break;case 3:if(vr(n,f),(f&130023424)===f&&(i=Fc+500-Le(),10<i)){if($n(n,0)!==0)break;if(p=n.suspendedLanes,(p&f)!==f){wn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=ju(Kr.bind(null,n,kn,Vi),i);break}Kr(n,kn,Vi);break;case 4:if(vr(n,f),(f&4194240)===f)break;for(i=n.eventTimes,p=-1;0<f;){var T=31-Tn(f);x=1<<T,T=i[T],T>p&&(p=T),f&=~x}if(f=p,f=Le()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*l0(f/1960))-f,10<f){n.timeoutHandle=ju(Kr.bind(null,n,kn,Vi),f);break}Kr(n,kn,Vi);break;case 5:Kr(n,kn,Vi);break;default:throw Error(t(329))}}}return Bn(n,Le()),n.callbackNode===a?Ip.bind(null,n):null}function zc(n,i){var a=na;return n.current.memoizedState.isDehydrated&&(Yr(n,i).flags|=256),n=yl(n,i),n!==2&&(i=kn,kn=a,i!==null&&Hc(i)),n}function Hc(n){kn===null?kn=n:kn.push.apply(kn,n)}function u0(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var f=0;f<a.length;f++){var p=a[f],x=p.getSnapshot;p=p.value;try{if(!ui(x(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function vr(n,i){for(i&=~Oc,i&=~pl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Tn(i),f=1<<a;n[a]=-1,i&=~f}}function Np(n){if((yt&6)!==0)throw Error(t(327));ks();var i=$n(n,0);if((i&1)===0)return Bn(n,Le()),null;var a=yl(n,i);if(n.tag!==0&&a===2){var f=kr(n);f!==0&&(i=f,a=zc(n,f))}if(a===1)throw a=ta,Yr(n,0),vr(n,i),Bn(n,Le()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Kr(n,kn,Vi),Bn(n,Le()),null}function Vc(n,i){var a=yt;yt|=1;try{return n(i)}finally{yt=a,yt===0&&(Fs=Le()+500,qa&&fr())}}function qr(n){gr!==null&&gr.tag===0&&(yt&6)===0&&ks();var i=yt;yt|=1;var a=ti.transition,f=wt;try{if(ti.transition=null,wt=1,n)return n()}finally{wt=f,ti.transition=a,yt=i,(yt&6)===0&&fr()}}function Gc(){Xn=Os.current,Ut(Os)}function Yr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Bv(a)),Kt!==null)for(a=Kt.return;a!==null;){var f=a;switch(Qu(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&Xa();break;case 3:Ns(),Ut(Un),Ut(gn),fc();break;case 5:uc(f);break;case 4:Ns();break;case 13:Ut(zt);break;case 19:Ut(zt);break;case 10:rc(f.type._context);break;case 22:case 23:Gc()}a=a.return}if(on=n,Kt=n=xr(n.current,null),dn=Xn=i,en=0,ta=null,Oc=pl=jr=0,kn=na=null,Gr!==null){for(i=0;i<Gr.length;i++)if(a=Gr[i],f=a.interleaved,f!==null){a.interleaved=null;var p=f.next,x=a.pending;if(x!==null){var T=x.next;x.next=p,f.next=T}a.pending=f}Gr=null}return n}function Dp(n,i){do{var a=Kt;try{if(ic(),il.current=al,rl){for(var f=Ht.memoizedState;f!==null;){var p=f.queue;p!==null&&(p.pending=null),f=f.next}rl=!1}if(Xr=0,sn=Jt=Ht=null,Ko=!1,$o=0,Uc.current=null,a===null||a.return===null){en=1,ta=i,Kt=null;break}e:{var x=n,T=a.return,O=a,k=i;if(i=dn,O.flags|=32768,k!==null&&typeof k=="object"&&typeof k.then=="function"){var J=k,de=O,ge=de.tag;if((de.mode&1)===0&&(ge===0||ge===11||ge===15)){var ce=de.alternate;ce?(de.updateQueue=ce.updateQueue,de.memoizedState=ce.memoizedState,de.lanes=ce.lanes):(de.updateQueue=null,de.memoizedState=null)}var be=sp(T);if(be!==null){be.flags&=-257,op(be,T,O,x,i),be.mode&1&&rp(x,J,i),i=be,k=J;var De=i.updateQueue;if(De===null){var Oe=new Set;Oe.add(k),i.updateQueue=Oe}else De.add(k);break e}else{if((i&1)===0){rp(x,J,i),Wc();break e}k=Error(t(426))}}else if(kt&&O.mode&1){var qt=sp(T);if(qt!==null){(qt.flags&65536)===0&&(qt.flags|=256),op(qt,T,O,x,i),tc(Ds(k,O));break e}}x=k=Ds(k,O),en!==4&&(en=2),na===null?na=[x]:na.push(x),x=T;do{switch(x.tag){case 3:x.flags|=65536,i&=-i,x.lanes|=i;var q=np(x,k,i);bh(x,q);break e;case 1:O=k;var H=x.type,$=x.stateNode;if((x.flags&128)===0&&(typeof H.getDerivedStateFromError=="function"||$!==null&&typeof $.componentDidCatch=="function"&&(mr===null||!mr.has($)))){x.flags|=65536,i&=-i,x.lanes|=i;var xe=ip(x,O,i);bh(x,xe);break e}}x=x.return}while(x!==null)}Fp(a)}catch(ke){i=ke,Kt===a&&a!==null&&(Kt=a=a.return);continue}break}while(!0)}function Up(){var n=hl.current;return hl.current=al,n===null?al:n}function Wc(){(en===0||en===3||en===2)&&(en=4),on===null||(jr&268435455)===0&&(pl&268435455)===0||vr(on,dn)}function yl(n,i){var a=yt;yt|=2;var f=Up();(on!==n||dn!==i)&&(Vi=null,Yr(n,i));do try{c0();break}catch(p){Dp(n,p)}while(!0);if(ic(),yt=a,hl.current=f,Kt!==null)throw Error(t(261));return on=null,dn=0,en}function c0(){for(;Kt!==null;)Op(Kt)}function f0(){for(;Kt!==null&&!He();)Op(Kt)}function Op(n){var i=zp(n.alternate,n,Xn);n.memoizedProps=n.pendingProps,i===null?Fp(n):Kt=i,Uc.current=null}function Fp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=i0(a,i,Xn),a!==null){Kt=a;return}}else{if(a=r0(a,i),a!==null){a.flags&=32767,Kt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{en=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=n}while(i!==null);en===0&&(en=5)}function Kr(n,i,a){var f=wt,p=ti.transition;try{ti.transition=null,wt=1,d0(n,i,a,f)}finally{ti.transition=p,wt=f}return null}function d0(n,i,a,f){do ks();while(gr!==null);if((yt&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=a.lanes|a.childLanes;if(j_(n,x),n===on&&(Kt=on=null,dn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||gl||(gl=!0,Hp(It,function(){return ks(),null})),x=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||x){x=ti.transition,ti.transition=null;var T=wt;wt=1;var O=yt;yt|=4,Uc.current=null,o0(n,a),Rp(a,n),Iv(Wu),Pa=!!Gu,Wu=Gu=null,n.current=a,a0(a),Ye(),yt=O,wt=T,ti.transition=x}else n.current=a;if(gl&&(gl=!1,gr=n,_l=p),x=n.pendingLanes,x===0&&(mr=null),at(a.stateNode),Bn(n,Le()),i!==null)for(f=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],f(p.value,{componentStack:p.stack,digest:p.digest});if(ml)throw ml=!1,n=kc,kc=null,n;return(_l&1)!==0&&n.tag!==0&&ks(),x=n.pendingLanes,(x&1)!==0?n===Bc?ia++:(ia=0,Bc=n):ia=0,fr(),null}function ks(){if(gr!==null){var n=Ad(_l),i=ti.transition,a=wt;try{if(ti.transition=null,wt=16>n?16:n,gr===null)var f=!1;else{if(n=gr,gr=null,_l=0,(yt&6)!==0)throw Error(t(331));var p=yt;for(yt|=4,Pe=n.current;Pe!==null;){var x=Pe,T=x.child;if((Pe.flags&16)!==0){var O=x.deletions;if(O!==null){for(var k=0;k<O.length;k++){var J=O[k];for(Pe=J;Pe!==null;){var de=Pe;switch(de.tag){case 0:case 11:case 15:ea(8,de,x)}var ge=de.child;if(ge!==null)ge.return=de,Pe=ge;else for(;Pe!==null;){de=Pe;var ce=de.sibling,be=de.return;if(Mp(de),de===J){Pe=null;break}if(ce!==null){ce.return=be,Pe=ce;break}Pe=be}}}var De=x.alternate;if(De!==null){var Oe=De.child;if(Oe!==null){De.child=null;do{var qt=Oe.sibling;Oe.sibling=null,Oe=qt}while(Oe!==null)}}Pe=x}}if((x.subtreeFlags&2064)!==0&&T!==null)T.return=x,Pe=T;else e:for(;Pe!==null;){if(x=Pe,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:ea(9,x,x.return)}var q=x.sibling;if(q!==null){q.return=x.return,Pe=q;break e}Pe=x.return}}var H=n.current;for(Pe=H;Pe!==null;){T=Pe;var $=T.child;if((T.subtreeFlags&2064)!==0&&$!==null)$.return=T,Pe=$;else e:for(T=H;Pe!==null;){if(O=Pe,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:dl(9,O)}}catch(ke){Wt(O,O.return,ke)}if(O===T){Pe=null;break e}var xe=O.sibling;if(xe!==null){xe.return=O.return,Pe=xe;break e}Pe=O.return}}if(yt=p,fr(),_t&&typeof _t.onPostCommitFiberRoot=="function")try{_t.onPostCommitFiberRoot(Nn,n)}catch{}f=!0}return f}finally{wt=a,ti.transition=i}}return!1}function kp(n,i,a){i=Ds(a,i),i=np(n,i,1),n=hr(n,i,1),i=wn(),n!==null&&(Ro(n,1,i),Bn(n,i))}function Wt(n,i,a){if(n.tag===3)kp(n,n,a);else for(;i!==null;){if(i.tag===3){kp(i,n,a);break}else if(i.tag===1){var f=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(mr===null||!mr.has(f))){n=Ds(a,n),n=ip(i,n,1),i=hr(i,n,1),n=wn(),i!==null&&(Ro(i,1,n),Bn(i,n));break}}i=i.return}}function h0(n,i,a){var f=n.pingCache;f!==null&&f.delete(i),i=wn(),n.pingedLanes|=n.suspendedLanes&a,on===n&&(dn&a)===a&&(en===4||en===3&&(dn&130023424)===dn&&500>Le()-Fc?Yr(n,0):Oc|=a),Bn(n,i)}function Bp(n,i){i===0&&((n.mode&1)===0?i=1:(i=tr,tr<<=1,(tr&130023424)===0&&(tr=4194304)));var a=wn();n=Bi(n,i),n!==null&&(Ro(n,i,a),Bn(n,a))}function p0(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Bp(n,a)}function m0(n,i){var a=0;switch(n.tag){case 13:var f=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:f=n.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(i),Bp(n,a)}var zp;zp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Un.current)Fn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Fn=!1,n0(n,i,a);Fn=(n.flags&131072)!==0}else Fn=!1,kt&&(i.flags&1048576)!==0&&xh(i,Ka,i.index);switch(i.lanes=0,i.tag){case 2:var f=i.type;cl(n,i),n=i.pendingProps;var p=ws(i,gn.current);Is(i,a),p=pc(null,i,f,n,p,a);var x=mc();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,On(f)?(x=!0,ja(i)):x=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,ac(i),p.updater=ll,i.stateNode=p,p._reactInternals=i,Sc(i,f,n,a),i=Ac(null,i,f,!0,x,a)):(i.tag=0,kt&&x&&Zu(i),An(null,i,p,a),i=i.child),i;case 16:f=i.elementType;e:{switch(cl(n,i),n=i.pendingProps,p=f._init,f=p(f._payload),i.type=f,p=i.tag=_0(f),n=fi(f,n),p){case 0:i=Tc(null,i,f,n,a);break e;case 1:i=dp(null,i,f,n,a);break e;case 11:i=ap(null,i,f,n,a);break e;case 14:i=lp(null,i,f,fi(f.type,n),a);break e}throw Error(t(306,f,""))}return i;case 0:return f=i.type,p=i.pendingProps,p=i.elementType===f?p:fi(f,p),Tc(n,i,f,p,a);case 1:return f=i.type,p=i.pendingProps,p=i.elementType===f?p:fi(f,p),dp(n,i,f,p,a);case 3:e:{if(hp(i),n===null)throw Error(t(387));f=i.pendingProps,x=i.memoizedState,p=x.element,Ch(n,i),tl(i,f,null,a);var T=i.memoizedState;if(f=T.element,x.isDehydrated)if(x={element:f,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){p=Ds(Error(t(423)),i),i=pp(n,i,f,a,p);break e}else if(f!==p){p=Ds(Error(t(424)),i),i=pp(n,i,f,a,p);break e}else for(Wn=lr(i.stateNode.containerInfo.firstChild),Gn=i,kt=!0,ci=null,a=wh(i,null,f,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(bs(),f===p){i=Hi(n,i,a);break e}An(n,i,f,a)}i=i.child}return i;case 5:return Ph(i),n===null&&ec(i),f=i.type,p=i.pendingProps,x=n!==null?n.memoizedProps:null,T=p.children,Xu(f,p)?T=null:x!==null&&Xu(f,x)&&(i.flags|=32),fp(n,i),An(n,i,T,a),i.child;case 6:return n===null&&ec(i),null;case 13:return mp(n,i,a);case 4:return lc(i,i.stateNode.containerInfo),f=i.pendingProps,n===null?i.child=Ls(i,null,f,a):An(n,i,f,a),i.child;case 11:return f=i.type,p=i.pendingProps,p=i.elementType===f?p:fi(f,p),ap(n,i,f,p,a);case 7:return An(n,i,i.pendingProps,a),i.child;case 8:return An(n,i,i.pendingProps.children,a),i.child;case 12:return An(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(f=i.type._context,p=i.pendingProps,x=i.memoizedProps,T=p.value,Nt(Qa,f._currentValue),f._currentValue=T,x!==null)if(ui(x.value,T)){if(x.children===p.children&&!Un.current){i=Hi(n,i,a);break e}}else for(x=i.child,x!==null&&(x.return=i);x!==null;){var O=x.dependencies;if(O!==null){T=x.child;for(var k=O.firstContext;k!==null;){if(k.context===f){if(x.tag===1){k=zi(-1,a&-a),k.tag=2;var J=x.updateQueue;if(J!==null){J=J.shared;var de=J.pending;de===null?k.next=k:(k.next=de.next,de.next=k),J.pending=k}}x.lanes|=a,k=x.alternate,k!==null&&(k.lanes|=a),sc(x.return,a,i),O.lanes|=a;break}k=k.next}}else if(x.tag===10)T=x.type===i.type?null:x.child;else if(x.tag===18){if(T=x.return,T===null)throw Error(t(341));T.lanes|=a,O=T.alternate,O!==null&&(O.lanes|=a),sc(T,a,i),T=x.sibling}else T=x.child;if(T!==null)T.return=x;else for(T=x;T!==null;){if(T===i){T=null;break}if(x=T.sibling,x!==null){x.return=T.return,T=x;break}T=T.return}x=T}An(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,f=i.pendingProps.children,Is(i,a),p=Jn(p),f=f(p),i.flags|=1,An(n,i,f,a),i.child;case 14:return f=i.type,p=fi(f,i.pendingProps),p=fi(f.type,p),lp(n,i,f,p,a);case 15:return up(n,i,i.type,i.pendingProps,a);case 17:return f=i.type,p=i.pendingProps,p=i.elementType===f?p:fi(f,p),cl(n,i),i.tag=1,On(f)?(n=!0,ja(i)):n=!1,Is(i,a),ep(i,f,p),Sc(i,f,p,a),Ac(null,i,f,!0,n,a);case 19:return _p(n,i,a);case 22:return cp(n,i,a)}throw Error(t(156,i.tag))};function Hp(n,i){return te(n,i)}function g0(n,i,a,f){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(n,i,a,f){return new g0(n,i,a,f)}function Xc(n){return n=n.prototype,!(!n||!n.isReactComponent)}function _0(n){if(typeof n=="function")return Xc(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ue)return 11;if(n===ne)return 14}return 2}function xr(n,i){var a=n.alternate;return a===null?(a=ni(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Sl(n,i,a,f,p,x){var T=2;if(f=n,typeof n=="function")Xc(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case U:return $r(a.children,p,x,i);case F:T=8,p|=8;break;case A:return n=ni(12,a,i,p|2),n.elementType=A,n.lanes=x,n;case pe:return n=ni(13,a,i,p),n.elementType=pe,n.lanes=x,n;case V:return n=ni(19,a,i,p),n.elementType=V,n.lanes=x,n;case le:return Ml(a,p,x,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case L:T=10;break e;case re:T=9;break e;case ue:T=11;break e;case ne:T=14;break e;case ae:T=16,f=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ni(T,a,i,p),i.elementType=n,i.type=f,i.lanes=x,i}function $r(n,i,a,f){return n=ni(7,n,f,i),n.lanes=a,n}function Ml(n,i,a,f){return n=ni(22,n,f,i),n.elementType=le,n.lanes=a,n.stateNode={isHidden:!1},n}function jc(n,i,a){return n=ni(6,n,null,i),n.lanes=a,n}function qc(n,i,a){return i=ni(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function v0(n,i,a,f,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gs(0),this.expirationTimes=gs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gs(0),this.identifierPrefix=f,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Yc(n,i,a,f,p,x,T,O,k){return n=new v0(n,i,a,O,k),i===1?(i=1,x===!0&&(i|=8)):i=0,x=ni(3,null,null,i),n.current=x,x.stateNode=n,x.memoizedState={element:f,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ac(x),n}function x0(n,i,a){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:f==null?null:""+f,children:n,containerInfo:i,implementation:a}}function Vp(n){if(!n)return cr;n=n._reactInternals;e:{if(Ni(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(On(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(On(a))return gh(n,a,i)}return i}function Gp(n,i,a,f,p,x,T,O,k){return n=Yc(a,f,!0,n,p,x,T,O,k),n.context=Vp(null),a=n.current,f=wn(),p=_r(a),x=zi(f,p),x.callback=i??null,hr(a,x,p),n.current.lanes=p,Ro(n,p,f),Bn(n,f),n}function El(n,i,a,f){var p=i.current,x=wn(),T=_r(p);return a=Vp(a),i.context===null?i.context=a:i.pendingContext=a,i=zi(x,T),i.payload={element:n},f=f===void 0?null:f,f!==null&&(i.callback=f),n=hr(p,i,T),n!==null&&(pi(n,p,T,x),el(n,p,T)),T}function Tl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Wp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Kc(n,i){Wp(n,i),(n=n.alternate)&&Wp(n,i)}function y0(){return null}var Xp=typeof reportError=="function"?reportError:function(n){console.error(n)};function $c(n){this._internalRoot=n}Al.prototype.render=$c.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));El(n,i,null,null)},Al.prototype.unmount=$c.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;qr(function(){El(null,n,null,null)}),i[Ui]=null}};function Al(n){this._internalRoot=n}Al.prototype.unstable_scheduleHydration=function(n){if(n){var i=Cd();n={blockedOn:null,target:n,priority:i};for(var a=0;a<sr.length&&i!==0&&i<sr[a].priority;a++);sr.splice(a,0,n),a===0&&Pd(n)}};function Zc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function wl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function jp(){}function S0(n,i,a,f,p){if(p){if(typeof f=="function"){var x=f;f=function(){var J=Tl(T);x.call(J)}}var T=Gp(i,f,n,0,null,!1,!1,"",jp);return n._reactRootContainer=T,n[Ui]=T.current,Ho(n.nodeType===8?n.parentNode:n),qr(),T}for(;p=n.lastChild;)n.removeChild(p);if(typeof f=="function"){var O=f;f=function(){var J=Tl(k);O.call(J)}}var k=Yc(n,0,!1,null,null,!1,!1,"",jp);return n._reactRootContainer=k,n[Ui]=k.current,Ho(n.nodeType===8?n.parentNode:n),qr(function(){El(i,k,a,f)}),k}function Rl(n,i,a,f,p){var x=a._reactRootContainer;if(x){var T=x;if(typeof p=="function"){var O=p;p=function(){var k=Tl(T);O.call(k)}}El(i,T,n,p)}else T=S0(a,i,n,p,f);return Tl(T)}wd=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=Gt(i.pendingLanes);a!==0&&(Su(i,a|1),Bn(i,Le()),(yt&6)===0&&(Fs=Le()+500,fr()))}break;case 13:qr(function(){var f=Bi(n,1);if(f!==null){var p=wn();pi(f,n,1,p)}}),Kc(n,1)}},Mu=function(n){if(n.tag===13){var i=Bi(n,134217728);if(i!==null){var a=wn();pi(i,n,134217728,a)}Kc(n,134217728)}},Rd=function(n){if(n.tag===13){var i=_r(n),a=Bi(n,i);if(a!==null){var f=wn();pi(a,n,i,f)}Kc(n,i)}},Cd=function(){return wt},bd=function(n,i){var a=wt;try{return wt=n,i()}finally{wt=a}},Se=function(n,i,a){switch(i){case"input":if(bt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var f=a[i];if(f!==n&&f.form===n.form){var p=Wa(f);if(!p)throw Error(t(90));ee(f),bt(f,p)}}}break;case"textarea":ve(n,a);break;case"select":i=a.value,i!=null&&Q(n,!!a.multiple,i,!1)}},Tt=Vc,At=qr;var M0={usingClientEntryPoint:!1,Events:[Wo,Ts,Wa,$e,Xe,Vc]},ra={findFiberByHostInstance:Br,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},E0={bundleType:ra.bundleType,version:ra.version,rendererPackageName:ra.rendererPackageName,rendererConfig:ra.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ie(n),n===null?null:n.stateNode},findFiberByHostInstance:ra.findFiberByHostInstance||y0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Cl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Cl.isDisabled&&Cl.supportsFiber)try{Nn=Cl.inject(E0),_t=Cl}catch{}}return zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=M0,zn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zc(i))throw Error(t(200));return x0(n,i,null,a)},zn.createRoot=function(n,i){if(!Zc(n))throw Error(t(299));var a=!1,f="",p=Xp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(f=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=Yc(n,1,!1,null,null,a,!1,f,p),n[Ui]=i.current,Ho(n.nodeType===8?n.parentNode:n),new $c(i)},zn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ie(i),n=n===null?null:n.stateNode,n},zn.flushSync=function(n){return qr(n)},zn.hydrate=function(n,i,a){if(!wl(i))throw Error(t(200));return Rl(null,n,i,!0,a)},zn.hydrateRoot=function(n,i,a){if(!Zc(n))throw Error(t(405));var f=a!=null&&a.hydratedSources||null,p=!1,x="",T=Xp;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(x=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Gp(i,null,n,1,a??null,p,!1,x,T),n[Ui]=i.current,Ho(n),f)for(n=0;n<f.length;n++)a=f[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new Al(i)},zn.render=function(n,i,a){if(!wl(i))throw Error(t(200));return Rl(null,n,i,!1,a)},zn.unmountComponentAtNode=function(n){if(!wl(n))throw Error(t(40));return n._reactRootContainer?(qr(function(){Rl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ui]=null})}),!0):!1},zn.unstable_batchedUpdates=Vc,zn.unstable_renderSubtreeIntoContainer=function(n,i,a,f){if(!wl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Rl(n,i,a,!1,f)},zn.version="18.3.1-next-f1338f8080-20240426",zn}var em;function P0(){if(em)return ef.exports;em=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),ef.exports=L0(),ef.exports}var tm;function I0(){if(tm)return bl;tm=1;var o=P0();return bl.createRoot=o.createRoot,bl.hydrateRoot=o.hydrateRoot,bl}var N0=I0(),Zr=id();const ss=[["The first bike","Dad let go and did not tell you.","#ff8a65"],["Popsicle stand","Blue tongue, sticky fingers, no regrets.","#4dd0e1"],["Couch fort","No grown-ups. Password required.","#ba68c8"],["Last school bell","Three months felt like forever.","#ffd54f"],["Mixtape","Side B, track one. You rewound it twice.","#f06292"],["Public pool","The high dive looked much higher from up there.","#64b5f6"],["First car","It smelled like crayons and old fries.","#ff7043"],["Gas station dinner","Midnight, two hot dogs, one best friend.","#aed581"],["Wrong turn","You found the lake by getting lost.","#4db6ac"],["County fair","You never did win the giant bear.","#e57373"],["Porch light","Someone always left it on.","#ffe082"],["Right now","One day you will miss this too.","#ce93d8"]],$g=[{name:"Scrap Happy",text:"Smash loot crates",goal:6,count:o=>o.crates.filter(e=>e.hit).length,xp:300},{name:"Keepsake Fiend",text:"Collect memories",goal:8,count:o=>o.got.length,xp:400},{name:"No Kid Left Behind",text:"Stop for hitchhikers",goal:3,count:o=>o.met.length,xp:500},{name:"Paint Swapper",text:"Barely miss oncoming cars",goal:4,count:o=>o.close,xp:350}],D0=[["Common","#d8d8d8","Bent Hubcap",50],["Rare","#5ab4ff","Glow Yo-Yo",120],["Epic","#c77dff","Moon Rock Soda",250],["Legendary","#ffb000","The Golden Cassette",600]],Zg=()=>Array.from({length:14},(o,e)=>({x:[2.8,-1,-3,1,0][e%5],z:-185-e*115})),rd=[{name:"Maya",z:-430,x:5.8,color:"#ff7aa2",line:"My bike chain snapped. Going my way?",choices:[["Hop in (she knows a shortcut: +12s)",{time:12},"Left at the water tower. Trust me."],["Fix her chain (-5s, gain a turbo)",{time:-5,turbo:1},"She slips you a can of rocket soda."]]},{name:"Grandpa Joe",z:-950,x:-5.8,color:"#7ec8a9",line:"Sit a minute, kid. What is your hurry?",choices:[["Listen to his story (-8s, keeps a memory)",{time:-8,memory:!0},"He drove this road in 1962."],["Take his thermos (+6s)",{time:6},"Cocoa. In July. Perfect."]]},{name:"Sam",z:-1420,x:5.8,color:"#ffd166",line:"Bet you cannot make it before dark.",choices:[["Take the bet (-10s, two turbos)",{time:-10,turbo:2},"Loser buys milkshakes."],["Just give a ride (+8s)",{time:8},"You sing badly together."]]}],Qg=()=>Array.from({length:16},(o,e)=>({x:[-2.5,2.5,0,-2.5,2.5][e*3%5],z:-220-e*105}));/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sd="160",U0=0,nm=1,O0=2,Jg=1,F0=2,Ki=3,Qi=0,Ln=1,Ri=2,Pr=0,oo=1,Hf=2,im=3,rm=4,k0=5,os=100,B0=101,z0=102,sm=103,om=104,H0=200,V0=201,G0=202,W0=203,Vf=204,Gf=205,X0=206,j0=207,q0=208,Y0=209,K0=210,$0=211,Z0=212,Q0=213,J0=214,ex=0,tx=1,nx=2,au=3,ix=4,rx=5,sx=6,ox=7,e_=0,ax=1,lx=2,Ir=0,ux=1,cx=2,fx=3,dx=4,hx=5,px=6,am="attached",mx="detached",t_=300,co=301,fo=302,Wf=303,Xf=304,pu=306,ho=1e3,oi=1001,lu=1002,un=1003,jf=1004,ru=1005,Hn=1006,n_=1007,hs=1008,Nr=1009,gx=1010,_x=1011,od=1012,i_=1013,Cr=1014,$i=1015,xa=1016,r_=1017,s_=1018,cs=1020,vx=1021,ai=1023,xx=1024,yx=1025,fs=1026,po=1027,o_=1028,a_=1029,Sx=1030,l_=1031,u_=1033,rf=33776,sf=33777,of=33778,af=33779,lm=35840,um=35841,cm=35842,fm=35843,c_=36196,dm=37492,hm=37496,pm=37808,mm=37809,gm=37810,_m=37811,vm=37812,xm=37813,ym=37814,Sm=37815,Mm=37816,Em=37817,Tm=37818,Am=37819,wm=37820,Rm=37821,lf=36492,Cm=36494,bm=36495,Mx=36283,Lm=36284,Pm=36285,Im=36286,ya=2300,mo=2301,uf=2302,Nm=2400,Dm=2401,Um=2402,Ex=2500,Tx=0,f_=1,qf=2,d_=3e3,ds=3001,Ax=3200,wx=3201,ad=0,Rx=1,li="",Xt="srgb",cn="srgb-linear",ld="display-p3",mu="display-p3-linear",uu="linear",Ot="srgb",cu="rec709",fu="p3",Bs=7680,Om=519,Cx=512,bx=513,Lx=514,h_=515,Px=516,Ix=517,Nx=518,Dx=519,Yf=35044,Fm="300 es",Kf=1035,Zi=2e3,du=2001;class yo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const l=s.indexOf(t);l!==-1&&s.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const s=r.slice(0);for(let l=0,u=s.length;l<u;l++)s[l].call(this,e);e.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let km=1234567;const pa=Math.PI/180,go=180/Math.PI;function xi(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(yn[o&255]+yn[o>>8&255]+yn[o>>16&255]+yn[o>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[r&255]+yn[r>>8&255]+yn[r>>16&255]+yn[r>>24&255]).toLowerCase()}function Mn(o,e,t){return Math.max(e,Math.min(t,o))}function ud(o,e){return(o%e+e)%e}function Ux(o,e,t,r,s){return r+(o-e)*(s-r)/(t-e)}function Ox(o,e,t){return o!==e?(t-o)/(e-o):0}function ma(o,e,t){return(1-t)*o+t*e}function Fx(o,e,t,r){return ma(o,e,1-Math.exp(-t*r))}function kx(o,e=1){return e-Math.abs(ud(o,e*2)-e)}function Bx(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function zx(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function Hx(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Vx(o,e){return o+Math.random()*(e-o)}function Gx(o){return o*(.5-Math.random())}function Wx(o){o!==void 0&&(km=o);let e=km+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xx(o){return o*pa}function jx(o){return o*go}function $f(o){return(o&o-1)===0&&o!==0}function qx(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function hu(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Yx(o,e,t,r,s){const l=Math.cos,u=Math.sin,c=l(t/2),d=u(t/2),h=l((e+r)/2),m=u((e+r)/2),g=l((e-r)/2),_=u((e-r)/2),S=l((r-e)/2),M=u((r-e)/2);switch(s){case"XYX":o.set(c*m,d*g,d*_,c*h);break;case"YZY":o.set(d*_,c*m,d*g,c*h);break;case"ZXZ":o.set(d*g,d*_,c*m,c*h);break;case"XZX":o.set(c*m,d*M,d*S,c*h);break;case"YXY":o.set(d*S,c*m,d*M,c*h);break;case"ZYZ":o.set(d*M,d*S,c*m,c*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ci(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ct(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Kx={DEG2RAD:pa,RAD2DEG:go,generateUUID:xi,clamp:Mn,euclideanModulo:ud,mapLinear:Ux,inverseLerp:Ox,lerp:ma,damp:Fx,pingpong:kx,smoothstep:Bx,smootherstep:zx,randInt:Hx,randFloat:Vx,randFloatSpread:Gx,seededRandom:Wx,degToRad:Xx,radToDeg:jx,isPowerOfTwo:$f,ceilPowerOfTwo:qx,floorPowerOfTwo:hu,setQuaternionFromProperEuler:Yx,normalize:Ct,denormalize:Ci};class mt{constructor(e=0,t=0){mt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,s=e.elements;return this.x=s[0]*t+s[3]*r+s[6],this.y=s[1]*t+s[4]*r+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Mn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),s=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*s+e.x,this.y=l*s+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(e,t,r,s,l,u,c,d,h){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,s,l,u,c,d,h)}set(e,t,r,s,l,u,c,d,h){const m=this.elements;return m[0]=e,m[1]=s,m[2]=c,m[3]=t,m[4]=l,m[5]=d,m[6]=r,m[7]=u,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,s=t.elements,l=this.elements,u=r[0],c=r[3],d=r[6],h=r[1],m=r[4],g=r[7],_=r[2],S=r[5],M=r[8],E=s[0],y=s[3],v=s[6],C=s[1],w=s[4],b=s[7],z=s[2],N=s[5],U=s[8];return l[0]=u*E+c*C+d*z,l[3]=u*y+c*w+d*N,l[6]=u*v+c*b+d*U,l[1]=h*E+m*C+g*z,l[4]=h*y+m*w+g*N,l[7]=h*v+m*b+g*U,l[2]=_*E+S*C+M*z,l[5]=_*y+S*w+M*N,l[8]=_*v+S*b+M*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],s=e[2],l=e[3],u=e[4],c=e[5],d=e[6],h=e[7],m=e[8];return t*u*m-t*c*h-r*l*m+r*c*d+s*l*h-s*u*d}invert(){const e=this.elements,t=e[0],r=e[1],s=e[2],l=e[3],u=e[4],c=e[5],d=e[6],h=e[7],m=e[8],g=m*u-c*h,_=c*d-m*l,S=h*l-u*d,M=t*g+r*_+s*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=g*E,e[1]=(s*h-m*r)*E,e[2]=(c*r-s*u)*E,e[3]=_*E,e[4]=(m*t-s*d)*E,e[5]=(s*l-c*t)*E,e[6]=S*E,e[7]=(r*d-h*t)*E,e[8]=(u*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,s,l,u,c){const d=Math.cos(l),h=Math.sin(l);return this.set(r*d,r*h,-r*(d*u+h*c)+u+e,-s*h,s*d,-s*(-h*u+d*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(cf.makeScale(e,t)),this}rotate(e){return this.premultiply(cf.makeRotation(-e)),this}translate(e,t){return this.premultiply(cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let s=0;s<9;s++)if(t[s]!==r[s])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const cf=new dt;function p_(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Sa(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function $x(){const o=Sa("canvas");return o.style.display="block",o}const Bm={};function ga(o){o in Bm||(Bm[o]=!0,console.warn(o))}const zm=new dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hm=new dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ll={[cn]:{transfer:uu,primaries:cu,toReference:o=>o,fromReference:o=>o},[Xt]:{transfer:Ot,primaries:cu,toReference:o=>o.convertSRGBToLinear(),fromReference:o=>o.convertLinearToSRGB()},[mu]:{transfer:uu,primaries:fu,toReference:o=>o.applyMatrix3(Hm),fromReference:o=>o.applyMatrix3(zm)},[ld]:{transfer:Ot,primaries:fu,toReference:o=>o.convertSRGBToLinear().applyMatrix3(Hm),fromReference:o=>o.applyMatrix3(zm).convertLinearToSRGB()}},Zx=new Set([cn,mu]),Et={enabled:!0,_workingColorSpace:cn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(o){if(!Zx.has(o))throw new Error(`Unsupported working color space, "${o}".`);this._workingColorSpace=o},convert:function(o,e,t){if(this.enabled===!1||e===t||!e||!t)return o;const r=Ll[e].toReference,s=Ll[t].fromReference;return s(r(o))},fromWorkingColorSpace:function(o,e){return this.convert(o,this._workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this._workingColorSpace)},getPrimaries:function(o){return Ll[o].primaries},getTransfer:function(o){return o===li?uu:Ll[o].transfer}};function ao(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ff(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let zs;class m_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=Sa("canvas")),zs.width=e.width,zs.height=e.height;const r=zs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sa("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const s=r.getImageData(0,0,e.width,e.height),l=s.data;for(let u=0;u<l.length;u++)l[u]=ao(l[u]/255)*255;return r.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ao(t[r]/255)*255):t[r]=ao(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qx=0;class g_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=xi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},s=this.data;if(s!==null){let l;if(Array.isArray(s)){l=[];for(let u=0,c=s.length;u<c;u++)s[u].isDataTexture?l.push(df(s[u].image)):l.push(df(s[u]))}else l=df(s);r.url=l}return t||(e.images[this.uuid]=r),r}}function df(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?m_.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jx=0;class pn extends yo{constructor(e=pn.DEFAULT_IMAGE,t=pn.DEFAULT_MAPPING,r=oi,s=oi,l=Hn,u=hs,c=ai,d=Nr,h=pn.DEFAULT_ANISOTROPY,m=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=xi(),this.name="",this.source=new g_(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=l,this.minFilter=u,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=d,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof m=="string"?this.colorSpace=m:(ga("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=m===ds?Xt:li),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==t_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ho:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case lu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ho:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case lu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ga("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Xt?ds:d_}set encoding(e){ga("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ds?Xt:li}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=t_;pn.DEFAULT_ANISOTROPY=1;class Lt{constructor(e=0,t=0,r=0,s=1){Lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,s){return this.x=e,this.y=t,this.z=r,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,s=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*s+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*s+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*s+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*s+u[15]*l,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,s,l;const d=e.elements,h=d[0],m=d[4],g=d[8],_=d[1],S=d[5],M=d[9],E=d[2],y=d[6],v=d[10];if(Math.abs(m-_)<.01&&Math.abs(g-E)<.01&&Math.abs(M-y)<.01){if(Math.abs(m+_)<.1&&Math.abs(g+E)<.1&&Math.abs(M+y)<.1&&Math.abs(h+S+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(h+1)/2,b=(S+1)/2,z=(v+1)/2,N=(m+_)/4,U=(g+E)/4,F=(M+y)/4;return w>b&&w>z?w<.01?(r=0,s=.707106781,l=.707106781):(r=Math.sqrt(w),s=N/r,l=U/r):b>z?b<.01?(r=.707106781,s=0,l=.707106781):(s=Math.sqrt(b),r=N/s,l=F/s):z<.01?(r=.707106781,s=.707106781,l=0):(l=Math.sqrt(z),r=U/l,s=F/l),this.set(r,s,l,t),this}let C=Math.sqrt((y-M)*(y-M)+(g-E)*(g-E)+(_-m)*(_-m));return Math.abs(C)<.001&&(C=1),this.x=(y-M)/C,this.y=(g-E)/C,this.z=(_-m)/C,this.w=Math.acos((h+S+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ey extends yo{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);const s={width:e,height:t,depth:1};r.encoding!==void 0&&(ga("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),r.colorSpace=r.encoding===ds?Xt:li),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},r),this.texture=new pn(s,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=r.generateMipmaps,this.texture.internalFormat=r.internalFormat,this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}setSize(e,t,r=1){(this.width!==e||this.height!==t||this.depth!==r)&&(this.width=e,this.height=t,this.depth=r,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=r,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new g_(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ps extends ey{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class __ extends pn{constructor(e=null,t=1,r=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ty extends pn{constructor(e=null,t=1,r=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ur{constructor(e=0,t=0,r=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=s}static slerpFlat(e,t,r,s,l,u,c){let d=r[s+0],h=r[s+1],m=r[s+2],g=r[s+3];const _=l[u+0],S=l[u+1],M=l[u+2],E=l[u+3];if(c===0){e[t+0]=d,e[t+1]=h,e[t+2]=m,e[t+3]=g;return}if(c===1){e[t+0]=_,e[t+1]=S,e[t+2]=M,e[t+3]=E;return}if(g!==E||d!==_||h!==S||m!==M){let y=1-c;const v=d*_+h*S+m*M+g*E,C=v>=0?1:-1,w=1-v*v;if(w>Number.EPSILON){const z=Math.sqrt(w),N=Math.atan2(z,v*C);y=Math.sin(y*N)/z,c=Math.sin(c*N)/z}const b=c*C;if(d=d*y+_*b,h=h*y+S*b,m=m*y+M*b,g=g*y+E*b,y===1-c){const z=1/Math.sqrt(d*d+h*h+m*m+g*g);d*=z,h*=z,m*=z,g*=z}}e[t]=d,e[t+1]=h,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,s,l,u){const c=r[s],d=r[s+1],h=r[s+2],m=r[s+3],g=l[u],_=l[u+1],S=l[u+2],M=l[u+3];return e[t]=c*M+m*g+d*S-h*_,e[t+1]=d*M+m*_+h*g-c*S,e[t+2]=h*M+m*S+c*_-d*g,e[t+3]=m*M-c*g-d*_-h*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,s){return this._x=e,this._y=t,this._z=r,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,s=e._y,l=e._z,u=e._order,c=Math.cos,d=Math.sin,h=c(r/2),m=c(s/2),g=c(l/2),_=d(r/2),S=d(s/2),M=d(l/2);switch(u){case"XYZ":this._x=_*m*g+h*S*M,this._y=h*S*g-_*m*M,this._z=h*m*M+_*S*g,this._w=h*m*g-_*S*M;break;case"YXZ":this._x=_*m*g+h*S*M,this._y=h*S*g-_*m*M,this._z=h*m*M-_*S*g,this._w=h*m*g+_*S*M;break;case"ZXY":this._x=_*m*g-h*S*M,this._y=h*S*g+_*m*M,this._z=h*m*M+_*S*g,this._w=h*m*g-_*S*M;break;case"ZYX":this._x=_*m*g-h*S*M,this._y=h*S*g+_*m*M,this._z=h*m*M-_*S*g,this._w=h*m*g+_*S*M;break;case"YZX":this._x=_*m*g+h*S*M,this._y=h*S*g+_*m*M,this._z=h*m*M-_*S*g,this._w=h*m*g-_*S*M;break;case"XZY":this._x=_*m*g-h*S*M,this._y=h*S*g-_*m*M,this._z=h*m*M+_*S*g,this._w=h*m*g+_*S*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,s=Math.sin(r);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],s=t[4],l=t[8],u=t[1],c=t[5],d=t[9],h=t[2],m=t[6],g=t[10],_=r+c+g;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(m-d)*S,this._y=(l-h)*S,this._z=(u-s)*S}else if(r>c&&r>g){const S=2*Math.sqrt(1+r-c-g);this._w=(m-d)/S,this._x=.25*S,this._y=(s+u)/S,this._z=(l+h)/S}else if(c>g){const S=2*Math.sqrt(1+c-r-g);this._w=(l-h)/S,this._x=(s+u)/S,this._y=.25*S,this._z=(d+m)/S}else{const S=2*Math.sqrt(1+g-r-c);this._w=(u-s)/S,this._x=(l+h)/S,this._y=(d+m)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const s=Math.min(1,t/r);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,s=e._y,l=e._z,u=e._w,c=t._x,d=t._y,h=t._z,m=t._w;return this._x=r*m+u*c+s*h-l*d,this._y=s*m+u*d+l*c-r*h,this._z=l*m+u*h+r*d-s*c,this._w=u*m-r*c-s*d-l*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,s=this._y,l=this._z,u=this._w;let c=u*e._w+r*e._x+s*e._y+l*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=u,this._x=r,this._y=s,this._z=l,this;const d=1-c*c;if(d<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*s+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const h=Math.sqrt(d),m=Math.atan2(h,c),g=Math.sin((1-t)*m)/h,_=Math.sin(t*m)/h;return this._w=u*g+this._w*_,this._x=r*g+this._x*_,this._y=s*g+this._y*_,this._z=l*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=Math.random(),t=Math.sqrt(1-e),r=Math.sqrt(e),s=2*Math.PI*Math.random(),l=2*Math.PI*Math.random();return this.set(t*Math.cos(s),r*Math.sin(l),r*Math.cos(l),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,r=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,s=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*s,this.y=l[1]*t+l[4]*r+l[7]*s,this.z=l[2]*t+l[5]*r+l[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,s=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*s+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*s+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*s+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*s+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,s=this.z,l=e.x,u=e.y,c=e.z,d=e.w,h=2*(u*s-c*r),m=2*(c*t-l*s),g=2*(l*r-u*t);return this.x=t+d*h+u*g-c*m,this.y=r+d*m+c*h-l*g,this.z=s+d*g+l*m-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,s=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*s,this.y=l[1]*t+l[5]*r+l[9]*s,this.z=l[2]*t+l[6]*r+l[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,s=e.y,l=e.z,u=t.x,c=t.y,d=t.z;return this.x=s*d-l*c,this.y=l*u-r*d,this.z=r*c-s*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return hf.copy(this).projectOnVector(e),this.sub(hf)}reflect(e){return this.sub(hf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Mn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,s=this.z-e.z;return t*t+r*r+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const s=Math.sin(t)*e;return this.x=s*Math.sin(r),this.y=Math.cos(t)*e,this.z=s*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,r=Math.sqrt(1-e**2);return this.x=r*Math.cos(t),this.y=r*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hf=new W,Vm=new Ur;class bi{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,c=l.count;u<c;u++)e.isMesh===!0?e.getVertexPosition(u,mi):mi.fromBufferAttribute(l,u),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Pl.copy(r.boundingBox)),Pl.applyMatrix4(e.matrixWorld),this.union(Pl)}const s=e.children;for(let l=0,u=s.length;l<u;l++)this.expandByObject(s[l],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),Il.subVectors(this.max,oa),Hs.subVectors(e.a,oa),Vs.subVectors(e.b,oa),Gs.subVectors(e.c,oa),Sr.subVectors(Vs,Hs),Mr.subVectors(Gs,Vs),Qr.subVectors(Hs,Gs);let t=[0,-Sr.z,Sr.y,0,-Mr.z,Mr.y,0,-Qr.z,Qr.y,Sr.z,0,-Sr.x,Mr.z,0,-Mr.x,Qr.z,0,-Qr.x,-Sr.y,Sr.x,0,-Mr.y,Mr.x,0,-Qr.y,Qr.x,0];return!pf(t,Hs,Vs,Gs,Il)||(t=[1,0,0,0,1,0,0,0,1],!pf(t,Hs,Vs,Gs,Il))?!1:(Nl.crossVectors(Sr,Mr),t=[Nl.x,Nl.y,Nl.z],pf(t,Hs,Vs,Gs,Il))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Gi=[new W,new W,new W,new W,new W,new W,new W,new W],mi=new W,Pl=new bi,Hs=new W,Vs=new W,Gs=new W,Sr=new W,Mr=new W,Qr=new W,oa=new W,Il=new W,Nl=new W,Jr=new W;function pf(o,e,t,r,s){for(let l=0,u=o.length-3;l<=u;l+=3){Jr.fromArray(o,l);const c=s.x*Math.abs(Jr.x)+s.y*Math.abs(Jr.y)+s.z*Math.abs(Jr.z),d=e.dot(Jr),h=t.dot(Jr),m=r.dot(Jr);if(Math.max(-Math.max(d,h,m),Math.min(d,h,m))>c)return!1}return!0}const ny=new bi,aa=new W,mf=new W;class Li{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):ny.setFromPoints(e).getCenter(r);let s=0;for(let l=0,u=e.length;l<u;l++)s=Math.max(s,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);const t=aa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),s=(r-this.radius)*.5;this.center.addScaledVector(aa,s/r),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(mf)),this.expandByPoint(aa.copy(e.center).sub(mf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wi=new W,gf=new W,Dl=new W,Er=new W,_f=new W,Ul=new W,vf=new W;class gu{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,r,s){gf.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(gf);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Dl),c=Er.dot(this.direction),d=-Er.dot(Dl),h=Er.lengthSq(),m=Math.abs(1-u*u);let g,_,S,M;if(m>0)if(g=u*d-c,_=u*c-d,M=l*m,g>=0)if(_>=-M)if(_<=M){const E=1/m;g*=E,_*=E,S=g*(g+u*_+2*c)+_*(u*g+_+2*d)+h}else _=l,g=Math.max(0,-(u*_+c)),S=-g*g+_*(_+2*d)+h;else _=-l,g=Math.max(0,-(u*_+c)),S=-g*g+_*(_+2*d)+h;else _<=-M?(g=Math.max(0,-(-u*l+c)),_=g>0?-l:Math.min(Math.max(-l,-d),l),S=-g*g+_*(_+2*d)+h):_<=M?(g=0,_=Math.min(Math.max(-l,-d),l),S=_*(_+2*d)+h):(g=Math.max(0,-(u*l+c)),_=g>0?l:Math.min(Math.max(-l,-d),l),S=-g*g+_*(_+2*d)+h);else _=u>0?-l:l,g=Math.max(0,-(u*_+c)),S=-g*g+_*(_+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(gf).addScaledVector(Dl,_),S}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);const r=Wi.dot(this.direction),s=Wi.dot(Wi)-r*r,l=e.radius*e.radius;if(s>l)return null;const u=Math.sqrt(l-s),c=r-u,d=r+u;return d<0?null:c<0?this.at(d,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,s,l,u,c,d;const h=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,_=this.origin;return h>=0?(r=(e.min.x-_.x)*h,s=(e.max.x-_.x)*h):(r=(e.max.x-_.x)*h,s=(e.min.x-_.x)*h),m>=0?(l=(e.min.y-_.y)*m,u=(e.max.y-_.y)*m):(l=(e.max.y-_.y)*m,u=(e.min.y-_.y)*m),r>u||l>s||((l>r||isNaN(r))&&(r=l),(u<s||isNaN(s))&&(s=u),g>=0?(c=(e.min.z-_.z)*g,d=(e.max.z-_.z)*g):(c=(e.max.z-_.z)*g,d=(e.min.z-_.z)*g),r>d||c>s)||((c>r||r!==r)&&(r=c),(d<s||s!==s)&&(s=d),s<0)?null:this.at(r>=0?r:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,r,s,l){_f.subVectors(t,e),Ul.subVectors(r,e),vf.crossVectors(_f,Ul);let u=this.direction.dot(vf),c;if(u>0){if(s)return null;c=1}else if(u<0)c=-1,u=-u;else return null;Er.subVectors(this.origin,e);const d=c*this.direction.dot(Ul.crossVectors(Er,Ul));if(d<0)return null;const h=c*this.direction.dot(_f.cross(Er));if(h<0||d+h>u)return null;const m=-c*Er.dot(vf);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,r,s,l,u,c,d,h,m,g,_,S,M,E,y){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,s,l,u,c,d,h,m,g,_,S,M,E,y)}set(e,t,r,s,l,u,c,d,h,m,g,_,S,M,E,y){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=s,v[1]=l,v[5]=u,v[9]=c,v[13]=d,v[2]=h,v[6]=m,v[10]=g,v[14]=_,v[3]=S,v[7]=M,v[11]=E,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),l=1/Ws.setFromMatrixColumn(e,1).length(),u=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=r[0]*s,t[1]=r[1]*s,t[2]=r[2]*s,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,s=e.y,l=e.z,u=Math.cos(r),c=Math.sin(r),d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const _=u*m,S=u*g,M=c*m,E=c*g;t[0]=d*m,t[4]=-d*g,t[8]=h,t[1]=S+M*h,t[5]=_-E*h,t[9]=-c*d,t[2]=E-_*h,t[6]=M+S*h,t[10]=u*d}else if(e.order==="YXZ"){const _=d*m,S=d*g,M=h*m,E=h*g;t[0]=_+E*c,t[4]=M*c-S,t[8]=u*h,t[1]=u*g,t[5]=u*m,t[9]=-c,t[2]=S*c-M,t[6]=E+_*c,t[10]=u*d}else if(e.order==="ZXY"){const _=d*m,S=d*g,M=h*m,E=h*g;t[0]=_-E*c,t[4]=-u*g,t[8]=M+S*c,t[1]=S+M*c,t[5]=u*m,t[9]=E-_*c,t[2]=-u*h,t[6]=c,t[10]=u*d}else if(e.order==="ZYX"){const _=u*m,S=u*g,M=c*m,E=c*g;t[0]=d*m,t[4]=M*h-S,t[8]=_*h+E,t[1]=d*g,t[5]=E*h+_,t[9]=S*h-M,t[2]=-h,t[6]=c*d,t[10]=u*d}else if(e.order==="YZX"){const _=u*d,S=u*h,M=c*d,E=c*h;t[0]=d*m,t[4]=E-_*g,t[8]=M*g+S,t[1]=g,t[5]=u*m,t[9]=-c*m,t[2]=-h*m,t[6]=S*g+M,t[10]=_-E*g}else if(e.order==="XZY"){const _=u*d,S=u*h,M=c*d,E=c*h;t[0]=d*m,t[4]=-g,t[8]=h*m,t[1]=_*g+E,t[5]=u*m,t[9]=S*g-M,t[2]=M*g-S,t[6]=c*m,t[10]=E*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iy,e,ry)}lookAt(e,t,r){const s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Tr.crossVectors(r,jn),Tr.lengthSq()===0&&(Math.abs(r.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Tr.crossVectors(r,jn)),Tr.normalize(),Ol.crossVectors(jn,Tr),s[0]=Tr.x,s[4]=Ol.x,s[8]=jn.x,s[1]=Tr.y,s[5]=Ol.y,s[9]=jn.y,s[2]=Tr.z,s[6]=Ol.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,s=t.elements,l=this.elements,u=r[0],c=r[4],d=r[8],h=r[12],m=r[1],g=r[5],_=r[9],S=r[13],M=r[2],E=r[6],y=r[10],v=r[14],C=r[3],w=r[7],b=r[11],z=r[15],N=s[0],U=s[4],F=s[8],A=s[12],L=s[1],re=s[5],ue=s[9],pe=s[13],V=s[2],ne=s[6],ae=s[10],le=s[14],X=s[3],Z=s[7],j=s[11],D=s[15];return l[0]=u*N+c*L+d*V+h*X,l[4]=u*U+c*re+d*ne+h*Z,l[8]=u*F+c*ue+d*ae+h*j,l[12]=u*A+c*pe+d*le+h*D,l[1]=m*N+g*L+_*V+S*X,l[5]=m*U+g*re+_*ne+S*Z,l[9]=m*F+g*ue+_*ae+S*j,l[13]=m*A+g*pe+_*le+S*D,l[2]=M*N+E*L+y*V+v*X,l[6]=M*U+E*re+y*ne+v*Z,l[10]=M*F+E*ue+y*ae+v*j,l[14]=M*A+E*pe+y*le+v*D,l[3]=C*N+w*L+b*V+z*X,l[7]=C*U+w*re+b*ne+z*Z,l[11]=C*F+w*ue+b*ae+z*j,l[15]=C*A+w*pe+b*le+z*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],s=e[8],l=e[12],u=e[1],c=e[5],d=e[9],h=e[13],m=e[2],g=e[6],_=e[10],S=e[14],M=e[3],E=e[7],y=e[11],v=e[15];return M*(+l*d*g-s*h*g-l*c*_+r*h*_+s*c*S-r*d*S)+E*(+t*d*S-t*h*_+l*u*_-s*u*S+s*h*m-l*d*m)+y*(+t*h*g-t*c*S-l*u*g+r*u*S+l*c*m-r*h*m)+v*(-s*c*m-t*d*g+t*c*_+s*u*g-r*u*_+r*d*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],s=e[2],l=e[3],u=e[4],c=e[5],d=e[6],h=e[7],m=e[8],g=e[9],_=e[10],S=e[11],M=e[12],E=e[13],y=e[14],v=e[15],C=g*y*h-E*_*h+E*d*S-c*y*S-g*d*v+c*_*v,w=M*_*h-m*y*h-M*d*S+u*y*S+m*d*v-u*_*v,b=m*E*h-M*g*h+M*c*S-u*E*S-m*c*v+u*g*v,z=M*g*d-m*E*d-M*c*_+u*E*_+m*c*y-u*g*y,N=t*C+r*w+s*b+l*z;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return e[0]=C*U,e[1]=(E*_*l-g*y*l-E*s*S+r*y*S+g*s*v-r*_*v)*U,e[2]=(c*y*l-E*d*l+E*s*h-r*y*h-c*s*v+r*d*v)*U,e[3]=(g*d*l-c*_*l-g*s*h+r*_*h+c*s*S-r*d*S)*U,e[4]=w*U,e[5]=(m*y*l-M*_*l+M*s*S-t*y*S-m*s*v+t*_*v)*U,e[6]=(M*d*l-u*y*l-M*s*h+t*y*h+u*s*v-t*d*v)*U,e[7]=(u*_*l-m*d*l+m*s*h-t*_*h-u*s*S+t*d*S)*U,e[8]=b*U,e[9]=(M*g*l-m*E*l-M*r*S+t*E*S+m*r*v-t*g*v)*U,e[10]=(u*E*l-M*c*l+M*r*h-t*E*h-u*r*v+t*c*v)*U,e[11]=(m*c*l-u*g*l-m*r*h+t*g*h+u*r*S-t*c*S)*U,e[12]=z*U,e[13]=(m*E*s-M*g*s+M*r*_-t*E*_-m*r*y+t*g*y)*U,e[14]=(M*c*s-u*E*s-M*r*d+t*E*d+u*r*y-t*c*y)*U,e[15]=(u*g*s-m*c*s+m*r*d-t*g*d-u*r*_+t*c*_)*U,this}scale(e){const t=this.elements,r=e.x,s=e.y,l=e.z;return t[0]*=r,t[4]*=s,t[8]*=l,t[1]*=r,t[5]*=s,t[9]*=l,t[2]*=r,t[6]*=s,t[10]*=l,t[3]*=r,t[7]*=s,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,s))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),s=Math.sin(t),l=1-r,u=e.x,c=e.y,d=e.z,h=l*u,m=l*c;return this.set(h*u+r,h*c-s*d,h*d+s*c,0,h*c+s*d,m*c+r,m*d-s*u,0,h*d-s*c,m*d+s*u,l*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,s,l,u){return this.set(1,r,l,0,e,1,u,0,t,s,1,0,0,0,0,1),this}compose(e,t,r){const s=this.elements,l=t._x,u=t._y,c=t._z,d=t._w,h=l+l,m=u+u,g=c+c,_=l*h,S=l*m,M=l*g,E=u*m,y=u*g,v=c*g,C=d*h,w=d*m,b=d*g,z=r.x,N=r.y,U=r.z;return s[0]=(1-(E+v))*z,s[1]=(S+b)*z,s[2]=(M-w)*z,s[3]=0,s[4]=(S-b)*N,s[5]=(1-(_+v))*N,s[6]=(y+C)*N,s[7]=0,s[8]=(M+w)*U,s[9]=(y-C)*U,s[10]=(1-(_+E))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,r){const s=this.elements;let l=Ws.set(s[0],s[1],s[2]).length();const u=Ws.set(s[4],s[5],s[6]).length(),c=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(l=-l),e.x=s[12],e.y=s[13],e.z=s[14],gi.copy(this);const h=1/l,m=1/u,g=1/c;return gi.elements[0]*=h,gi.elements[1]*=h,gi.elements[2]*=h,gi.elements[4]*=m,gi.elements[5]*=m,gi.elements[6]*=m,gi.elements[8]*=g,gi.elements[9]*=g,gi.elements[10]*=g,t.setFromRotationMatrix(gi),r.x=l,r.y=u,r.z=c,this}makePerspective(e,t,r,s,l,u,c=Zi){const d=this.elements,h=2*l/(t-e),m=2*l/(r-s),g=(t+e)/(t-e),_=(r+s)/(r-s);let S,M;if(c===Zi)S=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(c===du)S=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=h,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=m,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=S,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,r,s,l,u,c=Zi){const d=this.elements,h=1/(t-e),m=1/(r-s),g=1/(u-l),_=(t+e)*h,S=(r+s)*m;let M,E;if(c===Zi)M=(u+l)*g,E=-2*g;else if(c===du)M=l*g,E=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-_,d[1]=0,d[5]=2*m,d[9]=0,d[13]=-S,d[2]=0,d[6]=0,d[10]=E,d[14]=-M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let s=0;s<16;s++)if(t[s]!==r[s])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ws=new W,gi=new ht,iy=new W(0,0,0),ry=new W(1,1,1),Tr=new W,Ol=new W,jn=new W,Gm=new ht,Wm=new Ur;class _u{constructor(e=0,t=0,r=0,s=_u.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,s=this._order){return this._x=e,this._y=t,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const s=e.elements,l=s[0],u=s[4],c=s[8],d=s[1],h=s[5],m=s[9],g=s[2],_=s[6],S=s[10];switch(t){case"XYZ":this._y=Math.asin(Mn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-m,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(_,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(c,S),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-Mn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(Mn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(c,S));break;case"XZY":this._z=Math.asin(-Mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,h),this._y=Math.atan2(c,l)):(this._x=Math.atan2(-m,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Gm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wm.setFromEuler(this),this.setFromQuaternion(Wm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_u.DEFAULT_ORDER="XYZ";class v_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sy=0;const Xm=new W,Xs=new Ur,Xi=new ht,Fl=new W,la=new W,oy=new W,ay=new Ur,jm=new W(1,0,0),qm=new W(0,1,0),Ym=new W(0,0,1),ly={type:"added"},uy={type:"removed"};class Bt extends yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new W,t=new _u,r=new Ur,s=new W(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new dt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new v_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(jm,e)}rotateY(e){return this.rotateOnAxis(qm,e)}rotateZ(e){return this.rotateOnAxis(Ym,e)}translateOnAxis(e,t){return Xm.copy(e).applyQuaternion(this.quaternion),this.position.add(Xm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jm,e)}translateY(e){return this.translateOnAxis(qm,e)}translateZ(e){return this.translateOnAxis(Ym,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Fl.copy(e):Fl.set(e,t,r);const s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(la,Fl,this.up):Xi.lookAt(Fl,la,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Xi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ly)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uy)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,s=this.children.length;r<s;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const s=this.children;for(let l=0,u=s.length;l<u;l++)s[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,oy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,ay,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,s=t.length;r<s;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,s=t.length;r<s;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,s=t.length;r<s;r++){const l=t[r];(l.matrixWorldAutoUpdate===!0||e===!0)&&l.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const s=this.children;for(let l=0,u=s.length;l<u;l++){const c=s[l];c.matrixWorldAutoUpdate===!0&&c.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function l(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=l(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const d=c.shapes;if(Array.isArray(d))for(let h=0,m=d.length;h<m;h++){const g=d[h];l(e.shapes,g)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let d=0,h=this.material.length;d<h;d++)c.push(l(e.materials,this.material[d]));s.material=c}else s.material=l(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const d=this.animations[c];s.animations.push(l(e.animations,d))}}if(t){const c=u(e.geometries),d=u(e.materials),h=u(e.textures),m=u(e.images),g=u(e.shapes),_=u(e.skeletons),S=u(e.animations),M=u(e.nodes);c.length>0&&(r.geometries=c),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),m.length>0&&(r.images=m),g.length>0&&(r.shapes=g),_.length>0&&(r.skeletons=_),S.length>0&&(r.animations=S),M.length>0&&(r.nodes=M)}return r.object=s,r;function u(c){const d=[];for(const h in c){const m=c[h];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const s=e.children[r];this.add(s.clone())}return this}}Bt.DEFAULT_UP=new W(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new W,ji=new W,xf=new W,qi=new W,js=new W,qs=new W,Km=new W,yf=new W,Sf=new W,Mf=new W;let kl=!1;class vi{constructor(e=new W,t=new W,r=new W){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,s){s.subVectors(r,t),_i.subVectors(e,t),s.cross(_i);const l=s.lengthSq();return l>0?s.multiplyScalar(1/Math.sqrt(l)):s.set(0,0,0)}static getBarycoord(e,t,r,s,l){_i.subVectors(s,t),ji.subVectors(r,t),xf.subVectors(e,t);const u=_i.dot(_i),c=_i.dot(ji),d=_i.dot(xf),h=ji.dot(ji),m=ji.dot(xf),g=u*h-c*c;if(g===0)return l.set(0,0,0),null;const _=1/g,S=(h*d-c*m)*_,M=(u*m-c*d)*_;return l.set(1-S-M,M,S)}static containsPoint(e,t,r,s){return this.getBarycoord(e,t,r,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getUV(e,t,r,s,l,u,c,d){return kl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),kl=!0),this.getInterpolation(e,t,r,s,l,u,c,d)}static getInterpolation(e,t,r,s,l,u,c,d){return this.getBarycoord(e,t,r,s,qi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,qi.x),d.addScaledVector(u,qi.y),d.addScaledVector(c,qi.z),d)}static isFrontFacing(e,t,r,s){return _i.subVectors(r,t),ji.subVectors(e,t),_i.cross(ji).dot(s)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,s){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,r,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),_i.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,r,s,l){return kl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),kl=!0),vi.getInterpolation(e,this.a,this.b,this.c,t,r,s,l)}getInterpolation(e,t,r,s,l){return vi.getInterpolation(e,this.a,this.b,this.c,t,r,s,l)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,s=this.b,l=this.c;let u,c;js.subVectors(s,r),qs.subVectors(l,r),yf.subVectors(e,r);const d=js.dot(yf),h=qs.dot(yf);if(d<=0&&h<=0)return t.copy(r);Sf.subVectors(e,s);const m=js.dot(Sf),g=qs.dot(Sf);if(m>=0&&g<=m)return t.copy(s);const _=d*g-m*h;if(_<=0&&d>=0&&m<=0)return u=d/(d-m),t.copy(r).addScaledVector(js,u);Mf.subVectors(e,l);const S=js.dot(Mf),M=qs.dot(Mf);if(M>=0&&S<=M)return t.copy(l);const E=S*h-d*M;if(E<=0&&h>=0&&M<=0)return c=h/(h-M),t.copy(r).addScaledVector(qs,c);const y=m*M-S*g;if(y<=0&&g-m>=0&&S-M>=0)return Km.subVectors(l,s),c=(g-m)/(g-m+(S-M)),t.copy(s).addScaledVector(Km,c);const v=1/(y+E+_);return u=E*v,c=_*v,t.copy(r).addScaledVector(js,u).addScaledVector(qs,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const x_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function Ef(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class Ke{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,r,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=r,Et.toWorkingColorSpace(this,s),this}setHSL(e,t,r,s=Et.workingColorSpace){if(e=ud(e,1),t=Mn(t,0,1),r=Mn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Ef(u,l,e+1/3),this.g=Ef(u,l,e),this.b=Ef(u,l,e-1/3)}return Et.toWorkingColorSpace(this,s),this}setStyle(e,t=Xt){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=s[1],c=s[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=s[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const r=x_[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}copyLinearToSRGB(e){return this.r=ff(e.r),this.g=ff(e.g),this.b=ff(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Et.fromWorkingColorSpace(Sn.copy(this),e),Math.round(Mn(Sn.r*255,0,255))*65536+Math.round(Mn(Sn.g*255,0,255))*256+Math.round(Mn(Sn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(Sn.copy(this),t);const r=Sn.r,s=Sn.g,l=Sn.b,u=Math.max(r,s,l),c=Math.min(r,s,l);let d,h;const m=(c+u)/2;if(c===u)d=0,h=0;else{const g=u-c;switch(h=m<=.5?g/(u+c):g/(2-u-c),u){case r:d=(s-l)/g+(s<l?6:0);break;case s:d=(l-r)/g+2;break;case l:d=(r-s)/g+4;break}d/=6}return e.h=d,e.s=h,e.l=m,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Xt){Et.fromWorkingColorSpace(Sn.copy(this),e);const t=Sn.r,r=Sn.g,s=Sn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(s*255)})`}offsetHSL(e,t,r){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(Bl);const r=ma(Ar.h,Bl.h,t),s=ma(Ar.s,Bl.s,t),l=ma(Ar.l,Bl.l,t);return this.setHSL(r,s,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,s=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*s,this.g=l[1]*t+l[4]*r+l[7]*s,this.b=l[2]*t+l[5]*r+l[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Ke;Ke.NAMES=x_;let cy=0;class yi extends yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=oo,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vf,this.blendDst=Gf,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=au,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(r):s&&s.isVector3&&r&&r.isVector3?s.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(r.blending=this.blending),this.side!==Qi&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Vf&&(r.blendSrc=this.blendSrc),this.blendDst!==Gf&&(r.blendDst=this.blendDst),this.blendEquation!==os&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==au&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Om&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function s(l){const u=[];for(const c in l){const d=l[c];delete d.metadata,u.push(d)}return u}if(t){const l=s(e.textures),u=s(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const s=t.length;r=new Array(s);for(let l=0;l!==s;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class br extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=e_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new W,zl=new mt;class Pn{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Yf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let s=0,l=this.itemSize;s<l;s++)this.array[e+s]=t.array[r+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Ci(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ct(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),r=Ct(r,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=s,this}setXYZW(e,t,r,s,l){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),r=Ct(r,this.array),s=Ct(s,this.array),l=Ct(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=s,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yf&&(e.usage=this.usage),e}}class y_ extends Pn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class S_ extends Pn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class In extends Pn{constructor(e,t,r){super(new Float32Array(e),t,r)}}let fy=0;const ii=new ht,Tf=new Bt,Ys=new W,qn=new bi,ua=new bi,ln=new W;class Kn extends yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(p_(e)?S_:y_)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new dt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,r){return ii.makeTranslation(e,t,r),this.applyMatrix4(ii),this}scale(e,t,r){return ii.makeScale(e,t,r),this.applyMatrix4(ii),this}lookAt(e){return Tf.lookAt(e),Tf.updateMatrix(),this.applyMatrix4(Tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const t=[];for(let r=0,s=e.length;r<s;r++){const l=e[r];t.push(l.x,l.y,l.z||0)}return this.setAttribute("position",new In(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const l=t[r];qn.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new W,1/0);return}if(e){const r=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const c=t[l];ua.setFromBufferAttribute(c),this.morphTargetsRelative?(ln.addVectors(qn.min,ua.min),qn.expandByPoint(ln),ln.addVectors(qn.max,ua.max),qn.expandByPoint(ln)):(qn.expandByPoint(ua.min),qn.expandByPoint(ua.max))}qn.getCenter(r);let s=0;for(let l=0,u=e.count;l<u;l++)ln.fromBufferAttribute(e,l),s=Math.max(s,r.distanceToSquared(ln));if(t)for(let l=0,u=t.length;l<u;l++){const c=t[l],d=this.morphTargetsRelative;for(let h=0,m=c.count;h<m;h++)ln.fromBufferAttribute(c,h),d&&(Ys.fromBufferAttribute(e,h),ln.add(Ys)),s=Math.max(s,r.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=e.array,s=t.position.array,l=t.normal.array,u=t.uv.array,c=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pn(new Float32Array(4*c),4));const d=this.getAttribute("tangent").array,h=[],m=[];for(let L=0;L<c;L++)h[L]=new W,m[L]=new W;const g=new W,_=new W,S=new W,M=new mt,E=new mt,y=new mt,v=new W,C=new W;function w(L,re,ue){g.fromArray(s,L*3),_.fromArray(s,re*3),S.fromArray(s,ue*3),M.fromArray(u,L*2),E.fromArray(u,re*2),y.fromArray(u,ue*2),_.sub(g),S.sub(g),E.sub(M),y.sub(M);const pe=1/(E.x*y.y-y.x*E.y);isFinite(pe)&&(v.copy(_).multiplyScalar(y.y).addScaledVector(S,-E.y).multiplyScalar(pe),C.copy(S).multiplyScalar(E.x).addScaledVector(_,-y.x).multiplyScalar(pe),h[L].add(v),h[re].add(v),h[ue].add(v),m[L].add(C),m[re].add(C),m[ue].add(C))}let b=this.groups;b.length===0&&(b=[{start:0,count:r.length}]);for(let L=0,re=b.length;L<re;++L){const ue=b[L],pe=ue.start,V=ue.count;for(let ne=pe,ae=pe+V;ne<ae;ne+=3)w(r[ne+0],r[ne+1],r[ne+2])}const z=new W,N=new W,U=new W,F=new W;function A(L){U.fromArray(l,L*3),F.copy(U);const re=h[L];z.copy(re),z.sub(U.multiplyScalar(U.dot(re))).normalize(),N.crossVectors(F,re);const pe=N.dot(m[L])<0?-1:1;d[L*4]=z.x,d[L*4+1]=z.y,d[L*4+2]=z.z,d[L*4+3]=pe}for(let L=0,re=b.length;L<re;++L){const ue=b[L],pe=ue.start,V=ue.count;for(let ne=pe,ae=pe+V;ne<ae;ne+=3)A(r[ne+0]),A(r[ne+1]),A(r[ne+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let _=0,S=r.count;_<S;_++)r.setXYZ(_,0,0,0);const s=new W,l=new W,u=new W,c=new W,d=new W,h=new W,m=new W,g=new W;if(e)for(let _=0,S=e.count;_<S;_+=3){const M=e.getX(_+0),E=e.getX(_+1),y=e.getX(_+2);s.fromBufferAttribute(t,M),l.fromBufferAttribute(t,E),u.fromBufferAttribute(t,y),m.subVectors(u,l),g.subVectors(s,l),m.cross(g),c.fromBufferAttribute(r,M),d.fromBufferAttribute(r,E),h.fromBufferAttribute(r,y),c.add(m),d.add(m),h.add(m),r.setXYZ(M,c.x,c.y,c.z),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(y,h.x,h.y,h.z)}else for(let _=0,S=t.count;_<S;_+=3)s.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),u.fromBufferAttribute(t,_+2),m.subVectors(u,l),g.subVectors(s,l),m.cross(g),r.setXYZ(_+0,m.x,m.y,m.z),r.setXYZ(_+1,m.x,m.y,m.z),r.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(c,d){const h=c.array,m=c.itemSize,g=c.normalized,_=new h.constructor(d.length*m);let S=0,M=0;for(let E=0,y=d.length;E<y;E++){c.isInterleavedBufferAttribute?S=d[E]*c.data.stride+c.offset:S=d[E]*m;for(let v=0;v<m;v++)_[M++]=h[S++]}return new Pn(_,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kn,r=this.index.array,s=this.attributes;for(const c in s){const d=s[c],h=e(d,r);t.setAttribute(c,h)}const l=this.morphAttributes;for(const c in l){const d=[],h=l[c];for(let m=0,g=h.length;m<g;m++){const _=h[m],S=e(_,r);d.push(S)}t.morphAttributes[c]=d}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let c=0,d=u.length;c<d;c++){const h=u[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const h=r[d];e.data.attributes[d]=h.toJSON(e.data)}const s={};let l=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],m=[];for(let g=0,_=h.length;g<_;g++){const S=h[g];m.push(S.toJSON(e.data))}m.length>0&&(s[d]=m,l=!0)}l&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const s=e.attributes;for(const h in s){const m=s[h];this.setAttribute(h,m.clone(t))}const l=e.morphAttributes;for(const h in l){const m=[],g=l[h];for(let _=0,S=g.length;_<S;_++)m.push(g[_].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,m=u.length;h<m;h++){const g=u[h];this.addGroup(g.start,g.count,g.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $m=new ht,es=new gu,Hl=new Li,Zm=new W,Ks=new W,$s=new W,Zs=new W,Af=new W,Vl=new W,Gl=new mt,Wl=new mt,Xl=new mt,Qm=new W,Jm=new W,eg=new W,jl=new W,ql=new W;class hn extends Bt{constructor(e=new Kn,t=new br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const s=t[r[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=s.length;l<u;l++){const c=s[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=l}}}}getVertexPosition(e,t){const r=this.geometry,s=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(s,e);const c=this.morphTargetInfluences;if(l&&c){Vl.set(0,0,0);for(let d=0,h=l.length;d<h;d++){const m=c[d],g=l[d];m!==0&&(Af.fromBufferAttribute(g,e),u?Vl.addScaledVector(Af,m):Vl.addScaledVector(Af.sub(t),m))}t.add(Vl)}return t}raycast(e,t){const r=this.geometry,s=this.material,l=this.matrixWorld;s!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Hl.copy(r.boundingSphere),Hl.applyMatrix4(l),es.copy(e.ray).recast(e.near),!(Hl.containsPoint(es.origin)===!1&&(es.intersectSphere(Hl,Zm)===null||es.origin.distanceToSquared(Zm)>(e.far-e.near)**2))&&($m.copy(l).invert(),es.copy(e.ray).applyMatrix4($m),!(r.boundingBox!==null&&es.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,r){let s;const l=this.geometry,u=this.material,c=l.index,d=l.attributes.position,h=l.attributes.uv,m=l.attributes.uv1,g=l.attributes.normal,_=l.groups,S=l.drawRange;if(c!==null)if(Array.isArray(u))for(let M=0,E=_.length;M<E;M++){const y=_[M],v=u[y.materialIndex],C=Math.max(y.start,S.start),w=Math.min(c.count,Math.min(y.start+y.count,S.start+S.count));for(let b=C,z=w;b<z;b+=3){const N=c.getX(b),U=c.getX(b+1),F=c.getX(b+2);s=Yl(this,v,e,r,h,m,g,N,U,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{const M=Math.max(0,S.start),E=Math.min(c.count,S.start+S.count);for(let y=M,v=E;y<v;y+=3){const C=c.getX(y),w=c.getX(y+1),b=c.getX(y+2);s=Yl(this,u,e,r,h,m,g,C,w,b),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(u))for(let M=0,E=_.length;M<E;M++){const y=_[M],v=u[y.materialIndex],C=Math.max(y.start,S.start),w=Math.min(d.count,Math.min(y.start+y.count,S.start+S.count));for(let b=C,z=w;b<z;b+=3){const N=b,U=b+1,F=b+2;s=Yl(this,v,e,r,h,m,g,N,U,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{const M=Math.max(0,S.start),E=Math.min(d.count,S.start+S.count);for(let y=M,v=E;y<v;y+=3){const C=y,w=y+1,b=y+2;s=Yl(this,u,e,r,h,m,g,C,w,b),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}}function dy(o,e,t,r,s,l,u,c){let d;if(e.side===Ln?d=r.intersectTriangle(u,l,s,!0,c):d=r.intersectTriangle(s,l,u,e.side===Qi,c),d===null)return null;ql.copy(c),ql.applyMatrix4(o.matrixWorld);const h=t.ray.origin.distanceTo(ql);return h<t.near||h>t.far?null:{distance:h,point:ql.clone(),object:o}}function Yl(o,e,t,r,s,l,u,c,d,h){o.getVertexPosition(c,Ks),o.getVertexPosition(d,$s),o.getVertexPosition(h,Zs);const m=dy(o,e,t,r,Ks,$s,Zs,jl);if(m){s&&(Gl.fromBufferAttribute(s,c),Wl.fromBufferAttribute(s,d),Xl.fromBufferAttribute(s,h),m.uv=vi.getInterpolation(jl,Ks,$s,Zs,Gl,Wl,Xl,new mt)),l&&(Gl.fromBufferAttribute(l,c),Wl.fromBufferAttribute(l,d),Xl.fromBufferAttribute(l,h),m.uv1=vi.getInterpolation(jl,Ks,$s,Zs,Gl,Wl,Xl,new mt),m.uv2=m.uv1),u&&(Qm.fromBufferAttribute(u,c),Jm.fromBufferAttribute(u,d),eg.fromBufferAttribute(u,h),m.normal=vi.getInterpolation(jl,Ks,$s,Zs,Qm,Jm,eg,new W),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const g={a:c,b:d,c:h,normal:new W,materialIndex:0};vi.getNormal(Ks,$s,Zs,g.normal),m.face=g}return m}class So extends Kn{constructor(e=1,t=1,r=1,s=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:s,heightSegments:l,depthSegments:u};const c=this;s=Math.floor(s),l=Math.floor(l),u=Math.floor(u);const d=[],h=[],m=[],g=[];let _=0,S=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,s,u,2),M("x","z","y",1,-1,e,r,-t,s,u,3),M("x","y","z",1,-1,e,t,r,s,l,4),M("x","y","z",-1,-1,e,t,-r,s,l,5),this.setIndex(d),this.setAttribute("position",new In(h,3)),this.setAttribute("normal",new In(m,3)),this.setAttribute("uv",new In(g,2));function M(E,y,v,C,w,b,z,N,U,F,A){const L=b/U,re=z/F,ue=b/2,pe=z/2,V=N/2,ne=U+1,ae=F+1;let le=0,X=0;const Z=new W;for(let j=0;j<ae;j++){const D=j*re-pe;for(let G=0;G<ne;G++){const Y=G*L-ue;Z[E]=Y*C,Z[y]=D*w,Z[v]=V,h.push(Z.x,Z.y,Z.z),Z[E]=0,Z[y]=0,Z[v]=N>0?1:-1,m.push(Z.x,Z.y,Z.z),g.push(G/U),g.push(1-j/F),le+=1}}for(let j=0;j<F;j++)for(let D=0;D<U;D++){const G=_+D+ne*j,Y=_+D+ne*(j+1),oe=_+(D+1)+ne*(j+1),fe=_+(D+1)+ne*j;d.push(G,Y,fe),d.push(Y,oe,fe),X+=6}c.addGroup(S,X,A),S+=X,_+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _o(o){const e={};for(const t in o){e[t]={};for(const r in o[t]){const s=o[t][r];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=s.clone():Array.isArray(s)?e[t][r]=s.slice():e[t][r]=s}}return e}function Cn(o){const e={};for(let t=0;t<o.length;t++){const r=_o(o[t]);for(const s in r)e[s]=r[s]}return e}function hy(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function M_(o){return o.getRenderTarget()===null?o.outputColorSpace:Et.workingColorSpace}const E_={clone:_o,merge:Cn};var py=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,my=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dr extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=py,this.fragmentShader=my,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=hy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const u=this.uniforms[s].value;u&&u.isTexture?t.uniforms[s]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[s]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[s]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[s]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[s]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[s]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[s]={type:"m4",value:u.toArray()}:t.uniforms[s]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const s in this.extensions)this.extensions[s]===!0&&(r[s]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class T_ extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class bn extends T_{constructor(e=50,t=1,r=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,r,s,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=s,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pa*.5*this.fov)/this.zoom,r=2*t,s=this.aspect*r,l=-.5*s;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,h=u.fullHeight;l+=u.offsetX*s/d,t-=u.offsetY*r/h,s*=u.width/d,r*=u.height/h}const c=this.filmOffset;c!==0&&(l+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+s,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qs=-90,Js=1;class gy extends Bt{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(Qs,Js,e,t);s.layers=this.layers,this.add(s);const l=new bn(Qs,Js,e,t);l.layers=this.layers,this.add(l);const u=new bn(Qs,Js,e,t);u.layers=this.layers,this.add(u);const c=new bn(Qs,Js,e,t);c.layers=this.layers,this.add(c);const d=new bn(Qs,Js,e,t);d.layers=this.layers,this.add(d);const h=new bn(Qs,Js,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,s,l,u,c,d]=t;for(const h of t)this.remove(h);if(e===Zi)r.up.set(0,1,0),r.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===du)r.up.set(0,-1,0),r.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,c,d,h,m]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,s),e.render(t,l),e.setRenderTarget(r,1,s),e.render(t,u),e.setRenderTarget(r,2,s),e.render(t,c),e.setRenderTarget(r,3,s),e.render(t,d),e.setRenderTarget(r,4,s),e.render(t,h),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,s),e.render(t,m),e.setRenderTarget(g,_,S),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class A_ extends pn{constructor(e,t,r,s,l,u,c,d,h,m){e=e!==void 0?e:[],t=t!==void 0?t:co,super(e,t,r,s,l,u,c,d,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _y extends ps{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},s=[r,r,r,r,r,r];t.encoding!==void 0&&(ga("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ds?Xt:li),this.texture=new A_(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new So(5,5,5),l=new Dr({name:"CubemapFromEquirect",uniforms:_o(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Ln,blending:Pr});l.uniforms.tEquirect.value=t;const u=new hn(s,l),c=t.minFilter;return t.minFilter===hs&&(t.minFilter=Hn),new gy(1,10,this).update(e,u),t.minFilter=c,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,s){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,s);e.setRenderTarget(l)}}const wf=new W,vy=new W,xy=new dt;class is{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,s){return this.normal.set(e,t,r),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const s=wf.subVectors(r,t).cross(vy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(wf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/s;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||xy.getNormalMatrix(e),s=this.coplanarPoint(wf).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-s.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new Li,Kl=new W;class cd{constructor(e=new is,t=new is,r=new is,s=new is,l=new is,u=new is){this.planes=[e,t,r,s,l,u]}set(e,t,r,s,l,u){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(r),c[3].copy(s),c[4].copy(l),c[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Zi){const r=this.planes,s=e.elements,l=s[0],u=s[1],c=s[2],d=s[3],h=s[4],m=s[5],g=s[6],_=s[7],S=s[8],M=s[9],E=s[10],y=s[11],v=s[12],C=s[13],w=s[14],b=s[15];if(r[0].setComponents(d-l,_-h,y-S,b-v).normalize(),r[1].setComponents(d+l,_+h,y+S,b+v).normalize(),r[2].setComponents(d+u,_+m,y+M,b+C).normalize(),r[3].setComponents(d-u,_-m,y-M,b-C).normalize(),r[4].setComponents(d-c,_-g,y-E,b-w).normalize(),t===Zi)r[5].setComponents(d+c,_+g,y+E,b+w).normalize();else if(t===du)r[5].setComponents(c,g,E,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,r=e.center,s=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const s=t[r];if(Kl.x=s.normal.x>0?e.max.x:e.min.x,Kl.y=s.normal.y>0?e.max.y:e.min.y,Kl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function w_(){let o=null,e=!1,t=null,r=null;function s(l,u){t(l,u),r=o.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(r=o.requestAnimationFrame(s),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){o=l}}}function yy(o,e){const t=e.isWebGL2,r=new WeakMap;function s(h,m){const g=h.array,_=h.usage,S=g.byteLength,M=o.createBuffer();o.bindBuffer(m,M),o.bufferData(m,g,_),h.onUploadCallback();let E;if(g instanceof Float32Array)E=o.FLOAT;else if(g instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)E=o.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else E=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=o.SHORT;else if(g instanceof Uint32Array)E=o.UNSIGNED_INT;else if(g instanceof Int32Array)E=o.INT;else if(g instanceof Int8Array)E=o.BYTE;else if(g instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:M,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:S}}function l(h,m,g){const _=m.array,S=m._updateRange,M=m.updateRanges;if(o.bindBuffer(g,h),S.count===-1&&M.length===0&&o.bufferSubData(g,0,_),M.length!==0){for(let E=0,y=M.length;E<y;E++){const v=M[E];t?o.bufferSubData(g,v.start*_.BYTES_PER_ELEMENT,_,v.start,v.count):o.bufferSubData(g,v.start*_.BYTES_PER_ELEMENT,_.subarray(v.start,v.start+v.count))}m.clearUpdateRanges()}S.count!==-1&&(t?o.bufferSubData(g,S.offset*_.BYTES_PER_ELEMENT,_,S.offset,S.count):o.bufferSubData(g,S.offset*_.BYTES_PER_ELEMENT,_.subarray(S.offset,S.offset+S.count)),S.count=-1),m.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),r.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=r.get(h);m&&(o.deleteBuffer(m.buffer),r.delete(h))}function d(h,m){if(h.isGLBufferAttribute){const _=r.get(h);(!_||_.version<h.version)&&r.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const g=r.get(h);if(g===void 0)r.set(h,s(h,m));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");l(g.buffer,h,m),g.version=h.version}}return{get:u,remove:c,update:d}}class fd extends Kn{constructor(e=1,t=1,r=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:s};const l=e/2,u=t/2,c=Math.floor(r),d=Math.floor(s),h=c+1,m=d+1,g=e/c,_=t/d,S=[],M=[],E=[],y=[];for(let v=0;v<m;v++){const C=v*_-u;for(let w=0;w<h;w++){const b=w*g-l;M.push(b,-C,0),E.push(0,0,1),y.push(w/c),y.push(1-v/d)}}for(let v=0;v<d;v++)for(let C=0;C<c;C++){const w=C+h*v,b=C+h*(v+1),z=C+1+h*(v+1),N=C+1+h*v;S.push(w,b,N),S.push(b,z,N)}this.setIndex(S),this.setAttribute("position",new In(M,3)),this.setAttribute("normal",new In(E,3)),this.setAttribute("uv",new In(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fd(e.width,e.height,e.widthSegments,e.heightSegments)}}var Sy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,My=`#ifdef USE_ALPHAHASH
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
#endif`,Ey=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ty=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ay=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,wy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ry=`#ifdef USE_AOMAP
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
#endif`,Cy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,by=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Ly=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Py=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ny=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dy=`#ifdef USE_IRIDESCENCE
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
#endif`,Uy=`#ifdef USE_BUMPMAP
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
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Wy=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Xy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jy=`vec3 transformedNormal = objectNormal;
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
#endif`,qy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ky=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$y=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qy=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Jy=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,eS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tS=`#ifdef USE_ENVMAP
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
#endif`,nS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iS=`#ifdef USE_ENVMAP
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
#endif`,rS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lS=`#ifdef USE_GRADIENTMAP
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
}`,uS=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,cS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hS=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,pS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,mS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_S=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xS=`PhysicalMaterial material;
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
#endif`,yS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,SS=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,MS=`#if defined( RE_IndirectDiffuse )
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
#endif`,ES=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,TS=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,AS=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wS=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,RS=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,CS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,LS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PS=`#if defined( USE_POINTS_UV )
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
#endif`,IS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DS=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,US=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,OS=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,FS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,kS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,BS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,GS=`#ifdef USE_NORMALMAP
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
#endif`,WS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,$S=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,oM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aM=`#ifdef USE_SKINNING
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
#endif`,lM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uM=`#ifdef USE_SKINNING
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
#endif`,cM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hM=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pM=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mM=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SM=`uniform sampler2D t2D;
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
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wM=`#include <common>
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
}`,RM=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,CM=`#define DISTANCE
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
}`,bM=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,NM=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,DM=`#include <common>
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
}`,UM=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,OM=`#define LAMBERT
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
}`,FM=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,kM=`#define MATCAP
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
}`,BM=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,zM=`#define NORMAL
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
}`,HM=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,VM=`#define PHONG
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
}`,GM=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,WM=`#define STANDARD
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
}`,XM=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jM=`#define TOON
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
}`,qM=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,YM=`uniform float size;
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
}`,KM=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$M=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,ZM=`uniform vec3 color;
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
}`,QM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,JM=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,lt={alphahash_fragment:Sy,alphahash_pars_fragment:My,alphamap_fragment:Ey,alphamap_pars_fragment:Ty,alphatest_fragment:Ay,alphatest_pars_fragment:wy,aomap_fragment:Ry,aomap_pars_fragment:Cy,batching_pars_vertex:by,batching_vertex:Ly,begin_vertex:Py,beginnormal_vertex:Iy,bsdfs:Ny,iridescence_fragment:Dy,bumpmap_pars_fragment:Uy,clipping_planes_fragment:Oy,clipping_planes_pars_fragment:Fy,clipping_planes_pars_vertex:ky,clipping_planes_vertex:By,color_fragment:zy,color_pars_fragment:Hy,color_pars_vertex:Vy,color_vertex:Gy,common:Wy,cube_uv_reflection_fragment:Xy,defaultnormal_vertex:jy,displacementmap_pars_vertex:qy,displacementmap_vertex:Yy,emissivemap_fragment:Ky,emissivemap_pars_fragment:$y,colorspace_fragment:Zy,colorspace_pars_fragment:Qy,envmap_fragment:Jy,envmap_common_pars_fragment:eS,envmap_pars_fragment:tS,envmap_pars_vertex:nS,envmap_physical_pars_fragment:pS,envmap_vertex:iS,fog_vertex:rS,fog_pars_vertex:sS,fog_fragment:oS,fog_pars_fragment:aS,gradientmap_pars_fragment:lS,lightmap_fragment:uS,lightmap_pars_fragment:cS,lights_lambert_fragment:fS,lights_lambert_pars_fragment:dS,lights_pars_begin:hS,lights_toon_fragment:mS,lights_toon_pars_fragment:gS,lights_phong_fragment:_S,lights_phong_pars_fragment:vS,lights_physical_fragment:xS,lights_physical_pars_fragment:yS,lights_fragment_begin:SS,lights_fragment_maps:MS,lights_fragment_end:ES,logdepthbuf_fragment:TS,logdepthbuf_pars_fragment:AS,logdepthbuf_pars_vertex:wS,logdepthbuf_vertex:RS,map_fragment:CS,map_pars_fragment:bS,map_particle_fragment:LS,map_particle_pars_fragment:PS,metalnessmap_fragment:IS,metalnessmap_pars_fragment:NS,morphcolor_vertex:DS,morphnormal_vertex:US,morphtarget_pars_vertex:OS,morphtarget_vertex:FS,normal_fragment_begin:kS,normal_fragment_maps:BS,normal_pars_fragment:zS,normal_pars_vertex:HS,normal_vertex:VS,normalmap_pars_fragment:GS,clearcoat_normal_fragment_begin:WS,clearcoat_normal_fragment_maps:XS,clearcoat_pars_fragment:jS,iridescence_pars_fragment:qS,opaque_fragment:YS,packing:KS,premultiplied_alpha_fragment:$S,project_vertex:ZS,dithering_fragment:QS,dithering_pars_fragment:JS,roughnessmap_fragment:eM,roughnessmap_pars_fragment:tM,shadowmap_pars_fragment:nM,shadowmap_pars_vertex:iM,shadowmap_vertex:rM,shadowmask_pars_fragment:sM,skinbase_vertex:oM,skinning_pars_vertex:aM,skinning_vertex:lM,skinnormal_vertex:uM,specularmap_fragment:cM,specularmap_pars_fragment:fM,tonemapping_fragment:dM,tonemapping_pars_fragment:hM,transmission_fragment:pM,transmission_pars_fragment:mM,uv_pars_fragment:gM,uv_pars_vertex:_M,uv_vertex:vM,worldpos_vertex:xM,background_vert:yM,background_frag:SM,backgroundCube_vert:MM,backgroundCube_frag:EM,cube_vert:TM,cube_frag:AM,depth_vert:wM,depth_frag:RM,distanceRGBA_vert:CM,distanceRGBA_frag:bM,equirect_vert:LM,equirect_frag:PM,linedashed_vert:IM,linedashed_frag:NM,meshbasic_vert:DM,meshbasic_frag:UM,meshlambert_vert:OM,meshlambert_frag:FM,meshmatcap_vert:kM,meshmatcap_frag:BM,meshnormal_vert:zM,meshnormal_frag:HM,meshphong_vert:VM,meshphong_frag:GM,meshphysical_vert:WM,meshphysical_frag:XM,meshtoon_vert:jM,meshtoon_frag:qM,points_vert:YM,points_frag:KM,shadow_vert:$M,shadow_frag:ZM,sprite_vert:QM,sprite_frag:JM},Ee={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},wi={basic:{uniforms:Cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Cn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Cn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Cn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Cn([Ee.points,Ee.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Cn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Cn([Ee.common,Ee.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Cn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Cn([Ee.sprite,Ee.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Cn([Ee.common,Ee.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Cn([Ee.lights,Ee.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};wi.physical={uniforms:Cn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const $l={r:0,b:0,g:0};function eE(o,e,t,r,s,l,u){const c=new Ke(0);let d=l===!0?0:1,h,m,g=null,_=0,S=null;function M(y,v){let C=!1,w=v.isScene===!0?v.background:null;w&&w.isTexture&&(w=(v.backgroundBlurriness>0?t:e).get(w)),w===null?E(c,d):w&&w.isColor&&(E(w,1),C=!0);const b=o.xr.getEnvironmentBlendMode();b==="additive"?r.buffers.color.setClear(0,0,0,1,u):b==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(o.autoClear||C)&&o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil),w&&(w.isCubeTexture||w.mapping===pu)?(m===void 0&&(m=new hn(new So(1,1,1),new Dr({name:"BackgroundCubeMaterial",uniforms:_o(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(z,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,m.material.toneMapped=Et.getTransfer(w.colorSpace)!==Ot,(g!==w||_!==w.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,g=w,_=w.version,S=o.toneMapping),m.layers.enableAll(),y.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new hn(new fd(2,2),new Dr({name:"BackgroundMaterial",uniforms:_o(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=Et.getTransfer(w.colorSpace)!==Ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(g!==w||_!==w.version||S!==o.toneMapping)&&(h.material.needsUpdate=!0,g=w,_=w.version,S=o.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function E(y,v){y.getRGB($l,M_(o)),r.buffers.color.setClear($l.r,$l.g,$l.b,v,u)}return{getClearColor:function(){return c},setClearColor:function(y,v=1){c.set(y),d=v,E(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(y){d=y,E(c,d)},render:M}}function tE(o,e,t,r){const s=o.getParameter(o.MAX_VERTEX_ATTRIBS),l=r.isWebGL2?null:e.get("OES_vertex_array_object"),u=r.isWebGL2||l!==null,c={},d=y(null);let h=d,m=!1;function g(V,ne,ae,le,X){let Z=!1;if(u){const j=E(le,ae,ne);h!==j&&(h=j,S(h.object)),Z=v(V,le,ae,X),Z&&C(V,le,ae,X)}else{const j=ne.wireframe===!0;(h.geometry!==le.id||h.program!==ae.id||h.wireframe!==j)&&(h.geometry=le.id,h.program=ae.id,h.wireframe=j,Z=!0)}X!==null&&t.update(X,o.ELEMENT_ARRAY_BUFFER),(Z||m)&&(m=!1,F(V,ne,ae,le),X!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function _(){return r.isWebGL2?o.createVertexArray():l.createVertexArrayOES()}function S(V){return r.isWebGL2?o.bindVertexArray(V):l.bindVertexArrayOES(V)}function M(V){return r.isWebGL2?o.deleteVertexArray(V):l.deleteVertexArrayOES(V)}function E(V,ne,ae){const le=ae.wireframe===!0;let X=c[V.id];X===void 0&&(X={},c[V.id]=X);let Z=X[ne.id];Z===void 0&&(Z={},X[ne.id]=Z);let j=Z[le];return j===void 0&&(j=y(_()),Z[le]=j),j}function y(V){const ne=[],ae=[],le=[];for(let X=0;X<s;X++)ne[X]=0,ae[X]=0,le[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:ae,attributeDivisors:le,object:V,attributes:{},index:null}}function v(V,ne,ae,le){const X=h.attributes,Z=ne.attributes;let j=0;const D=ae.getAttributes();for(const G in D)if(D[G].location>=0){const oe=X[G];let fe=Z[G];if(fe===void 0&&(G==="instanceMatrix"&&V.instanceMatrix&&(fe=V.instanceMatrix),G==="instanceColor"&&V.instanceColor&&(fe=V.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;j++}return h.attributesNum!==j||h.index!==le}function C(V,ne,ae,le){const X={},Z=ne.attributes;let j=0;const D=ae.getAttributes();for(const G in D)if(D[G].location>=0){let oe=Z[G];oe===void 0&&(G==="instanceMatrix"&&V.instanceMatrix&&(oe=V.instanceMatrix),G==="instanceColor"&&V.instanceColor&&(oe=V.instanceColor));const fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),X[G]=fe,j++}h.attributes=X,h.attributesNum=j,h.index=le}function w(){const V=h.newAttributes;for(let ne=0,ae=V.length;ne<ae;ne++)V[ne]=0}function b(V){z(V,0)}function z(V,ne){const ae=h.newAttributes,le=h.enabledAttributes,X=h.attributeDivisors;ae[V]=1,le[V]===0&&(o.enableVertexAttribArray(V),le[V]=1),X[V]!==ne&&((r.isWebGL2?o:e.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](V,ne),X[V]=ne)}function N(){const V=h.newAttributes,ne=h.enabledAttributes;for(let ae=0,le=ne.length;ae<le;ae++)ne[ae]!==V[ae]&&(o.disableVertexAttribArray(ae),ne[ae]=0)}function U(V,ne,ae,le,X,Z,j){j===!0?o.vertexAttribIPointer(V,ne,ae,X,Z):o.vertexAttribPointer(V,ne,ae,le,X,Z)}function F(V,ne,ae,le){if(r.isWebGL2===!1&&(V.isInstancedMesh||le.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;w();const X=le.attributes,Z=ae.getAttributes(),j=ne.defaultAttributeValues;for(const D in Z){const G=Z[D];if(G.location>=0){let Y=X[D];if(Y===void 0&&(D==="instanceMatrix"&&V.instanceMatrix&&(Y=V.instanceMatrix),D==="instanceColor"&&V.instanceColor&&(Y=V.instanceColor)),Y!==void 0){const oe=Y.normalized,fe=Y.itemSize,ye=t.get(Y);if(ye===void 0)continue;const Me=ye.buffer,Re=ye.type,Ie=ye.bytesPerElement,Fe=r.isWebGL2===!0&&(Re===o.INT||Re===o.UNSIGNED_INT||Y.gpuType===i_);if(Y.isInterleavedBufferAttribute){const ct=Y.data,ee=ct.stride,Yt=Y.offset;if(ct.isInstancedInterleavedBuffer){for(let Ge=0;Ge<G.locationSize;Ge++)z(G.location+Ge,ct.meshPerAttribute);V.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ge=0;Ge<G.locationSize;Ge++)b(G.location+Ge);o.bindBuffer(o.ARRAY_BUFFER,Me);for(let Ge=0;Ge<G.locationSize;Ge++)U(G.location+Ge,fe/G.locationSize,Re,oe,ee*Ie,(Yt+fe/G.locationSize*Ge)*Ie,Fe)}else{if(Y.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)z(G.location+ct,Y.meshPerAttribute);V.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ct=0;ct<G.locationSize;ct++)b(G.location+ct);o.bindBuffer(o.ARRAY_BUFFER,Me);for(let ct=0;ct<G.locationSize;ct++)U(G.location+ct,fe/G.locationSize,Re,oe,fe*Ie,fe/G.locationSize*ct*Ie,Fe)}}else if(j!==void 0){const oe=j[D];if(oe!==void 0)switch(oe.length){case 2:o.vertexAttrib2fv(G.location,oe);break;case 3:o.vertexAttrib3fv(G.location,oe);break;case 4:o.vertexAttrib4fv(G.location,oe);break;default:o.vertexAttrib1fv(G.location,oe)}}}}N()}function A(){ue();for(const V in c){const ne=c[V];for(const ae in ne){const le=ne[ae];for(const X in le)M(le[X].object),delete le[X];delete ne[ae]}delete c[V]}}function L(V){if(c[V.id]===void 0)return;const ne=c[V.id];for(const ae in ne){const le=ne[ae];for(const X in le)M(le[X].object),delete le[X];delete ne[ae]}delete c[V.id]}function re(V){for(const ne in c){const ae=c[ne];if(ae[V.id]===void 0)continue;const le=ae[V.id];for(const X in le)M(le[X].object),delete le[X];delete ae[V.id]}}function ue(){pe(),m=!0,h!==d&&(h=d,S(h.object))}function pe(){d.geometry=null,d.program=null,d.wireframe=!1}return{setup:g,reset:ue,resetDefaultState:pe,dispose:A,releaseStatesOfGeometry:L,releaseStatesOfProgram:re,initAttributes:w,enableAttribute:b,disableUnusedAttributes:N}}function nE(o,e,t,r){const s=r.isWebGL2;let l;function u(m){l=m}function c(m,g){o.drawArrays(l,m,g),t.update(g,l,1)}function d(m,g,_){if(_===0)return;let S,M;if(s)S=o,M="drawArraysInstanced";else if(S=e.get("ANGLE_instanced_arrays"),M="drawArraysInstancedANGLE",S===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}S[M](l,m,g,_),t.update(g,l,_)}function h(m,g,_){if(_===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let M=0;M<_;M++)this.render(m[M],g[M]);else{S.multiDrawArraysWEBGL(l,m,0,g,0,_);let M=0;for(let E=0;E<_;E++)M+=g[E];t.update(M,l,1)}}this.setMode=u,this.render=c,this.renderInstances=d,this.renderMultiDraw=h}function iE(o,e,t){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");r=o.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(U){if(U==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const u=typeof WebGL2RenderingContext<"u"&&o.constructor.name==="WebGL2RenderingContext";let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=u||e.has("WEBGL_draw_buffers"),m=t.logarithmicDepthBuffer===!0,g=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),_=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),v=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,b=u||e.has("OES_texture_float"),z=w&&b,N=u?o.getParameter(o.MAX_SAMPLES):0;return{isWebGL2:u,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:l,precision:c,logarithmicDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:M,maxAttributes:E,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:C,vertexTextures:w,floatFragmentTextures:b,floatVertexTextures:z,maxSamples:N}}function rE(o){const e=this;let t=null,r=0,s=!1,l=!1;const u=new is,c=new dt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const S=g.length!==0||_||r!==0||s;return s=_,r=g.length,S},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,_){t=m(g,_,0)},this.setState=function(g,_,S){const M=g.clippingPlanes,E=g.clipIntersection,y=g.clipShadows,v=o.get(g);if(!s||M===null||M.length===0||l&&!y)l?m(null):h();else{const C=l?0:r,w=C*4;let b=v.clippingState||null;d.value=b,b=m(M,_,w,S);for(let z=0;z!==w;++z)b[z]=t[z];v.clippingState=b,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=C}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(g,_,S,M){const E=g!==null?g.length:0;let y=null;if(E!==0){if(y=d.value,M!==!0||y===null){const v=S+E*4,C=_.matrixWorldInverse;c.getNormalMatrix(C),(y===null||y.length<v)&&(y=new Float32Array(v));for(let w=0,b=S;w!==E;++w,b+=4)u.copy(g[w]).applyMatrix4(C,c),u.normal.toArray(y,b),y[b+3]=u.constant}d.value=y,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,y}}function sE(o){let e=new WeakMap;function t(u,c){return c===Wf?u.mapping=co:c===Xf&&(u.mapping=fo),u}function r(u){if(u&&u.isTexture){const c=u.mapping;if(c===Wf||c===Xf)if(e.has(u)){const d=e.get(u).texture;return t(d,u.mapping)}else{const d=u.image;if(d&&d.height>0){const h=new _y(d.height/2);return h.fromEquirectangularTexture(o,u),e.set(u,h),u.addEventListener("dispose",s),t(h.texture,u.mapping)}else return null}}return u}function s(u){const c=u.target;c.removeEventListener("dispose",s);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class dd extends T_{constructor(e=-1,t=1,r=1,s=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=s,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,s,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=s,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let l=r-e,u=r+e,c=s+t,d=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,u=l+h*this.view.width,c-=m*this.view.offsetY,d=c-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,c,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const no=4,tg=[.125,.215,.35,.446,.526,.582],as=20,Rf=new dd,ng=new Ke;let Cf=null,bf=0,Lf=0;const rs=(1+Math.sqrt(5))/2,eo=1/rs,ig=[new W(1,1,1),new W(-1,1,1),new W(1,1,-1),new W(-1,1,-1),new W(0,rs,eo),new W(0,rs,-eo),new W(eo,0,rs),new W(-eo,0,rs),new W(rs,eo,0),new W(-rs,eo,0)];class rg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,s=100){Cf=this._renderer.getRenderTarget(),bf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,s,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ag(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=og(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cf,bf,Lf),e.scissorTest=!1,Zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===co||e.mapping===fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cf=this._renderer.getRenderTarget(),bf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel();const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:xa,format:ai,colorSpace:cn,depthBuffer:!1},s=sg(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sg(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oE(l)),this._blurMaterial=aE(l,e,t)}return s}_compileMaterial(e){const t=new hn(this._lodPlanes[0],e);this._renderer.compile(t,Rf)}_sceneToCubeUV(e,t,r,s){const c=new bn(90,1,t,r),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,_=m.toneMapping;m.getClearColor(ng),m.toneMapping=Ir,m.autoClear=!1;const S=new br({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),M=new hn(new So,S);let E=!1;const y=e.background;y?y.isColor&&(S.color.copy(y),e.background=null,E=!0):(S.color.copy(ng),E=!0);for(let v=0;v<6;v++){const C=v%3;C===0?(c.up.set(0,d[v],0),c.lookAt(h[v],0,0)):C===1?(c.up.set(0,0,d[v]),c.lookAt(0,h[v],0)):(c.up.set(0,d[v],0),c.lookAt(0,0,h[v]));const w=this._cubeSize;Zl(s,C*w,v>2?w:0,w,w),m.setRenderTarget(s),E&&m.render(M,c),m.render(e,c)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=_,m.autoClear=g,e.background=y}_textureToCubeUV(e,t){const r=this._renderer,s=e.mapping===co||e.mapping===fo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ag()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=og());const l=s?this._cubemapMaterial:this._equirectMaterial,u=new hn(this._lodPlanes[0],l),c=l.uniforms;c.envMap.value=e;const d=this._cubeSize;Zl(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(u,Rf)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const l=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),u=ig[(s-1)%ig.length];this._blur(e,s-1,s,l,u)}t.autoClear=r}_blur(e,t,r,s,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,s,"latitudinal",l),this._halfBlur(u,e,r,r,s,"longitudinal",l)}_halfBlur(e,t,r,s,l,u,c){const d=this._renderer,h=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new hn(this._lodPlanes[s],h),_=h.uniforms,S=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*as-1),E=l/M,y=isFinite(l)?1+Math.floor(m*E):as;y>as&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${as}`);const v=[];let C=0;for(let U=0;U<as;++U){const F=U/E,A=Math.exp(-F*F/2);v.push(A),U===0?C+=A:U<y&&(C+=2*A)}for(let U=0;U<v.length;U++)v[U]=v[U]/C;_.envMap.value=e.texture,_.samples.value=y,_.weights.value=v,_.latitudinal.value=u==="latitudinal",c&&(_.poleAxis.value=c);const{_lodMax:w}=this;_.dTheta.value=M,_.mipInt.value=w-r;const b=this._sizeLods[s],z=3*b*(s>w-no?s-w+no:0),N=4*(this._cubeSize-b);Zl(t,z,N,3*b,2*b),d.setRenderTarget(t),d.render(g,Rf)}}function oE(o){const e=[],t=[],r=[];let s=o;const l=o-no+1+tg.length;for(let u=0;u<l;u++){const c=Math.pow(2,s);t.push(c);let d=1/c;u>o-no?d=tg[u-o+no-1]:u===0&&(d=0),r.push(d);const h=1/(c-2),m=-h,g=1+h,_=[m,m,g,m,g,g,m,m,g,g,m,g],S=6,M=6,E=3,y=2,v=1,C=new Float32Array(E*M*S),w=new Float32Array(y*M*S),b=new Float32Array(v*M*S);for(let N=0;N<S;N++){const U=N%3*2/3-1,F=N>2?0:-1,A=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];C.set(A,E*M*N),w.set(_,y*M*N);const L=[N,N,N,N,N,N];b.set(L,v*M*N)}const z=new Kn;z.setAttribute("position",new Pn(C,E)),z.setAttribute("uv",new Pn(w,y)),z.setAttribute("faceIndex",new Pn(b,v)),e.push(z),s>no&&s--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function sg(o,e,t){const r=new ps(o,e,t);return r.texture.mapping=pu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Zl(o,e,t,r,s){o.viewport.set(e,t,r,s),o.scissor.set(e,t,r,s)}function aE(o,e,t){const r=new Float32Array(as),s=new W(0,1,0);return new Dr({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function og(){return new Dr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function ag(){return new Dr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function hd(){return`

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
	`}function lE(o){let e=new WeakMap,t=null;function r(c){if(c&&c.isTexture){const d=c.mapping,h=d===Wf||d===Xf,m=d===co||d===fo;if(h||m)if(c.isRenderTargetTexture&&c.needsPMREMUpdate===!0){c.needsPMREMUpdate=!1;let g=e.get(c);return t===null&&(t=new rg(o)),g=h?t.fromEquirectangular(c,g):t.fromCubemap(c,g),e.set(c,g),g.texture}else{if(e.has(c))return e.get(c).texture;{const g=c.image;if(h&&g&&g.height>0||m&&g&&s(g)){t===null&&(t=new rg(o));const _=h?t.fromEquirectangular(c):t.fromCubemap(c);return e.set(c,_),c.addEventListener("dispose",l),_.texture}else return null}}}return c}function s(c){let d=0;const h=6;for(let m=0;m<h;m++)c[m]!==void 0&&d++;return d===h}function l(c){const d=c.target;d.removeEventListener("dispose",l);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function uE(o){const e={};function t(r){if(e[r]!==void 0)return e[r];let s;switch(r){case"WEBGL_depth_texture":s=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=o.getExtension(r)}return e[r]=s,s}return{has:function(r){return t(r)!==null},init:function(r){r.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(r){const s=t(r);return s===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),s}}}function cE(o,e,t,r){const s={},l=new WeakMap;function u(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const M in _.attributes)e.remove(_.attributes[M]);for(const M in _.morphAttributes){const E=_.morphAttributes[M];for(let y=0,v=E.length;y<v;y++)e.remove(E[y])}_.removeEventListener("dispose",u),delete s[_.id];const S=l.get(_);S&&(e.remove(S),l.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]===!0||(_.addEventListener("dispose",u),s[_.id]=!0,t.memory.geometries++),_}function d(g){const _=g.attributes;for(const M in _)e.update(_[M],o.ARRAY_BUFFER);const S=g.morphAttributes;for(const M in S){const E=S[M];for(let y=0,v=E.length;y<v;y++)e.update(E[y],o.ARRAY_BUFFER)}}function h(g){const _=[],S=g.index,M=g.attributes.position;let E=0;if(S!==null){const C=S.array;E=S.version;for(let w=0,b=C.length;w<b;w+=3){const z=C[w+0],N=C[w+1],U=C[w+2];_.push(z,N,N,U,U,z)}}else if(M!==void 0){const C=M.array;E=M.version;for(let w=0,b=C.length/3-1;w<b;w+=3){const z=w+0,N=w+1,U=w+2;_.push(z,N,N,U,U,z)}}else return;const y=new(p_(_)?S_:y_)(_,1);y.version=E;const v=l.get(g);v&&e.remove(v),l.set(g,y)}function m(g){const _=l.get(g);if(_){const S=g.index;S!==null&&_.version<S.version&&h(g)}else h(g);return l.get(g)}return{get:c,update:d,getWireframeAttribute:m}}function fE(o,e,t,r){const s=r.isWebGL2;let l;function u(S){l=S}let c,d;function h(S){c=S.type,d=S.bytesPerElement}function m(S,M){o.drawElements(l,M,c,S*d),t.update(M,l,1)}function g(S,M,E){if(E===0)return;let y,v;if(s)y=o,v="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),v="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[v](l,M,c,S*d,E),t.update(M,l,E)}function _(S,M,E){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<E;v++)this.render(S[v]/d,M[v]);else{y.multiDrawElementsWEBGL(l,M,0,c,S,0,E);let v=0;for(let C=0;C<E;C++)v+=M[C];t.update(v,l,1)}}this.setMode=u,this.setIndex=h,this.render=m,this.renderInstances=g,this.renderMultiDraw=_}function dE(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,c){switch(t.calls++,u){case o.TRIANGLES:t.triangles+=c*(l/3);break;case o.LINES:t.lines+=c*(l/2);break;case o.LINE_STRIP:t.lines+=c*(l-1);break;case o.LINE_LOOP:t.lines+=c*l;break;case o.POINTS:t.points+=c*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:r}}function hE(o,e){return o[0]-e[0]}function pE(o,e){return Math.abs(e[1])-Math.abs(o[1])}function mE(o,e,t){const r={},s=new Float32Array(8),l=new WeakMap,u=new Lt,c=[];for(let h=0;h<8;h++)c[h]=[h,0];function d(h,m,g){const _=h.morphTargetInfluences;if(e.isWebGL2===!0){const M=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,E=M!==void 0?M.length:0;let y=l.get(m);if(y===void 0||y.count!==E){let ne=function(){pe.dispose(),l.delete(m),m.removeEventListener("dispose",ne)};var S=ne;y!==void 0&&y.texture.dispose();const w=m.morphAttributes.position!==void 0,b=m.morphAttributes.normal!==void 0,z=m.morphAttributes.color!==void 0,N=m.morphAttributes.position||[],U=m.morphAttributes.normal||[],F=m.morphAttributes.color||[];let A=0;w===!0&&(A=1),b===!0&&(A=2),z===!0&&(A=3);let L=m.attributes.position.count*A,re=1;L>e.maxTextureSize&&(re=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const ue=new Float32Array(L*re*4*E),pe=new __(ue,L,re,E);pe.type=$i,pe.needsUpdate=!0;const V=A*4;for(let ae=0;ae<E;ae++){const le=N[ae],X=U[ae],Z=F[ae],j=L*re*4*ae;for(let D=0;D<le.count;D++){const G=D*V;w===!0&&(u.fromBufferAttribute(le,D),ue[j+G+0]=u.x,ue[j+G+1]=u.y,ue[j+G+2]=u.z,ue[j+G+3]=0),b===!0&&(u.fromBufferAttribute(X,D),ue[j+G+4]=u.x,ue[j+G+5]=u.y,ue[j+G+6]=u.z,ue[j+G+7]=0),z===!0&&(u.fromBufferAttribute(Z,D),ue[j+G+8]=u.x,ue[j+G+9]=u.y,ue[j+G+10]=u.z,ue[j+G+11]=Z.itemSize===4?u.w:1)}}y={count:E,texture:pe,size:new mt(L,re)},l.set(m,y),m.addEventListener("dispose",ne)}let v=0;for(let w=0;w<_.length;w++)v+=_[w];const C=m.morphTargetsRelative?1:1-v;g.getUniforms().setValue(o,"morphTargetBaseInfluence",C),g.getUniforms().setValue(o,"morphTargetInfluences",_),g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,t),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}else{const M=_===void 0?0:_.length;let E=r[m.id];if(E===void 0||E.length!==M){E=[];for(let b=0;b<M;b++)E[b]=[b,0];r[m.id]=E}for(let b=0;b<M;b++){const z=E[b];z[0]=b,z[1]=_[b]}E.sort(pE);for(let b=0;b<8;b++)b<M&&E[b][1]?(c[b][0]=E[b][0],c[b][1]=E[b][1]):(c[b][0]=Number.MAX_SAFE_INTEGER,c[b][1]=0);c.sort(hE);const y=m.morphAttributes.position,v=m.morphAttributes.normal;let C=0;for(let b=0;b<8;b++){const z=c[b],N=z[0],U=z[1];N!==Number.MAX_SAFE_INTEGER&&U?(y&&m.getAttribute("morphTarget"+b)!==y[N]&&m.setAttribute("morphTarget"+b,y[N]),v&&m.getAttribute("morphNormal"+b)!==v[N]&&m.setAttribute("morphNormal"+b,v[N]),s[b]=U,C+=U):(y&&m.hasAttribute("morphTarget"+b)===!0&&m.deleteAttribute("morphTarget"+b),v&&m.hasAttribute("morphNormal"+b)===!0&&m.deleteAttribute("morphNormal"+b),s[b]=0)}const w=m.morphTargetsRelative?1:1-C;g.getUniforms().setValue(o,"morphTargetBaseInfluence",w),g.getUniforms().setValue(o,"morphTargetInfluences",s)}}return{update:d}}function gE(o,e,t,r){let s=new WeakMap;function l(d){const h=r.render.frame,m=d.geometry,g=e.get(d,m);if(s.get(g)!==h&&(e.update(g),s.set(g,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",c)===!1&&d.addEventListener("dispose",c),s.get(d)!==h&&(t.update(d.instanceMatrix,o.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,o.ARRAY_BUFFER),s.set(d,h))),d.isSkinnedMesh){const _=d.skeleton;s.get(_)!==h&&(_.update(),s.set(_,h))}return g}function u(){s=new WeakMap}function c(d){const h=d.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:l,dispose:u}}class R_ extends pn{constructor(e,t,r,s,l,u,c,d,h,m){if(m=m!==void 0?m:fs,m!==fs&&m!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===fs&&(r=Cr),r===void 0&&m===po&&(r=cs),super(null,s,l,u,c,d,m,r,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:un,this.minFilter=d!==void 0?d:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const C_=new pn,b_=new R_(1,1);b_.compareFunction=h_;const L_=new __,P_=new ty,I_=new A_,lg=[],ug=[],cg=new Float32Array(16),fg=new Float32Array(9),dg=new Float32Array(4);function Mo(o,e,t){const r=o[0];if(r<=0||r>0)return o;const s=e*t;let l=lg[s];if(l===void 0&&(l=new Float32Array(s),lg[s]=l),e!==0){r.toArray(l,0);for(let u=1,c=0;u!==e;++u)c+=t,o[u].toArray(l,c)}return l}function tn(o,e){if(o.length!==e.length)return!1;for(let t=0,r=o.length;t<r;t++)if(o[t]!==e[t])return!1;return!0}function nn(o,e){for(let t=0,r=e.length;t<r;t++)o[t]=e[t]}function vu(o,e){let t=ug[e];t===void 0&&(t=new Int32Array(e),ug[e]=t);for(let r=0;r!==e;++r)t[r]=o.allocateTextureUnit();return t}function _E(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function vE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;o.uniform2fv(this.addr,e),nn(t,e)}}function xE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;o.uniform3fv(this.addr,e),nn(t,e)}}function yE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;o.uniform4fv(this.addr,e),nn(t,e)}}function SE(o,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;dg.set(r),o.uniformMatrix2fv(this.addr,!1,dg),nn(t,r)}}function ME(o,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;fg.set(r),o.uniformMatrix3fv(this.addr,!1,fg),nn(t,r)}}function EE(o,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;cg.set(r),o.uniformMatrix4fv(this.addr,!1,cg),nn(t,r)}}function TE(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function AE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;o.uniform2iv(this.addr,e),nn(t,e)}}function wE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;o.uniform3iv(this.addr,e),nn(t,e)}}function RE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;o.uniform4iv(this.addr,e),nn(t,e)}}function CE(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function bE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;o.uniform2uiv(this.addr,e),nn(t,e)}}function LE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;o.uniform3uiv(this.addr,e),nn(t,e)}}function PE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;o.uniform4uiv(this.addr,e),nn(t,e)}}function IE(o,e,t){const r=this.cache,s=t.allocateTextureUnit();r[0]!==s&&(o.uniform1i(this.addr,s),r[0]=s);const l=this.type===o.SAMPLER_2D_SHADOW?b_:C_;t.setTexture2D(e||l,s)}function NE(o,e,t){const r=this.cache,s=t.allocateTextureUnit();r[0]!==s&&(o.uniform1i(this.addr,s),r[0]=s),t.setTexture3D(e||P_,s)}function DE(o,e,t){const r=this.cache,s=t.allocateTextureUnit();r[0]!==s&&(o.uniform1i(this.addr,s),r[0]=s),t.setTextureCube(e||I_,s)}function UE(o,e,t){const r=this.cache,s=t.allocateTextureUnit();r[0]!==s&&(o.uniform1i(this.addr,s),r[0]=s),t.setTexture2DArray(e||L_,s)}function OE(o){switch(o){case 5126:return _E;case 35664:return vE;case 35665:return xE;case 35666:return yE;case 35674:return SE;case 35675:return ME;case 35676:return EE;case 5124:case 35670:return TE;case 35667:case 35671:return AE;case 35668:case 35672:return wE;case 35669:case 35673:return RE;case 5125:return CE;case 36294:return bE;case 36295:return LE;case 36296:return PE;case 35678:case 36198:case 36298:case 36306:case 35682:return IE;case 35679:case 36299:case 36307:return NE;case 35680:case 36300:case 36308:case 36293:return DE;case 36289:case 36303:case 36311:case 36292:return UE}}function FE(o,e){o.uniform1fv(this.addr,e)}function kE(o,e){const t=Mo(e,this.size,2);o.uniform2fv(this.addr,t)}function BE(o,e){const t=Mo(e,this.size,3);o.uniform3fv(this.addr,t)}function zE(o,e){const t=Mo(e,this.size,4);o.uniform4fv(this.addr,t)}function HE(o,e){const t=Mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function VE(o,e){const t=Mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function GE(o,e){const t=Mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function WE(o,e){o.uniform1iv(this.addr,e)}function XE(o,e){o.uniform2iv(this.addr,e)}function jE(o,e){o.uniform3iv(this.addr,e)}function qE(o,e){o.uniform4iv(this.addr,e)}function YE(o,e){o.uniform1uiv(this.addr,e)}function KE(o,e){o.uniform2uiv(this.addr,e)}function $E(o,e){o.uniform3uiv(this.addr,e)}function ZE(o,e){o.uniform4uiv(this.addr,e)}function QE(o,e,t){const r=this.cache,s=e.length,l=vu(t,s);tn(r,l)||(o.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==s;++u)t.setTexture2D(e[u]||C_,l[u])}function JE(o,e,t){const r=this.cache,s=e.length,l=vu(t,s);tn(r,l)||(o.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==s;++u)t.setTexture3D(e[u]||P_,l[u])}function eT(o,e,t){const r=this.cache,s=e.length,l=vu(t,s);tn(r,l)||(o.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==s;++u)t.setTextureCube(e[u]||I_,l[u])}function tT(o,e,t){const r=this.cache,s=e.length,l=vu(t,s);tn(r,l)||(o.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==s;++u)t.setTexture2DArray(e[u]||L_,l[u])}function nT(o){switch(o){case 5126:return FE;case 35664:return kE;case 35665:return BE;case 35666:return zE;case 35674:return HE;case 35675:return VE;case 35676:return GE;case 5124:case 35670:return WE;case 35667:case 35671:return XE;case 35668:case 35672:return jE;case 35669:case 35673:return qE;case 5125:return YE;case 36294:return KE;case 36295:return $E;case 36296:return ZE;case 35678:case 36198:case 36298:case 36306:case 35682:return QE;case 35679:case 36299:case 36307:return JE;case 35680:case 36300:case 36308:case 36293:return eT;case 36289:case 36303:case 36311:case 36292:return tT}}class iT{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=OE(t.type)}}class rT{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nT(t.type)}}class sT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const s=this.seq;for(let l=0,u=s.length;l!==u;++l){const c=s[l];c.setValue(e,t[c.id],r)}}}const Pf=/(\w+)(\])?(\[|\.)?/g;function hg(o,e){o.seq.push(e),o.map[e.id]=e}function oT(o,e,t){const r=o.name,s=r.length;for(Pf.lastIndex=0;;){const l=Pf.exec(r),u=Pf.lastIndex;let c=l[1];const d=l[2]==="]",h=l[3];if(d&&(c=c|0),h===void 0||h==="["&&u+2===s){hg(t,h===void 0?new iT(c,o,e):new rT(c,o,e));break}else{let g=t.map[c];g===void 0&&(g=new sT(c),hg(t,g)),t=g}}}class su{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){const l=e.getActiveUniform(t,s),u=e.getUniformLocation(t,l.name);oT(l,u,this)}}setValue(e,t,r,s){const l=this.map[t];l!==void 0&&l.setValue(e,r,s)}setOptional(e,t,r){const s=t[r];s!==void 0&&this.setValue(e,r,s)}static upload(e,t,r,s){for(let l=0,u=t.length;l!==u;++l){const c=t[l],d=r[c.id];d.needsUpdate!==!1&&c.setValue(e,d.value,s)}}static seqWithValue(e,t){const r=[];for(let s=0,l=e.length;s!==l;++s){const u=e[s];u.id in t&&r.push(u)}return r}}function pg(o,e,t){const r=o.createShader(e);return o.shaderSource(r,t),o.compileShader(r),r}const aT=37297;let lT=0;function uT(o,e){const t=o.split(`
`),r=[],s=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=s;u<l;u++){const c=u+1;r.push(`${c===e?">":" "} ${c}: ${t[u]}`)}return r.join(`
`)}function cT(o){const e=Et.getPrimaries(Et.workingColorSpace),t=Et.getPrimaries(o);let r;switch(e===t?r="":e===fu&&t===cu?r="LinearDisplayP3ToLinearSRGB":e===cu&&t===fu&&(r="LinearSRGBToLinearDisplayP3"),o){case cn:case mu:return[r,"LinearTransferOETF"];case Xt:case ld:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",o),[r,"LinearTransferOETF"]}}function mg(o,e,t){const r=o.getShaderParameter(e,o.COMPILE_STATUS),s=o.getShaderInfoLog(e).trim();if(r&&s==="")return"";const l=/ERROR: 0:(\d+)/.exec(s);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+s+`

`+uT(o.getShaderSource(e),u)}else return s}function fT(o,e){const t=cT(e);return`vec4 ${o}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function dT(o,e){let t;switch(e){case ux:t="Linear";break;case cx:t="Reinhard";break;case fx:t="OptimizedCineon";break;case dx:t="ACESFilmic";break;case px:t="AgX";break;case hx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function hT(o){return[o.extensionDerivatives||o.envMapCubeUVHeight||o.bumpMap||o.normalMapTangentSpace||o.clearcoatNormalMap||o.flatShading||o.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(o.extensionFragDepth||o.logarithmicDepthBuffer)&&o.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",o.extensionDrawBuffers&&o.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(o.extensionShaderTextureLOD||o.envMap||o.transmission)&&o.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(io).join(`
`)}function pT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(io).join(`
`)}function mT(o){const e=[];for(const t in o){const r=o[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function gT(o,e){const t={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let s=0;s<r;s++){const l=o.getActiveAttrib(e,s),u=l.name;let c=1;l.type===o.FLOAT_MAT2&&(c=2),l.type===o.FLOAT_MAT3&&(c=3),l.type===o.FLOAT_MAT4&&(c=4),t[u]={type:l.type,location:o.getAttribLocation(e,u),locationSize:c}}return t}function io(o){return o!==""}function gg(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _g(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _T=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zf(o){return o.replace(_T,xT)}const vT=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function xT(o,e){let t=lt[e];if(t===void 0){const r=vT.get(e);if(r!==void 0)t=lt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Zf(t)}const yT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vg(o){return o.replace(yT,ST)}function ST(o,e,t,r){let s="";for(let l=parseInt(e);l<parseInt(t);l++)s+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return s}function xg(o){let e="precision "+o.precision+` float;
precision `+o.precision+" int;";return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function MT(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Jg?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===F0?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ki&&(e="SHADOWMAP_TYPE_VSM"),e}function ET(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case co:case fo:e="ENVMAP_TYPE_CUBE";break;case pu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function TT(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case fo:e="ENVMAP_MODE_REFRACTION";break}return e}function AT(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case e_:e="ENVMAP_BLENDING_MULTIPLY";break;case ax:e="ENVMAP_BLENDING_MIX";break;case lx:e="ENVMAP_BLENDING_ADD";break}return e}function wT(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function RT(o,e,t,r){const s=o.getContext(),l=t.defines;let u=t.vertexShader,c=t.fragmentShader;const d=MT(t),h=ET(t),m=TT(t),g=AT(t),_=wT(t),S=t.isWebGL2?"":hT(t),M=pT(t),E=mT(l),y=s.createProgram();let v,C,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(io).join(`
`),v.length>0&&(v+=`
`),C=[S,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(io).join(`
`),C.length>0&&(C+=`
`)):(v=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),C=[S,xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ir?"#define TONE_MAPPING":"",t.toneMapping!==Ir?lt.tonemapping_pars_fragment:"",t.toneMapping!==Ir?dT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,fT("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),u=Zf(u),u=gg(u,t),u=_g(u,t),c=Zf(c),c=gg(c,t),c=_g(c,t),u=vg(u),c=vg(c),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,v=[M,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,C=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);const b=w+v+u,z=w+C+c,N=pg(s,s.VERTEX_SHADER,b),U=pg(s,s.FRAGMENT_SHADER,z);s.attachShader(y,N),s.attachShader(y,U),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function F(ue){if(o.debug.checkShaderErrors){const pe=s.getProgramInfoLog(y).trim(),V=s.getShaderInfoLog(N).trim(),ne=s.getShaderInfoLog(U).trim();let ae=!0,le=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ae=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,y,N,U);else{const X=mg(s,N,"vertex"),Z=mg(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Program Info Log: `+pe+`
`+X+`
`+Z)}else pe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",pe):(V===""||ne==="")&&(le=!1);le&&(ue.diagnostics={runnable:ae,programLog:pe,vertexShader:{log:V,prefix:v},fragmentShader:{log:ne,prefix:C}})}s.deleteShader(N),s.deleteShader(U),A=new su(s,y),L=gT(s,y)}let A;this.getUniforms=function(){return A===void 0&&F(this),A};let L;this.getAttributes=function(){return L===void 0&&F(this),L};let re=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return re===!1&&(re=s.getProgramParameter(y,aT)),re},this.destroy=function(){r.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lT++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=N,this.fragmentShader=U,this}let CT=0;class bT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,s=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(s)===!1&&(u.add(s),s.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new LT(e),t.set(e,r)),r}}class LT{constructor(e){this.id=CT++,this.code=e,this.usedTimes=0}}function PT(o,e,t,r,s,l,u){const c=new v_,d=new bT,h=[],m=s.isWebGL2,g=s.logarithmicDepthBuffer,_=s.vertexTextures;let S=s.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(A){return A===0?"uv":`uv${A}`}function y(A,L,re,ue,pe){const V=ue.fog,ne=pe.geometry,ae=A.isMeshStandardMaterial?ue.environment:null,le=(A.isMeshStandardMaterial?t:e).get(A.envMap||ae),X=le&&le.mapping===pu?le.image.height:null,Z=M[A.type];A.precision!==null&&(S=s.getMaxPrecision(A.precision),S!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",S,"instead."));const j=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,D=j!==void 0?j.length:0;let G=0;ne.morphAttributes.position!==void 0&&(G=1),ne.morphAttributes.normal!==void 0&&(G=2),ne.morphAttributes.color!==void 0&&(G=3);let Y,oe,fe,ye;if(Z){const rn=wi[Z];Y=rn.vertexShader,oe=rn.fragmentShader}else Y=A.vertexShader,oe=A.fragmentShader,d.update(A),fe=d.getVertexShaderID(A),ye=d.getFragmentShaderID(A);const Me=o.getRenderTarget(),Re=pe.isInstancedMesh===!0,Ie=pe.isBatchedMesh===!0,Fe=!!A.map,ct=!!A.matcap,ee=!!le,Yt=!!A.aoMap,Ge=!!A.lightMap,et=!!A.bumpMap,Be=!!A.normalMap,bt=!!A.displacementMap,it=!!A.emissiveMap,I=!!A.metalnessMap,R=!!A.roughnessMap,Q=A.anisotropy>0,_e=A.clearcoat>0,me=A.iridescence>0,ve=A.sheen>0,ze=A.transmission>0,we=Q&&!!A.anisotropyMap,Ne=_e&&!!A.clearcoatMap,We=_e&&!!A.clearcoatNormalMap,rt=_e&&!!A.clearcoatRoughnessMap,he=me&&!!A.iridescenceMap,gt=me&&!!A.iridescenceThicknessMap,ut=ve&&!!A.sheenColorMap,Qe=ve&&!!A.sheenRoughnessMap,Ve=!!A.specularMap,Ue=!!A.specularColorMap,tt=!!A.specularIntensityMap,xt=ze&&!!A.transmissionMap,Pt=ze&&!!A.thicknessMap,st=!!A.gradientMap,Se=!!A.alphaMap,B=A.alphaTest>0,Te=!!A.alphaHash,Ae=!!A.extensions,$e=!!ne.attributes.uv1,Xe=!!ne.attributes.uv2,Tt=!!ne.attributes.uv3;let At=Ir;return A.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(At=o.toneMapping),{isWebGL2:m,shaderID:Z,shaderType:A.type,shaderName:A.name,vertexShader:Y,fragmentShader:oe,defines:A.defines,customVertexShaderID:fe,customFragmentShaderID:ye,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:S,batching:Ie,instancing:Re,instancingColor:Re&&pe.instanceColor!==null,supportsVertexTextures:_,outputColorSpace:Me===null?o.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:cn,map:Fe,matcap:ct,envMap:ee,envMapMode:ee&&le.mapping,envMapCubeUVHeight:X,aoMap:Yt,lightMap:Ge,bumpMap:et,normalMap:Be,displacementMap:_&&bt,emissiveMap:it,normalMapObjectSpace:Be&&A.normalMapType===Rx,normalMapTangentSpace:Be&&A.normalMapType===ad,metalnessMap:I,roughnessMap:R,anisotropy:Q,anisotropyMap:we,clearcoat:_e,clearcoatMap:Ne,clearcoatNormalMap:We,clearcoatRoughnessMap:rt,iridescence:me,iridescenceMap:he,iridescenceThicknessMap:gt,sheen:ve,sheenColorMap:ut,sheenRoughnessMap:Qe,specularMap:Ve,specularColorMap:Ue,specularIntensityMap:tt,transmission:ze,transmissionMap:xt,thicknessMap:Pt,gradientMap:st,opaque:A.transparent===!1&&A.blending===oo,alphaMap:Se,alphaTest:B,alphaHash:Te,combine:A.combine,mapUv:Fe&&E(A.map.channel),aoMapUv:Yt&&E(A.aoMap.channel),lightMapUv:Ge&&E(A.lightMap.channel),bumpMapUv:et&&E(A.bumpMap.channel),normalMapUv:Be&&E(A.normalMap.channel),displacementMapUv:bt&&E(A.displacementMap.channel),emissiveMapUv:it&&E(A.emissiveMap.channel),metalnessMapUv:I&&E(A.metalnessMap.channel),roughnessMapUv:R&&E(A.roughnessMap.channel),anisotropyMapUv:we&&E(A.anisotropyMap.channel),clearcoatMapUv:Ne&&E(A.clearcoatMap.channel),clearcoatNormalMapUv:We&&E(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&E(A.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&E(A.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&E(A.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&E(A.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&E(A.sheenRoughnessMap.channel),specularMapUv:Ve&&E(A.specularMap.channel),specularColorMapUv:Ue&&E(A.specularColorMap.channel),specularIntensityMapUv:tt&&E(A.specularIntensityMap.channel),transmissionMapUv:xt&&E(A.transmissionMap.channel),thicknessMapUv:Pt&&E(A.thicknessMap.channel),alphaMapUv:Se&&E(A.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Be||Q),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,vertexUv1s:$e,vertexUv2s:Xe,vertexUv3s:Tt,pointsUvs:pe.isPoints===!0&&!!ne.attributes.uv&&(Fe||Se),fog:!!V,useFog:A.fog===!0,fogExp2:V&&V.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:g,skinning:pe.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:G,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:A.dithering,shadowMapEnabled:o.shadowMap.enabled&&re.length>0,shadowMapType:o.shadowMap.type,toneMapping:At,useLegacyLights:o._useLegacyLights,decodeVideoTexture:Fe&&A.map.isVideoTexture===!0&&Et.getTransfer(A.map.colorSpace)===Ot,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ri,flipSided:A.side===Ln,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionDerivatives:Ae&&A.extensions.derivatives===!0,extensionFragDepth:Ae&&A.extensions.fragDepth===!0,extensionDrawBuffers:Ae&&A.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ae&&A.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ae&&A.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:m||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:m||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:m||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()}}function v(A){const L=[];if(A.shaderID?L.push(A.shaderID):(L.push(A.customVertexShaderID),L.push(A.customFragmentShaderID)),A.defines!==void 0)for(const re in A.defines)L.push(re),L.push(A.defines[re]);return A.isRawShaderMaterial===!1&&(C(L,A),w(L,A),L.push(o.outputColorSpace)),L.push(A.customProgramCacheKey),L.join()}function C(A,L){A.push(L.precision),A.push(L.outputColorSpace),A.push(L.envMapMode),A.push(L.envMapCubeUVHeight),A.push(L.mapUv),A.push(L.alphaMapUv),A.push(L.lightMapUv),A.push(L.aoMapUv),A.push(L.bumpMapUv),A.push(L.normalMapUv),A.push(L.displacementMapUv),A.push(L.emissiveMapUv),A.push(L.metalnessMapUv),A.push(L.roughnessMapUv),A.push(L.anisotropyMapUv),A.push(L.clearcoatMapUv),A.push(L.clearcoatNormalMapUv),A.push(L.clearcoatRoughnessMapUv),A.push(L.iridescenceMapUv),A.push(L.iridescenceThicknessMapUv),A.push(L.sheenColorMapUv),A.push(L.sheenRoughnessMapUv),A.push(L.specularMapUv),A.push(L.specularColorMapUv),A.push(L.specularIntensityMapUv),A.push(L.transmissionMapUv),A.push(L.thicknessMapUv),A.push(L.combine),A.push(L.fogExp2),A.push(L.sizeAttenuation),A.push(L.morphTargetsCount),A.push(L.morphAttributeCount),A.push(L.numDirLights),A.push(L.numPointLights),A.push(L.numSpotLights),A.push(L.numSpotLightMaps),A.push(L.numHemiLights),A.push(L.numRectAreaLights),A.push(L.numDirLightShadows),A.push(L.numPointLightShadows),A.push(L.numSpotLightShadows),A.push(L.numSpotLightShadowsWithMaps),A.push(L.numLightProbes),A.push(L.shadowMapType),A.push(L.toneMapping),A.push(L.numClippingPlanes),A.push(L.numClipIntersection),A.push(L.depthPacking)}function w(A,L){c.disableAll(),L.isWebGL2&&c.enable(0),L.supportsVertexTextures&&c.enable(1),L.instancing&&c.enable(2),L.instancingColor&&c.enable(3),L.matcap&&c.enable(4),L.envMap&&c.enable(5),L.normalMapObjectSpace&&c.enable(6),L.normalMapTangentSpace&&c.enable(7),L.clearcoat&&c.enable(8),L.iridescence&&c.enable(9),L.alphaTest&&c.enable(10),L.vertexColors&&c.enable(11),L.vertexAlphas&&c.enable(12),L.vertexUv1s&&c.enable(13),L.vertexUv2s&&c.enable(14),L.vertexUv3s&&c.enable(15),L.vertexTangents&&c.enable(16),L.anisotropy&&c.enable(17),L.alphaHash&&c.enable(18),L.batching&&c.enable(19),A.push(c.mask),c.disableAll(),L.fog&&c.enable(0),L.useFog&&c.enable(1),L.flatShading&&c.enable(2),L.logarithmicDepthBuffer&&c.enable(3),L.skinning&&c.enable(4),L.morphTargets&&c.enable(5),L.morphNormals&&c.enable(6),L.morphColors&&c.enable(7),L.premultipliedAlpha&&c.enable(8),L.shadowMapEnabled&&c.enable(9),L.useLegacyLights&&c.enable(10),L.doubleSided&&c.enable(11),L.flipSided&&c.enable(12),L.useDepthPacking&&c.enable(13),L.dithering&&c.enable(14),L.transmission&&c.enable(15),L.sheen&&c.enable(16),L.opaque&&c.enable(17),L.pointsUvs&&c.enable(18),L.decodeVideoTexture&&c.enable(19),A.push(c.mask)}function b(A){const L=M[A.type];let re;if(L){const ue=wi[L];re=E_.clone(ue.uniforms)}else re=A.uniforms;return re}function z(A,L){let re;for(let ue=0,pe=h.length;ue<pe;ue++){const V=h[ue];if(V.cacheKey===L){re=V,++re.usedTimes;break}}return re===void 0&&(re=new RT(o,L,A,l),h.push(re)),re}function N(A){if(--A.usedTimes===0){const L=h.indexOf(A);h[L]=h[h.length-1],h.pop(),A.destroy()}}function U(A){d.remove(A)}function F(){d.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:b,acquireProgram:z,releaseProgram:N,releaseShaderCache:U,programs:h,dispose:F}}function IT(){let o=new WeakMap;function e(l){let u=o.get(l);return u===void 0&&(u={},o.set(l,u)),u}function t(l){o.delete(l)}function r(l,u,c){o.get(l)[u]=c}function s(){o=new WeakMap}return{get:e,remove:t,update:r,dispose:s}}function NT(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function yg(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Sg(){const o=[];let e=0;const t=[],r=[],s=[];function l(){e=0,t.length=0,r.length=0,s.length=0}function u(g,_,S,M,E,y){let v=o[e];return v===void 0?(v={id:g.id,object:g,geometry:_,material:S,groupOrder:M,renderOrder:g.renderOrder,z:E,group:y},o[e]=v):(v.id=g.id,v.object=g,v.geometry=_,v.material=S,v.groupOrder=M,v.renderOrder=g.renderOrder,v.z=E,v.group=y),e++,v}function c(g,_,S,M,E,y){const v=u(g,_,S,M,E,y);S.transmission>0?r.push(v):S.transparent===!0?s.push(v):t.push(v)}function d(g,_,S,M,E,y){const v=u(g,_,S,M,E,y);S.transmission>0?r.unshift(v):S.transparent===!0?s.unshift(v):t.unshift(v)}function h(g,_){t.length>1&&t.sort(g||NT),r.length>1&&r.sort(_||yg),s.length>1&&s.sort(_||yg)}function m(){for(let g=e,_=o.length;g<_;g++){const S=o[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:s,init:l,push:c,unshift:d,finish:m,sort:h}}function DT(){let o=new WeakMap;function e(r,s){const l=o.get(r);let u;return l===void 0?(u=new Sg,o.set(r,[u])):s>=l.length?(u=new Sg,l.push(u)):u=l[s],u}function t(){o=new WeakMap}return{get:e,dispose:t}}function UT(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Ke};break;case"SpotLight":t={position:new W,direction:new W,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new W,halfWidth:new W,halfHeight:new W};break}return o[e.id]=t,t}}}function OT(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let FT=0;function kT(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function BT(o,e){const t=new UT,r=OT(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new W);const l=new W,u=new ht,c=new ht;function d(m,g){let _=0,S=0,M=0;for(let ue=0;ue<9;ue++)s.probe[ue].set(0,0,0);let E=0,y=0,v=0,C=0,w=0,b=0,z=0,N=0,U=0,F=0,A=0;m.sort(kT);const L=g===!0?Math.PI:1;for(let ue=0,pe=m.length;ue<pe;ue++){const V=m[ue],ne=V.color,ae=V.intensity,le=V.distance,X=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)_+=ne.r*ae*L,S+=ne.g*ae*L,M+=ne.b*ae*L;else if(V.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(V.sh.coefficients[Z],ae);A++}else if(V.isDirectionalLight){const Z=t.get(V);if(Z.color.copy(V.color).multiplyScalar(V.intensity*L),V.castShadow){const j=V.shadow,D=r.get(V);D.shadowBias=j.bias,D.shadowNormalBias=j.normalBias,D.shadowRadius=j.radius,D.shadowMapSize=j.mapSize,s.directionalShadow[E]=D,s.directionalShadowMap[E]=X,s.directionalShadowMatrix[E]=V.shadow.matrix,b++}s.directional[E]=Z,E++}else if(V.isSpotLight){const Z=t.get(V);Z.position.setFromMatrixPosition(V.matrixWorld),Z.color.copy(ne).multiplyScalar(ae*L),Z.distance=le,Z.coneCos=Math.cos(V.angle),Z.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),Z.decay=V.decay,s.spot[v]=Z;const j=V.shadow;if(V.map&&(s.spotLightMap[U]=V.map,U++,j.updateMatrices(V),V.castShadow&&F++),s.spotLightMatrix[v]=j.matrix,V.castShadow){const D=r.get(V);D.shadowBias=j.bias,D.shadowNormalBias=j.normalBias,D.shadowRadius=j.radius,D.shadowMapSize=j.mapSize,s.spotShadow[v]=D,s.spotShadowMap[v]=X,N++}v++}else if(V.isRectAreaLight){const Z=t.get(V);Z.color.copy(ne).multiplyScalar(ae),Z.halfWidth.set(V.width*.5,0,0),Z.halfHeight.set(0,V.height*.5,0),s.rectArea[C]=Z,C++}else if(V.isPointLight){const Z=t.get(V);if(Z.color.copy(V.color).multiplyScalar(V.intensity*L),Z.distance=V.distance,Z.decay=V.decay,V.castShadow){const j=V.shadow,D=r.get(V);D.shadowBias=j.bias,D.shadowNormalBias=j.normalBias,D.shadowRadius=j.radius,D.shadowMapSize=j.mapSize,D.shadowCameraNear=j.camera.near,D.shadowCameraFar=j.camera.far,s.pointShadow[y]=D,s.pointShadowMap[y]=X,s.pointShadowMatrix[y]=V.shadow.matrix,z++}s.point[y]=Z,y++}else if(V.isHemisphereLight){const Z=t.get(V);Z.skyColor.copy(V.color).multiplyScalar(ae*L),Z.groundColor.copy(V.groundColor).multiplyScalar(ae*L),s.hemi[w]=Z,w++}}C>0&&(e.isWebGL2?o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2):o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):o.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=_,s.ambient[1]=S,s.ambient[2]=M;const re=s.hash;(re.directionalLength!==E||re.pointLength!==y||re.spotLength!==v||re.rectAreaLength!==C||re.hemiLength!==w||re.numDirectionalShadows!==b||re.numPointShadows!==z||re.numSpotShadows!==N||re.numSpotMaps!==U||re.numLightProbes!==A)&&(s.directional.length=E,s.spot.length=v,s.rectArea.length=C,s.point.length=y,s.hemi.length=w,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=z,s.pointShadowMap.length=z,s.spotShadow.length=N,s.spotShadowMap.length=N,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=z,s.spotLightMatrix.length=N+U-F,s.spotLightMap.length=U,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=A,re.directionalLength=E,re.pointLength=y,re.spotLength=v,re.rectAreaLength=C,re.hemiLength=w,re.numDirectionalShadows=b,re.numPointShadows=z,re.numSpotShadows=N,re.numSpotMaps=U,re.numLightProbes=A,s.version=FT++)}function h(m,g){let _=0,S=0,M=0,E=0,y=0;const v=g.matrixWorldInverse;for(let C=0,w=m.length;C<w;C++){const b=m[C];if(b.isDirectionalLight){const z=s.directional[_];z.direction.setFromMatrixPosition(b.matrixWorld),l.setFromMatrixPosition(b.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(v),_++}else if(b.isSpotLight){const z=s.spot[M];z.position.setFromMatrixPosition(b.matrixWorld),z.position.applyMatrix4(v),z.direction.setFromMatrixPosition(b.matrixWorld),l.setFromMatrixPosition(b.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(v),M++}else if(b.isRectAreaLight){const z=s.rectArea[E];z.position.setFromMatrixPosition(b.matrixWorld),z.position.applyMatrix4(v),c.identity(),u.copy(b.matrixWorld),u.premultiply(v),c.extractRotation(u),z.halfWidth.set(b.width*.5,0,0),z.halfHeight.set(0,b.height*.5,0),z.halfWidth.applyMatrix4(c),z.halfHeight.applyMatrix4(c),E++}else if(b.isPointLight){const z=s.point[S];z.position.setFromMatrixPosition(b.matrixWorld),z.position.applyMatrix4(v),S++}else if(b.isHemisphereLight){const z=s.hemi[y];z.direction.setFromMatrixPosition(b.matrixWorld),z.direction.transformDirection(v),y++}}}return{setup:d,setupView:h,state:s}}function Mg(o,e){const t=new BT(o,e),r=[],s=[];function l(){r.length=0,s.length=0}function u(g){r.push(g)}function c(g){s.push(g)}function d(g){t.setup(r,g)}function h(g){t.setupView(r,g)}return{init:l,state:{lightsArray:r,shadowsArray:s,lights:t},setupLights:d,setupLightsView:h,pushLight:u,pushShadow:c}}function zT(o,e){let t=new WeakMap;function r(l,u=0){const c=t.get(l);let d;return c===void 0?(d=new Mg(o,e),t.set(l,[d])):u>=c.length?(d=new Mg(o,e),c.push(d)):d=c[u],d}function s(){t=new WeakMap}return{get:r,dispose:s}}class HT extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ax,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class VT extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const GT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WT=`uniform sampler2D shadow_pass;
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
}`;function XT(o,e,t){let r=new cd;const s=new mt,l=new mt,u=new Lt,c=new HT({depthPacking:wx}),d=new VT,h={},m=t.maxTextureSize,g={[Qi]:Ln,[Ln]:Qi,[Ri]:Ri},_=new Dr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:GT,fragmentShader:WT}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const M=new Kn;M.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new hn(M,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jg;let v=this.type;this.render=function(N,U,F){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;const A=o.getRenderTarget(),L=o.getActiveCubeFace(),re=o.getActiveMipmapLevel(),ue=o.state;ue.setBlending(Pr),ue.buffers.color.setClear(1,1,1,1),ue.buffers.depth.setTest(!0),ue.setScissorTest(!1);const pe=v!==Ki&&this.type===Ki,V=v===Ki&&this.type!==Ki;for(let ne=0,ae=N.length;ne<ae;ne++){const le=N[ne],X=le.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const Z=X.getFrameExtents();if(s.multiply(Z),l.copy(X.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(l.x=Math.floor(m/Z.x),s.x=l.x*Z.x,X.mapSize.x=l.x),s.y>m&&(l.y=Math.floor(m/Z.y),s.y=l.y*Z.y,X.mapSize.y=l.y)),X.map===null||pe===!0||V===!0){const D=this.type!==Ki?{minFilter:un,magFilter:un}:{};X.map!==null&&X.map.dispose(),X.map=new ps(s.x,s.y,D),X.map.texture.name=le.name+".shadowMap",X.camera.updateProjectionMatrix()}o.setRenderTarget(X.map),o.clear();const j=X.getViewportCount();for(let D=0;D<j;D++){const G=X.getViewport(D);u.set(l.x*G.x,l.y*G.y,l.x*G.z,l.y*G.w),ue.viewport(u),X.updateMatrices(le,D),r=X.getFrustum(),b(U,F,X.camera,le,this.type)}X.isPointLightShadow!==!0&&this.type===Ki&&C(X,F),X.needsUpdate=!1}v=this.type,y.needsUpdate=!1,o.setRenderTarget(A,L,re)};function C(N,U){const F=e.update(E);_.defines.VSM_SAMPLES!==N.blurSamples&&(_.defines.VSM_SAMPLES=N.blurSamples,S.defines.VSM_SAMPLES=N.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new ps(s.x,s.y)),_.uniforms.shadow_pass.value=N.map.texture,_.uniforms.resolution.value=N.mapSize,_.uniforms.radius.value=N.radius,o.setRenderTarget(N.mapPass),o.clear(),o.renderBufferDirect(U,null,F,_,E,null),S.uniforms.shadow_pass.value=N.mapPass.texture,S.uniforms.resolution.value=N.mapSize,S.uniforms.radius.value=N.radius,o.setRenderTarget(N.map),o.clear(),o.renderBufferDirect(U,null,F,S,E,null)}function w(N,U,F,A){let L=null;const re=F.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(re!==void 0)L=re;else if(L=F.isPointLight===!0?d:c,o.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const ue=L.uuid,pe=U.uuid;let V=h[ue];V===void 0&&(V={},h[ue]=V);let ne=V[pe];ne===void 0&&(ne=L.clone(),V[pe]=ne,U.addEventListener("dispose",z)),L=ne}if(L.visible=U.visible,L.wireframe=U.wireframe,A===Ki?L.side=U.shadowSide!==null?U.shadowSide:U.side:L.side=U.shadowSide!==null?U.shadowSide:g[U.side],L.alphaMap=U.alphaMap,L.alphaTest=U.alphaTest,L.map=U.map,L.clipShadows=U.clipShadows,L.clippingPlanes=U.clippingPlanes,L.clipIntersection=U.clipIntersection,L.displacementMap=U.displacementMap,L.displacementScale=U.displacementScale,L.displacementBias=U.displacementBias,L.wireframeLinewidth=U.wireframeLinewidth,L.linewidth=U.linewidth,F.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const ue=o.properties.get(L);ue.light=F}return L}function b(N,U,F,A,L){if(N.visible===!1)return;if(N.layers.test(U.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&L===Ki)&&(!N.frustumCulled||r.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,N.matrixWorld);const pe=e.update(N),V=N.material;if(Array.isArray(V)){const ne=pe.groups;for(let ae=0,le=ne.length;ae<le;ae++){const X=ne[ae],Z=V[X.materialIndex];if(Z&&Z.visible){const j=w(N,Z,A,L);N.onBeforeShadow(o,N,U,F,pe,j,X),o.renderBufferDirect(F,null,pe,j,N,X),N.onAfterShadow(o,N,U,F,pe,j,X)}}}else if(V.visible){const ne=w(N,V,A,L);N.onBeforeShadow(o,N,U,F,pe,ne,null),o.renderBufferDirect(F,null,pe,ne,N,null),N.onAfterShadow(o,N,U,F,pe,ne,null)}}const ue=N.children;for(let pe=0,V=ue.length;pe<V;pe++)b(ue[pe],U,F,A,L)}function z(N){N.target.removeEventListener("dispose",z);for(const F in h){const A=h[F],L=N.target.uuid;L in A&&(A[L].dispose(),delete A[L])}}}function jT(o,e,t){const r=t.isWebGL2;function s(){let B=!1;const Te=new Lt;let Ae=null;const $e=new Lt(0,0,0,0);return{setMask:function(Xe){Ae!==Xe&&!B&&(o.colorMask(Xe,Xe,Xe,Xe),Ae=Xe)},setLocked:function(Xe){B=Xe},setClear:function(Xe,Tt,At,Vt,rn){rn===!0&&(Xe*=Vt,Tt*=Vt,At*=Vt),Te.set(Xe,Tt,At,Vt),$e.equals(Te)===!1&&(o.clearColor(Xe,Tt,At,Vt),$e.copy(Te))},reset:function(){B=!1,Ae=null,$e.set(-1,0,0,0)}}}function l(){let B=!1,Te=null,Ae=null,$e=null;return{setTest:function(Xe){Xe?Ie(o.DEPTH_TEST):Fe(o.DEPTH_TEST)},setMask:function(Xe){Te!==Xe&&!B&&(o.depthMask(Xe),Te=Xe)},setFunc:function(Xe){if(Ae!==Xe){switch(Xe){case ex:o.depthFunc(o.NEVER);break;case tx:o.depthFunc(o.ALWAYS);break;case nx:o.depthFunc(o.LESS);break;case au:o.depthFunc(o.LEQUAL);break;case ix:o.depthFunc(o.EQUAL);break;case rx:o.depthFunc(o.GEQUAL);break;case sx:o.depthFunc(o.GREATER);break;case ox:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ae=Xe}},setLocked:function(Xe){B=Xe},setClear:function(Xe){$e!==Xe&&(o.clearDepth(Xe),$e=Xe)},reset:function(){B=!1,Te=null,Ae=null,$e=null}}}function u(){let B=!1,Te=null,Ae=null,$e=null,Xe=null,Tt=null,At=null,Vt=null,rn=null;return{setTest:function(St){B||(St?Ie(o.STENCIL_TEST):Fe(o.STENCIL_TEST))},setMask:function(St){Te!==St&&!B&&(o.stencilMask(St),Te=St)},setFunc:function(St,Qt,mn){(Ae!==St||$e!==Qt||Xe!==mn)&&(o.stencilFunc(St,Qt,mn),Ae=St,$e=Qt,Xe=mn)},setOp:function(St,Qt,mn){(Tt!==St||At!==Qt||Vt!==mn)&&(o.stencilOp(St,Qt,mn),Tt=St,At=Qt,Vt=mn)},setLocked:function(St){B=St},setClear:function(St){rn!==St&&(o.clearStencil(St),rn=St)},reset:function(){B=!1,Te=null,Ae=null,$e=null,Xe=null,Tt=null,At=null,Vt=null,rn=null}}}const c=new s,d=new l,h=new u,m=new WeakMap,g=new WeakMap;let _={},S={},M=new WeakMap,E=[],y=null,v=!1,C=null,w=null,b=null,z=null,N=null,U=null,F=null,A=new Ke(0,0,0),L=0,re=!1,ue=null,pe=null,V=null,ne=null,ae=null;const le=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Z=0;const j=o.getParameter(o.VERSION);j.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=Z>=1):j.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=Z>=2);let D=null,G={};const Y=o.getParameter(o.SCISSOR_BOX),oe=o.getParameter(o.VIEWPORT),fe=new Lt().fromArray(Y),ye=new Lt().fromArray(oe);function Me(B,Te,Ae,$e){const Xe=new Uint8Array(4),Tt=o.createTexture();o.bindTexture(B,Tt),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let At=0;At<Ae;At++)r&&(B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY)?o.texImage3D(Te,0,o.RGBA,1,1,$e,0,o.RGBA,o.UNSIGNED_BYTE,Xe):o.texImage2D(Te+At,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Xe);return Tt}const Re={};Re[o.TEXTURE_2D]=Me(o.TEXTURE_2D,o.TEXTURE_2D,1),Re[o.TEXTURE_CUBE_MAP]=Me(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Re[o.TEXTURE_2D_ARRAY]=Me(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Re[o.TEXTURE_3D]=Me(o.TEXTURE_3D,o.TEXTURE_3D,1,1)),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Ie(o.DEPTH_TEST),d.setFunc(au),it(!1),I(nm),Ie(o.CULL_FACE),Be(Pr);function Ie(B){_[B]!==!0&&(o.enable(B),_[B]=!0)}function Fe(B){_[B]!==!1&&(o.disable(B),_[B]=!1)}function ct(B,Te){return S[B]!==Te?(o.bindFramebuffer(B,Te),S[B]=Te,r&&(B===o.DRAW_FRAMEBUFFER&&(S[o.FRAMEBUFFER]=Te),B===o.FRAMEBUFFER&&(S[o.DRAW_FRAMEBUFFER]=Te)),!0):!1}function ee(B,Te){let Ae=E,$e=!1;if(B)if(Ae=M.get(Te),Ae===void 0&&(Ae=[],M.set(Te,Ae)),B.isWebGLMultipleRenderTargets){const Xe=B.texture;if(Ae.length!==Xe.length||Ae[0]!==o.COLOR_ATTACHMENT0){for(let Tt=0,At=Xe.length;Tt<At;Tt++)Ae[Tt]=o.COLOR_ATTACHMENT0+Tt;Ae.length=Xe.length,$e=!0}}else Ae[0]!==o.COLOR_ATTACHMENT0&&(Ae[0]=o.COLOR_ATTACHMENT0,$e=!0);else Ae[0]!==o.BACK&&(Ae[0]=o.BACK,$e=!0);$e&&(t.isWebGL2?o.drawBuffers(Ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ae))}function Yt(B){return y!==B?(o.useProgram(B),y=B,!0):!1}const Ge={[os]:o.FUNC_ADD,[B0]:o.FUNC_SUBTRACT,[z0]:o.FUNC_REVERSE_SUBTRACT};if(r)Ge[sm]=o.MIN,Ge[om]=o.MAX;else{const B=e.get("EXT_blend_minmax");B!==null&&(Ge[sm]=B.MIN_EXT,Ge[om]=B.MAX_EXT)}const et={[H0]:o.ZERO,[V0]:o.ONE,[G0]:o.SRC_COLOR,[Vf]:o.SRC_ALPHA,[K0]:o.SRC_ALPHA_SATURATE,[q0]:o.DST_COLOR,[X0]:o.DST_ALPHA,[W0]:o.ONE_MINUS_SRC_COLOR,[Gf]:o.ONE_MINUS_SRC_ALPHA,[Y0]:o.ONE_MINUS_DST_COLOR,[j0]:o.ONE_MINUS_DST_ALPHA,[$0]:o.CONSTANT_COLOR,[Z0]:o.ONE_MINUS_CONSTANT_COLOR,[Q0]:o.CONSTANT_ALPHA,[J0]:o.ONE_MINUS_CONSTANT_ALPHA};function Be(B,Te,Ae,$e,Xe,Tt,At,Vt,rn,St){if(B===Pr){v===!0&&(Fe(o.BLEND),v=!1);return}if(v===!1&&(Ie(o.BLEND),v=!0),B!==k0){if(B!==C||St!==re){if((w!==os||N!==os)&&(o.blendEquation(o.FUNC_ADD),w=os,N=os),St)switch(B){case oo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Hf:o.blendFunc(o.ONE,o.ONE);break;case im:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case rm:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case oo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Hf:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case im:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case rm:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,z=null,U=null,F=null,A.set(0,0,0),L=0,C=B,re=St}return}Xe=Xe||Te,Tt=Tt||Ae,At=At||$e,(Te!==w||Xe!==N)&&(o.blendEquationSeparate(Ge[Te],Ge[Xe]),w=Te,N=Xe),(Ae!==b||$e!==z||Tt!==U||At!==F)&&(o.blendFuncSeparate(et[Ae],et[$e],et[Tt],et[At]),b=Ae,z=$e,U=Tt,F=At),(Vt.equals(A)===!1||rn!==L)&&(o.blendColor(Vt.r,Vt.g,Vt.b,rn),A.copy(Vt),L=rn),C=B,re=!1}function bt(B,Te){B.side===Ri?Fe(o.CULL_FACE):Ie(o.CULL_FACE);let Ae=B.side===Ln;Te&&(Ae=!Ae),it(Ae),B.blending===oo&&B.transparent===!1?Be(Pr):Be(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),d.setFunc(B.depthFunc),d.setTest(B.depthTest),d.setMask(B.depthWrite),c.setMask(B.colorWrite);const $e=B.stencilWrite;h.setTest($e),$e&&(h.setMask(B.stencilWriteMask),h.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),h.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Q(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ie(o.SAMPLE_ALPHA_TO_COVERAGE):Fe(o.SAMPLE_ALPHA_TO_COVERAGE)}function it(B){ue!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),ue=B)}function I(B){B!==U0?(Ie(o.CULL_FACE),B!==pe&&(B===nm?o.cullFace(o.BACK):B===O0?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Fe(o.CULL_FACE),pe=B}function R(B){B!==V&&(X&&o.lineWidth(B),V=B)}function Q(B,Te,Ae){B?(Ie(o.POLYGON_OFFSET_FILL),(ne!==Te||ae!==Ae)&&(o.polygonOffset(Te,Ae),ne=Te,ae=Ae)):Fe(o.POLYGON_OFFSET_FILL)}function _e(B){B?Ie(o.SCISSOR_TEST):Fe(o.SCISSOR_TEST)}function me(B){B===void 0&&(B=o.TEXTURE0+le-1),D!==B&&(o.activeTexture(B),D=B)}function ve(B,Te,Ae){Ae===void 0&&(D===null?Ae=o.TEXTURE0+le-1:Ae=D);let $e=G[Ae];$e===void 0&&($e={type:void 0,texture:void 0},G[Ae]=$e),($e.type!==B||$e.texture!==Te)&&(D!==Ae&&(o.activeTexture(Ae),D=Ae),o.bindTexture(B,Te||Re[B]),$e.type=B,$e.texture=Te)}function ze(){const B=G[D];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function we(){try{o.compressedTexImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{o.compressedTexImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function We(){try{o.texSubImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{o.texSubImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ut(){try{o.texStorage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Qe(){try{o.texStorage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ve(){try{o.texImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{o.texImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(B){fe.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),fe.copy(B))}function xt(B){ye.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),ye.copy(B))}function Pt(B,Te){let Ae=g.get(Te);Ae===void 0&&(Ae=new WeakMap,g.set(Te,Ae));let $e=Ae.get(B);$e===void 0&&($e=o.getUniformBlockIndex(Te,B.name),Ae.set(B,$e))}function st(B,Te){const $e=g.get(Te).get(B);m.get(Te)!==$e&&(o.uniformBlockBinding(Te,$e,B.__bindingPointIndex),m.set(Te,$e))}function Se(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),r===!0&&(o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null)),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},D=null,G={},S={},M=new WeakMap,E=[],y=null,v=!1,C=null,w=null,b=null,z=null,N=null,U=null,F=null,A=new Ke(0,0,0),L=0,re=!1,ue=null,pe=null,V=null,ne=null,ae=null,fe.set(0,0,o.canvas.width,o.canvas.height),ye.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:Ie,disable:Fe,bindFramebuffer:ct,drawBuffers:ee,useProgram:Yt,setBlending:Be,setMaterial:bt,setFlipSided:it,setCullFace:I,setLineWidth:R,setPolygonOffset:Q,setScissorTest:_e,activeTexture:me,bindTexture:ve,unbindTexture:ze,compressedTexImage2D:we,compressedTexImage3D:Ne,texImage2D:Ve,texImage3D:Ue,updateUBOMapping:Pt,uniformBlockBinding:st,texStorage2D:ut,texStorage3D:Qe,texSubImage2D:We,texSubImage3D:rt,compressedTexSubImage2D:he,compressedTexSubImage3D:gt,scissor:tt,viewport:xt,reset:Se}}function qT(o,e,t,r,s,l,u){const c=s.isWebGL2,d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new WeakMap;let g;const _=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,R){return S?new OffscreenCanvas(I,R):Sa("canvas")}function E(I,R,Q,_e){let me=1;if((I.width>_e||I.height>_e)&&(me=_e/Math.max(I.width,I.height)),me<1||R===!0)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){const ve=R?hu:Math.floor,ze=ve(me*I.width),we=ve(me*I.height);g===void 0&&(g=M(ze,we));const Ne=Q?M(ze,we):g;return Ne.width=ze,Ne.height=we,Ne.getContext("2d").drawImage(I,0,0,ze,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+ze+"x"+we+")."),Ne}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function y(I){return $f(I.width)&&$f(I.height)}function v(I){return c?!1:I.wrapS!==oi||I.wrapT!==oi||I.minFilter!==un&&I.minFilter!==Hn}function C(I,R){return I.generateMipmaps&&R&&I.minFilter!==un&&I.minFilter!==Hn}function w(I){o.generateMipmap(I)}function b(I,R,Q,_e,me=!1){if(c===!1)return R;if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ve=R;if(R===o.RED&&(Q===o.FLOAT&&(ve=o.R32F),Q===o.HALF_FLOAT&&(ve=o.R16F),Q===o.UNSIGNED_BYTE&&(ve=o.R8)),R===o.RED_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ve=o.R8UI),Q===o.UNSIGNED_SHORT&&(ve=o.R16UI),Q===o.UNSIGNED_INT&&(ve=o.R32UI),Q===o.BYTE&&(ve=o.R8I),Q===o.SHORT&&(ve=o.R16I),Q===o.INT&&(ve=o.R32I)),R===o.RG&&(Q===o.FLOAT&&(ve=o.RG32F),Q===o.HALF_FLOAT&&(ve=o.RG16F),Q===o.UNSIGNED_BYTE&&(ve=o.RG8)),R===o.RGBA){const ze=me?uu:Et.getTransfer(_e);Q===o.FLOAT&&(ve=o.RGBA32F),Q===o.HALF_FLOAT&&(ve=o.RGBA16F),Q===o.UNSIGNED_BYTE&&(ve=ze===Ot?o.SRGB8_ALPHA8:o.RGBA8),Q===o.UNSIGNED_SHORT_4_4_4_4&&(ve=o.RGBA4),Q===o.UNSIGNED_SHORT_5_5_5_1&&(ve=o.RGB5_A1)}return(ve===o.R16F||ve===o.R32F||ve===o.RG16F||ve===o.RG32F||ve===o.RGBA16F||ve===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function z(I,R,Q){return C(I,Q)===!0||I.isFramebufferTexture&&I.minFilter!==un&&I.minFilter!==Hn?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function N(I){return I===un||I===jf||I===ru?o.NEAREST:o.LINEAR}function U(I){const R=I.target;R.removeEventListener("dispose",U),A(R),R.isVideoTexture&&m.delete(R)}function F(I){const R=I.target;R.removeEventListener("dispose",F),re(R)}function A(I){const R=r.get(I);if(R.__webglInit===void 0)return;const Q=I.source,_e=_.get(Q);if(_e){const me=_e[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&L(I),Object.keys(_e).length===0&&_.delete(Q)}r.remove(I)}function L(I){const R=r.get(I);o.deleteTexture(R.__webglTexture);const Q=I.source,_e=_.get(Q);delete _e[R.__cacheKey],u.memory.textures--}function re(I){const R=I.texture,Q=r.get(I),_e=r.get(R);if(_e.__webglTexture!==void 0&&(o.deleteTexture(_e.__webglTexture),u.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(Q.__webglFramebuffer[me]))for(let ve=0;ve<Q.__webglFramebuffer[me].length;ve++)o.deleteFramebuffer(Q.__webglFramebuffer[me][ve]);else o.deleteFramebuffer(Q.__webglFramebuffer[me]);Q.__webglDepthbuffer&&o.deleteRenderbuffer(Q.__webglDepthbuffer[me])}else{if(Array.isArray(Q.__webglFramebuffer))for(let me=0;me<Q.__webglFramebuffer.length;me++)o.deleteFramebuffer(Q.__webglFramebuffer[me]);else o.deleteFramebuffer(Q.__webglFramebuffer);if(Q.__webglDepthbuffer&&o.deleteRenderbuffer(Q.__webglDepthbuffer),Q.__webglMultisampledFramebuffer&&o.deleteFramebuffer(Q.__webglMultisampledFramebuffer),Q.__webglColorRenderbuffer)for(let me=0;me<Q.__webglColorRenderbuffer.length;me++)Q.__webglColorRenderbuffer[me]&&o.deleteRenderbuffer(Q.__webglColorRenderbuffer[me]);Q.__webglDepthRenderbuffer&&o.deleteRenderbuffer(Q.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let me=0,ve=R.length;me<ve;me++){const ze=r.get(R[me]);ze.__webglTexture&&(o.deleteTexture(ze.__webglTexture),u.memory.textures--),r.remove(R[me])}r.remove(R),r.remove(I)}let ue=0;function pe(){ue=0}function V(){const I=ue;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),ue+=1,I}function ne(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function ae(I,R){const Q=r.get(I);if(I.isVideoTexture&&bt(I),I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){const _e=I.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(Q,I,R);return}}t.bindTexture(o.TEXTURE_2D,Q.__webglTexture,o.TEXTURE0+R)}function le(I,R){const Q=r.get(I);if(I.version>0&&Q.__version!==I.version){fe(Q,I,R);return}t.bindTexture(o.TEXTURE_2D_ARRAY,Q.__webglTexture,o.TEXTURE0+R)}function X(I,R){const Q=r.get(I);if(I.version>0&&Q.__version!==I.version){fe(Q,I,R);return}t.bindTexture(o.TEXTURE_3D,Q.__webglTexture,o.TEXTURE0+R)}function Z(I,R){const Q=r.get(I);if(I.version>0&&Q.__version!==I.version){ye(Q,I,R);return}t.bindTexture(o.TEXTURE_CUBE_MAP,Q.__webglTexture,o.TEXTURE0+R)}const j={[ho]:o.REPEAT,[oi]:o.CLAMP_TO_EDGE,[lu]:o.MIRRORED_REPEAT},D={[un]:o.NEAREST,[jf]:o.NEAREST_MIPMAP_NEAREST,[ru]:o.NEAREST_MIPMAP_LINEAR,[Hn]:o.LINEAR,[n_]:o.LINEAR_MIPMAP_NEAREST,[hs]:o.LINEAR_MIPMAP_LINEAR},G={[Cx]:o.NEVER,[Dx]:o.ALWAYS,[bx]:o.LESS,[h_]:o.LEQUAL,[Lx]:o.EQUAL,[Nx]:o.GEQUAL,[Px]:o.GREATER,[Ix]:o.NOTEQUAL};function Y(I,R,Q){if(Q?(o.texParameteri(I,o.TEXTURE_WRAP_S,j[R.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,j[R.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,j[R.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,D[R.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,D[R.minFilter])):(o.texParameteri(I,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(I,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,o.CLAMP_TO_EDGE),(R.wrapS!==oi||R.wrapT!==oi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),o.texParameteri(I,o.TEXTURE_MAG_FILTER,N(R.magFilter)),o.texParameteri(I,o.TEXTURE_MIN_FILTER,N(R.minFilter)),R.minFilter!==un&&R.minFilter!==Hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),R.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,G[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const _e=e.get("EXT_texture_filter_anisotropic");if(R.magFilter===un||R.minFilter!==ru&&R.minFilter!==hs||R.type===$i&&e.has("OES_texture_float_linear")===!1||c===!1&&R.type===xa&&e.has("OES_texture_half_float_linear")===!1)return;(R.anisotropy>1||r.get(R).__currentAnisotropy)&&(o.texParameterf(I,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy)}}function oe(I,R){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",U));const _e=R.source;let me=_.get(_e);me===void 0&&(me={},_.set(_e,me));const ve=ne(R);if(ve!==I.__cacheKey){me[ve]===void 0&&(me[ve]={texture:o.createTexture(),usedTimes:0},u.memory.textures++,Q=!0),me[ve].usedTimes++;const ze=me[I.__cacheKey];ze!==void 0&&(me[I.__cacheKey].usedTimes--,ze.usedTimes===0&&L(R)),I.__cacheKey=ve,I.__webglTexture=me[ve].texture}return Q}function fe(I,R,Q){let _e=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_e=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_e=o.TEXTURE_3D);const me=oe(I,R),ve=R.source;t.bindTexture(_e,I.__webglTexture,o.TEXTURE0+Q);const ze=r.get(ve);if(ve.version!==ze.__version||me===!0){t.activeTexture(o.TEXTURE0+Q);const we=Et.getPrimaries(Et.workingColorSpace),Ne=R.colorSpace===li?null:Et.getPrimaries(R.colorSpace),We=R.colorSpace===li||we===Ne?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);const rt=v(R)&&y(R.image)===!1;let he=E(R.image,rt,!1,s.maxTextureSize);he=it(R,he);const gt=y(he)||c,ut=l.convert(R.format,R.colorSpace);let Qe=l.convert(R.type),Ve=b(R.internalFormat,ut,Qe,R.colorSpace,R.isVideoTexture);Y(_e,R,gt);let Ue;const tt=R.mipmaps,xt=c&&R.isVideoTexture!==!0&&Ve!==c_,Pt=ze.__version===void 0||me===!0,st=z(R,he,gt);if(R.isDepthTexture)Ve=o.DEPTH_COMPONENT,c?R.type===$i?Ve=o.DEPTH_COMPONENT32F:R.type===Cr?Ve=o.DEPTH_COMPONENT24:R.type===cs?Ve=o.DEPTH24_STENCIL8:Ve=o.DEPTH_COMPONENT16:R.type===$i&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),R.format===fs&&Ve===o.DEPTH_COMPONENT&&R.type!==od&&R.type!==Cr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),R.type=Cr,Qe=l.convert(R.type)),R.format===po&&Ve===o.DEPTH_COMPONENT&&(Ve=o.DEPTH_STENCIL,R.type!==cs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),R.type=cs,Qe=l.convert(R.type))),Pt&&(xt?t.texStorage2D(o.TEXTURE_2D,1,Ve,he.width,he.height):t.texImage2D(o.TEXTURE_2D,0,Ve,he.width,he.height,0,ut,Qe,null));else if(R.isDataTexture)if(tt.length>0&&gt){xt&&Pt&&t.texStorage2D(o.TEXTURE_2D,st,Ve,tt[0].width,tt[0].height);for(let Se=0,B=tt.length;Se<B;Se++)Ue=tt[Se],xt?t.texSubImage2D(o.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,ut,Qe,Ue.data):t.texImage2D(o.TEXTURE_2D,Se,Ve,Ue.width,Ue.height,0,ut,Qe,Ue.data);R.generateMipmaps=!1}else xt?(Pt&&t.texStorage2D(o.TEXTURE_2D,st,Ve,he.width,he.height),t.texSubImage2D(o.TEXTURE_2D,0,0,0,he.width,he.height,ut,Qe,he.data)):t.texImage2D(o.TEXTURE_2D,0,Ve,he.width,he.height,0,ut,Qe,he.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){xt&&Pt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,st,Ve,tt[0].width,tt[0].height,he.depth);for(let Se=0,B=tt.length;Se<B;Se++)Ue=tt[Se],R.format!==ai?ut!==null?xt?t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Se,0,0,0,Ue.width,Ue.height,he.depth,ut,Ue.data,0,0):t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Se,Ve,Ue.width,Ue.height,he.depth,0,Ue.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?t.texSubImage3D(o.TEXTURE_2D_ARRAY,Se,0,0,0,Ue.width,Ue.height,he.depth,ut,Qe,Ue.data):t.texImage3D(o.TEXTURE_2D_ARRAY,Se,Ve,Ue.width,Ue.height,he.depth,0,ut,Qe,Ue.data)}else{xt&&Pt&&t.texStorage2D(o.TEXTURE_2D,st,Ve,tt[0].width,tt[0].height);for(let Se=0,B=tt.length;Se<B;Se++)Ue=tt[Se],R.format!==ai?ut!==null?xt?t.compressedTexSubImage2D(o.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,ut,Ue.data):t.compressedTexImage2D(o.TEXTURE_2D,Se,Ve,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?t.texSubImage2D(o.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,ut,Qe,Ue.data):t.texImage2D(o.TEXTURE_2D,Se,Ve,Ue.width,Ue.height,0,ut,Qe,Ue.data)}else if(R.isDataArrayTexture)xt?(Pt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,st,Ve,he.width,he.height,he.depth),t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ut,Qe,he.data)):t.texImage3D(o.TEXTURE_2D_ARRAY,0,Ve,he.width,he.height,he.depth,0,ut,Qe,he.data);else if(R.isData3DTexture)xt?(Pt&&t.texStorage3D(o.TEXTURE_3D,st,Ve,he.width,he.height,he.depth),t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ut,Qe,he.data)):t.texImage3D(o.TEXTURE_3D,0,Ve,he.width,he.height,he.depth,0,ut,Qe,he.data);else if(R.isFramebufferTexture){if(Pt)if(xt)t.texStorage2D(o.TEXTURE_2D,st,Ve,he.width,he.height);else{let Se=he.width,B=he.height;for(let Te=0;Te<st;Te++)t.texImage2D(o.TEXTURE_2D,Te,Ve,Se,B,0,ut,Qe,null),Se>>=1,B>>=1}}else if(tt.length>0&&gt){xt&&Pt&&t.texStorage2D(o.TEXTURE_2D,st,Ve,tt[0].width,tt[0].height);for(let Se=0,B=tt.length;Se<B;Se++)Ue=tt[Se],xt?t.texSubImage2D(o.TEXTURE_2D,Se,0,0,ut,Qe,Ue):t.texImage2D(o.TEXTURE_2D,Se,Ve,ut,Qe,Ue);R.generateMipmaps=!1}else xt?(Pt&&t.texStorage2D(o.TEXTURE_2D,st,Ve,he.width,he.height),t.texSubImage2D(o.TEXTURE_2D,0,0,0,ut,Qe,he)):t.texImage2D(o.TEXTURE_2D,0,Ve,ut,Qe,he);C(R,gt)&&w(_e),ze.__version=ve.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ye(I,R,Q){if(R.image.length!==6)return;const _e=oe(I,R),me=R.source;t.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+Q);const ve=r.get(me);if(me.version!==ve.__version||_e===!0){t.activeTexture(o.TEXTURE0+Q);const ze=Et.getPrimaries(Et.workingColorSpace),we=R.colorSpace===li?null:Et.getPrimaries(R.colorSpace),Ne=R.colorSpace===li||ze===we?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const We=R.isCompressedTexture||R.image[0].isCompressedTexture,rt=R.image[0]&&R.image[0].isDataTexture,he=[];for(let Se=0;Se<6;Se++)!We&&!rt?he[Se]=E(R.image[Se],!1,!0,s.maxCubemapSize):he[Se]=rt?R.image[Se].image:R.image[Se],he[Se]=it(R,he[Se]);const gt=he[0],ut=y(gt)||c,Qe=l.convert(R.format,R.colorSpace),Ve=l.convert(R.type),Ue=b(R.internalFormat,Qe,Ve,R.colorSpace),tt=c&&R.isVideoTexture!==!0,xt=ve.__version===void 0||_e===!0;let Pt=z(R,gt,ut);Y(o.TEXTURE_CUBE_MAP,R,ut);let st;if(We){tt&&xt&&t.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,Ue,gt.width,gt.height);for(let Se=0;Se<6;Se++){st=he[Se].mipmaps;for(let B=0;B<st.length;B++){const Te=st[B];R.format!==ai?Qe!==null?tt?t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,B,0,0,Te.width,Te.height,Qe,Te.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,B,Ue,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,B,0,0,Te.width,Te.height,Qe,Ve,Te.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,B,Ue,Te.width,Te.height,0,Qe,Ve,Te.data)}}}else{st=R.mipmaps,tt&&xt&&(st.length>0&&Pt++,t.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,Ue,he[0].width,he[0].height));for(let Se=0;Se<6;Se++)if(rt){tt?t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,he[Se].width,he[Se].height,Qe,Ve,he[Se].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ue,he[Se].width,he[Se].height,0,Qe,Ve,he[Se].data);for(let B=0;B<st.length;B++){const Ae=st[B].image[Se].image;tt?t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,B+1,0,0,Ae.width,Ae.height,Qe,Ve,Ae.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,B+1,Ue,Ae.width,Ae.height,0,Qe,Ve,Ae.data)}}else{tt?t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Qe,Ve,he[Se]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ue,Qe,Ve,he[Se]);for(let B=0;B<st.length;B++){const Te=st[B];tt?t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,B+1,0,0,Qe,Ve,Te.image[Se]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Se,B+1,Ue,Qe,Ve,Te.image[Se])}}}C(R,ut)&&w(o.TEXTURE_CUBE_MAP),ve.__version=me.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Me(I,R,Q,_e,me,ve){const ze=l.convert(Q.format,Q.colorSpace),we=l.convert(Q.type),Ne=b(Q.internalFormat,ze,we,Q.colorSpace);if(!r.get(R).__hasExternalTextures){const rt=Math.max(1,R.width>>ve),he=Math.max(1,R.height>>ve);me===o.TEXTURE_3D||me===o.TEXTURE_2D_ARRAY?t.texImage3D(me,ve,Ne,rt,he,R.depth,0,ze,we,null):t.texImage2D(me,ve,Ne,rt,he,0,ze,we,null)}t.bindFramebuffer(o.FRAMEBUFFER,I),Be(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_e,me,r.get(Q).__webglTexture,0,et(R)):(me===o.TEXTURE_2D||me>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_e,me,r.get(Q).__webglTexture,ve),t.bindFramebuffer(o.FRAMEBUFFER,null)}function Re(I,R,Q){if(o.bindRenderbuffer(o.RENDERBUFFER,I),R.depthBuffer&&!R.stencilBuffer){let _e=c===!0?o.DEPTH_COMPONENT24:o.DEPTH_COMPONENT16;if(Q||Be(R)){const me=R.depthTexture;me&&me.isDepthTexture&&(me.type===$i?_e=o.DEPTH_COMPONENT32F:me.type===Cr&&(_e=o.DEPTH_COMPONENT24));const ve=et(R);Be(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ve,_e,R.width,R.height):o.renderbufferStorageMultisample(o.RENDERBUFFER,ve,_e,R.width,R.height)}else o.renderbufferStorage(o.RENDERBUFFER,_e,R.width,R.height);o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,I)}else if(R.depthBuffer&&R.stencilBuffer){const _e=et(R);Q&&Be(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,_e,o.DEPTH24_STENCIL8,R.width,R.height):Be(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,_e,o.DEPTH24_STENCIL8,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_STENCIL,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.RENDERBUFFER,I)}else{const _e=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let me=0;me<_e.length;me++){const ve=_e[me],ze=l.convert(ve.format,ve.colorSpace),we=l.convert(ve.type),Ne=b(ve.internalFormat,ze,we,ve.colorSpace),We=et(R);Q&&Be(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,We,Ne,R.width,R.height):Be(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,We,Ne,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Ne,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ie(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ae(R.depthTexture,0);const _e=r.get(R.depthTexture).__webglTexture,me=et(R);if(R.depthTexture.format===fs)Be(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_e,0,me):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_e,0);else if(R.depthTexture.format===po)Be(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_e,0,me):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Fe(I){const R=r.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Ie(R.__webglFramebuffer,I)}else if(Q){R.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)t.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[_e]),R.__webglDepthbuffer[_e]=o.createRenderbuffer(),Re(R.__webglDepthbuffer[_e],I,!1)}else t.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer=o.createRenderbuffer(),Re(R.__webglDepthbuffer,I,!1);t.bindFramebuffer(o.FRAMEBUFFER,null)}function ct(I,R,Q){const _e=r.get(I);R!==void 0&&Me(_e.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Q!==void 0&&Fe(I)}function ee(I){const R=I.texture,Q=r.get(I),_e=r.get(R);I.addEventListener("dispose",F),I.isWebGLMultipleRenderTargets!==!0&&(_e.__webglTexture===void 0&&(_e.__webglTexture=o.createTexture()),_e.__version=R.version,u.memory.textures++);const me=I.isWebGLCubeRenderTarget===!0,ve=I.isWebGLMultipleRenderTargets===!0,ze=y(I)||c;if(me){Q.__webglFramebuffer=[];for(let we=0;we<6;we++)if(c&&R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer[we]=[];for(let Ne=0;Ne<R.mipmaps.length;Ne++)Q.__webglFramebuffer[we][Ne]=o.createFramebuffer()}else Q.__webglFramebuffer[we]=o.createFramebuffer()}else{if(c&&R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer=[];for(let we=0;we<R.mipmaps.length;we++)Q.__webglFramebuffer[we]=o.createFramebuffer()}else Q.__webglFramebuffer=o.createFramebuffer();if(ve)if(s.drawBuffers){const we=I.texture;for(let Ne=0,We=we.length;Ne<We;Ne++){const rt=r.get(we[Ne]);rt.__webglTexture===void 0&&(rt.__webglTexture=o.createTexture(),u.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(c&&I.samples>0&&Be(I)===!1){const we=ve?R:[R];Q.__webglMultisampledFramebuffer=o.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Ne=0;Ne<we.length;Ne++){const We=we[Ne];Q.__webglColorRenderbuffer[Ne]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Q.__webglColorRenderbuffer[Ne]);const rt=l.convert(We.format,We.colorSpace),he=l.convert(We.type),gt=b(We.internalFormat,rt,he,We.colorSpace,I.isXRRenderTarget===!0),ut=et(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,ut,gt,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.RENDERBUFFER,Q.__webglColorRenderbuffer[Ne])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=o.createRenderbuffer(),Re(Q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(me){t.bindTexture(o.TEXTURE_CUBE_MAP,_e.__webglTexture),Y(o.TEXTURE_CUBE_MAP,R,ze);for(let we=0;we<6;we++)if(c&&R.mipmaps&&R.mipmaps.length>0)for(let Ne=0;Ne<R.mipmaps.length;Ne++)Me(Q.__webglFramebuffer[we][Ne],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne);else Me(Q.__webglFramebuffer[we],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);C(R,ze)&&w(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){const we=I.texture;for(let Ne=0,We=we.length;Ne<We;Ne++){const rt=we[Ne],he=r.get(rt);t.bindTexture(o.TEXTURE_2D,he.__webglTexture),Y(o.TEXTURE_2D,rt,ze),Me(Q.__webglFramebuffer,I,rt,o.COLOR_ATTACHMENT0+Ne,o.TEXTURE_2D,0),C(rt,ze)&&w(o.TEXTURE_2D)}t.unbindTexture()}else{let we=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(c?we=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(we,_e.__webglTexture),Y(we,R,ze),c&&R.mipmaps&&R.mipmaps.length>0)for(let Ne=0;Ne<R.mipmaps.length;Ne++)Me(Q.__webglFramebuffer[Ne],I,R,o.COLOR_ATTACHMENT0,we,Ne);else Me(Q.__webglFramebuffer,I,R,o.COLOR_ATTACHMENT0,we,0);C(R,ze)&&w(we),t.unbindTexture()}I.depthBuffer&&Fe(I)}function Yt(I){const R=y(I)||c,Q=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let _e=0,me=Q.length;_e<me;_e++){const ve=Q[_e];if(C(ve,R)){const ze=I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,we=r.get(ve).__webglTexture;t.bindTexture(ze,we),w(ze),t.unbindTexture()}}}function Ge(I){if(c&&I.samples>0&&Be(I)===!1){const R=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],Q=I.width,_e=I.height;let me=o.COLOR_BUFFER_BIT;const ve=[],ze=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,we=r.get(I),Ne=I.isWebGLMultipleRenderTargets===!0;if(Ne)for(let We=0;We<R.length;We++)t.bindFramebuffer(o.FRAMEBUFFER,we.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+We,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,we.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+We,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let We=0;We<R.length;We++){ve.push(o.COLOR_ATTACHMENT0+We),I.depthBuffer&&ve.push(ze);const rt=we.__ignoreDepthValues!==void 0?we.__ignoreDepthValues:!1;if(rt===!1&&(I.depthBuffer&&(me|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&(me|=o.STENCIL_BUFFER_BIT)),Ne&&o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,we.__webglColorRenderbuffer[We]),rt===!0&&(o.invalidateFramebuffer(o.READ_FRAMEBUFFER,[ze]),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[ze])),Ne){const he=r.get(R[We]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,he,0)}o.blitFramebuffer(0,0,Q,_e,0,0,Q,_e,me,o.NEAREST),h&&o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ve)}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ne)for(let We=0;We<R.length;We++){t.bindFramebuffer(o.FRAMEBUFFER,we.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+We,o.RENDERBUFFER,we.__webglColorRenderbuffer[We]);const rt=r.get(R[We]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,we.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+We,o.TEXTURE_2D,rt,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}}function et(I){return Math.min(s.maxSamples,I.samples)}function Be(I){const R=r.get(I);return c&&I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function bt(I){const R=u.render.frame;m.get(I)!==R&&(m.set(I,R),I.update())}function it(I,R){const Q=I.colorSpace,_e=I.format,me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===Kf||Q!==cn&&Q!==li&&(Et.getTransfer(Q)===Ot?c===!1?e.has("EXT_sRGB")===!0&&_e===ai?(I.format=Kf,I.minFilter=Hn,I.generateMipmaps=!1):R=m_.sRGBToLinear(R):(_e!==ai||me!==Nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),R}this.allocateTextureUnit=V,this.resetTextureUnits=pe,this.setTexture2D=ae,this.setTexture2DArray=le,this.setTexture3D=X,this.setTextureCube=Z,this.rebindTextures=ct,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Be}function YT(o,e,t){const r=t.isWebGL2;function s(l,u=li){let c;const d=Et.getTransfer(u);if(l===Nr)return o.UNSIGNED_BYTE;if(l===r_)return o.UNSIGNED_SHORT_4_4_4_4;if(l===s_)return o.UNSIGNED_SHORT_5_5_5_1;if(l===gx)return o.BYTE;if(l===_x)return o.SHORT;if(l===od)return o.UNSIGNED_SHORT;if(l===i_)return o.INT;if(l===Cr)return o.UNSIGNED_INT;if(l===$i)return o.FLOAT;if(l===xa)return r?o.HALF_FLOAT:(c=e.get("OES_texture_half_float"),c!==null?c.HALF_FLOAT_OES:null);if(l===vx)return o.ALPHA;if(l===ai)return o.RGBA;if(l===xx)return o.LUMINANCE;if(l===yx)return o.LUMINANCE_ALPHA;if(l===fs)return o.DEPTH_COMPONENT;if(l===po)return o.DEPTH_STENCIL;if(l===Kf)return c=e.get("EXT_sRGB"),c!==null?c.SRGB_ALPHA_EXT:null;if(l===o_)return o.RED;if(l===a_)return o.RED_INTEGER;if(l===Sx)return o.RG;if(l===l_)return o.RG_INTEGER;if(l===u_)return o.RGBA_INTEGER;if(l===rf||l===sf||l===of||l===af)if(d===Ot)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(l===rf)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(l===sf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(l===of)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(l===af)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(l===rf)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(l===sf)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(l===of)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(l===af)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(l===lm||l===um||l===cm||l===fm)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(l===lm)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(l===um)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(l===cm)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(l===fm)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(l===c_)return c=e.get("WEBGL_compressed_texture_etc1"),c!==null?c.COMPRESSED_RGB_ETC1_WEBGL:null;if(l===dm||l===hm)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(l===dm)return d===Ot?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(l===hm)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(l===pm||l===mm||l===gm||l===_m||l===vm||l===xm||l===ym||l===Sm||l===Mm||l===Em||l===Tm||l===Am||l===wm||l===Rm)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(l===pm)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(l===mm)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(l===gm)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(l===_m)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(l===vm)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(l===xm)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(l===ym)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(l===Sm)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(l===Mm)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(l===Em)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(l===Tm)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(l===Am)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(l===wm)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(l===Rm)return d===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(l===lf||l===Cm||l===bm)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(l===lf)return d===Ot?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(l===Cm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(l===bm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(l===Mx||l===Lm||l===Pm||l===Im)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(l===lf)return c.COMPRESSED_RED_RGTC1_EXT;if(l===Lm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(l===Pm)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(l===Im)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return l===cs?r?o.UNSIGNED_INT_24_8:(c=e.get("WEBGL_depth_texture"),c!==null?c.UNSIGNED_INT_24_8_WEBGL:null):o[l]!==void 0?o[l]:null}return{convert:s}}class KT extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Yn extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $T={type:"move"};class If{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let s=null,l=null,u=null;const c=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const E of e.hand.values()){const y=t.getJointPose(E,r),v=this._getHandJoint(h,E);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const m=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],_=m.position.distanceTo(g.position),S=.02,M=.005;h.inputState.pinching&&_>S+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&_<=S-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1));c!==null&&(s=t.getPose(e.targetRaySpace,r),s===null&&l!==null&&(s=l),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent($T)))}return c!==null&&(c.visible=s!==null),d!==null&&(d.visible=l!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Yn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class ZT extends yo{constructor(e,t){super();const r=this;let s=null,l=1,u=null,c="local-floor",d=1,h=null,m=null,g=null,_=null,S=null,M=null;const E=t.getContextAttributes();let y=null,v=null;const C=[],w=[],b=new mt;let z=null;const N=new bn;N.layers.enable(1),N.viewport=new Lt;const U=new bn;U.layers.enable(2),U.viewport=new Lt;const F=[N,U],A=new KT;A.layers.enable(1),A.layers.enable(2);let L=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=C[Y];return oe===void 0&&(oe=new If,C[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=C[Y];return oe===void 0&&(oe=new If,C[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=C[Y];return oe===void 0&&(oe=new If,C[Y]=oe),oe.getHandSpace()};function ue(Y){const oe=w.indexOf(Y.inputSource);if(oe===-1)return;const fe=C[oe];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,h||u),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function pe(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",pe),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<C.length;Y++){const oe=w[Y];oe!==null&&(w[Y]=null,C[Y].disconnect(oe))}L=null,re=null,e.setRenderTarget(y),S=null,_=null,g=null,s=null,v=null,G.stop(),r.isPresenting=!1,e.setPixelRatio(z),e.setSize(b.width,b.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){l=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){c=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return g},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",pe),s.addEventListener("inputsourceschange",V),E.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const oe={antialias:s.renderState.layers===void 0?E.antialias:!0,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),v=new ps(S.framebufferWidth,S.framebufferHeight,{format:ai,type:Nr,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil})}else{let oe=null,fe=null,ye=null;E.depth&&(ye=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=E.stencil?po:fs,fe=E.stencil?cs:Cr);const Me={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:l};g=new XRWebGLBinding(s,t),_=g.createProjectionLayer(Me),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),v=new ps(_.textureWidth,_.textureHeight,{format:ai,type:Nr,depthTexture:new R_(_.textureWidth,_.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0});const Re=e.properties.get(v);Re.__ignoreDepthValues=_.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await s.requestReferenceSpace(c),G.setContext(s),G.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function V(Y){for(let oe=0;oe<Y.removed.length;oe++){const fe=Y.removed[oe],ye=w.indexOf(fe);ye>=0&&(w[ye]=null,C[ye].disconnect(fe))}for(let oe=0;oe<Y.added.length;oe++){const fe=Y.added[oe];let ye=w.indexOf(fe);if(ye===-1){for(let Re=0;Re<C.length;Re++)if(Re>=w.length){w.push(fe),ye=Re;break}else if(w[Re]===null){w[Re]=fe,ye=Re;break}if(ye===-1)break}const Me=C[ye];Me&&Me.connect(fe)}}const ne=new W,ae=new W;function le(Y,oe,fe){ne.setFromMatrixPosition(oe.matrixWorld),ae.setFromMatrixPosition(fe.matrixWorld);const ye=ne.distanceTo(ae),Me=oe.projectionMatrix.elements,Re=fe.projectionMatrix.elements,Ie=Me[14]/(Me[10]-1),Fe=Me[14]/(Me[10]+1),ct=(Me[9]+1)/Me[5],ee=(Me[9]-1)/Me[5],Yt=(Me[8]-1)/Me[0],Ge=(Re[8]+1)/Re[0],et=Ie*Yt,Be=Ie*Ge,bt=ye/(-Yt+Ge),it=bt*-Yt;oe.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(it),Y.translateZ(bt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();const I=Ie+bt,R=Fe+bt,Q=et-it,_e=Be+(ye-it),me=ct*Fe/R*I,ve=ee*Fe/R*I;Y.projectionMatrix.makePerspective(Q,_e,me,ve,I,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function X(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;A.near=U.near=N.near=Y.near,A.far=U.far=N.far=Y.far,(L!==A.near||re!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,re=A.far);const oe=Y.parent,fe=A.cameras;X(A,oe);for(let ye=0;ye<fe.length;ye++)X(fe[ye],oe);fe.length===2?le(A,N,U):A.projectionMatrix.copy(N.projectionMatrix),Z(Y,A,oe)};function Z(Y,oe,fe){fe===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=go*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(_===null&&S===null))return d},this.setFoveation=function(Y){d=Y,_!==null&&(_.fixedFoveation=Y),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Y)};let j=null;function D(Y,oe){if(m=oe.getViewerPose(h||u),M=oe,m!==null){const fe=m.views;S!==null&&(e.setRenderTargetFramebuffer(v,S.framebuffer),e.setRenderTarget(v));let ye=!1;fe.length!==A.cameras.length&&(A.cameras.length=0,ye=!0);for(let Me=0;Me<fe.length;Me++){const Re=fe[Me];let Ie=null;if(S!==null)Ie=S.getViewport(Re);else{const ct=g.getViewSubImage(_,Re);Ie=ct.viewport,Me===0&&(e.setRenderTargetTextures(v,ct.colorTexture,_.ignoreDepthValues?void 0:ct.depthStencilTexture),e.setRenderTarget(v))}let Fe=F[Me];Fe===void 0&&(Fe=new bn,Fe.layers.enable(Me),Fe.viewport=new Lt,F[Me]=Fe),Fe.matrix.fromArray(Re.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Re.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Me===0&&(A.matrix.copy(Fe.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ye===!0&&A.cameras.push(Fe)}}for(let fe=0;fe<C.length;fe++){const ye=w[fe],Me=C[fe];ye!==null&&Me!==void 0&&Me.update(ye,oe,h||u)}j&&j(Y,oe),oe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:oe}),M=null}const G=new w_;G.setAnimationLoop(D),this.setAnimationLoop=function(Y){j=Y},this.dispose=function(){}}}function QT(o,e){function t(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,M_(o)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function s(y,v,C,w,b){v.isMeshBasicMaterial||v.isMeshLambertMaterial?l(y,v):v.isMeshToonMaterial?(l(y,v),g(y,v)):v.isMeshPhongMaterial?(l(y,v),m(y,v)):v.isMeshStandardMaterial?(l(y,v),_(y,v),v.isMeshPhysicalMaterial&&S(y,v,b)):v.isMeshMatcapMaterial?(l(y,v),M(y,v)):v.isMeshDepthMaterial?l(y,v):v.isMeshDistanceMaterial?(l(y,v),E(y,v)):v.isMeshNormalMaterial?l(y,v):v.isLineBasicMaterial?(u(y,v),v.isLineDashedMaterial&&c(y,v)):v.isPointsMaterial?d(y,v,C,w):v.isSpriteMaterial?h(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,t(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Ln&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,t(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Ln&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,t(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,t(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const C=e.get(v).envMap;if(C&&(y.envMap.value=C,y.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap){y.lightMap.value=v.lightMap;const w=o._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=v.lightMapIntensity*w,t(v.lightMap,y.lightMapTransform)}v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,y.aoMapTransform))}function u(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform))}function c(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function d(y,v,C,w){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*C,y.scale.value=w*.5,v.map&&(y.map.value=v.map,t(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function m(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function g(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function _(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,y.roughnessMapTransform)),e.get(v).envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function S(y,v,C){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Ln&&y.clearcoatNormalScale.value.negate())),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=C.texture,y.transmissionSamplerSize.value.set(C.width,C.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,v){v.matcap&&(y.matcap.value=v.matcap)}function E(y,v){const C=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(C.matrixWorld),y.nearDistance.value=C.shadow.camera.near,y.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:s}}function JT(o,e,t,r){let s={},l={},u=[];const c=t.isWebGL2?o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS):0;function d(C,w){const b=w.program;r.uniformBlockBinding(C,b)}function h(C,w){let b=s[C.id];b===void 0&&(M(C),b=m(C),s[C.id]=b,C.addEventListener("dispose",y));const z=w.program;r.updateUBOMapping(C,z);const N=e.render.frame;l[C.id]!==N&&(_(C),l[C.id]=N)}function m(C){const w=g();C.__bindingPointIndex=w;const b=o.createBuffer(),z=C.__size,N=C.usage;return o.bindBuffer(o.UNIFORM_BUFFER,b),o.bufferData(o.UNIFORM_BUFFER,z,N),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,w,b),b}function g(){for(let C=0;C<c;C++)if(u.indexOf(C)===-1)return u.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(C){const w=s[C.id],b=C.uniforms,z=C.__cache;o.bindBuffer(o.UNIFORM_BUFFER,w);for(let N=0,U=b.length;N<U;N++){const F=Array.isArray(b[N])?b[N]:[b[N]];for(let A=0,L=F.length;A<L;A++){const re=F[A];if(S(re,N,A,z)===!0){const ue=re.__offset,pe=Array.isArray(re.value)?re.value:[re.value];let V=0;for(let ne=0;ne<pe.length;ne++){const ae=pe[ne],le=E(ae);typeof ae=="number"||typeof ae=="boolean"?(re.__data[0]=ae,o.bufferSubData(o.UNIFORM_BUFFER,ue+V,re.__data)):ae.isMatrix3?(re.__data[0]=ae.elements[0],re.__data[1]=ae.elements[1],re.__data[2]=ae.elements[2],re.__data[3]=0,re.__data[4]=ae.elements[3],re.__data[5]=ae.elements[4],re.__data[6]=ae.elements[5],re.__data[7]=0,re.__data[8]=ae.elements[6],re.__data[9]=ae.elements[7],re.__data[10]=ae.elements[8],re.__data[11]=0):(ae.toArray(re.__data,V),V+=le.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ue,re.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(C,w,b,z){const N=C.value,U=w+"_"+b;if(z[U]===void 0)return typeof N=="number"||typeof N=="boolean"?z[U]=N:z[U]=N.clone(),!0;{const F=z[U];if(typeof N=="number"||typeof N=="boolean"){if(F!==N)return z[U]=N,!0}else if(F.equals(N)===!1)return F.copy(N),!0}return!1}function M(C){const w=C.uniforms;let b=0;const z=16;for(let U=0,F=w.length;U<F;U++){const A=Array.isArray(w[U])?w[U]:[w[U]];for(let L=0,re=A.length;L<re;L++){const ue=A[L],pe=Array.isArray(ue.value)?ue.value:[ue.value];for(let V=0,ne=pe.length;V<ne;V++){const ae=pe[V],le=E(ae),X=b%z;X!==0&&z-X<le.boundary&&(b+=z-X),ue.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),ue.__offset=b,b+=le.storage}}}const N=b%z;return N>0&&(b+=z-N),C.__size=b,C.__cache={},this}function E(C){const w={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(w.boundary=4,w.storage=4):C.isVector2?(w.boundary=8,w.storage=8):C.isVector3||C.isColor?(w.boundary=16,w.storage=12):C.isVector4?(w.boundary=16,w.storage=16):C.isMatrix3?(w.boundary=48,w.storage=48):C.isMatrix4?(w.boundary=64,w.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),w}function y(C){const w=C.target;w.removeEventListener("dispose",y);const b=u.indexOf(w.__bindingPointIndex);u.splice(b,1),o.deleteBuffer(s[w.id]),delete s[w.id],delete l[w.id]}function v(){for(const C in s)o.deleteBuffer(s[C]);u=[],s={},l={}}return{bind:d,update:h,dispose:v}}class N_{constructor(e={}){const{canvas:t=$x(),context:r=null,depth:s=!0,stencil:l=!0,alpha:u=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1}=e;this.isWebGLRenderer=!0;let _;r!==null?_=r.getContextAttributes().alpha:_=u;const S=new Uint32Array(4),M=new Int32Array(4);let E=null,y=null;const v=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this._useLegacyLights=!1,this.toneMapping=Ir,this.toneMappingExposure=1;const w=this;let b=!1,z=0,N=0,U=null,F=-1,A=null;const L=new Lt,re=new Lt;let ue=null;const pe=new Ke(0);let V=0,ne=t.width,ae=t.height,le=1,X=null,Z=null;const j=new Lt(0,0,ne,ae),D=new Lt(0,0,ne,ae);let G=!1;const Y=new cd;let oe=!1,fe=!1,ye=null;const Me=new ht,Re=new mt,Ie=new W,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ct(){return U===null?le:1}let ee=r;function Yt(P,K){for(let ie=0;ie<P.length;ie++){const se=P[ie],te=t.getContext(se,K);if(te!==null)return te}return null}try{const P={alpha:!0,depth:s,stencil:l,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sd}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",B,!1),t.addEventListener("webglcontextcreationerror",Te,!1),ee===null){const K=["webgl2","webgl","experimental-webgl"];if(w.isWebGL1Renderer===!0&&K.shift(),ee=Yt(K,P),ee===null)throw Yt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ee instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ee.getShaderPrecisionFormat===void 0&&(ee.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ge,et,Be,bt,it,I,R,Q,_e,me,ve,ze,we,Ne,We,rt,he,gt,ut,Qe,Ve,Ue,tt,xt;function Pt(){Ge=new uE(ee),et=new iE(ee,Ge,e),Ge.init(et),Ue=new YT(ee,Ge,et),Be=new jT(ee,Ge,et),bt=new dE(ee),it=new IT,I=new qT(ee,Ge,Be,it,et,Ue,bt),R=new sE(w),Q=new lE(w),_e=new yy(ee,et),tt=new tE(ee,Ge,_e,et),me=new cE(ee,_e,bt,tt),ve=new gE(ee,me,_e,bt),ut=new mE(ee,et,I),rt=new rE(it),ze=new PT(w,R,Q,Ge,et,tt,rt),we=new QT(w,it),Ne=new DT,We=new zT(Ge,et),gt=new eE(w,R,Q,Be,ve,_,d),he=new XT(w,ve,et),xt=new JT(ee,bt,et,Be),Qe=new nE(ee,Ge,bt,et),Ve=new fE(ee,Ge,bt,et),bt.programs=ze.programs,w.capabilities=et,w.extensions=Ge,w.properties=it,w.renderLists=Ne,w.shadowMap=he,w.state=Be,w.info=bt}Pt();const st=new ZT(w,ee);this.xr=st,this.getContext=function(){return ee},this.getContextAttributes=function(){return ee.getContextAttributes()},this.forceContextLoss=function(){const P=Ge.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ge.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(P){P!==void 0&&(le=P,this.setSize(ne,ae,!1))},this.getSize=function(P){return P.set(ne,ae)},this.setSize=function(P,K,ie=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=P,ae=K,t.width=Math.floor(P*le),t.height=Math.floor(K*le),ie===!0&&(t.style.width=P+"px",t.style.height=K+"px"),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(ne*le,ae*le).floor()},this.setDrawingBufferSize=function(P,K,ie){ne=P,ae=K,le=ie,t.width=Math.floor(P*ie),t.height=Math.floor(K*ie),this.setViewport(0,0,P,K)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(j)},this.setViewport=function(P,K,ie,se){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,K,ie,se),Be.viewport(L.copy(j).multiplyScalar(le).floor())},this.getScissor=function(P){return P.copy(D)},this.setScissor=function(P,K,ie,se){P.isVector4?D.set(P.x,P.y,P.z,P.w):D.set(P,K,ie,se),Be.scissor(re.copy(D).multiplyScalar(le).floor())},this.getScissorTest=function(){return G},this.setScissorTest=function(P){Be.setScissorTest(G=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){Z=P},this.getClearColor=function(P){return P.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(P=!0,K=!0,ie=!0){let se=0;if(P){let te=!1;if(U!==null){const Ce=U.texture.format;te=Ce===u_||Ce===l_||Ce===a_}if(te){const Ce=U.texture.type,He=Ce===Nr||Ce===Cr||Ce===od||Ce===cs||Ce===r_||Ce===s_,Ye=gt.getClearColor(),Le=gt.getClearAlpha(),ot=Ye.r,Je=Ye.g,nt=Ye.b;He?(S[0]=ot,S[1]=Je,S[2]=nt,S[3]=Le,ee.clearBufferuiv(ee.COLOR,0,S)):(M[0]=ot,M[1]=Je,M[2]=nt,M[3]=Le,ee.clearBufferiv(ee.COLOR,0,M))}else se|=ee.COLOR_BUFFER_BIT}K&&(se|=ee.DEPTH_BUFFER_BIT),ie&&(se|=ee.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ne.dispose(),We.dispose(),it.dispose(),R.dispose(),Q.dispose(),ve.dispose(),tt.dispose(),xt.dispose(),ze.dispose(),st.dispose(),st.removeEventListener("sessionstart",rn),st.removeEventListener("sessionend",St),ye&&(ye.dispose(),ye=null),Qt.stop()};function Se(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const P=bt.autoReset,K=he.enabled,ie=he.autoUpdate,se=he.needsUpdate,te=he.type;Pt(),bt.autoReset=P,he.enabled=K,he.autoUpdate=ie,he.needsUpdate=se,he.type=te}function Te(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ae(P){const K=P.target;K.removeEventListener("dispose",Ae),$e(K)}function $e(P){Xe(P),it.remove(P)}function Xe(P){const K=it.get(P).programs;K!==void 0&&(K.forEach(function(ie){ze.releaseProgram(ie)}),P.isShaderMaterial&&ze.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,ie,se,te,Ce){K===null&&(K=Fe);const He=te.isMesh&&te.matrixWorld.determinant()<0,Ye=yu(P,K,ie,se,te);Be.setMaterial(se,He);let Le=ie.index,ot=1;if(se.wireframe===!0){if(Le=me.getWireframeAttribute(ie),Le===void 0)return;ot=2}const Je=ie.drawRange,nt=ie.attributes.position;let It=Je.start*ot,En=(Je.start+Je.count)*ot;Ce!==null&&(It=Math.max(It,Ce.start*ot),En=Math.min(En,(Ce.start+Ce.count)*ot)),Le!==null?(It=Math.max(It,0),En=Math.min(En,Le.count)):nt!=null&&(It=Math.max(It,0),En=Math.min(En,nt.count));const jt=En-It;if(jt<0||jt===1/0)return;tt.setup(te,se,Ye,ie,Le);let Nn,_t=Qe;if(Le!==null&&(Nn=_e.get(Le),_t=Ve,_t.setIndex(Nn)),te.isMesh)se.wireframe===!0?(Be.setLineWidth(se.wireframeLinewidth*ct()),_t.setMode(ee.LINES)):_t.setMode(ee.TRIANGLES);else if(te.isLine){let at=se.linewidth;at===void 0&&(at=1),Be.setLineWidth(at*ct()),te.isLineSegments?_t.setMode(ee.LINES):te.isLineLoop?_t.setMode(ee.LINE_LOOP):_t.setMode(ee.LINE_STRIP)}else te.isPoints?_t.setMode(ee.POINTS):te.isSprite&&_t.setMode(ee.TRIANGLES);if(te.isBatchedMesh)_t.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)_t.renderInstances(It,jt,te.count);else if(ie.isInstancedBufferGeometry){const at=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Tn=Math.min(ie.instanceCount,at);_t.renderInstances(It,jt,Tn)}else _t.render(It,jt)};function Tt(P,K,ie){P.transparent===!0&&P.side===Ri&&P.forceSinglePass===!1?(P.side=Ln,P.needsUpdate=!0,er(P,K,ie),P.side=Qi,P.needsUpdate=!0,er(P,K,ie),P.side=Ri):er(P,K,ie)}this.compile=function(P,K,ie=null){ie===null&&(ie=P),y=We.get(ie),y.init(),C.push(y),ie.traverseVisible(function(te){te.isLight&&te.layers.test(K.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),P!==ie&&P.traverseVisible(function(te){te.isLight&&te.layers.test(K.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),y.setupLights(w._useLegacyLights);const se=new Set;return P.traverse(function(te){const Ce=te.material;if(Ce)if(Array.isArray(Ce))for(let He=0;He<Ce.length;He++){const Ye=Ce[He];Tt(Ye,ie,te),se.add(Ye)}else Tt(Ce,ie,te),se.add(Ce)}),C.pop(),y=null,se},this.compileAsync=function(P,K,ie=null){const se=this.compile(P,K,ie);return new Promise(te=>{function Ce(){if(se.forEach(function(He){it.get(He).currentProgram.isReady()&&se.delete(He)}),se.size===0){te(P);return}setTimeout(Ce,10)}Ge.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let At=null;function Vt(P){At&&At(P)}function rn(){Qt.stop()}function St(){Qt.start()}const Qt=new w_;Qt.setAnimationLoop(Vt),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(P){At=P,st.setAnimationLoop(P),P===null?Qt.stop():Qt.start()},st.addEventListener("sessionstart",rn),st.addEventListener("sessionend",St),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(K),K=st.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,K,U),y=We.get(P,C.length),y.init(),C.push(y),Me.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Y.setFromProjectionMatrix(Me),fe=this.localClippingEnabled,oe=rt.init(this.clippingPlanes,fe),E=Ne.get(P,v.length),E.init(),v.push(E),mn(P,K,0,w.sortObjects),E.finish(),w.sortObjects===!0&&E.sort(X,Z),this.info.render.frame++,oe===!0&&rt.beginShadows();const ie=y.state.shadowsArray;if(he.render(ie,P,K),oe===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),gt.render(E,P),y.setupLights(w._useLegacyLights),K.isArrayCamera){const se=K.cameras;for(let te=0,Ce=se.length;te<Ce;te++){const He=se[te];Ea(E,P,He,He.viewport)}}else Ea(E,P,K);U!==null&&(I.updateMultisampleRenderTarget(U),I.updateRenderTargetMipmap(U)),P.isScene===!0&&P.onAfterRender(w,P,K),tt.resetDefaultState(),F=-1,A=null,C.pop(),C.length>0?y=C[C.length-1]:y=null,v.pop(),v.length>0?E=v[v.length-1]:E=null};function mn(P,K,ie,se){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)ie=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Y.intersectsSprite(P)){se&&Ie.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Me);const He=ve.update(P),Ye=P.material;Ye.visible&&E.push(P,He,Ye,ie,Ie.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Y.intersectsObject(P))){const He=ve.update(P),Ye=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ie.copy(P.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Ie.copy(He.boundingSphere.center)),Ie.applyMatrix4(P.matrixWorld).applyMatrix4(Me)),Array.isArray(Ye)){const Le=He.groups;for(let ot=0,Je=Le.length;ot<Je;ot++){const nt=Le[ot],It=Ye[nt.materialIndex];It&&It.visible&&E.push(P,He,It,ie,Ie.z,nt)}}else Ye.visible&&E.push(P,He,Ye,ie,Ie.z,null)}}const Ce=P.children;for(let He=0,Ye=Ce.length;He<Ye;He++)mn(Ce[He],K,ie,se)}function Ea(P,K,ie,se){const te=P.opaque,Ce=P.transmissive,He=P.transparent;y.setupLightsView(ie),oe===!0&&rt.setGlobalState(w.clippingPlanes,ie),Ce.length>0&&Or(te,Ce,K,ie),se&&Be.viewport(L.copy(se)),te.length>0&&Ii(te,K,ie),Ce.length>0&&Ii(Ce,K,ie),He.length>0&&Ii(He,K,ie),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Or(P,K,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;const Ce=et.isWebGL2;ye===null&&(ye=new ps(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")?xa:Nr,minFilter:hs,samples:Ce?4:0})),w.getDrawingBufferSize(Re),Ce?ye.setSize(Re.x,Re.y):ye.setSize(hu(Re.x),hu(Re.y));const He=w.getRenderTarget();w.setRenderTarget(ye),w.getClearColor(pe),V=w.getClearAlpha(),V<1&&w.setClearColor(16777215,.5),w.clear();const Ye=w.toneMapping;w.toneMapping=Ir,Ii(P,ie,se),I.updateMultisampleRenderTarget(ye),I.updateRenderTargetMipmap(ye);let Le=!1;for(let ot=0,Je=K.length;ot<Je;ot++){const nt=K[ot],It=nt.object,En=nt.geometry,jt=nt.material,Nn=nt.group;if(jt.side===Ri&&It.layers.test(se.layers)){const _t=jt.side;jt.side=Ln,jt.needsUpdate=!0,Fr(It,ie,se,En,jt,Nn),jt.side=_t,jt.needsUpdate=!0,Le=!0}}Le===!0&&(I.updateMultisampleRenderTarget(ye),I.updateRenderTargetMipmap(ye)),w.setRenderTarget(He),w.setClearColor(pe,V),w.toneMapping=Ye}function Ii(P,K,ie){const se=K.isScene===!0?K.overrideMaterial:null;for(let te=0,Ce=P.length;te<Ce;te++){const He=P[te],Ye=He.object,Le=He.geometry,ot=se===null?He.material:se,Je=He.group;Ye.layers.test(ie.layers)&&Fr(Ye,K,ie,Le,ot,Je)}}function Fr(P,K,ie,se,te,Ce){P.onBeforeRender(w,K,ie,se,te,Ce),P.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),te.onBeforeRender(w,K,ie,se,P,Ce),te.transparent===!0&&te.side===Ri&&te.forceSinglePass===!1?(te.side=Ln,te.needsUpdate=!0,w.renderBufferDirect(ie,K,se,te,P,Ce),te.side=Qi,te.needsUpdate=!0,w.renderBufferDirect(ie,K,se,te,P,Ce),te.side=Ri):w.renderBufferDirect(ie,K,se,te,P,Ce),P.onAfterRender(w,K,ie,se,te,Ce)}function er(P,K,ie){K.isScene!==!0&&(K=Fe);const se=it.get(P),te=y.state.lights,Ce=y.state.shadowsArray,He=te.state.version,Ye=ze.getParameters(P,te.state,Ce,K,ie),Le=ze.getProgramCacheKey(Ye);let ot=se.programs;se.environment=P.isMeshStandardMaterial?K.environment:null,se.fog=K.fog,se.envMap=(P.isMeshStandardMaterial?Q:R).get(P.envMap||se.environment),ot===void 0&&(P.addEventListener("dispose",Ae),ot=new Map,se.programs=ot);let Je=ot.get(Le);if(Je!==void 0){if(se.currentProgram===Je&&se.lightsStateVersion===He)return Aa(P,Ye),Je}else Ye.uniforms=ze.getUniforms(P),P.onBuild(ie,Ye,w),P.onBeforeCompile(Ye,w),Je=ze.acquireProgram(Ye,Le),ot.set(Le,Je),se.uniforms=Ye.uniforms;const nt=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(nt.clippingPlanes=rt.uniform),Aa(P,Ye),se.needsLights=wa(P),se.lightsStateVersion=He,se.needsLights&&(nt.ambientLightColor.value=te.state.ambient,nt.lightProbe.value=te.state.probe,nt.directionalLights.value=te.state.directional,nt.directionalLightShadows.value=te.state.directionalShadow,nt.spotLights.value=te.state.spot,nt.spotLightShadows.value=te.state.spotShadow,nt.rectAreaLights.value=te.state.rectArea,nt.ltc_1.value=te.state.rectAreaLTC1,nt.ltc_2.value=te.state.rectAreaLTC2,nt.pointLights.value=te.state.point,nt.pointLightShadows.value=te.state.pointShadow,nt.hemisphereLights.value=te.state.hemi,nt.directionalShadowMap.value=te.state.directionalShadowMap,nt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,nt.spotShadowMap.value=te.state.spotShadowMap,nt.spotLightMatrix.value=te.state.spotLightMatrix,nt.spotLightMap.value=te.state.spotLightMap,nt.pointShadowMap.value=te.state.pointShadowMap,nt.pointShadowMatrix.value=te.state.pointShadowMatrix),se.currentProgram=Je,se.uniformsList=null,Je}function Ta(P){if(P.uniformsList===null){const K=P.currentProgram.getUniforms();P.uniformsList=su.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function Aa(P,K){const ie=it.get(P);ie.outputColorSpace=K.outputColorSpace,ie.batching=K.batching,ie.instancing=K.instancing,ie.instancingColor=K.instancingColor,ie.skinning=K.skinning,ie.morphTargets=K.morphTargets,ie.morphNormals=K.morphNormals,ie.morphColors=K.morphColors,ie.morphTargetsCount=K.morphTargetsCount,ie.numClippingPlanes=K.numClippingPlanes,ie.numIntersection=K.numClipIntersection,ie.vertexAlphas=K.vertexAlphas,ie.vertexTangents=K.vertexTangents,ie.toneMapping=K.toneMapping}function yu(P,K,ie,se,te){K.isScene!==!0&&(K=Fe),I.resetTextureUnits();const Ce=K.fog,He=se.isMeshStandardMaterial?K.environment:null,Ye=U===null?w.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:cn,Le=(se.isMeshStandardMaterial?Q:R).get(se.envMap||He),ot=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Je=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),nt=!!ie.morphAttributes.position,It=!!ie.morphAttributes.normal,En=!!ie.morphAttributes.color;let jt=Ir;se.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(jt=w.toneMapping);const Nn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,_t=Nn!==void 0?Nn.length:0,at=it.get(se),Tn=y.state.lights;if(oe===!0&&(fe===!0||P!==A)){const Dn=P===A&&se.id===F;rt.setState(se,P,Dn)}let Ft=!1;se.version===at.__version?(at.needsLights&&at.lightsStateVersion!==Tn.state.version||at.outputColorSpace!==Ye||te.isBatchedMesh&&at.batching===!1||!te.isBatchedMesh&&at.batching===!0||te.isInstancedMesh&&at.instancing===!1||!te.isInstancedMesh&&at.instancing===!0||te.isSkinnedMesh&&at.skinning===!1||!te.isSkinnedMesh&&at.skinning===!0||te.isInstancedMesh&&at.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&at.instancingColor===!1&&te.instanceColor!==null||at.envMap!==Le||se.fog===!0&&at.fog!==Ce||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==rt.numPlanes||at.numIntersection!==rt.numIntersection)||at.vertexAlphas!==ot||at.vertexTangents!==Je||at.morphTargets!==nt||at.morphNormals!==It||at.morphColors!==En||at.toneMapping!==jt||et.isWebGL2===!0&&at.morphTargetsCount!==_t)&&(Ft=!0):(Ft=!0,at.__version=se.version);let Di=at.currentProgram;Ft===!0&&(Di=er(se,K,te));let Ra=!1,Si=!1,tr=!1;const Gt=Di.getUniforms(),$n=at.uniforms;if(Be.useProgram(Di.program)&&(Ra=!0,Si=!0,tr=!0),se.id!==F&&(F=se.id,Si=!0),Ra||A!==P){Gt.setValue(ee,"projectionMatrix",P.projectionMatrix),Gt.setValue(ee,"viewMatrix",P.matrixWorldInverse);const Dn=Gt.map.cameraPosition;Dn!==void 0&&Dn.setValue(ee,Ie.setFromMatrixPosition(P.matrixWorld)),et.logarithmicDepthBuffer&&Gt.setValue(ee,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Gt.setValue(ee,"isOrthographic",P.isOrthographicCamera===!0),A!==P&&(A=P,Si=!0,tr=!0)}if(te.isSkinnedMesh){Gt.setOptional(ee,te,"bindMatrix"),Gt.setOptional(ee,te,"bindMatrixInverse");const Dn=te.skeleton;Dn&&(et.floatVertexTextures?(Dn.boneTexture===null&&Dn.computeBoneTexture(),Gt.setValue(ee,"boneTexture",Dn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}te.isBatchedMesh&&(Gt.setOptional(ee,te,"batchingTexture"),Gt.setValue(ee,"batchingTexture",te._matricesTexture,I));const wo=ie.morphAttributes;if((wo.position!==void 0||wo.normal!==void 0||wo.color!==void 0&&et.isWebGL2===!0)&&ut.update(te,ie,Di),(Si||at.receiveShadow!==te.receiveShadow)&&(at.receiveShadow=te.receiveShadow,Gt.setValue(ee,"receiveShadow",te.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&($n.envMap.value=Le,$n.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Si&&(Gt.setValue(ee,"toneMappingExposure",w.toneMappingExposure),at.needsLights&&Ni($n,tr),Ce&&se.fog===!0&&we.refreshFogUniforms($n,Ce),we.refreshMaterialUniforms($n,se,le,ae,ye),su.upload(ee,Ta(at),$n,I)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(su.upload(ee,Ta(at),$n,I),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Gt.setValue(ee,"center",te.center),Gt.setValue(ee,"modelViewMatrix",te.modelViewMatrix),Gt.setValue(ee,"normalMatrix",te.normalMatrix),Gt.setValue(ee,"modelMatrix",te.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const Dn=se.uniformsGroups;for(let kr=0,Ca=Dn.length;kr<Ca;kr++)if(et.isWebGL2){const gs=Dn[kr];xt.update(gs,Di),xt.bind(gs,Di)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Di}function Ni(P,K){P.ambientLightColor.needsUpdate=K,P.lightProbe.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function wa(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,K,ie){it.get(P.texture).__webglTexture=K,it.get(P.depthTexture).__webglTexture=ie;const se=it.get(P);se.__hasExternalTextures=!0,se.__hasExternalTextures&&(se.__autoAllocateDepthBuffer=ie===void 0,se.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,K){const ie=it.get(P);ie.__webglFramebuffer=K,ie.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(P,K=0,ie=0){U=P,z=K,N=ie;let se=!0,te=null,Ce=!1,He=!1;if(P){const Le=it.get(P);Le.__useDefaultFramebuffer!==void 0?(Be.bindFramebuffer(ee.FRAMEBUFFER,null),se=!1):Le.__webglFramebuffer===void 0?I.setupRenderTarget(P):Le.__hasExternalTextures&&I.rebindTextures(P,it.get(P.texture).__webglTexture,it.get(P.depthTexture).__webglTexture);const ot=P.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(He=!0);const Je=it.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Je[K])?te=Je[K][ie]:te=Je[K],Ce=!0):et.isWebGL2&&P.samples>0&&I.useMultisampledRTT(P)===!1?te=it.get(P).__webglMultisampledFramebuffer:Array.isArray(Je)?te=Je[ie]:te=Je,L.copy(P.viewport),re.copy(P.scissor),ue=P.scissorTest}else L.copy(j).multiplyScalar(le).floor(),re.copy(D).multiplyScalar(le).floor(),ue=G;if(Be.bindFramebuffer(ee.FRAMEBUFFER,te)&&et.drawBuffers&&se&&Be.drawBuffers(P,te),Be.viewport(L),Be.scissor(re),Be.setScissorTest(ue),Ce){const Le=it.get(P.texture);ee.framebufferTexture2D(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_CUBE_MAP_POSITIVE_X+K,Le.__webglTexture,ie)}else if(He){const Le=it.get(P.texture),ot=K||0;ee.framebufferTextureLayer(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,Le.__webglTexture,ie||0,ot)}F=-1},this.readRenderTargetPixels=function(P,K,ie,se,te,Ce,He){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=it.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&(Ye=Ye[He]),Ye){Be.bindFramebuffer(ee.FRAMEBUFFER,Ye);try{const Le=P.texture,ot=Le.format,Je=Le.type;if(ot!==ai&&Ue.convert(ot)!==ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const nt=Je===xa&&(Ge.has("EXT_color_buffer_half_float")||et.isWebGL2&&Ge.has("EXT_color_buffer_float"));if(Je!==Nr&&Ue.convert(Je)!==ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Je===$i&&(et.isWebGL2||Ge.has("OES_texture_float")||Ge.has("WEBGL_color_buffer_float")))&&!nt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-se&&ie>=0&&ie<=P.height-te&&ee.readPixels(K,ie,se,te,Ue.convert(ot),Ue.convert(Je),Ce)}finally{const Le=U!==null?it.get(U).__webglFramebuffer:null;Be.bindFramebuffer(ee.FRAMEBUFFER,Le)}}},this.copyFramebufferToTexture=function(P,K,ie=0){const se=Math.pow(2,-ie),te=Math.floor(K.image.width*se),Ce=Math.floor(K.image.height*se);I.setTexture2D(K,0),ee.copyTexSubImage2D(ee.TEXTURE_2D,ie,0,0,P.x,P.y,te,Ce),Be.unbindTexture()},this.copyTextureToTexture=function(P,K,ie,se=0){const te=K.image.width,Ce=K.image.height,He=Ue.convert(ie.format),Ye=Ue.convert(ie.type);I.setTexture2D(ie,0),ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,ie.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,ie.unpackAlignment),K.isDataTexture?ee.texSubImage2D(ee.TEXTURE_2D,se,P.x,P.y,te,Ce,He,Ye,K.image.data):K.isCompressedTexture?ee.compressedTexSubImage2D(ee.TEXTURE_2D,se,P.x,P.y,K.mipmaps[0].width,K.mipmaps[0].height,He,K.mipmaps[0].data):ee.texSubImage2D(ee.TEXTURE_2D,se,P.x,P.y,He,Ye,K.image),se===0&&ie.generateMipmaps&&ee.generateMipmap(ee.TEXTURE_2D),Be.unbindTexture()},this.copyTextureToTexture3D=function(P,K,ie,se,te=0){if(w.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ce=P.max.x-P.min.x+1,He=P.max.y-P.min.y+1,Ye=P.max.z-P.min.z+1,Le=Ue.convert(se.format),ot=Ue.convert(se.type);let Je;if(se.isData3DTexture)I.setTexture3D(se,0),Je=ee.TEXTURE_3D;else if(se.isDataArrayTexture||se.isCompressedArrayTexture)I.setTexture2DArray(se,0),Je=ee.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,se.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,se.unpackAlignment);const nt=ee.getParameter(ee.UNPACK_ROW_LENGTH),It=ee.getParameter(ee.UNPACK_IMAGE_HEIGHT),En=ee.getParameter(ee.UNPACK_SKIP_PIXELS),jt=ee.getParameter(ee.UNPACK_SKIP_ROWS),Nn=ee.getParameter(ee.UNPACK_SKIP_IMAGES),_t=ie.isCompressedTexture?ie.mipmaps[te]:ie.image;ee.pixelStorei(ee.UNPACK_ROW_LENGTH,_t.width),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,_t.height),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,P.min.x),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,P.min.y),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,P.min.z),ie.isDataTexture||ie.isData3DTexture?ee.texSubImage3D(Je,te,K.x,K.y,K.z,Ce,He,Ye,Le,ot,_t.data):ie.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ee.compressedTexSubImage3D(Je,te,K.x,K.y,K.z,Ce,He,Ye,Le,_t.data)):ee.texSubImage3D(Je,te,K.x,K.y,K.z,Ce,He,Ye,Le,ot,_t),ee.pixelStorei(ee.UNPACK_ROW_LENGTH,nt),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,It),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,En),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,jt),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,Nn),te===0&&se.generateMipmaps&&ee.generateMipmap(Je),Be.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),Be.unbindTexture()},this.resetState=function(){z=0,N=0,U=null,Be.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===ld?"display-p3":"srgb",t.unpackColorSpace=Et.workingColorSpace===mu?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Xt?ds:d_}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ds?Xt:cn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class eA extends N_{}eA.prototype.isWebGL1Renderer=!0;class pd{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=r}clone(){return new pd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class tA extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class nA{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let s=0,l=this.stride;s<l;s++)this.array[e+s]=t.array[r+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rn=new W;class md{constructor(e,t,r,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),r=Ct(r,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=s,this}setXYZW(e,t,r,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),r=Ct(r,this.array),s=Ct(s,this.array),l=Ct(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=s,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const s=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[s+l])}return new Pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new md(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const s=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[s+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Eg=new W,Tg=new Lt,Ag=new Lt,iA=new W,wg=new ht,Ql=new W,Nf=new Li,Rg=new ht,Df=new gu;class rA extends hn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=am,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,Ql),this.boundingBox.expandByPoint(Ql)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Li),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,Ql),this.boundingSphere.expandByPoint(Ql)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const r=this.material,s=this.matrixWorld;r!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nf.copy(this.boundingSphere),Nf.applyMatrix4(s),e.ray.intersectsSphere(Nf)!==!1&&(Rg.copy(s).invert(),Df.copy(e.ray).applyMatrix4(Rg),!(this.boundingBox!==null&&Df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Df)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Lt,t=this.geometry.attributes.skinWeight;for(let r=0,s=t.count;r<s;r++){e.fromBufferAttribute(t,r);const l=1/e.manhattanLength();l!==1/0?e.multiplyScalar(l):e.set(1,0,0,0),t.setXYZW(r,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===am?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const r=this.skeleton,s=this.geometry;Tg.fromBufferAttribute(s.attributes.skinIndex,e),Ag.fromBufferAttribute(s.attributes.skinWeight,e),Eg.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let l=0;l<4;l++){const u=Ag.getComponent(l);if(u!==0){const c=Tg.getComponent(l);wg.multiplyMatrices(r.bones[c].matrixWorld,r.boneInverses[c]),t.addScaledVector(iA.copy(Eg).applyMatrix4(wg),u)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}}class D_ extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class U_ extends pn{constructor(e=null,t=1,r=1,s,l,u,c,d,h=un,m=un,g,_){super(null,u,c,d,h,m,s,l,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Cg=new ht,sA=new ht;class gd{constructor(e=[],t=[]){this.uuid=xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,s=this.bones.length;r<s;r++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const r=new ht;this.bones[e]&&r.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const r=this.bones[e];r&&r.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const r=this.bones[e];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){const e=this.bones,t=this.boneInverses,r=this.boneMatrices,s=this.boneTexture;for(let l=0,u=e.length;l<u;l++){const c=e[l]?e[l].matrixWorld:sA;Cg.multiplyMatrices(c,t[l]),Cg.toArray(r,l*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new gd(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const r=new U_(t,e,e,ai,$i);return r.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=r,this}getBoneByName(e){for(let t=0,r=this.bones.length;t<r;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let r=0,s=e.bones.length;r<s;r++){const l=e.bones[r];let u=t[l];u===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",l),u=new D_),this.bones.push(u),this.boneInverses.push(new ht().fromArray(e.boneInverses[r]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,r=this.boneInverses;for(let s=0,l=t.length;s<l;s++){const u=t[s];e.bones.push(u.uuid);const c=r[s];e.boneInverses.push(c.toArray())}return e}}class Qf extends Pn{constructor(e,t,r,s=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const to=new ht,bg=new ht,Jl=[],Lg=new bi,oA=new ht,ca=new hn,fa=new Li;class aA extends hn{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qf(new Float32Array(r*16),16),this.instanceColor=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<r;s++)this.setMatrixAt(s,oA)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,to),Lg.copy(e.boundingBox).applyMatrix4(to),this.boundingBox.union(Lg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,to),fa.copy(e.boundingSphere).applyMatrix4(to),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const r=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(r),e.ray.intersectsSphere(fa)!==!1))for(let l=0;l<s;l++){this.getMatrixAt(l,to),bg.multiplyMatrices(r,to),ca.matrixWorld=bg,ca.raycast(e,Jl);for(let u=0,c=Jl.length;u<c;u++){const d=Jl[u];d.instanceId=l,d.object=this,t.push(d)}Jl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qf(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class O_ extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pg=new W,Ig=new W,Ng=new ht,Uf=new gu,eu=new Li;class _d extends Bt{constructor(e=new Kn,t=new O_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let s=1,l=t.count;s<l;s++)Pg.fromBufferAttribute(t,s-1),Ig.fromBufferAttribute(t,s),r[s]=r[s-1],r[s]+=Pg.distanceTo(Ig);e.setAttribute("lineDistance",new In(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,s=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),eu.copy(r.boundingSphere),eu.applyMatrix4(s),eu.radius+=l,e.ray.intersectsSphere(eu)===!1)return;Ng.copy(s).invert(),Uf.copy(e.ray).applyMatrix4(Ng);const c=l/((this.scale.x+this.scale.y+this.scale.z)/3),d=c*c,h=new W,m=new W,g=new W,_=new W,S=this.isLineSegments?2:1,M=r.index,y=r.attributes.position;if(M!==null){const v=Math.max(0,u.start),C=Math.min(M.count,u.start+u.count);for(let w=v,b=C-1;w<b;w+=S){const z=M.getX(w),N=M.getX(w+1);if(h.fromBufferAttribute(y,z),m.fromBufferAttribute(y,N),Uf.distanceSqToSegment(h,m,_,g)>d)continue;_.applyMatrix4(this.matrixWorld);const F=e.ray.origin.distanceTo(_);F<e.near||F>e.far||t.push({distance:F,point:g.clone().applyMatrix4(this.matrixWorld),index:w,face:null,faceIndex:null,object:this})}}else{const v=Math.max(0,u.start),C=Math.min(y.count,u.start+u.count);for(let w=v,b=C-1;w<b;w+=S){if(h.fromBufferAttribute(y,w),m.fromBufferAttribute(y,w+1),Uf.distanceSqToSegment(h,m,_,g)>d)continue;_.applyMatrix4(this.matrixWorld);const N=e.ray.origin.distanceTo(_);N<e.near||N>e.far||t.push({distance:N,point:g.clone().applyMatrix4(this.matrixWorld),index:w,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const s=t[r[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=s.length;l<u;l++){const c=s[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=l}}}}}const Dg=new W,Ug=new W;class lA extends _d{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let s=0,l=t.count;s<l;s+=2)Dg.fromBufferAttribute(t,s),Ug.fromBufferAttribute(t,s+1),r[s]=s===0?0:r[s-1],r[s+1]=r[s]+Dg.distanceTo(Ug);e.setAttribute("lineDistance",new In(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uA extends _d{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class vd extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Og=new ht,Jf=new gu,tu=new Li,nu=new W;class F_ extends Bt{constructor(e=new Kn,t=new vd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,s=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),tu.copy(r.boundingSphere),tu.applyMatrix4(s),tu.radius+=l,e.ray.intersectsSphere(tu)===!1)return;Og.copy(s).invert(),Jf.copy(e.ray).applyMatrix4(Og);const c=l/((this.scale.x+this.scale.y+this.scale.z)/3),d=c*c,h=r.index,g=r.attributes.position;if(h!==null){const _=Math.max(0,u.start),S=Math.min(h.count,u.start+u.count);for(let M=_,E=S;M<E;M++){const y=h.getX(M);nu.fromBufferAttribute(g,y),Fg(nu,y,d,s,e,t,this)}}else{const _=Math.max(0,u.start),S=Math.min(g.count,u.start+u.count);for(let M=_,E=S;M<E;M++)nu.fromBufferAttribute(g,M),Fg(nu,M,d,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const s=t[r[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=s.length;l<u;l++){const c=s[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=l}}}}}function Fg(o,e,t,r,s,l,u){const c=Jf.distanceSqToPoint(o);if(c<t){const d=new W;Jf.closestPointToPoint(o,d),d.applyMatrix4(r);const h=s.ray.origin.distanceTo(d);if(h<s.near||h>s.far)return;l.push({distance:h,distanceToRay:Math.sqrt(c),point:d,index:e,face:null,object:u})}}class _a extends Kn{constructor(e=1,t=32,r=16,s=0,l=Math.PI*2,u=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:s,phiLength:l,thetaStart:u,thetaLength:c},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const d=Math.min(u+c,Math.PI);let h=0;const m=[],g=new W,_=new W,S=[],M=[],E=[],y=[];for(let v=0;v<=r;v++){const C=[],w=v/r;let b=0;v===0&&u===0?b=.5/t:v===r&&d===Math.PI&&(b=-.5/t);for(let z=0;z<=t;z++){const N=z/t;g.x=-e*Math.cos(s+N*l)*Math.sin(u+w*c),g.y=e*Math.cos(u+w*c),g.z=e*Math.sin(s+N*l)*Math.sin(u+w*c),M.push(g.x,g.y,g.z),_.copy(g).normalize(),E.push(_.x,_.y,_.z),y.push(N+b,1-w),C.push(h++)}m.push(C)}for(let v=0;v<r;v++)for(let C=0;C<t;C++){const w=m[v][C+1],b=m[v][C],z=m[v+1][C],N=m[v+1][C+1];(v!==0||u>0)&&S.push(w,b,N),(v!==r-1||d<Math.PI)&&S.push(b,z,N)}this.setIndex(S),this.setAttribute("position",new In(M,3)),this.setAttribute("normal",new In(E,3)),this.setAttribute("uv",new In(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xd extends Kn{constructor(e=1,t=.4,r=12,s=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:s,arc:l},r=Math.floor(r),s=Math.floor(s);const u=[],c=[],d=[],h=[],m=new W,g=new W,_=new W;for(let S=0;S<=r;S++)for(let M=0;M<=s;M++){const E=M/s*l,y=S/r*Math.PI*2;g.x=(e+t*Math.cos(y))*Math.cos(E),g.y=(e+t*Math.cos(y))*Math.sin(E),g.z=t*Math.sin(y),c.push(g.x,g.y,g.z),m.x=e*Math.cos(E),m.y=e*Math.sin(E),_.subVectors(g,m).normalize(),d.push(_.x,_.y,_.z),h.push(M/s),h.push(S/r)}for(let S=1;S<=r;S++)for(let M=1;M<=s;M++){const E=(s+1)*S+M-1,y=(s+1)*(S-1)+M-1,v=(s+1)*(S-1)+M,C=(s+1)*S+M;u.push(E,y,C),u.push(y,v,C)}this.setIndex(u),this.setAttribute("position",new In(c,3)),this.setAttribute("normal",new In(d,3)),this.setAttribute("uv",new In(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xd(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class yd extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ji extends yd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class k_ extends yi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}function iu(o,e,t){return!o||!t&&o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function cA(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function fA(o){function e(s,l){return o[s]-o[l]}const t=o.length,r=new Array(t);for(let s=0;s!==t;++s)r[s]=s;return r.sort(e),r}function kg(o,e,t){const r=o.length,s=new o.constructor(r);for(let l=0,u=0;u!==r;++l){const c=t[l]*e;for(let d=0;d!==e;++d)s[u++]=o[c+d]}return s}function B_(o,e,t,r){let s=1,l=o[0];for(;l!==void 0&&l[r]===void 0;)l=o[s++];if(l===void 0)return;let u=l[r];if(u!==void 0)if(Array.isArray(u))do u=l[r],u!==void 0&&(e.push(l.time),t.push.apply(t,u)),l=o[s++];while(l!==void 0);else if(u.toArray!==void 0)do u=l[r],u!==void 0&&(e.push(l.time),u.toArray(t,t.length)),l=o[s++];while(l!==void 0);else do u=l[r],u!==void 0&&(e.push(l.time),t.push(u)),l=o[s++];while(l!==void 0)}class Ma{constructor(e,t,r,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let r=this._cachedIndex,s=t[r],l=t[r-1];e:{t:{let u;n:{i:if(!(e<s)){for(let c=r+2;;){if(s===void 0){if(e<l)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===c)break;if(l=s,s=t[++r],e<s)break t}u=t.length;break n}if(!(e>=l)){const c=t[1];e<c&&(r=2,l=c);for(let d=r-2;;){if(l===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===d)break;if(s=l,l=t[--r-1],e>=l)break t}u=r,r=0;break n}break e}for(;r<u;){const c=r+u>>>1;e<t[c]?u=c:r=c+1}if(s=t[r],l=t[r-1],l===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,l,s)}return this.interpolate_(r,l,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=e*s;for(let u=0;u!==s;++u)t[u]=r[l+u];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class dA extends Ma{constructor(e,t,r,s){super(e,t,r,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nm,endingEnd:Nm}}intervalChanged_(e,t,r){const s=this.parameterPositions;let l=e-2,u=e+1,c=s[l],d=s[u];if(c===void 0)switch(this.getSettings_().endingStart){case Dm:l=e,c=2*t-r;break;case Um:l=s.length-2,c=t+s[l]-s[l+1];break;default:l=e,c=r}if(d===void 0)switch(this.getSettings_().endingEnd){case Dm:u=e,d=2*r-t;break;case Um:u=1,d=r+s[1]-s[0];break;default:u=e-1,d=t}const h=(r-t)*.5,m=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(d-r),this._offsetPrev=l*m,this._offsetNext=u*m}interpolate_(e,t,r,s){const l=this.resultBuffer,u=this.sampleValues,c=this.valueSize,d=e*c,h=d-c,m=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,S=this._weightNext,M=(r-t)/(s-t),E=M*M,y=E*M,v=-_*y+2*_*E-_*M,C=(1+_)*y+(-1.5-2*_)*E+(-.5+_)*M+1,w=(-1-S)*y+(1.5+S)*E+.5*M,b=S*y-S*E;for(let z=0;z!==c;++z)l[z]=v*u[m+z]+C*u[h+z]+w*u[d+z]+b*u[g+z];return l}}class hA extends Ma{constructor(e,t,r,s){super(e,t,r,s)}interpolate_(e,t,r,s){const l=this.resultBuffer,u=this.sampleValues,c=this.valueSize,d=e*c,h=d-c,m=(r-t)/(s-t),g=1-m;for(let _=0;_!==c;++_)l[_]=u[h+_]*g+u[d+_]*m;return l}}class pA extends Ma{constructor(e,t,r,s){super(e,t,r,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Pi{constructor(e,t,r,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=iu(t,this.TimeBufferType),this.values=iu(r,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:iu(e.times,Array),values:iu(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(r.interpolation=s)}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new pA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dA(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case uf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return uf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let r=0,s=t.length;r!==s;++r)t[r]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let r=0,s=t.length;r!==s;++r)t[r]*=e}return this}trim(e,t){const r=this.times,s=r.length;let l=0,u=s-1;for(;l!==s&&r[l]<e;)++l;for(;u!==-1&&r[u]>t;)--u;if(++u,l!==0||u!==s){l>=u&&(u=Math.max(u,1),l=u-1);const c=this.getValueSize();this.times=r.slice(l,u),this.values=this.values.slice(l*c,u*c)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const r=this.times,s=this.values,l=r.length;l===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let u=null;for(let c=0;c!==l;c++){const d=r[c];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,d),e=!1;break}if(u!==null&&u>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,d,u),e=!1;break}u=d}if(s!==void 0&&cA(s))for(let c=0,d=s.length;c!==d;++c){const h=s[c];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),s=this.getInterpolation()===uf,l=e.length-1;let u=1;for(let c=1;c<l;++c){let d=!1;const h=e[c],m=e[c+1];if(h!==m&&(c!==1||h!==e[0]))if(s)d=!0;else{const g=c*r,_=g-r,S=g+r;for(let M=0;M!==r;++M){const E=t[g+M];if(E!==t[_+M]||E!==t[S+M]){d=!0;break}}}if(d){if(c!==u){e[u]=e[c];const g=c*r,_=u*r;for(let S=0;S!==r;++S)t[_+S]=t[g+S]}++u}}if(l>0){e[u]=e[l];for(let c=l*r,d=u*r,h=0;h!==r;++h)t[d+h]=t[c+h];++u}return u!==e.length?(this.times=e.slice(0,u),this.values=t.slice(0,u*r)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),r=this.constructor,s=new r(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=mo;class Eo extends Pi{}Eo.prototype.ValueTypeName="bool";Eo.prototype.ValueBufferType=Array;Eo.prototype.DefaultInterpolation=ya;Eo.prototype.InterpolantFactoryMethodLinear=void 0;Eo.prototype.InterpolantFactoryMethodSmooth=void 0;class z_ extends Pi{}z_.prototype.ValueTypeName="color";class vo extends Pi{}vo.prototype.ValueTypeName="number";class mA extends Ma{constructor(e,t,r,s){super(e,t,r,s)}interpolate_(e,t,r,s){const l=this.resultBuffer,u=this.sampleValues,c=this.valueSize,d=(r-t)/(s-t);let h=e*c;for(let m=h+c;h!==m;h+=4)Ur.slerpFlat(l,0,u,h-c,u,h,d);return l}}class ms extends Pi{InterpolantFactoryMethodLinear(e){return new mA(this.times,this.values,this.getValueSize(),e)}}ms.prototype.ValueTypeName="quaternion";ms.prototype.DefaultInterpolation=mo;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class To extends Pi{}To.prototype.ValueTypeName="string";To.prototype.ValueBufferType=Array;To.prototype.DefaultInterpolation=ya;To.prototype.InterpolantFactoryMethodLinear=void 0;To.prototype.InterpolantFactoryMethodSmooth=void 0;class xo extends Pi{}xo.prototype.ValueTypeName="vector";class gA{constructor(e,t=-1,r,s=Ex){this.name=e,this.tracks=r,this.duration=t,this.blendMode=s,this.uuid=xi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],r=e.tracks,s=1/(e.fps||1);for(let u=0,c=r.length;u!==c;++u)t.push(vA(r[u]).scale(s));const l=new this(e.name,e.duration,t,e.blendMode);return l.uuid=e.uuid,l}static toJSON(e){const t=[],r=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let l=0,u=r.length;l!==u;++l)t.push(Pi.toJSON(r[l]));return s}static CreateFromMorphTargetSequence(e,t,r,s){const l=t.length,u=[];for(let c=0;c<l;c++){let d=[],h=[];d.push((c+l-1)%l,c,(c+1)%l),h.push(0,1,0);const m=fA(d);d=kg(d,1,m),h=kg(h,1,m),!s&&d[0]===0&&(d.push(l),h.push(h[0])),u.push(new vo(".morphTargetInfluences["+t[c].name+"]",d,h).scale(1/r))}return new this(e,-1,u)}static findByName(e,t){let r=e;if(!Array.isArray(e)){const s=e;r=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<r.length;s++)if(r[s].name===t)return r[s];return null}static CreateClipsFromMorphTargetSequences(e,t,r){const s={},l=/^([\w-]*?)([\d]+)$/;for(let c=0,d=e.length;c<d;c++){const h=e[c],m=h.name.match(l);if(m&&m.length>1){const g=m[1];let _=s[g];_||(s[g]=_=[]),_.push(h)}}const u=[];for(const c in s)u.push(this.CreateFromMorphTargetSequence(c,s[c],t,r));return u}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const r=function(g,_,S,M,E){if(S.length!==0){const y=[],v=[];B_(S,y,v,M),y.length!==0&&E.push(new g(_,y,v))}},s=[],l=e.name||"default",u=e.fps||30,c=e.blendMode;let d=e.length||-1;const h=e.hierarchy||[];for(let g=0;g<h.length;g++){const _=h[g].keys;if(!(!_||_.length===0))if(_[0].morphTargets){const S={};let M;for(M=0;M<_.length;M++)if(_[M].morphTargets)for(let E=0;E<_[M].morphTargets.length;E++)S[_[M].morphTargets[E]]=-1;for(const E in S){const y=[],v=[];for(let C=0;C!==_[M].morphTargets.length;++C){const w=_[M];y.push(w.time),v.push(w.morphTarget===E?1:0)}s.push(new vo(".morphTargetInfluence["+E+"]",y,v))}d=S.length*u}else{const S=".bones["+t[g].name+"]";r(xo,S+".position",_,"pos",s),r(ms,S+".quaternion",_,"rot",s),r(xo,S+".scale",_,"scl",s)}}return s.length===0?null:new this(l,d,s,c)}resetDuration(){const e=this.tracks;let t=0;for(let r=0,s=e.length;r!==s;++r){const l=this.tracks[r];t=Math.max(t,l.times[l.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function _A(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vo;case"vector":case"vector2":case"vector3":case"vector4":return xo;case"color":return z_;case"quaternion":return ms;case"bool":case"boolean":return Eo;case"string":return To}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function vA(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=_A(o.type);if(o.times===void 0){const t=[],r=[];B_(o.keys,t,r,"value"),o.times=t,o.values=r}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const Lr={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class xA{constructor(e,t,r){const s=this;let l=!1,u=0,c=0,d;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(m){c++,l===!1&&s.onStart!==void 0&&s.onStart(m,u,c),l=!0},this.itemEnd=function(m){u++,s.onProgress!==void 0&&s.onProgress(m,u,c),u===c&&(l=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,g){return h.push(m,g),this},this.removeHandler=function(m){const g=h.indexOf(m);return g!==-1&&h.splice(g,2),this},this.getHandler=function(m){for(let g=0,_=h.length;g<_;g+=2){const S=h[g],M=h[g+1];if(S.global&&(S.lastIndex=0),S.test(m))return M}return null}}}const yA=new xA;class Ao{constructor(e){this.manager=e!==void 0?e:yA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const r=this;return new Promise(function(s,l){r.load(e,s,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yi={};class SA extends Error{constructor(e,t){super(e),this.response=t}}class H_ extends Ao{constructor(e){super(e)}load(e,t,r,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=Lr.get(e);if(l!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(l),this.manager.itemEnd(e)},0),l;if(Yi[e]!==void 0){Yi[e].push({onLoad:t,onProgress:r,onError:s});return}Yi[e]=[],Yi[e].push({onLoad:t,onProgress:r,onError:s});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,d=this.responseType;fetch(u).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const m=Yi[e],g=h.body.getReader(),_=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),S=_?parseInt(_):0,M=S!==0;let E=0;const y=new ReadableStream({start(v){C();function C(){g.read().then(({done:w,value:b})=>{if(w)v.close();else{E+=b.byteLength;const z=new ProgressEvent("progress",{lengthComputable:M,loaded:E,total:S});for(let N=0,U=m.length;N<U;N++){const F=m[N];F.onProgress&&F.onProgress(z)}v.enqueue(b),C()}})}}});return new Response(y)}else throw new SA(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(d){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(m=>new DOMParser().parseFromString(m,c));case"json":return h.json();default:if(c===void 0)return h.text();{const g=/charset="?([^;"\s]*)"?/i.exec(c),_=g&&g[1]?g[1].toLowerCase():void 0,S=new TextDecoder(_);return h.arrayBuffer().then(M=>S.decode(M))}}}).then(h=>{Lr.add(e,h);const m=Yi[e];delete Yi[e];for(let g=0,_=m.length;g<_;g++){const S=m[g];S.onLoad&&S.onLoad(h)}}).catch(h=>{const m=Yi[e];if(m===void 0)throw this.manager.itemError(e),h;delete Yi[e];for(let g=0,_=m.length;g<_;g++){const S=m[g];S.onError&&S.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class MA extends Ao{constructor(e){super(e)}load(e,t,r,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,u=Lr.get(e);if(u!==void 0)return l.manager.itemStart(e),setTimeout(function(){t&&t(u),l.manager.itemEnd(e)},0),u;const c=Sa("img");function d(){m(),Lr.add(e,this),t&&t(this),l.manager.itemEnd(e)}function h(g){m(),s&&s(g),l.manager.itemError(e),l.manager.itemEnd(e)}function m(){c.removeEventListener("load",d,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",d,!1),c.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),l.manager.itemStart(e),c.src=e,c}}class EA extends Ao{constructor(e){super(e)}load(e,t,r,s){const l=new pn,u=new MA(this.manager);return u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(c){l.image=c,l.needsUpdate=!0,t!==void 0&&t(l)},r,s),l}}class xu extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class TA extends xu{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Of=new ht,Bg=new W,zg=new W;class Sd{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cd,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Bg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bg),zg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zg),t.updateMatrixWorld(),Of.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Of),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class AA extends Sd{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,r=go*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,l=e.distance||t.far;(r!==t.fov||s!==t.aspect||l!==t.far)&&(t.fov=r,t.aspect=s,t.far=l,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class wA extends xu{constructor(e,t,r=0,s=Math.PI/3,l=0,u=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=r,this.angle=s,this.penumbra=l,this.decay=u,this.map=null,this.shadow=new AA}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Hg=new ht,da=new W,Ff=new W;class RA extends Sd{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new Lt(2,1,1,1),new Lt(0,1,1,1),new Lt(3,1,1,1),new Lt(1,1,1,1),new Lt(3,0,1,1),new Lt(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,s=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),da.setFromMatrixPosition(e.matrixWorld),r.position.copy(da),Ff.copy(r.position),Ff.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(Ff),r.updateMatrixWorld(),s.makeTranslation(-da.x,-da.y,-da.z),Hg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hg)}}class CA extends xu{constructor(e,t,r=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=s,this.shadow=new RA}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class bA extends Sd{constructor(){super(new dd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class V_ extends xu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new bA}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class va{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let r=0,s=e.length;r<s;r++)t+=String.fromCharCode(e[r]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class LA extends Ao{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,r,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,u=Lr.get(e);if(u!==void 0){if(l.manager.itemStart(e),u.then){u.then(h=>{t&&t(h),l.manager.itemEnd(e)}).catch(h=>{s&&s(h)});return}return setTimeout(function(){t&&t(u),l.manager.itemEnd(e)},0),u}const c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;const d=fetch(e,c).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(l.options,{colorSpaceConversion:"none"}))}).then(function(h){return Lr.add(e,h),t&&t(h),l.manager.itemEnd(e),h}).catch(function(h){s&&s(h),Lr.remove(e),l.manager.itemError(e),l.manager.itemEnd(e)});Lr.add(e,d),l.manager.itemStart(e)}}const Md="\\[\\]\\.:\\/",PA=new RegExp("["+Md+"]","g"),Ed="[^"+Md+"]",IA="[^"+Md.replace("\\.","")+"]",NA=/((?:WC+[\/:])*)/.source.replace("WC",Ed),DA=/(WCOD+)?/.source.replace("WCOD",IA),UA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ed),OA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ed),FA=new RegExp("^"+NA+DA+UA+OA+"$"),kA=["material","materials","bones","map"];class BA{constructor(e,t,r){const s=r||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const r=this._targetGroup.nCachedObjects_,s=this._bindings[r];s!==void 0&&s.getValue(e,t)}setValue(e,t){const r=this._bindings;for(let s=this._targetGroup.nCachedObjects_,l=r.length;s!==l;++s)r[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}}class Rt{constructor(e,t,r){this.path=t,this.parsedPath=r||Rt.parseTrackName(t),this.node=Rt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,r){return e&&e.isAnimationObjectGroup?new Rt.Composite(e,t,r):new Rt(e,t,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(PA,"")}static parseTrackName(e){const t=FA.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const r={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=r.nodeName&&r.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const l=r.nodeName.substring(s+1);kA.indexOf(l)!==-1&&(r.nodeName=r.nodeName.substring(0,s),r.objectName=l)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const r=e.skeleton.getBoneByName(t);if(r!==void 0)return r}if(e.children){const r=function(l){for(let u=0;u<l.length;u++){const c=l[u];if(c.name===t||c.uuid===t)return c;const d=r(c.children);if(d)return d}return null},s=r(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const r=this.resolvedProperty;for(let s=0,l=r.length;s!==l;++s)e[t++]=r[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const r=this.resolvedProperty;for(let s=0,l=r.length;s!==l;++s)r[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const r=this.resolvedProperty;for(let s=0,l=r.length;s!==l;++s)r[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const r=this.resolvedProperty;for(let s=0,l=r.length;s!==l;++s)r[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,r=t.objectName,s=t.propertyName;let l=t.propertyIndex;if(e||(e=Rt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=t.objectIndex;switch(r){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===h){h=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const u=e[s];if(u===void 0){const h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(l!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[l]!==void 0&&(l=e.morphTargetDictionary[l])}d=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=l}else u.fromArray!==void 0&&u.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(d=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Rt.Composite=BA;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sd);function Vg(o,e){if(e===Tx)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===qf||e===f_){let t=o.getIndex();if(t===null){const u=[],c=o.getAttribute("position");if(c!==void 0){for(let d=0;d<c.count;d++)u.push(d);o.setIndex(u),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const r=t.count-2,s=[];if(e===qf)for(let u=1;u<=r;u++)s.push(t.getX(0)),s.push(t.getX(u)),s.push(t.getX(u+1));else for(let u=0;u<r;u++)u%2===0?(s.push(t.getX(u)),s.push(t.getX(u+1)),s.push(t.getX(u+2))):(s.push(t.getX(u+2)),s.push(t.getX(u+1)),s.push(t.getX(u)));s.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const l=o.clone();return l.setIndex(s),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}class zA extends Ao{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new XA(t)}),this.register(function(t){return new ew(t)}),this.register(function(t){return new tw(t)}),this.register(function(t){return new nw(t)}),this.register(function(t){return new qA(t)}),this.register(function(t){return new YA(t)}),this.register(function(t){return new KA(t)}),this.register(function(t){return new $A(t)}),this.register(function(t){return new WA(t)}),this.register(function(t){return new ZA(t)}),this.register(function(t){return new jA(t)}),this.register(function(t){return new JA(t)}),this.register(function(t){return new QA(t)}),this.register(function(t){return new VA(t)}),this.register(function(t){return new iw(t)}),this.register(function(t){return new rw(t)})}load(e,t,r,s){const l=this;let u;if(this.resourcePath!=="")u=this.resourcePath;else if(this.path!==""){const h=va.extractUrlBase(e);u=va.resolveURL(h,this.path)}else u=va.extractUrlBase(e);this.manager.itemStart(e);const c=function(h){s?s(h):console.error(h),l.manager.itemError(e),l.manager.itemEnd(e)},d=new H_(this.manager);d.setPath(this.path),d.setResponseType("arraybuffer"),d.setRequestHeader(this.requestHeader),d.setWithCredentials(this.withCredentials),d.load(e,function(h){try{l.parse(h,u,function(m){t(m),l.manager.itemEnd(e)},c)}catch(m){c(m)}},r,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,r,s){let l;const u={},c={},d=new TextDecoder;if(typeof e=="string")l=JSON.parse(e);else if(e instanceof ArrayBuffer)if(d.decode(new Uint8Array(e,0,4))===G_){try{u[pt.KHR_BINARY_GLTF]=new sw(e)}catch(g){s&&s(g);return}l=JSON.parse(u[pt.KHR_BINARY_GLTF].content)}else l=JSON.parse(d.decode(e));else l=e;if(l.asset===void 0||l.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new vw(l,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let m=0;m<this.pluginCallbacks.length;m++){const g=this.pluginCallbacks[m](h);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[g.name]=g,u[g.name]=!0}if(l.extensionsUsed)for(let m=0;m<l.extensionsUsed.length;++m){const g=l.extensionsUsed[m],_=l.extensionsRequired||[];switch(g){case pt.KHR_MATERIALS_UNLIT:u[g]=new GA;break;case pt.KHR_DRACO_MESH_COMPRESSION:u[g]=new ow(l,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:u[g]=new aw;break;case pt.KHR_MESH_QUANTIZATION:u[g]=new lw;break;default:_.indexOf(g)>=0&&c[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}h.setExtensions(u),h.setPlugins(c),h.parse(r,s)}parseAsync(e,t){const r=this;return new Promise(function(s,l){r.parse(e,t,s,l)})}}function HA(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}const pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class VA{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let r=0,s=t.length;r<s;r++){const l=t[r];l.extensions&&l.extensions[this.name]&&l.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,l.extensions[this.name].light)}}_loadLight(e){const t=this.parser,r="light:"+e;let s=t.cache.get(r);if(s)return s;const l=t.json,d=((l.extensions&&l.extensions[this.name]||{}).lights||[])[e];let h;const m=new Ke(16777215);d.color!==void 0&&m.setRGB(d.color[0],d.color[1],d.color[2],cn);const g=d.range!==void 0?d.range:0;switch(d.type){case"directional":h=new V_(m),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new CA(m),h.distance=g;break;case"spot":h=new wA(m),h.distance=g,d.spot=d.spot||{},d.spot.innerConeAngle=d.spot.innerConeAngle!==void 0?d.spot.innerConeAngle:0,d.spot.outerConeAngle=d.spot.outerConeAngle!==void 0?d.spot.outerConeAngle:Math.PI/4,h.angle=d.spot.outerConeAngle,h.penumbra=1-d.spot.innerConeAngle/d.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+d.type)}return h.position.set(0,0,0),h.decay=2,Rr(h,d),d.intensity!==void 0&&(h.intensity=d.intensity),h.name=t.createUniqueName(d.name||"light_"+e),s=Promise.resolve(h),t.cache.add(r,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,r=this.parser,l=r.json.nodes[e],c=(l.extensions&&l.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(d){return r._getNodeRef(t.cache,c,d)})}}class GA{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return br}extendParams(e,t,r){const s=[];e.color=new Ke(1,1,1),e.opacity=1;const l=t.pbrMetallicRoughness;if(l){if(Array.isArray(l.baseColorFactor)){const u=l.baseColorFactor;e.color.setRGB(u[0],u[1],u[2],cn),e.opacity=u[3]}l.baseColorTexture!==void 0&&s.push(r.assignTexture(e,"map",l.baseColorTexture,Xt))}return Promise.all(s)}}class WA{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const l=s.extensions[this.name].emissiveStrength;return l!==void 0&&(t.emissiveIntensity=l),Promise.resolve()}}class XA{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:Ji}extendMaterialParams(e,t){const r=this.parser,s=r.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const l=[],u=s.extensions[this.name];if(u.clearcoatFactor!==void 0&&(t.clearcoat=u.clearcoatFactor),u.clearcoatTexture!==void 0&&l.push(r.assignTexture(t,"clearcoatMap",u.clearcoatTexture)),u.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=u.clearcoatRoughnessFactor),u.clearcoatRoughnessTexture!==void 0&&l.push(r.assignTexture(t,"clearcoatRoughnessMap",u.clearcoatRoughnessTexture)),u.clearcoatNormalTexture!==void 0&&(l.push(r.assignTexture(t,"clearcoatNormalMap",u.clearcoatNormalTexture)),u.clearcoatNormalTexture.scale!==void 0)){const c=u.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new mt(c,c)}return Promise.all(l)}}class jA{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:Ji}extendMaterialParams(e,t){const r=this.parser,s=r.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const l=[],u=s.extensions[this.name];return u.iridescenceFactor!==void 0&&(t.iridescence=u.iridescenceFactor),u.iridescenceTexture!==void 0&&l.push(r.assignTexture(t,"iridescenceMap",u.iridescenceTexture)),u.iridescenceIor!==void 0&&(t.iridescenceIOR=u.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),u.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=u.iridescenceThicknessMinimum),u.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=u.iridescenceThicknessMaximum),u.iridescenceThicknessTexture!==void 0&&l.push(r.assignTexture(t,"iridescenceThicknessMap",u.iridescenceThicknessTexture)),Promise.all(l)}}class qA{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){const r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:Ji}extendMaterialParams(e,t){const r=this.parser,s=r.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const l=[];t.sheenColor=new Ke(0,0,0),t.sheenRoughness=0,t.sheen=1;const u=s.extensions[this.name];if(u.sheenColorFactor!==void 0){const c=u.sheenColorFactor;t.sheenColor.setRGB(c[0],c[1],c[2],cn)}return u.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=u.sheenRoughnessFactor),u.sheenColorTexture!==void 0&&l.push(r.assignTexture(t,"sheenColorMap",u.sheenColorTexture,Xt)),u.sheenRoughnessTexture!==void 0&&l.push(r.assignTexture(t,"sheenRoughnessMap",u.sheenRoughnessTexture)),Promise.all(l)}}class YA{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:Ji}extendMaterialParams(e,t){const r=this.parser,s=r.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const l=[],u=s.extensions[this.name];return u.transmissionFactor!==void 0&&(t.transmission=u.transmissionFactor),u.transmissionTexture!==void 0&&l.push(r.assignTexture(t,"transmissionMap",u.transmissionTexture)),Promise.all(l)}}class KA{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){const r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:Ji}extendMaterialParams(e,t){const r=this.parser,s=r.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const l=[],u=s.extensions[this.name];t.thickness=u.thicknessFactor!==void 0?u.thicknessFactor:0,u.thicknessTexture!==void 0&&l.push(r.assignTexture(t,"thicknessMap",u.thicknessTexture)),t.attenuationDistance=u.attenuationDistance||1/0;const c=u.attenuationColor||[1,1,1];return t.attenuationColor=new Ke().setRGB(c[0],c[1],c[2],cn),Promise.all(l)}}class $A{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){const r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:Ji}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const l=s.extensions[this.name];return t.ior=l.ior!==void 0?l.ior:1.5,Promise.resolve()}}class ZA{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:Ji}extendMaterialParams(e,t){const r=this.parser,s=r.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const l=[],u=s.extensions[this.name];t.specularIntensity=u.specularFactor!==void 0?u.specularFactor:1,u.specularTexture!==void 0&&l.push(r.assignTexture(t,"specularIntensityMap",u.specularTexture));const c=u.specularColorFactor||[1,1,1];return t.specularColor=new Ke().setRGB(c[0],c[1],c[2],cn),u.specularColorTexture!==void 0&&l.push(r.assignTexture(t,"specularColorMap",u.specularColorTexture,Xt)),Promise.all(l)}}class QA{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){const r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:Ji}extendMaterialParams(e,t){const r=this.parser,s=r.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const l=[],u=s.extensions[this.name];return t.bumpScale=u.bumpFactor!==void 0?u.bumpFactor:1,u.bumpTexture!==void 0&&l.push(r.assignTexture(t,"bumpMap",u.bumpTexture)),Promise.all(l)}}class JA{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:Ji}extendMaterialParams(e,t){const r=this.parser,s=r.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const l=[],u=s.extensions[this.name];return u.anisotropyStrength!==void 0&&(t.anisotropy=u.anisotropyStrength),u.anisotropyRotation!==void 0&&(t.anisotropyRotation=u.anisotropyRotation),u.anisotropyTexture!==void 0&&l.push(r.assignTexture(t,"anisotropyMap",u.anisotropyTexture)),Promise.all(l)}}class ew{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,r=t.json,s=r.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const l=s.extensions[this.name],u=t.options.ktx2Loader;if(!u){if(r.extensionsRequired&&r.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,l.source,u)}}class tw{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,r=this.parser,s=r.json,l=s.textures[e];if(!l.extensions||!l.extensions[t])return null;const u=l.extensions[t],c=s.images[u.source];let d=r.textureLoader;if(c.uri){const h=r.options.manager.getHandler(c.uri);h!==null&&(d=h)}return this.detectSupport().then(function(h){if(h)return r.loadTextureImage(e,u.source,d);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return r.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class nw{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,r=this.parser,s=r.json,l=s.textures[e];if(!l.extensions||!l.extensions[t])return null;const u=l.extensions[t],c=s.images[u.source];let d=r.textureLoader;if(c.uri){const h=r.options.manager.getHandler(c.uri);h!==null&&(d=h)}return this.detectSupport().then(function(h){if(h)return r.loadTextureImage(e,u.source,d);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return r.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class iw{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,r=t.bufferViews[e];if(r.extensions&&r.extensions[this.name]){const s=r.extensions[this.name],l=this.parser.getDependency("buffer",s.buffer),u=this.parser.options.meshoptDecoder;if(!u||!u.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return l.then(function(c){const d=s.byteOffset||0,h=s.byteLength||0,m=s.count,g=s.byteStride,_=new Uint8Array(c,d,h);return u.decodeGltfBufferAsync?u.decodeGltfBufferAsync(m,g,_,s.mode,s.filter).then(function(S){return S.buffer}):u.ready.then(function(){const S=new ArrayBuffer(m*g);return u.decodeGltfBuffer(new Uint8Array(S),m,g,_,s.mode,s.filter),S})})}else return null}}class rw{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,r=t.nodes[e];if(!r.extensions||!r.extensions[this.name]||r.mesh===void 0)return null;const s=t.meshes[r.mesh];for(const h of s.primitives)if(h.mode!==ri.TRIANGLES&&h.mode!==ri.TRIANGLE_STRIP&&h.mode!==ri.TRIANGLE_FAN&&h.mode!==void 0)return null;const u=r.extensions[this.name].attributes,c=[],d={};for(const h in u)c.push(this.parser.getDependency("accessor",u[h]).then(m=>(d[h]=m,d[h])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(h=>{const m=h.pop(),g=m.isGroup?m.children:[m],_=h[0].count,S=[];for(const M of g){const E=new ht,y=new W,v=new Ur,C=new W(1,1,1),w=new aA(M.geometry,M.material,_);for(let b=0;b<_;b++)d.TRANSLATION&&y.fromBufferAttribute(d.TRANSLATION,b),d.ROTATION&&v.fromBufferAttribute(d.ROTATION,b),d.SCALE&&C.fromBufferAttribute(d.SCALE,b),w.setMatrixAt(b,E.compose(y,v,C));for(const b in d)if(b==="_COLOR_0"){const z=d[b];w.instanceColor=new Qf(z.array,z.itemSize,z.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&M.geometry.setAttribute(b,d[b]);Bt.prototype.copy.call(w,M),this.parser.assignFinalMaterial(w),S.push(w)}return m.isGroup?(m.clear(),m.add(...S),m):S[0]}))}}const G_="glTF",ha=12,Gg={JSON:1313821514,BIN:5130562};class sw{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ha),r=new TextDecoder;if(this.header={magic:r.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==G_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ha,l=new DataView(e,ha);let u=0;for(;u<s;){const c=l.getUint32(u,!0);u+=4;const d=l.getUint32(u,!0);if(u+=4,d===Gg.JSON){const h=new Uint8Array(e,ha+u,c);this.content=r.decode(h)}else if(d===Gg.BIN){const h=ha+u;this.body=e.slice(h,h+c)}u+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ow{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const r=this.json,s=this.dracoLoader,l=e.extensions[this.name].bufferView,u=e.extensions[this.name].attributes,c={},d={},h={};for(const m in u){const g=ed[m]||m.toLowerCase();c[g]=u[m]}for(const m in e.attributes){const g=ed[m]||m.toLowerCase();if(u[m]!==void 0){const _=r.accessors[e.attributes[m]],S=lo[_.componentType];h[g]=S.name,d[g]=_.normalized===!0}}return t.getDependency("bufferView",l).then(function(m){return new Promise(function(g,_){s.decodeDracoFile(m,function(S){for(const M in S.attributes){const E=S.attributes[M],y=d[M];y!==void 0&&(E.normalized=y)}g(S)},c,h,cn,_)})})}}class aw{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class lw{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}}class W_ extends Ma{constructor(e,t,r,s){super(e,t,r,s)}copySampleValue_(e){const t=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=e*s*3+s;for(let u=0;u!==s;u++)t[u]=r[l+u];return t}interpolate_(e,t,r,s){const l=this.resultBuffer,u=this.sampleValues,c=this.valueSize,d=c*2,h=c*3,m=s-t,g=(r-t)/m,_=g*g,S=_*g,M=e*h,E=M-h,y=-2*S+3*_,v=S-_,C=1-y,w=v-_+g;for(let b=0;b!==c;b++){const z=u[E+b+c],N=u[E+b+d]*m,U=u[M+b+c],F=u[M+b]*m;l[b]=C*z+w*N+y*U+v*F}return l}}const uw=new Ur;class cw extends W_{interpolate_(e,t,r,s){const l=super.interpolate_(e,t,r,s);return uw.fromArray(l).normalize().toArray(l),l}}const ri={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},lo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wg={9728:un,9729:Hn,9984:jf,9985:n_,9986:ru,9987:hs},Xg={33071:oi,33648:lu,10497:ho},kf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ed={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},wr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fw={CUBICSPLINE:void 0,LINEAR:mo,STEP:ya},Bf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dw(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new yd({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qi})),o.DefaultMaterial}function ns(o,e,t){for(const r in t.extensions)o[r]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[r]=t.extensions[r])}function Rr(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hw(o,e,t){let r=!1,s=!1,l=!1;for(let h=0,m=e.length;h<m;h++){const g=e[h];if(g.POSITION!==void 0&&(r=!0),g.NORMAL!==void 0&&(s=!0),g.COLOR_0!==void 0&&(l=!0),r&&s&&l)break}if(!r&&!s&&!l)return Promise.resolve(o);const u=[],c=[],d=[];for(let h=0,m=e.length;h<m;h++){const g=e[h];if(r){const _=g.POSITION!==void 0?t.getDependency("accessor",g.POSITION):o.attributes.position;u.push(_)}if(s){const _=g.NORMAL!==void 0?t.getDependency("accessor",g.NORMAL):o.attributes.normal;c.push(_)}if(l){const _=g.COLOR_0!==void 0?t.getDependency("accessor",g.COLOR_0):o.attributes.color;d.push(_)}}return Promise.all([Promise.all(u),Promise.all(c),Promise.all(d)]).then(function(h){const m=h[0],g=h[1],_=h[2];return r&&(o.morphAttributes.position=m),s&&(o.morphAttributes.normal=g),l&&(o.morphAttributes.color=_),o.morphTargetsRelative=!0,o})}function pw(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,r=e.weights.length;t<r;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let r=0,s=t.length;r<s;r++)o.morphTargetDictionary[t[r]]=r}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mw(o){let e;const t=o.extensions&&o.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zf(t.attributes):e=o.indices+":"+zf(o.attributes)+":"+o.mode,o.targets!==void 0)for(let r=0,s=o.targets.length;r<s;r++)e+=":"+zf(o.targets[r]);return e}function zf(o){let e="";const t=Object.keys(o).sort();for(let r=0,s=t.length;r<s;r++)e+=t[r]+":"+o[t[r]]+";";return e}function td(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gw(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const _w=new ht;class vw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new HA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let r=!1,s=!1,l=-1;typeof navigator<"u"&&(r=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,l=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||r||s&&l<98?this.textureLoader=new EA(this.options.manager):this.textureLoader=new LA(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new H_(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const r=this,s=this.json,l=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(u){return u._markDefs&&u._markDefs()}),Promise.all(this._invokeAll(function(u){return u.beforeRoot&&u.beforeRoot()})).then(function(){return Promise.all([r.getDependencies("scene"),r.getDependencies("animation"),r.getDependencies("camera")])}).then(function(u){const c={scene:u[0][s.scene||0],scenes:u[0],animations:u[1],cameras:u[2],asset:s.asset,parser:r,userData:{}};return ns(l,c,s),Rr(c,s),Promise.all(r._invokeAll(function(d){return d.afterRoot&&d.afterRoot(c)})).then(function(){e(c)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],r=this.json.meshes||[];for(let s=0,l=t.length;s<l;s++){const u=t[s].joints;for(let c=0,d=u.length;c<d;c++)e[u[c]].isBone=!0}for(let s=0,l=e.length;s<l;s++){const u=e[s];u.mesh!==void 0&&(this._addNodeRef(this.meshCache,u.mesh),u.skin!==void 0&&(r[u.mesh].isSkinnedMesh=!0)),u.camera!==void 0&&this._addNodeRef(this.cameraCache,u.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,r){if(e.refs[t]<=1)return r;const s=r.clone(),l=(u,c)=>{const d=this.associations.get(u);d!=null&&this.associations.set(c,d);for(const[h,m]of u.children.entries())l(m,c.children[h])};return l(r,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let r=0;r<t.length;r++){const s=e(t[r]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const r=[];for(let s=0;s<t.length;s++){const l=e(t[s]);l&&r.push(l)}return r}getDependency(e,t){const r=e+":"+t;let s=this.cache.get(r);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(l){return l.loadNode&&l.loadNode(t)});break;case"mesh":s=this._invokeOne(function(l){return l.loadMesh&&l.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(l){return l.loadBufferView&&l.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(l){return l.loadMaterial&&l.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(l){return l.loadTexture&&l.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(l){return l.loadAnimation&&l.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(l){return l!=this&&l.getDependency&&l.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(r,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const r=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(l,u){return r.getDependency(e,u)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],r=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(l,u){r.load(va.resolveURL(t.uri,s.path),l,void 0,function(){u(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(r){const s=t.byteLength||0,l=t.byteOffset||0;return r.slice(l,l+s)})}loadAccessor(e){const t=this,r=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const u=kf[s.type],c=lo[s.componentType],d=s.normalized===!0,h=new c(s.count*u);return Promise.resolve(new Pn(h,u,d))}const l=[];return s.bufferView!==void 0?l.push(this.getDependency("bufferView",s.bufferView)):l.push(null),s.sparse!==void 0&&(l.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),l.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(l).then(function(u){const c=u[0],d=kf[s.type],h=lo[s.componentType],m=h.BYTES_PER_ELEMENT,g=m*d,_=s.byteOffset||0,S=s.bufferView!==void 0?r.bufferViews[s.bufferView].byteStride:void 0,M=s.normalized===!0;let E,y;if(S&&S!==g){const v=Math.floor(_/S),C="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+v+":"+s.count;let w=t.cache.get(C);w||(E=new h(c,v*S,s.count*S/m),w=new nA(E,S/m),t.cache.add(C,w)),y=new md(w,d,_%S/m,M)}else c===null?E=new h(s.count*d):E=new h(c,_,s.count*d),y=new Pn(E,d,M);if(s.sparse!==void 0){const v=kf.SCALAR,C=lo[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,z=new C(u[1],w,s.sparse.count*v),N=new h(u[2],b,s.sparse.count*d);c!==null&&(y=new Pn(y.array.slice(),y.itemSize,y.normalized));for(let U=0,F=z.length;U<F;U++){const A=z[U];if(y.setX(A,N[U*d]),d>=2&&y.setY(A,N[U*d+1]),d>=3&&y.setZ(A,N[U*d+2]),d>=4&&y.setW(A,N[U*d+3]),d>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return y})}loadTexture(e){const t=this.json,r=this.options,l=t.textures[e].source,u=t.images[l];let c=this.textureLoader;if(u.uri){const d=r.manager.getHandler(u.uri);d!==null&&(c=d)}return this.loadTextureImage(e,l,c)}loadTextureImage(e,t,r){const s=this,l=this.json,u=l.textures[e],c=l.images[t],d=(c.uri||c.bufferView)+":"+u.sampler;if(this.textureCache[d])return this.textureCache[d];const h=this.loadImageSource(t,r).then(function(m){m.flipY=!1,m.name=u.name||c.name||"",m.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(m.name=c.uri);const _=(l.samplers||{})[u.sampler]||{};return m.magFilter=Wg[_.magFilter]||Hn,m.minFilter=Wg[_.minFilter]||hs,m.wrapS=Xg[_.wrapS]||ho,m.wrapT=Xg[_.wrapT]||ho,s.associations.set(m,{textures:e}),m}).catch(function(){return null});return this.textureCache[d]=h,h}loadImageSource(e,t){const r=this,s=this.json,l=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(g=>g.clone());const u=s.images[e],c=self.URL||self.webkitURL;let d=u.uri||"",h=!1;if(u.bufferView!==void 0)d=r.getDependency("bufferView",u.bufferView).then(function(g){h=!0;const _=new Blob([g],{type:u.mimeType});return d=c.createObjectURL(_),d});else if(u.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const m=Promise.resolve(d).then(function(g){return new Promise(function(_,S){let M=_;t.isImageBitmapLoader===!0&&(M=function(E){const y=new pn(E);y.needsUpdate=!0,_(y)}),t.load(va.resolveURL(g,l.path),M,void 0,S)})}).then(function(g){return h===!0&&c.revokeObjectURL(d),g.userData.mimeType=u.mimeType||gw(u.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",d),g});return this.sourceCache[e]=m,m}assignTexture(e,t,r,s){const l=this;return this.getDependency("texture",r.index).then(function(u){if(!u)return null;if(r.texCoord!==void 0&&r.texCoord>0&&(u=u.clone(),u.channel=r.texCoord),l.extensions[pt.KHR_TEXTURE_TRANSFORM]){const c=r.extensions!==void 0?r.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const d=l.associations.get(u);u=l.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(u,c),l.associations.set(u,d)}}return s!==void 0&&(u.colorSpace=s),e[t]=u,u})}assignFinalMaterial(e){const t=e.geometry;let r=e.material;const s=t.attributes.tangent===void 0,l=t.attributes.color!==void 0,u=t.attributes.normal===void 0;if(e.isPoints){const c="PointsMaterial:"+r.uuid;let d=this.cache.get(c);d||(d=new vd,yi.prototype.copy.call(d,r),d.color.copy(r.color),d.map=r.map,d.sizeAttenuation=!1,this.cache.add(c,d)),r=d}else if(e.isLine){const c="LineBasicMaterial:"+r.uuid;let d=this.cache.get(c);d||(d=new O_,yi.prototype.copy.call(d,r),d.color.copy(r.color),d.map=r.map,this.cache.add(c,d)),r=d}if(s||l||u){let c="ClonedMaterial:"+r.uuid+":";s&&(c+="derivative-tangents:"),l&&(c+="vertex-colors:"),u&&(c+="flat-shading:");let d=this.cache.get(c);d||(d=r.clone(),l&&(d.vertexColors=!0),u&&(d.flatShading=!0),s&&(d.normalScale&&(d.normalScale.y*=-1),d.clearcoatNormalScale&&(d.clearcoatNormalScale.y*=-1)),this.cache.add(c,d),this.associations.set(d,this.associations.get(r))),r=d}e.material=r}getMaterialType(){return yd}loadMaterial(e){const t=this,r=this.json,s=this.extensions,l=r.materials[e];let u;const c={},d=l.extensions||{},h=[];if(d[pt.KHR_MATERIALS_UNLIT]){const g=s[pt.KHR_MATERIALS_UNLIT];u=g.getMaterialType(),h.push(g.extendParams(c,l,t))}else{const g=l.pbrMetallicRoughness||{};if(c.color=new Ke(1,1,1),c.opacity=1,Array.isArray(g.baseColorFactor)){const _=g.baseColorFactor;c.color.setRGB(_[0],_[1],_[2],cn),c.opacity=_[3]}g.baseColorTexture!==void 0&&h.push(t.assignTexture(c,"map",g.baseColorTexture,Xt)),c.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,c.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(c,"metalnessMap",g.metallicRoughnessTexture)),h.push(t.assignTexture(c,"roughnessMap",g.metallicRoughnessTexture))),u=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(e,c)})))}l.doubleSided===!0&&(c.side=Ri);const m=l.alphaMode||Bf.OPAQUE;if(m===Bf.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,m===Bf.MASK&&(c.alphaTest=l.alphaCutoff!==void 0?l.alphaCutoff:.5)),l.normalTexture!==void 0&&u!==br&&(h.push(t.assignTexture(c,"normalMap",l.normalTexture)),c.normalScale=new mt(1,1),l.normalTexture.scale!==void 0)){const g=l.normalTexture.scale;c.normalScale.set(g,g)}if(l.occlusionTexture!==void 0&&u!==br&&(h.push(t.assignTexture(c,"aoMap",l.occlusionTexture)),l.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=l.occlusionTexture.strength)),l.emissiveFactor!==void 0&&u!==br){const g=l.emissiveFactor;c.emissive=new Ke().setRGB(g[0],g[1],g[2],cn)}return l.emissiveTexture!==void 0&&u!==br&&h.push(t.assignTexture(c,"emissiveMap",l.emissiveTexture,Xt)),Promise.all(h).then(function(){const g=new u(c);return l.name&&(g.name=l.name),Rr(g,l),t.associations.set(g,{materials:e}),l.extensions&&ns(s,g,l),g})}createUniqueName(e){const t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,r=this.extensions,s=this.primitiveCache;function l(c){return r[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(d){return jg(d,c,t)})}const u=[];for(let c=0,d=e.length;c<d;c++){const h=e[c],m=mw(h),g=s[m];if(g)u.push(g.promise);else{let _;h.extensions&&h.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?_=l(h):_=jg(new Kn,h,t),s[m]={primitive:h,promise:_},u.push(_)}}return Promise.all(u)}loadMesh(e){const t=this,r=this.json,s=this.extensions,l=r.meshes[e],u=l.primitives,c=[];for(let d=0,h=u.length;d<h;d++){const m=u[d].material===void 0?dw(this.cache):this.getDependency("material",u[d].material);c.push(m)}return c.push(t.loadGeometries(u)),Promise.all(c).then(function(d){const h=d.slice(0,d.length-1),m=d[d.length-1],g=[];for(let S=0,M=m.length;S<M;S++){const E=m[S],y=u[S];let v;const C=h[S];if(y.mode===ri.TRIANGLES||y.mode===ri.TRIANGLE_STRIP||y.mode===ri.TRIANGLE_FAN||y.mode===void 0)v=l.isSkinnedMesh===!0?new rA(E,C):new hn(E,C),v.isSkinnedMesh===!0&&v.normalizeSkinWeights(),y.mode===ri.TRIANGLE_STRIP?v.geometry=Vg(v.geometry,f_):y.mode===ri.TRIANGLE_FAN&&(v.geometry=Vg(v.geometry,qf));else if(y.mode===ri.LINES)v=new lA(E,C);else if(y.mode===ri.LINE_STRIP)v=new _d(E,C);else if(y.mode===ri.LINE_LOOP)v=new uA(E,C);else if(y.mode===ri.POINTS)v=new F_(E,C);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(v.geometry.morphAttributes).length>0&&pw(v,l),v.name=t.createUniqueName(l.name||"mesh_"+e),Rr(v,l),y.extensions&&ns(s,v,y),t.assignFinalMaterial(v),g.push(v)}for(let S=0,M=g.length;S<M;S++)t.associations.set(g[S],{meshes:e,primitives:S});if(g.length===1)return l.extensions&&ns(s,g[0],l),g[0];const _=new Yn;l.extensions&&ns(s,_,l),t.associations.set(_,{meshes:e});for(let S=0,M=g.length;S<M;S++)_.add(g[S]);return _})}loadCamera(e){let t;const r=this.json.cameras[e],s=r[r.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return r.type==="perspective"?t=new bn(Kx.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):r.type==="orthographic"&&(t=new dd(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),r.name&&(t.name=this.createUniqueName(r.name)),Rr(t,r),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],r=[];for(let s=0,l=t.joints.length;s<l;s++)r.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?r.push(this.getDependency("accessor",t.inverseBindMatrices)):r.push(null),Promise.all(r).then(function(s){const l=s.pop(),u=s,c=[],d=[];for(let h=0,m=u.length;h<m;h++){const g=u[h];if(g){c.push(g);const _=new ht;l!==null&&_.fromArray(l.array,h*16),d.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new gd(c,d)})}loadAnimation(e){const t=this.json,r=this,s=t.animations[e],l=s.name?s.name:"animation_"+e,u=[],c=[],d=[],h=[],m=[];for(let g=0,_=s.channels.length;g<_;g++){const S=s.channels[g],M=s.samplers[S.sampler],E=S.target,y=E.node,v=s.parameters!==void 0?s.parameters[M.input]:M.input,C=s.parameters!==void 0?s.parameters[M.output]:M.output;E.node!==void 0&&(u.push(this.getDependency("node",y)),c.push(this.getDependency("accessor",v)),d.push(this.getDependency("accessor",C)),h.push(M),m.push(E))}return Promise.all([Promise.all(u),Promise.all(c),Promise.all(d),Promise.all(h),Promise.all(m)]).then(function(g){const _=g[0],S=g[1],M=g[2],E=g[3],y=g[4],v=[];for(let C=0,w=_.length;C<w;C++){const b=_[C],z=S[C],N=M[C],U=E[C],F=y[C];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const A=r._createAnimationTracks(b,z,N,U,F);if(A)for(let L=0;L<A.length;L++)v.push(A[L])}return new gA(l,void 0,v)})}createNodeMesh(e){const t=this.json,r=this,s=t.nodes[e];return s.mesh===void 0?null:r.getDependency("mesh",s.mesh).then(function(l){const u=r._getNodeRef(r.meshCache,s.mesh,l);return s.weights!==void 0&&u.traverse(function(c){if(c.isMesh)for(let d=0,h=s.weights.length;d<h;d++)c.morphTargetInfluences[d]=s.weights[d]}),u})}loadNode(e){const t=this.json,r=this,s=t.nodes[e],l=r._loadNodeShallow(e),u=[],c=s.children||[];for(let h=0,m=c.length;h<m;h++)u.push(r.getDependency("node",c[h]));const d=s.skin===void 0?Promise.resolve(null):r.getDependency("skin",s.skin);return Promise.all([l,Promise.all(u),d]).then(function(h){const m=h[0],g=h[1],_=h[2];_!==null&&m.traverse(function(S){S.isSkinnedMesh&&S.bind(_,_w)});for(let S=0,M=g.length;S<M;S++)m.add(g[S]);return m})}_loadNodeShallow(e){const t=this.json,r=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const l=t.nodes[e],u=l.name?s.createUniqueName(l.name):"",c=[],d=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return d&&c.push(d),l.camera!==void 0&&c.push(s.getDependency("camera",l.camera).then(function(h){return s._getNodeRef(s.cameraCache,l.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){c.push(h)}),this.nodeCache[e]=Promise.all(c).then(function(h){let m;if(l.isBone===!0?m=new D_:h.length>1?m=new Yn:h.length===1?m=h[0]:m=new Bt,m!==h[0])for(let g=0,_=h.length;g<_;g++)m.add(h[g]);if(l.name&&(m.userData.name=l.name,m.name=u),Rr(m,l),l.extensions&&ns(r,m,l),l.matrix!==void 0){const g=new ht;g.fromArray(l.matrix),m.applyMatrix4(g)}else l.translation!==void 0&&m.position.fromArray(l.translation),l.rotation!==void 0&&m.quaternion.fromArray(l.rotation),l.scale!==void 0&&m.scale.fromArray(l.scale);return s.associations.has(m)||s.associations.set(m,{}),s.associations.get(m).nodes=e,m}),this.nodeCache[e]}loadScene(e){const t=this.extensions,r=this.json.scenes[e],s=this,l=new Yn;r.name&&(l.name=s.createUniqueName(r.name)),Rr(l,r),r.extensions&&ns(t,l,r);const u=r.nodes||[],c=[];for(let d=0,h=u.length;d<h;d++)c.push(s.getDependency("node",u[d]));return Promise.all(c).then(function(d){for(let m=0,g=d.length;m<g;m++)l.add(d[m]);const h=m=>{const g=new Map;for(const[_,S]of s.associations)(_ instanceof yi||_ instanceof pn)&&g.set(_,S);return m.traverse(_=>{const S=s.associations.get(_);S!=null&&g.set(_,S)}),g};return s.associations=h(l),l})}_createAnimationTracks(e,t,r,s,l){const u=[],c=e.name?e.name:e.uuid,d=[];wr[l.path]===wr.weights?e.traverse(function(_){_.morphTargetInfluences&&d.push(_.name?_.name:_.uuid)}):d.push(c);let h;switch(wr[l.path]){case wr.weights:h=vo;break;case wr.rotation:h=ms;break;case wr.position:case wr.scale:h=xo;break;default:switch(r.itemSize){case 1:h=vo;break;case 2:case 3:default:h=xo;break}break}const m=s.interpolation!==void 0?fw[s.interpolation]:mo,g=this._getArrayFromAccessor(r);for(let _=0,S=d.length;_<S;_++){const M=new h(d[_]+"."+wr[l.path],t.array,g,m);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),u.push(M)}return u}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const r=td(t.constructor),s=new Float32Array(t.length);for(let l=0,u=t.length;l<u;l++)s[l]=t[l]*r;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(r){const s=this instanceof ms?cw:W_;return new s(this.times,this.values,this.getValueSize()/3,r)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function xw(o,e,t){const r=e.attributes,s=new bi;if(r.POSITION!==void 0){const c=t.json.accessors[r.POSITION],d=c.min,h=c.max;if(d!==void 0&&h!==void 0){if(s.set(new W(d[0],d[1],d[2]),new W(h[0],h[1],h[2])),c.normalized){const m=td(lo[c.componentType]);s.min.multiplyScalar(m),s.max.multiplyScalar(m)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const l=e.targets;if(l!==void 0){const c=new W,d=new W;for(let h=0,m=l.length;h<m;h++){const g=l[h];if(g.POSITION!==void 0){const _=t.json.accessors[g.POSITION],S=_.min,M=_.max;if(S!==void 0&&M!==void 0){if(d.setX(Math.max(Math.abs(S[0]),Math.abs(M[0]))),d.setY(Math.max(Math.abs(S[1]),Math.abs(M[1]))),d.setZ(Math.max(Math.abs(S[2]),Math.abs(M[2]))),_.normalized){const E=td(lo[_.componentType]);d.multiplyScalar(E)}c.max(d)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}o.boundingBox=s;const u=new Li;s.getCenter(u.center),u.radius=s.min.distanceTo(s.max)/2,o.boundingSphere=u}function jg(o,e,t){const r=e.attributes,s=[];function l(u,c){return t.getDependency("accessor",u).then(function(d){o.setAttribute(c,d)})}for(const u in r){const c=ed[u]||u.toLowerCase();c in o.attributes||s.push(l(r[u],c))}if(e.indices!==void 0&&!o.index){const u=t.getDependency("accessor",e.indices).then(function(c){o.setIndex(c)});s.push(u)}return Et.workingColorSpace!==cn&&"COLOR_0"in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),Rr(o,e),xw(o,e,t),Promise.all(s).then(function(){return e.targets!==void 0?hw(o,e.targets,t):o})}class yw{constructor(e,t={}){this.enabled=!0;const r=t.defaultThickness!==void 0?t.defaultThickness:.003,s=new Ke().fromArray(t.defaultColor!==void 0?t.defaultColor:[0,0,0]),l=t.defaultAlpha!==void 0?t.defaultAlpha:1,u=t.defaultKeepAlive!==void 0?t.defaultKeepAlive:!1,c={},d=60,h={},m={},g={outlineThickness:{value:r},outlineColor:{value:s},outlineAlpha:{value:l}},_=["#include <common>","#include <uv_pars_vertex>","#include <displacementmap_pars_vertex>","#include <fog_pars_vertex>","#include <morphtarget_pars_vertex>","#include <skinning_pars_vertex>","#include <logdepthbuf_pars_vertex>","#include <clipping_planes_pars_vertex>","uniform float outlineThickness;","vec4 calculateOutline( vec4 pos, vec3 normal, vec4 skinned ) {","	float thickness = outlineThickness;","	const float ratio = 1.0;","	vec4 pos2 = projectionMatrix * modelViewMatrix * vec4( skinned.xyz + normal, 1.0 );","	vec4 norm = normalize( pos - pos2 );","	return pos + norm * thickness * pos.w * ratio;","}","void main() {","	#include <uv_vertex>","	#include <beginnormal_vertex>","	#include <morphnormal_vertex>","	#include <skinbase_vertex>","	#include <skinnormal_vertex>","	#include <begin_vertex>","	#include <morphtarget_vertex>","	#include <skinning_vertex>","	#include <displacementmap_vertex>","	#include <project_vertex>","	vec3 outlineNormal = - objectNormal;","	gl_Position = calculateOutline( gl_Position, outlineNormal, vec4( transformed, 1.0 ) );","	#include <logdepthbuf_vertex>","	#include <clipping_planes_vertex>","	#include <fog_vertex>","}"].join(`
`),S=["#include <common>","#include <fog_pars_fragment>","#include <logdepthbuf_pars_fragment>","#include <clipping_planes_pars_fragment>","uniform vec3 outlineColor;","uniform float outlineAlpha;","void main() {","	#include <clipping_planes_fragment>","	#include <logdepthbuf_fragment>","	gl_FragColor = vec4( outlineColor, outlineAlpha );","	#include <tonemapping_fragment>","	#include <colorspace_fragment>","	#include <fog_fragment>","	#include <premultiplied_alpha_fragment>","}"].join(`
`);function M(){return new Dr({type:"OutlineEffect",uniforms:E_.merge([Ee.fog,Ee.displacementmap,g]),vertexShader:_,fragmentShader:S,side:Ln})}function E(F){let A=c[F.uuid];return A===void 0&&(A={material:M(),used:!0,keepAlive:u,count:0},c[F.uuid]=A),A.used=!0,A.material}function y(F){const A=E(F);return h[A.uuid]=F,N(A,F),A}function v(F){const A=F.geometry,L=A!==void 0&&A.attributes.normal!==void 0;return F.isMesh===!0&&F.material!==void 0&&L===!0}function C(F){if(v(F)!==!1){if(Array.isArray(F.material))for(let A=0,L=F.material.length;A<L;A++)F.material[A]=y(F.material[A]);else F.material=y(F.material);m[F.uuid]=F.onBeforeRender,F.onBeforeRender=b}}function w(F){if(v(F)!==!1){if(Array.isArray(F.material))for(let A=0,L=F.material.length;A<L;A++)F.material[A]=h[F.material[A].uuid];else F.material=h[F.material.uuid];F.onBeforeRender=m[F.uuid]}}function b(F,A,L,re,ue){const pe=h[ue.uuid];pe!==void 0&&z(ue,pe)}function z(F,A){const L=A.userData.outlineParameters;F.uniforms.outlineAlpha.value=A.opacity,L!==void 0&&(L.thickness!==void 0&&(F.uniforms.outlineThickness.value=L.thickness),L.color!==void 0&&F.uniforms.outlineColor.value.fromArray(L.color),L.alpha!==void 0&&(F.uniforms.outlineAlpha.value=L.alpha)),A.displacementMap&&(F.uniforms.displacementMap.value=A.displacementMap,F.uniforms.displacementScale.value=A.displacementScale,F.uniforms.displacementBias.value=A.displacementBias)}function N(F,A){if(F.name==="invisible")return;const L=A.userData.outlineParameters;F.fog=A.fog,F.toneMapped=A.toneMapped,F.premultipliedAlpha=A.premultipliedAlpha,F.displacementMap=A.displacementMap,L!==void 0?(A.visible===!1?F.visible=!1:F.visible=L.visible!==void 0?L.visible:!0,F.transparent=L.alpha!==void 0&&L.alpha<1?!0:A.transparent,L.keepAlive!==void 0&&(c[A.uuid].keepAlive=L.keepAlive)):(F.transparent=A.transparent,F.visible=A.visible),(A.wireframe===!0||A.depthTest===!1)&&(F.visible=!1),A.clippingPlanes&&(F.clipping=!0,F.clippingPlanes=A.clippingPlanes,F.clipIntersection=A.clipIntersection,F.clipShadows=A.clipShadows),F.version=A.version}function U(){let F;F=Object.keys(h);for(let A=0,L=F.length;A<L;A++)h[F[A]]=void 0;F=Object.keys(m);for(let A=0,L=F.length;A<L;A++)m[F[A]]=void 0;F=Object.keys(c);for(let A=0,L=F.length;A<L;A++){const re=F[A];c[re].used===!1?(c[re].count++,c[re].keepAlive===!1&&c[re].count>d&&delete c[re]):(c[re].used=!1,c[re].count=0)}}this.render=function(F,A){if(this.enabled===!1){e.render(F,A);return}const L=e.autoClear;e.autoClear=this.autoClear,e.render(F,A),e.autoClear=L,this.renderOutline(F,A)},this.renderOutline=function(F,A){const L=e.autoClear,re=F.matrixWorldAutoUpdate,ue=F.background,pe=e.shadowMap.enabled;F.matrixWorldAutoUpdate=!1,F.background=null,e.autoClear=!1,e.shadowMap.enabled=!1,F.traverse(C),e.render(F,A),F.traverse(w),U(),F.matrixWorldAutoUpdate=re,F.background=ue,e.autoClear=L,e.shadowMap.enabled=pe},this.autoClear=e.autoClear,this.domElement=e.domElement,this.shadowMap=e.shadowMap,this.clear=function(F,A,L){e.clear(F,A,L)},this.getPixelRatio=function(){return e.getPixelRatio()},this.setPixelRatio=function(F){e.setPixelRatio(F)},this.getSize=function(F){return e.getSize(F)},this.setSize=function(F,A,L){e.setSize(F,A,L)},this.setViewport=function(F,A,L,re){e.setViewport(F,A,L,re)},this.setScissor=function(F,A,L,re){e.setScissor(F,A,L,re)},this.setScissorTest=function(F){e.setScissorTest(F)},this.setRenderTarget=function(F){e.setRenderTarget(F)}}}const ro=1800,nd=o=>({x:[-3,2,0,3,-2][o%5],z:-(120+o*140)}),Sw=new zA,Td=new U_(new Uint8Array([90,170,255]),3,1,o_);Td.needsUpdate=!0;const ou=(o,e=0)=>new k_({color:o,emissive:o,emissiveIntensity:e,gradientMap:Td});function Zt(o,e,t,r,s=0,l=0,u=0,c){const d=new hn(new So(o,e,t),ou(r,c));return d.position.set(s,l,u),d}function us(o,e,t,r=0,s){var u;const l=new Yn;return l.add(...t),(u=us.cache)[o]??(u[o]=Sw.loadAsync(`./models/${o}.glb`)),us.cache[o].then(({scene:c})=>{const d=c.clone(),h=new bi().setFromObject(d),m=h.getSize(new W),g=h.getCenter(new W),_=e/Math.max(m.x,m.y,m.z);d.scale.setScalar(_),s&&d.traverse(M=>{M.isMesh&&(M.material=M.material.clone(),M.material.color.lerp(new Ke(s),.45))}),d.position.set(-g.x*_,-h.min.y*_,-g.z*_),d.traverse(M=>{M.isMesh&&(M.material=new k_({color:M.material.color,map:M.material.map,vertexColors:M.material.vertexColors,gradientMap:Td}))});const S=new Yn;S.add(d),S.rotation.y=r,l.clear(),l.add(S)}).catch(()=>{}),l}us.cache={};function Mw(o){const e=new N_({canvas:o,antialias:!0,alpha:!0});e.setPixelRatio(Math.min(window.devicePixelRatio,2));const t=new tA,r=new bn(65,1,.1,400);t.fog=new pd("#c65f6b",50,220);const s=new V_("#ffb36b",2);s.position.set(-8,8,-4),t.add(s,new TA("#ffd1a8","#2b1d4a",1.4));const l=ro+400,u=-ro/2;t.add(Zt(400,.1,l,"#3d5a45",0,-.1,u),Zt(10,.1,l,"#332b3d",0,0,u));for(let v=0;v>-ro;v-=8)t.add(Zt(.2,.02,3,"#ffd58a",0,.07,v,.6));for(let v=0;v<160;v++){const C=v%2?1:-1,w=us(v%3?"low-poly-autumn-oak-tree":"low-poly-game-pine-tree",4+v%4,[Zt(.4,2,.4,"#5b3a29",0,1),Zt(2,2.4,2,"#8a5a44",0,3)]);w.position.set(C*(9+v*7%11),0,-v*12),t.add(w),v%6<2&&t.add(Zt(.15,4,.15,"#222233",C*6,2,-v*12),Zt(.5,.3,.5,"#ffc46b",C*6,4.1,-v*12,2))}const c=us("sport-hatchback",3.6,[Zt(1.8,.7,3.2,"#d9534f",0,.7),Zt(1.6,.6,1.6,"#f6e2c4",0,1.35,.3)],Math.PI);t.add(c);const d=ss.map(([,,v],C)=>{const w=new Yn,b=new hn(new _a(1.3,20,20),new br({color:v,transparent:!0,opacity:.25,blending:Hf,depthWrite:!1}));return w.add(Zt(1,1.2,.1,"#fff6e5",0,0,0,.5),Zt(.8,.75,.14,v,0,.12,0,.8),b),w.position.set(nd(C).x,1.5,nd(C).z),t.add(w),w}),h=rd.map(v=>{const C=new Yn,w=us("npc",1.8,[Zt(.6,1.2,.4,v.color,0,.6),Zt(.45,.45,.45,"#f1c7a3",0,1.45)],v.x>0?-.5:.5,v.color);return C.add(w,Zt(.35,.35,.35,v.color,0,2.8,0,2)),C.position.set(v.x,0,v.z),t.add(C),C}),m=Qg().map((v,C)=>{const w=us(C%2?"flatbed-hauler":"sport-hatchback",3.6,[Zt(1.8,1,3,"#4a6fa5",0,.8)],0,C%3?"#4a6fa5":"#e9c46a");return w.add(Zt(.3,.2,.1,"#fff3c4",-.6,.9,1.8,3),Zt(.3,.2,.1,"#fff3c4",.6,.9,1.8,3)),t.add(w),w}),g=new F_(new Kn().setFromPoints(Array.from({length:300},()=>new W((Math.random()-.5)*30,Math.random()*4,-Math.random()*100))),new vd({color:"#e8ff8a",size:.12,transparent:!0}));t.add(g);const _=new yw(e,{defaultThickness:.004}),S=new Yn,M=(v,C,w,b,z)=>{const N=new hn(new _a(v,24,16),ou(C,.35));return N.material.fog=!1,N.position.set(w,b,z),S.add(N),N},E=new hn(new xd(30,1.5,2,64),ou("#ffd6a0",.6));E.material.fog=!1,E.rotation.x=1.3,M(18,"#e2779b",-70,45,-240).add(E),M(6,"#8ff0e0",60,60,-240),t.add(S);for(let v=0;v<45;v++){const C=new hn(new _a(2+v%3,16,8,0,Math.PI*2,0,Math.PI/2),ou(["#ff5d73","#3ad6c5","#b36bff"][v%3],.25)),w=4+v%5,b=(v%2?1:-1)*(20+v%4*4),z=-v*45;C.position.set(b,w,z),t.add(C,Zt(.7,w,.7,"#f3e1c0",b,w/2,z))}const y=Zg().map(()=>{const v=new Yn;return v.add(Zt(1.3,1.3,1.3,"#d9822b",0,.65),Zt(1.4,.25,1.4,"#5ff2ff",0,.65,0,1)),t.add(v),v});return{draw(v,C){S.position.z=v.z,y.forEach((N,U)=>{const F=v.crates[U];N.visible=!F.hit,N.position.set(F.x,0,F.z),N.rotation.y=C});const w=Math.min(1,-v.z/ro);s.intensity=2-w*1.6,t.fog.color.set("#c65f6b").lerp(new Ke("#141033"),w),o.style.background=`rgba(8, 6, 30, ${w*.7})`,g.material.opacity=w,g.position.set(Math.sin(C)*.5,Math.sin(C*2)*.2,v.z+8),h.forEach((N,U)=>{N.visible=!v.met.includes(U),N.position.y=Math.abs(Math.sin(C*4+U))*.15}),m.forEach((N,U)=>{const F=v.traffic[U];N.visible=!F.hit,N.position.set(F.x,0,F.z)});const{clientWidth:b,clientHeight:z}=o;e.setSize(b,z,!1),r.aspect=b/z,r.updateProjectionMatrix(),c.position.set(v.x,0,v.z),c.rotation.y=-v.vx*.025,d.forEach((N,U)=>{N.visible=!v.got.includes(U),N.rotation.y=C*1.5,N.position.y=1.5+Math.sin(C*3+U)*.25}),v.state==="title"?(r.position.set(Math.sin(C/5)*7,3,v.z+Math.cos(C/5)*8),r.lookAt(0,.5,v.z)):(r.position.set(v.x*.6,4,v.z+8),r.lookAt(v.x*.6,1.5,v.z-10)),_.render(t,r)},dispose:()=>e.dispose()}}let si,uo,so;function Ew(){if(si)return si.resume();si=new AudioContext,uo=si.createGain(),uo.connect(si.destination),so=si.createOscillator(),so.type="sawtooth";const o=si.createBiquadFilter(),e=si.createGain();o.frequency.value=180,e.gain.value=.05,so.connect(o).connect(e).connect(uo),so.start()}const qg=o=>uo&&(uo.gain.value=o?0:1),Tw=o=>so&&(so.frequency.value=35+o*2);function Yg(o){si&&[1,1.25,1.5].forEach((e,t)=>{const r=si.createOscillator(),s=si.createGain(),l=si.currentTime+t*.09;r.type="triangle",r.frequency.value=(330+o*20)*e,s.gain.setValueAtTime(.12,l),s.gain.exponentialRampToValueAtTime(.001,l+.8),r.connect(s).connect(uo),r.start(l),r.stop(l+.8)})}const X_=100,Kg=o=>({state:o,x:0,z:0,vx:0,speed:0,time:X_,got:[],flash:null,flashT:0,met:[],talk:null,turbos:0,boost:0,msg:"",msgT:0,traffic:Qg(),crates:Zg(),close:0,xp:0,done:[],rewinds:3}),ls=(o,e)=>{o.msg=e,o.msgT=3};function Aw(o,e,t){const r=(...u)=>u.some(c=>e.has(c)),s=r("arrowright","d")-r("arrowleft","a");r(" ")&&o.turbos&&o.boost<=0&&(o.turbos--,o.boost=3),o.boost-=t,o.msgT-=t;const l=o.boost>0?55:r("arrowup","w")?34:r("arrowdown","s")?8:20;o.speed+=(l-o.speed)*Math.min(1,t*1.5),o.vx+=(s*9-o.vx)*Math.min(1,t*7),o.x=Math.max(-4,Math.min(4,o.x+o.vx*t)),o.z-=o.speed*t,o.time-=t,o.flashT-=t,ss.forEach((u,c)=>{const d=nd(c);!o.got.includes(c)&&Math.abs(o.z-d.z)<1.8&&Math.abs(o.x-d.x)<1.7&&(o.got.push(c),o.flash=c,o.flashT=3.5,Yg(c))}),o.traffic.forEach(u=>{u.hit||Math.abs(u.z-o.z)>160||(u.z+=12*t,!u.near&&u.z>o.z&&Math.abs(u.x-o.x)<3.2&&(u.near=!0,o.close++,ls(o,"Close one!")),Math.abs(u.z-o.z)<3&&Math.abs(u.x-o.x)<1.8&&(u.hit=!0,o.time-=6,o.speed=4,ls(o,"Crunch! -6 seconds")))}),o.crates.forEach(u=>{if(u.hit||Math.abs(u.z-o.z)>1.8||Math.abs(u.x-o.x)>1.6)return;u.hit=!0;const c=Math.random(),[d,h,m,g]=D0[c<.55?0:c<.83?1:c<.96?2:3];o.xp+=g,ls(o,`${d}: ${m} +${g} XP`),o.tint=h,Yg(d.length)}),$g.forEach((u,c)=>{o.done.includes(c)||u.count(o)<u.goal||(o.done.push(c),o.xp+=u.xp,o.turbos++,o.tint="#ffd54f",ls(o,`Quest complete: ${u.name} +${u.xp} XP, +1 turbo`))}),rd.forEach((u,c)=>{o.met.includes(c)||Math.abs(o.z-u.z)>7||Math.abs(o.x-u.x)>3.2||(o.speed<13?(o.met.push(c),o.talk=c,o.state="talk",e.clear()):ls(o,`Slow down (S) to pick up ${u.name}`))}),-o.z>=ro?o.state="arrived":o.time<=0&&(o.state="sunset")}function ww(){const o=Zr.useRef(),e=Zr.useRef(Kg("title")),t=Zr.useRef(new Set),r=Zr.useRef([]),[,s]=Zr.useState(0),[l,u]=Zr.useState(!1);Zr.useEffect(()=>{const S=Mw(o.current);let M=performance.now(),E;const y=b=>{const z=Math.min(.05,(b-M)/1e3);M=b;const N=e.current;if(N.state==="drive"){const U=r.current;if(t.current.delete("r")&&N.rewinds>0&&U.length){const F=U[Math.max(0,U.length-16)];Object.assign(N,structuredClone(F),{rewinds:N.rewinds-1}),U.length=0,ls(N,"⟲ Rewinding..."),N.tint="#9ad7ff"}Aw(N,t.current,z),(!U.length||U.at(-1).time-N.time>.25)&&(U.push(structuredClone(N)),U.length>16&&U.shift())}Tw(N.state==="drive"?N.speed:0),S.draw(N,b/1e3),s(U=>U+1),E=requestAnimationFrame(y)};E=requestAnimationFrame(y);const v=b=>{b.repeat||((b.key.startsWith("Arrow")||b.key===" "&&e.current.state==="drive")&&b.preventDefault(),t.current.add(b.key.toLowerCase()))},C=b=>t.current.delete(b.key.toLowerCase()),w=()=>t.current.clear();return addEventListener("keydown",v),addEventListener("keyup",C),addEventListener("blur",w),()=>{cancelAnimationFrame(E),S.dispose(),removeEventListener("keydown",v),removeEventListener("keyup",C),removeEventListener("blur",w)}},[]);const c=e.current,d=c.state==="arrived"||c.state==="sunset",h=S=>{S.currentTarget.blur(),Ew(),qg(l),e.current=Kg("drive"),r.current=[]},m=([,S,M])=>E=>{if(E.currentTarget.blur(),c.time+=S.time||0,c.turbos+=S.turbo||0,S.memory){const y=ss.findIndex((v,C)=>!c.got.includes(C));y>=0&&c.got.push(y)}ls(c,M),c.state="drive"},g=c.state==="talk"&&rd[c.talk],_=c.state==="drive"&&c.flashT>0&&ss[c.flash];return vt.jsxs("main",{children:[vt.jsx("canvas",{ref:o}),vt.jsx("div",{className:"vignette"}),vt.jsx("button",{className:"mute",onClick:S=>{S.currentTarget.blur(),u(!l),qg(!l)},children:l?"Sound off":"Sound on"}),c.state==="drive"&&vt.jsxs("header",{children:[vt.jsxs("span",{children:["Memories ",c.got.length,"/",ss.length]}),vt.jsxs("label",{children:["Summer left ",Math.ceil(c.time),"s ",vt.jsx("meter",{min:"0",max:X_,value:c.time})]}),vt.jsxs("span",{children:["Turbo ",c.turbos," (Space)"]}),vt.jsxs("label",{children:["Road ",vt.jsx("meter",{min:"0",max:ro,value:-c.z})]})]}),_&&vt.jsxs("aside",{style:{"--tint":_[2]},children:[vt.jsx("h2",{children:_[0]}),vt.jsx("p",{children:_[1]})]},c.flash),c.state==="drive"&&c.msgT>0&&vt.jsx("div",{className:"msg",style:{color:c.tint},children:c.msg}),c.state==="drive"&&vt.jsxs("nav",{children:[vt.jsxs("b",{children:["QUEST LOG · LVL ",1+Math.floor(c.xp/500)," · ",c.xp," XP"]}),$g.map((S,M)=>vt.jsxs("p",{className:c.done.includes(M)?"done":"",children:[S.name,vt.jsxs("small",{children:[S.text," ",Math.min(S.goal,S.count(c)),"/",S.goal]})]},S.name)),vt.jsxs("em",{children:["R: rewind (",c.rewinds,")"]})]}),g&&vt.jsxs("section",{children:[vt.jsx("h2",{style:{color:g.color},children:g.name}),vt.jsxs("p",{children:["“",g.line,"”"]}),g.choices.map(S=>vt.jsx("button",{onClick:m(S),children:S[0]},S[0]))]}),(c.state==="title"||d)&&vt.jsxs("section",{children:[vt.jsx("h1",{children:d?c.state==="arrived"?"You made it home":"Summer is over":"REARVIEW SUMMER"}),vt.jsx("p",{children:d?`You kept ${c.got.length} of ${ss.length} memories and earned ${c.xp} XP.`:"Every mile is a memory."}),d&&vt.jsx("ul",{children:ss.map(([S,M,E],y)=>c.got.includes(y)?vt.jsxs("li",{style:{borderColor:E},children:[vt.jsx("b",{children:S}),M]},S):vt.jsx("li",{className:"missed",children:"?"},S))}),vt.jsx("button",{onClick:h,children:d?"Drive it again":"Start the trip"}),vt.jsx("small",{children:"Steer: A D or ← → · Faster: W or ↑ · Slower: S or ↓"})]})]})}N0.createRoot(document.getElementById("root")).render(vt.jsx(ww,{}));
