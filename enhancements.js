(()=>{var b_=Object.create;var ix=Object.defineProperty;var C_=Object.getOwnPropertyDescriptor;var T_=Object.getOwnPropertyNames;var A_=Object.getPrototypeOf,w_=Object.prototype.hasOwnProperty;var eo=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var E_=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of T_(e))!w_.call(t,o)&&o!==a&&ix(t,o,{get:()=>e[o],enumerable:!(n=C_(e,o))||n.enumerable});return t};var Rt=(t,e,a)=>(a=t!=null?b_(A_(t)):{},E_(e||!t||!t.__esModule?ix(a,"default",{value:t,enumerable:!0}):a,t));var vx=eo(dt=>{"use strict";var qh=Symbol.for("react.transitional.element"),R_=Symbol.for("react.portal"),D_=Symbol.for("react.fragment"),L_=Symbol.for("react.strict_mode"),P_=Symbol.for("react.profiler"),B_=Symbol.for("react.consumer"),U_=Symbol.for("react.context"),k_=Symbol.for("react.forward_ref"),N_=Symbol.for("react.suspense"),O_=Symbol.for("react.memo"),hx=Symbol.for("react.lazy"),lx=Symbol.iterator;function z_(t){return t===null||typeof t!="object"?null:(t=lx&&t[lx]||t["@@iterator"],typeof t=="function"?t:null)}var px={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},mx=Object.assign,Ix={};function Os(t,e,a){this.props=t,this.context=e,this.refs=Ix,this.updater=a||px}Os.prototype.isReactComponent={};Os.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Os.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function xx(){}xx.prototype=Os.prototype;function Xh(t,e,a){this.props=t,this.context=e,this.refs=Ix,this.updater=a||px}var Yh=Xh.prototype=new xx;Yh.constructor=Xh;mx(Yh,Os.prototype);Yh.isPureReactComponent=!0;var cx=Array.isArray,Vt={H:null,A:null,T:null,S:null},gx=Object.prototype.hasOwnProperty;function Zh(t,e,a,n,o,r){return a=r.ref,{$$typeof:qh,type:t,key:e,ref:a!==void 0?a:null,props:r}}function H_(t,e){return Zh(t.type,e,void 0,void 0,void 0,t.props)}function Kh(t){return typeof t=="object"&&t!==null&&t.$$typeof===qh}function V_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var ux=/\/+/g;function Wh(t,e){return typeof t=="object"&&t!==null&&t.key!=null?V_(""+t.key):e.toString(36)}function fx(){}function G_(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(fx,fx):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Ns(t,e,a,n,o){var r=typeof t;(r==="undefined"||r==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(r){case"bigint":case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case qh:case R_:s=!0;break;case hx:return s=t._init,Ns(s(t._payload),e,a,n,o)}}if(s)return o=o(t),s=n===""?"."+Wh(t,0):n,cx(o)?(a="",s!=null&&(a=s.replace(ux,"$&/")+"/"),Ns(o,e,a,"",function(c){return c})):o!=null&&(Kh(o)&&(o=H_(o,a+(o.key==null||t&&t.key===o.key?"":(""+o.key).replace(ux,"$&/")+"/")+s)),e.push(o)),1;s=0;var i=n===""?".":n+":";if(cx(t))for(var l=0;l<t.length;l++)n=t[l],r=i+Wh(n,l),s+=Ns(n,e,a,r,o);else if(l=z_(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,r=i+Wh(n,l++),s+=Ns(n,e,a,r,o);else if(r==="object"){if(typeof t.then=="function")return Ns(G_(t),e,a,n,o);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return s}function mu(t,e,a){if(t==null)return t;var n=[],o=0;return Ns(t,n,"","",function(r){return e.call(a,r,o++)}),n}function W_(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var dx=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function q_(){}dt.Children={map:mu,forEach:function(t,e,a){mu(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return mu(t,function(){e++}),e},toArray:function(t){return mu(t,function(e){return e})||[]},only:function(t){if(!Kh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};dt.Component=Os;dt.Fragment=D_;dt.Profiler=P_;dt.PureComponent=Xh;dt.StrictMode=L_;dt.Suspense=N_;dt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Vt;dt.act=function(){throw Error("act(...) is not supported in production builds of React.")};dt.cache=function(t){return function(){return t.apply(null,arguments)}};dt.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=mx({},t.props),o=t.key,r=void 0;if(e!=null)for(s in e.ref!==void 0&&(r=void 0),e.key!==void 0&&(o=""+e.key),e)!gx.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var i=Array(s),l=0;l<s;l++)i[l]=arguments[l+2];n.children=i}return Zh(t.type,o,void 0,void 0,r,n)};dt.createContext=function(t){return t={$$typeof:U_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:B_,_context:t},t};dt.createElement=function(t,e,a){var n,o={},r=null;if(e!=null)for(n in e.key!==void 0&&(r=""+e.key),e)gx.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(o[n]=e[n]);var s=arguments.length-2;if(s===1)o.children=a;else if(1<s){for(var i=Array(s),l=0;l<s;l++)i[l]=arguments[l+2];o.children=i}if(t&&t.defaultProps)for(n in s=t.defaultProps,s)o[n]===void 0&&(o[n]=s[n]);return Zh(t,r,void 0,void 0,null,o)};dt.createRef=function(){return{current:null}};dt.forwardRef=function(t){return{$$typeof:k_,render:t}};dt.isValidElement=Kh;dt.lazy=function(t){return{$$typeof:hx,_payload:{_status:-1,_result:t},_init:W_}};dt.memo=function(t,e){return{$$typeof:O_,type:t,compare:e===void 0?null:e}};dt.startTransition=function(t){var e=Vt.T,a={};Vt.T=a;try{var n=t(),o=Vt.S;o!==null&&o(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(q_,dx)}catch(r){dx(r)}finally{Vt.T=e}};dt.unstable_useCacheRefresh=function(){return Vt.H.useCacheRefresh()};dt.use=function(t){return Vt.H.use(t)};dt.useActionState=function(t,e,a){return Vt.H.useActionState(t,e,a)};dt.useCallback=function(t,e){return Vt.H.useCallback(t,e)};dt.useContext=function(t){return Vt.H.useContext(t)};dt.useDebugValue=function(){};dt.useDeferredValue=function(t,e){return Vt.H.useDeferredValue(t,e)};dt.useEffect=function(t,e){return Vt.H.useEffect(t,e)};dt.useId=function(){return Vt.H.useId()};dt.useImperativeHandle=function(t,e,a){return Vt.H.useImperativeHandle(t,e,a)};dt.useInsertionEffect=function(t,e){return Vt.H.useInsertionEffect(t,e)};dt.useLayoutEffect=function(t,e){return Vt.H.useLayoutEffect(t,e)};dt.useMemo=function(t,e){return Vt.H.useMemo(t,e)};dt.useOptimistic=function(t,e){return Vt.H.useOptimistic(t,e)};dt.useReducer=function(t,e,a){return Vt.H.useReducer(t,e,a)};dt.useRef=function(t){return Vt.H.useRef(t)};dt.useState=function(t){return Vt.H.useState(t)};dt.useSyncExternalStore=function(t,e,a){return Vt.H.useSyncExternalStore(t,e,a)};dt.useTransition=function(){return Vt.H.useTransition()};dt.version="19.0.0"});var vn=eo((MD,Fx)=>{"use strict";Fx.exports=vx()});var Sx=eo(Iu=>{"use strict";var X_=Symbol.for("react.transitional.element"),Y_=Symbol.for("react.fragment");function yx(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var o in e)o!=="key"&&(a[o]=e[o])}else a=e;return e=a.ref,{$$typeof:X_,type:t,key:n,ref:e!==void 0?e:null,props:a}}Iu.Fragment=Y_;Iu.jsx=yx;Iu.jsxs=yx});var Ma=eo((AD,_x)=>{"use strict";_x.exports=Sx()});var jx=eo(Tt=>{"use strict";function np(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,o=t[n];if(0<Fu(o,e))t[n]=e,t[a]=o,a=n;else break e}}function Hn(t){return t.length===0?null:t[0]}function Su(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,o=t.length,r=o>>>1;n<r;){var s=2*(n+1)-1,i=t[s],l=s+1,c=t[l];if(0>Fu(i,a))l<o&&0>Fu(c,i)?(t[n]=c,t[l]=a,n=l):(t[n]=i,t[s]=a,n=s);else if(l<o&&0>Fu(c,a))t[n]=c,t[l]=a,n=l;else break e}}return e}function Fu(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Tt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Gx=performance,Tt.unstable_now=function(){return Gx.now()}):(ep=Date,Wx=ep.now(),Tt.unstable_now=function(){return ep.now()-Wx});var Gx,ep,Wx,ao=[],ar=[],EM=1,Fn=null,La=3,_u=!1,Xr=!1,vl=!1,Yx=typeof setTimeout=="function"?setTimeout:null,Zx=typeof clearTimeout=="function"?clearTimeout:null,qx=typeof setImmediate<"u"?setImmediate:null;function yu(t){for(var e=Hn(ar);e!==null;){if(e.callback===null)Su(ar);else if(e.startTime<=t)Su(ar),e.sortIndex=e.expirationTime,np(ao,e);else break;e=Hn(ar)}}function op(t){if(vl=!1,yu(t),!Xr)if(Hn(ao)!==null)Xr=!0,rp();else{var e=Hn(ar);e!==null&&sp(op,e.startTime-t)}}var Mu=!1,Fl=-1,Kx=5,Qx=-1;function Jx(){return!(Tt.unstable_now()-Qx<Kx)}function tp(){if(Mu){var t=Tt.unstable_now();Qx=t;var e=!0;try{e:{Xr=!1,vl&&(vl=!1,Zx(Fl),Fl=-1),_u=!0;var a=La;try{t:{for(yu(t),Fn=Hn(ao);Fn!==null&&!(Fn.expirationTime>t&&Jx());){var n=Fn.callback;if(typeof n=="function"){Fn.callback=null,La=Fn.priorityLevel;var o=n(Fn.expirationTime<=t);if(t=Tt.unstable_now(),typeof o=="function"){Fn.callback=o,yu(t),e=!0;break t}Fn===Hn(ao)&&Su(ao),yu(t)}else Su(ao);Fn=Hn(ao)}if(Fn!==null)e=!0;else{var r=Hn(ar);r!==null&&sp(op,r.startTime-t),e=!1}}break e}finally{Fn=null,La=a,_u=!1}e=void 0}}finally{e?gl():Mu=!1}}}var gl;typeof qx=="function"?gl=function(){qx(tp)}:typeof MessageChannel<"u"?(ap=new MessageChannel,Xx=ap.port2,ap.port1.onmessage=tp,gl=function(){Xx.postMessage(null)}):gl=function(){Yx(tp,0)};var ap,Xx;function rp(){Mu||(Mu=!0,gl())}function sp(t,e){Fl=Yx(function(){t(Tt.unstable_now())},e)}Tt.unstable_IdlePriority=5;Tt.unstable_ImmediatePriority=1;Tt.unstable_LowPriority=4;Tt.unstable_NormalPriority=3;Tt.unstable_Profiling=null;Tt.unstable_UserBlockingPriority=2;Tt.unstable_cancelCallback=function(t){t.callback=null};Tt.unstable_continueExecution=function(){Xr||_u||(Xr=!0,rp())};Tt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Kx=0<t?Math.floor(1e3/t):5};Tt.unstable_getCurrentPriorityLevel=function(){return La};Tt.unstable_getFirstCallbackNode=function(){return Hn(ao)};Tt.unstable_next=function(t){switch(La){case 1:case 2:case 3:var e=3;break;default:e=La}var a=La;La=e;try{return t()}finally{La=a}};Tt.unstable_pauseExecution=function(){};Tt.unstable_requestPaint=function(){};Tt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=La;La=t;try{return e()}finally{La=a}};Tt.unstable_scheduleCallback=function(t,e,a){var n=Tt.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=a+o,t={id:EM++,callback:e,priorityLevel:t,startTime:a,expirationTime:o,sortIndex:-1},a>n?(t.sortIndex=a,np(ar,t),Hn(ao)===null&&t===Hn(ar)&&(vl?(Zx(Fl),Fl=-1):vl=!0,sp(op,a-n))):(t.sortIndex=o,np(ao,t),Xr||_u||(Xr=!0,rp())),t};Tt.unstable_shouldYield=Jx;Tt.unstable_wrapCallback=function(t){var e=La;return function(){var a=La;La=e;try{return t.apply(this,arguments)}finally{La=a}}}});var eg=eo((eL,$x)=>{"use strict";$x.exports=jx()});var ag=eo(Ha=>{"use strict";var RM=vn();function tg(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function nr(){}var za={d:{f:nr,r:function(){throw Error(tg(522))},D:nr,C:nr,L:nr,m:nr,X:nr,S:nr,M:nr},p:0,findDOMNode:null},DM=Symbol.for("react.portal");function LM(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:DM,key:n==null?null:""+n,children:t,containerInfo:e,implementation:a}}var yl=RM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function bu(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Ha.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=za;Ha.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(tg(299));return LM(t,e,null,a)};Ha.flushSync=function(t){var e=yl.T,a=za.p;try{if(yl.T=null,za.p=2,t)return t()}finally{yl.T=e,za.p=a,za.d.f()}};Ha.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,za.d.C(t,e))};Ha.prefetchDNS=function(t){typeof t=="string"&&za.d.D(t)};Ha.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=bu(a,e.crossOrigin),o=typeof e.integrity=="string"?e.integrity:void 0,r=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?za.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:o,fetchPriority:r}):a==="script"&&za.d.X(t,{crossOrigin:n,integrity:o,fetchPriority:r,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Ha.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=bu(e.as,e.crossOrigin);za.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&za.d.M(t)};Ha.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=bu(a,e.crossOrigin);za.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Ha.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=bu(e.as,e.crossOrigin);za.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else za.d.m(t)};Ha.requestFormReset=function(t){za.d.r(t)};Ha.unstable_batchedUpdates=function(t,e){return t(e)};Ha.useFormState=function(t,e,a){return yl.H.useFormState(t,e,a)};Ha.useFormStatus=function(){return yl.H.useHostTransitionStatus()};Ha.version="19.0.0"});var rg=eo((aL,og)=>{"use strict";function ng(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ng)}catch(t){console.error(t)}}ng(),og.exports=ag()});var eS=eo(qf=>{"use strict";var ua=eg(),Mv=vn(),PM=rg();function Ce(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function bv(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}var BM=Symbol.for("react.element"),Cu=Symbol.for("react.transitional.element"),El=Symbol.for("react.portal"),Ks=Symbol.for("react.fragment"),Cv=Symbol.for("react.strict_mode"),Np=Symbol.for("react.profiler"),UM=Symbol.for("react.provider"),Tv=Symbol.for("react.consumer"),Do=Symbol.for("react.context"),Rm=Symbol.for("react.forward_ref"),Op=Symbol.for("react.suspense"),zp=Symbol.for("react.suspense_list"),Dm=Symbol.for("react.memo"),sr=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var Av=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var kM=Symbol.for("react.memo_cache_sentinel"),sg=Symbol.iterator;function Sl(t){return t===null||typeof t!="object"?null:(t=sg&&t[sg]||t["@@iterator"],typeof t=="function"?t:null)}var NM=Symbol.for("react.client.reference");function Hp(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===NM?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ks:return"Fragment";case El:return"Portal";case Np:return"Profiler";case Cv:return"StrictMode";case Op:return"Suspense";case zp:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Do:return(t.displayName||"Context")+".Provider";case Tv:return(t._context.displayName||"Context")+".Consumer";case Rm:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Dm:return e=t.displayName||null,e!==null?e:Hp(t.type)||"Memo";case sr:e=t._payload,t=t._init;try{return Hp(t(e))}catch{}}return null}var lt=Mv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ut=Object.assign,ip,ig;function Rl(t){if(ip===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);ip=e&&e[1]||"",ig=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ip+t+ig}var lp=!1;function cp(t,e){if(!t||lp)return"";lp=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(p){var d=p}Reflect.construct(t,[],h)}else{try{h.call()}catch(p){d=p}t.call(h.prototype)}}else{try{throw Error()}catch(p){d=p}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(p){if(p&&d&&typeof p.stack=="string")return[p.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=n.DetermineComponentFrameRoot(),s=r[0],i=r[1];if(s&&i){var l=s.split(`
`),c=i.split(`
`);for(o=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;o<c.length&&!c[o].includes("DetermineComponentFrameRoot");)o++;if(n===l.length||o===c.length)for(n=l.length-1,o=c.length-1;1<=n&&0<=o&&l[n]!==c[o];)o--;for(;1<=n&&0<=o;n--,o--)if(l[n]!==c[o]){if(n!==1||o!==1)do if(n--,o--,0>o||l[n]!==c[o]){var u=`
`+l[n].replace(" at new "," at ");return t.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",t.displayName)),u}while(1<=n&&0<=o);break}}}finally{lp=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Rl(a):""}function OM(t){switch(t.tag){case 26:case 27:case 5:return Rl(t.type);case 16:return Rl("Lazy");case 13:return Rl("Suspense");case 19:return Rl("SuspenseList");case 0:case 15:return t=cp(t.type,!1),t;case 11:return t=cp(t.type.render,!1),t;case 1:return t=cp(t.type,!0),t;default:return""}}function lg(t){try{var e="";do e+=OM(t),t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function _i(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function wv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function cg(t){if(_i(t)!==t)throw Error(Ce(188))}function zM(t){var e=t.alternate;if(!e){if(e=_i(t),e===null)throw Error(Ce(188));return e!==t?null:t}for(var a=t,n=e;;){var o=a.return;if(o===null)break;var r=o.alternate;if(r===null){if(n=o.return,n!==null){a=n;continue}break}if(o.child===r.child){for(r=o.child;r;){if(r===a)return cg(o),t;if(r===n)return cg(o),e;r=r.sibling}throw Error(Ce(188))}if(a.return!==n.return)a=o,n=r;else{for(var s=!1,i=o.child;i;){if(i===a){s=!0,a=o,n=r;break}if(i===n){s=!0,n=o,a=r;break}i=i.sibling}if(!s){for(i=r.child;i;){if(i===a){s=!0,a=r,n=o;break}if(i===n){s=!0,n=r,a=o;break}i=i.sibling}if(!s)throw Error(Ce(189))}}if(a.alternate!==n)throw Error(Ce(190))}if(a.tag!==3)throw Error(Ce(188));return a.stateNode.current===a?t:e}function Ev(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Ev(t),e!==null)return e;t=t.sibling}return null}var Dl=Array.isArray,Bt=PM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$r={pending:!1,data:null,method:null,action:null},Vp=[],Qs=-1;function co(t){return{current:t}}function va(t){0>Qs||(t.current=Vp[Qs],Vp[Qs]=null,Qs--)}function zt(t,e){Qs++,Vp[Qs]=t.current,t.current=e}var ro=co(null),Ql=co(null),pr=co(null),af=co(null);function nf(t,e){switch(zt(pr,e),zt(Ql,t),zt(ro,null),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)&&(e=e.namespaceURI)?fv(e):0;break;default:if(t=t===8?e.parentNode:e,e=t.tagName,t=t.namespaceURI)t=fv(t),e=Vy(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}va(ro),zt(ro,e)}function pi(){va(ro),va(Ql),va(pr)}function Gp(t){t.memoizedState!==null&&zt(af,t);var e=ro.current,a=Vy(e,t.type);e!==a&&(zt(Ql,t),zt(ro,a))}function of(t){Ql.current===t&&(va(ro),va(Ql)),af.current===t&&(va(af),ic._currentValue=$r)}var Wp=Object.prototype.hasOwnProperty,Lm=ua.unstable_scheduleCallback,up=ua.unstable_cancelCallback,HM=ua.unstable_shouldYield,VM=ua.unstable_requestPaint,so=ua.unstable_now,GM=ua.unstable_getCurrentPriorityLevel,Rv=ua.unstable_ImmediatePriority,Dv=ua.unstable_UserBlockingPriority,rf=ua.unstable_NormalPriority,WM=ua.unstable_LowPriority,Lv=ua.unstable_IdlePriority,qM=ua.log,XM=ua.unstable_setDisableYieldValue,fc=null,rn=null;function YM(t){if(rn&&typeof rn.onCommitFiberRoot=="function")try{rn.onCommitFiberRoot(fc,t,void 0,(t.current.flags&128)===128)}catch{}}function dr(t){if(typeof qM=="function"&&XM(t),rn&&typeof rn.setStrictMode=="function")try{rn.setStrictMode(fc,t)}catch{}}var sn=Math.clz32?Math.clz32:QM,ZM=Math.log,KM=Math.LN2;function QM(t){return t>>>=0,t===0?32:31-(ZM(t)/KM|0)|0}var Tu=128,Au=4194304;function Zr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194176;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Rf(t,e){var a=t.pendingLanes;if(a===0)return 0;var n=0,o=t.suspendedLanes,r=t.pingedLanes,s=t.warmLanes;t=t.finishedLanes!==0;var i=a&134217727;return i!==0?(a=i&~o,a!==0?n=Zr(a):(r&=i,r!==0?n=Zr(r):t||(s=i&~s,s!==0&&(n=Zr(s))))):(i=a&~o,i!==0?n=Zr(i):r!==0?n=Zr(r):t||(s=a&~s,s!==0&&(n=Zr(s)))),n===0?0:e!==0&&e!==n&&(e&o)===0&&(o=n&-n,s=e&-e,o>=s||o===32&&(s&4194176)!==0)?e:n}function dc(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function JM(t,e){switch(t){case 1:case 2:case 4:case 8:return e+250;case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pv(){var t=Tu;return Tu<<=1,(Tu&4194176)===0&&(Tu=128),t}function Bv(){var t=Au;return Au<<=1,(Au&62914560)===0&&(Au=4194304),t}function fp(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function hc(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function jM(t,e,a,n,o,r){var s=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var i=t.entanglements,l=t.expirationTimes,c=t.hiddenUpdates;for(a=s&~a;0<a;){var u=31-sn(a),h=1<<u;i[u]=0,l[u]=-1;var d=c[u];if(d!==null)for(c[u]=null,u=0;u<d.length;u++){var p=d[u];p!==null&&(p.lane&=-536870913)}a&=~h}n!==0&&Uv(t,n,0),r!==0&&o===0&&t.tag!==0&&(t.suspendedLanes|=r&~(s&~e))}function Uv(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-sn(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&4194218}function kv(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-sn(a),o=1<<n;o&e|t[n]&e&&(t[n]|=e),a&=~o}}function Nv(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ov(){var t=Bt.p;return t!==0?t:(t=window.event,t===void 0?32:jy(t.type))}function $M(t,e){var a=Bt.p;try{return Bt.p=t,e()}finally{Bt.p=a}}var Cr=Math.random().toString(36).slice(2),Pa="__reactFiber$"+Cr,Ja="__reactProps$"+Cr,Mi="__reactContainer$"+Cr,qp="__reactEvents$"+Cr,eb="__reactListeners$"+Cr,tb="__reactHandles$"+Cr,ug="__reactResources$"+Cr,Jl="__reactMarker$"+Cr;function Pm(t){delete t[Pa],delete t[Ja],delete t[qp],delete t[eb],delete t[tb]}function Jr(t){var e=t[Pa];if(e)return e;for(var a=t.parentNode;a;){if(e=a[Mi]||a[Pa]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=hv(t);t!==null;){if(a=t[Pa])return a;t=hv(t)}return e}t=a,a=t.parentNode}return null}function bi(t){if(t=t[Pa]||t[Mi]){var e=t.tag;if(e===5||e===6||e===13||e===26||e===27||e===3)return t}return null}function Ll(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(Ce(33))}function si(t){var e=t[ug];return e||(e=t[ug]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function xa(t){t[Jl]=!0}var zv=new Set,Hv={};function us(t,e){mi(t,e),mi(t+"Capture",e)}function mi(t,e){for(Hv[t]=e,t=0;t<e.length;t++)zv.add(e[t])}var No=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ab=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),fg={},dg={};function nb(t){return Wp.call(dg,t)?!0:Wp.call(fg,t)?!1:ab.test(t)?dg[t]=!0:(fg[t]=!0,!1)}function Wu(t,e,a){if(nb(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function wu(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function bo(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+n)}}function Mn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Vv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ob(t){var e=Vv(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),n=""+t[e];if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var o=a.get,r=a.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return o.call(this)},set:function(s){n=""+s,r.call(this,s)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function sf(t){t._valueTracker||(t._valueTracker=ob(t))}function Gv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=Vv(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}function lf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var rb=/[\n"\\]/g;function Tn(t){return t.replace(rb,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Xp(t,e,a,n,o,r,s,i){t.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?t.type=s:t.removeAttribute("type"),e!=null?s==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Mn(e)):t.value!==""+Mn(e)&&(t.value=""+Mn(e)):s!=="submit"&&s!=="reset"||t.removeAttribute("value"),e!=null?Yp(t,s,Mn(e)):a!=null?Yp(t,s,Mn(a)):n!=null&&t.removeAttribute("value"),o==null&&r!=null&&(t.defaultChecked=!!r),o!=null&&(t.checked=o&&typeof o!="function"&&typeof o!="symbol"),i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?t.name=""+Mn(i):t.removeAttribute("name")}function Wv(t,e,a,n,o,r,s,i){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.type=r),e!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||e!=null))return;a=a!=null?""+Mn(a):"",e=e!=null?""+Mn(e):a,i||e===t.value||(t.value=e),t.defaultValue=e}n=n??o,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=i?t.checked:!!n,t.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.name=s)}function Yp(t,e,a){e==="number"&&lf(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function ii(t,e,a,n){if(t=t.options,e){e={};for(var o=0;o<a.length;o++)e["$"+a[o]]=!0;for(a=0;a<t.length;a++)o=e.hasOwnProperty("$"+t[a].value),t[a].selected!==o&&(t[a].selected=o),o&&n&&(t[a].defaultSelected=!0)}else{for(a=""+Mn(a),e=null,o=0;o<t.length;o++){if(t[o].value===a){t[o].selected=!0,n&&(t[o].defaultSelected=!0);return}e!==null||t[o].disabled||(e=t[o])}e!==null&&(e.selected=!0)}}function qv(t,e,a){if(e!=null&&(e=""+Mn(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Mn(a):""}function Xv(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(Ce(92));if(Dl(n)){if(1<n.length)throw Error(Ce(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=Mn(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n)}function Ii(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var sb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function hg(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||sb.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Yv(t,e,a){if(e!=null&&typeof e!="object")throw Error(Ce(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var o in e)n=e[o],e.hasOwnProperty(o)&&a[o]!==n&&hg(t,o,n)}else for(var r in e)e.hasOwnProperty(r)&&hg(t,r,e[r])}function Bm(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ib=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qu(t){return lb.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}var Zp=null;function Um(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Js=null,li=null;function pg(t){var e=bi(t);if(e&&(t=e.stateNode)){var a=t[Ja]||null;e:switch(t=e.stateNode,e.type){case"input":if(Xp(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Tn(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var o=n[Ja]||null;if(!o)throw Error(Ce(90));Xp(n,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&Gv(n)}break e;case"textarea":qv(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&ii(t,!!a.multiple,e,!1)}}}var dp=!1;function Zv(t,e,a){if(dp)return t(e,a);dp=!0;try{var n=t(e);return n}finally{if(dp=!1,(Js!==null||li!==null)&&(Hf(),Js&&(e=Js,t=li,li=Js=null,pg(e),t)))for(e=0;e<t.length;e++)pg(t[e])}}function jl(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Ja]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(Ce(231,e,typeof a));return a}var Kp=!1;if(No)try{Gs={},Object.defineProperty(Gs,"passive",{get:function(){Kp=!0}}),window.addEventListener("test",Gs,Gs),window.removeEventListener("test",Gs,Gs)}catch{Kp=!1}var Gs,hr=null,km=null,Xu=null;function Kv(){if(Xu)return Xu;var t,e=km,a=e.length,n,o="value"in hr?hr.value:hr.textContent,r=o.length;for(t=0;t<a&&e[t]===o[t];t++);var s=a-t;for(n=1;n<=s&&e[a-n]===o[r-n];n++);return Xu=o.slice(t,1<n?1-n:void 0)}function Yu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Eu(){return!0}function mg(){return!1}function ja(t){function e(a,n,o,r,s){this._reactName=a,this._targetInst=o,this.type=n,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var i in t)t.hasOwnProperty(i)&&(a=t[i],this[i]=a?a(r):r[i]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Eu:mg,this.isPropagationStopped=mg,this}return Ut(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Eu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Eu)},persist:function(){},isPersistent:Eu}),e}var fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Df=ja(fs),pc=Ut({},fs,{view:0,detail:0}),cb=ja(pc),hp,pp,_l,Lf=Ut({},pc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nm,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==_l&&(_l&&t.type==="mousemove"?(hp=t.screenX-_l.screenX,pp=t.screenY-_l.screenY):pp=hp=0,_l=t),hp)},movementY:function(t){return"movementY"in t?t.movementY:pp}}),Ig=ja(Lf),ub=Ut({},Lf,{dataTransfer:0}),fb=ja(ub),db=Ut({},pc,{relatedTarget:0}),mp=ja(db),hb=Ut({},fs,{animationName:0,elapsedTime:0,pseudoElement:0}),pb=ja(hb),mb=Ut({},fs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ib=ja(mb),xb=Ut({},fs,{data:0}),xg=ja(xb),gb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yb(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Fb[t])?!!e[t]:!1}function Nm(){return yb}var Sb=Ut({},pc,{key:function(t){if(t.key){var e=gb[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Yu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?vb[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nm,charCode:function(t){return t.type==="keypress"?Yu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Yu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),_b=ja(Sb),Mb=Ut({},Lf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gg=ja(Mb),bb=Ut({},pc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nm}),Cb=ja(bb),Tb=Ut({},fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ab=ja(Tb),wb=Ut({},Lf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Eb=ja(wb),Rb=Ut({},fs,{newState:0,oldState:0}),Db=ja(Rb),Lb=[9,13,27,32],Om=No&&"CompositionEvent"in window,Bl=null;No&&"documentMode"in document&&(Bl=document.documentMode);var Pb=No&&"TextEvent"in window&&!Bl,Qv=No&&(!Om||Bl&&8<Bl&&11>=Bl),vg=" ",Fg=!1;function Jv(t,e){switch(t){case"keyup":return Lb.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var js=!1;function Bb(t,e){switch(t){case"compositionend":return jv(e);case"keypress":return e.which!==32?null:(Fg=!0,vg);case"textInput":return t=e.data,t===vg&&Fg?null:t;default:return null}}function Ub(t,e){if(js)return t==="compositionend"||!Om&&Jv(t,e)?(t=Kv(),Xu=km=hr=null,js=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Qv&&e.locale!=="ko"?null:e.data;default:return null}}var kb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function yg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!kb[t.type]:e==="textarea"}function $v(t,e,a,n){Js?li?li.push(n):li=[n]:Js=n,e=Mf(e,"onChange"),0<e.length&&(a=new Df("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Ul=null,$l=null;function Nb(t){Oy(t,0)}function Pf(t){var e=Ll(t);if(Gv(e))return t}function Sg(t,e){if(t==="change")return e}var eF=!1;No&&(No?(Du="oninput"in document,Du||(Ip=document.createElement("div"),Ip.setAttribute("oninput","return;"),Du=typeof Ip.oninput=="function"),Ru=Du):Ru=!1,eF=Ru&&(!document.documentMode||9<document.documentMode));var Ru,Du,Ip;function _g(){Ul&&(Ul.detachEvent("onpropertychange",tF),$l=Ul=null)}function tF(t){if(t.propertyName==="value"&&Pf($l)){var e=[];$v(e,$l,t,Um(t)),Zv(Nb,e)}}function Ob(t,e,a){t==="focusin"?(_g(),Ul=e,$l=a,Ul.attachEvent("onpropertychange",tF)):t==="focusout"&&_g()}function zb(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Pf($l)}function Hb(t,e){if(t==="click")return Pf(e)}function Vb(t,e){if(t==="input"||t==="change")return Pf(e)}function Gb(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var cn=typeof Object.is=="function"?Object.is:Gb;function ec(t,e){if(cn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var o=a[n];if(!Wp.call(e,o)||!cn(t[o],e[o]))return!1}return!0}function Mg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function bg(t,e){var a=Mg(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Mg(a)}}function aF(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?aF(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function nF(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=lf(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=lf(t.document)}return e}function zm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Wb(t,e){var a=nF(e);e=t.focusedElem;var n=t.selectionRange;if(a!==e&&e&&e.ownerDocument&&aF(e.ownerDocument.documentElement,e)){if(n!==null&&zm(e)){if(t=n.start,a=n.end,a===void 0&&(a=t),"selectionStart"in e)e.selectionStart=t,e.selectionEnd=Math.min(a,e.value.length);else if(a=(t=e.ownerDocument||document)&&t.defaultView||window,a.getSelection){a=a.getSelection();var o=e.textContent.length,r=Math.min(n.start,o);n=n.end===void 0?r:Math.min(n.end,o),!a.extend&&r>n&&(o=n,n=r,r=o),o=bg(e,r);var s=bg(e,n);o&&s&&(a.rangeCount!==1||a.anchorNode!==o.node||a.anchorOffset!==o.offset||a.focusNode!==s.node||a.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),a.removeAllRanges(),r>n?(a.addRange(t),a.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),a.addRange(t)))}}for(t=[],a=e;a=a.parentNode;)a.nodeType===1&&t.push({element:a,left:a.scrollLeft,top:a.scrollTop});for(typeof e.focus=="function"&&e.focus(),e=0;e<t.length;e++)a=t[e],a.element.scrollLeft=a.left,a.element.scrollTop=a.top}}var qb=No&&"documentMode"in document&&11>=document.documentMode,$s=null,Qp=null,kl=null,Jp=!1;function Cg(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Jp||$s==null||$s!==lf(n)||(n=$s,"selectionStart"in n&&zm(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),kl&&ec(kl,n)||(kl=n,n=Mf(Qp,"onSelect"),0<n.length&&(e=new Df("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=$s)))}function Yr(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var ei={animationend:Yr("Animation","AnimationEnd"),animationiteration:Yr("Animation","AnimationIteration"),animationstart:Yr("Animation","AnimationStart"),transitionrun:Yr("Transition","TransitionRun"),transitionstart:Yr("Transition","TransitionStart"),transitioncancel:Yr("Transition","TransitionCancel"),transitionend:Yr("Transition","TransitionEnd")},xp={},oF={};No&&(oF=document.createElement("div").style,"AnimationEvent"in window||(delete ei.animationend.animation,delete ei.animationiteration.animation,delete ei.animationstart.animation),"TransitionEvent"in window||delete ei.transitionend.transition);function ds(t){if(xp[t])return xp[t];if(!ei[t])return t;var e=ei[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in oF)return xp[t]=e[a];return t}var rF=ds("animationend"),sF=ds("animationiteration"),iF=ds("animationstart"),Xb=ds("transitionrun"),Yb=ds("transitionstart"),Zb=ds("transitioncancel"),lF=ds("transitionend"),cF=new Map,Tg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll scrollEnd toggle touchMove waiting wheel".split(" ");function qn(t,e){cF.set(t,e),us(e,[t])}var _n=[],ti=0,Hm=0;function Bf(){for(var t=ti,e=Hm=ti=0;e<t;){var a=_n[e];_n[e++]=null;var n=_n[e];_n[e++]=null;var o=_n[e];_n[e++]=null;var r=_n[e];if(_n[e++]=null,n!==null&&o!==null){var s=n.pending;s===null?o.next=o:(o.next=s.next,s.next=o),n.pending=o}r!==0&&uF(a,o,r)}}function Uf(t,e,a,n){_n[ti++]=t,_n[ti++]=e,_n[ti++]=a,_n[ti++]=n,Hm|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function Vm(t,e,a,n){return Uf(t,e,a,n),cf(t)}function Sr(t,e){return Uf(t,null,null,e),cf(t)}function uF(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var o=!1,r=t.return;r!==null;)r.childLanes|=a,n=r.alternate,n!==null&&(n.childLanes|=a),r.tag===22&&(t=r.stateNode,t===null||t._visibility&1||(o=!0)),t=r,r=r.return;o&&e!==null&&t.tag===3&&(r=t.stateNode,o=31-sn(a),r=r.hiddenUpdates,t=r[o],t===null?r[o]=[e]:t.push(e),e.lane=a|536870912)}function cf(t){if(50<Kl)throw Kl=0,vm=null,Error(Ce(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ai={},Ag=new WeakMap;function An(t,e){if(typeof t=="object"&&t!==null){var a=Ag.get(t);return a!==void 0?a:(e={value:t,source:e,stack:lg(e)},Ag.set(t,e),e)}return{value:t,source:e,stack:lg(e)}}var ni=[],oi=0,uf=null,ff=0,bn=[],Cn=0,es=null,Lo=1,Po="";function Kr(t,e){ni[oi++]=ff,ni[oi++]=uf,uf=t,ff=e}function fF(t,e,a){bn[Cn++]=Lo,bn[Cn++]=Po,bn[Cn++]=es,es=t;var n=Lo;t=Po;var o=32-sn(n)-1;n&=~(1<<o),a+=1;var r=32-sn(e)+o;if(30<r){var s=o-o%5;r=(n&(1<<s)-1).toString(32),n>>=s,o-=s,Lo=1<<32-sn(e)+o|a<<o|n,Po=r+t}else Lo=1<<r|a<<o|n,Po=t}function Gm(t){t.return!==null&&(Kr(t,1),fF(t,1,0))}function Wm(t){for(;t===uf;)uf=ni[--oi],ni[oi]=null,ff=ni[--oi],ni[oi]=null;for(;t===es;)es=bn[--Cn],bn[Cn]=null,Po=bn[--Cn],bn[Cn]=null,Lo=bn[--Cn],bn[Cn]=null}var Va=null,Ta=null,yt=!1,Gn=null,no=!1,jp=Error(Ce(519));function rs(t){var e=Error(Ce(418,""));throw tc(An(e,t)),jp}function wg(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[Pa]=t,e[Ja]=n,a){case"dialog":gt("cancel",e),gt("close",e);break;case"iframe":case"object":case"embed":gt("load",e);break;case"video":case"audio":for(a=0;a<oc.length;a++)gt(oc[a],e);break;case"source":gt("error",e);break;case"img":case"image":case"link":gt("error",e),gt("load",e);break;case"details":gt("toggle",e);break;case"input":gt("invalid",e),Wv(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0),sf(e);break;case"select":gt("invalid",e);break;case"textarea":gt("invalid",e),Xv(e,n.value,n.defaultValue,n.children),sf(e)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||Hy(e.textContent,a)?(n.popover!=null&&(gt("beforetoggle",e),gt("toggle",e)),n.onScroll!=null&&gt("scroll",e),n.onScrollEnd!=null&&gt("scrollend",e),n.onClick!=null&&(e.onclick=Gf),e=!0):e=!1,e||rs(t)}function Eg(t){for(Va=t.return;Va;)switch(Va.tag){case 3:case 27:no=!0;return;case 5:case 13:no=!1;return;default:Va=Va.return}}function Ml(t){if(t!==Va)return!1;if(!yt)return Eg(t),yt=!0,!1;var e=!1,a;if((a=t.tag!==3&&t.tag!==27)&&((a=t.tag===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Cm(t.type,t.memoizedProps)),a=!a),a&&(e=!0),e&&Ta&&rs(t),Eg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Ce(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8)if(a=t.data,a==="/$"){if(e===0){Ta=Wn(t.nextSibling);break e}e--}else a!=="$"&&a!=="$!"&&a!=="$?"||e++;t=t.nextSibling}Ta=null}}else Ta=Va?Wn(t.stateNode.nextSibling):null;return!0}function mc(){Ta=Va=null,yt=!1}function tc(t){Gn===null?Gn=[t]:Gn.push(t)}var Nl=Error(Ce(460)),dF=Error(Ce(474)),$p={then:function(){}};function Rg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Lu(){}function hF(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Lu,Lu),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,t===Nl?Error(Ce(483)):t;default:if(typeof e.status=="string")e.then(Lu,Lu);else{if(t=Pt,t!==null&&100<t.shellSuspendCounter)throw Error(Ce(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var o=e;o.status="fulfilled",o.value=n}},function(n){if(e.status==="pending"){var o=e;o.status="rejected",o.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,t===Nl?Error(Ce(483)):t}throw Ol=e,Nl}}var Ol=null;function Dg(){if(Ol===null)throw Error(Ce(459));var t=Ol;return Ol=null,t}var ci=null,ac=0;function Pu(t){var e=ac;return ac+=1,ci===null&&(ci=[]),hF(ci,t,e)}function bl(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Bu(t,e){throw e.$$typeof===BM?Error(Ce(525)):(t=Object.prototype.toString.call(e),Error(Ce(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Lg(t){var e=t._init;return e(t._payload)}function pF(t){function e(f,v){if(t){var g=f.deletions;g===null?(f.deletions=[v],f.flags|=16):g.push(v)}}function a(f,v){if(!t)return null;for(;v!==null;)e(f,v),v=v.sibling;return null}function n(f){for(var v=new Map;f!==null;)f.key!==null?v.set(f.key,f):v.set(f.index,f),f=f.sibling;return v}function o(f,v){return f=xr(f,v),f.index=0,f.sibling=null,f}function r(f,v,g){return f.index=g,t?(g=f.alternate,g!==null?(g=g.index,g<v?(f.flags|=33554434,v):g):(f.flags|=33554434,v)):(f.flags|=1048576,v)}function s(f){return t&&f.alternate===null&&(f.flags|=33554434),f}function i(f,v,g,F){return v===null||v.tag!==6?(v=wp(g,f.mode,F),v.return=f,v):(v=o(v,g),v.return=f,v)}function l(f,v,g,F){var C=g.type;return C===Ks?u(f,v,g.props.children,F,g.key):v!==null&&(v.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===sr&&Lg(C)===v.type)?(v=o(v,g.props),bl(v,g),v.return=f,v):(v=ju(g.type,g.key,g.props,null,f.mode,F),bl(v,g),v.return=f,v)}function c(f,v,g,F){return v===null||v.tag!==4||v.stateNode.containerInfo!==g.containerInfo||v.stateNode.implementation!==g.implementation?(v=Ep(g,f.mode,F),v.return=f,v):(v=o(v,g.children||[]),v.return=f,v)}function u(f,v,g,F,C){return v===null||v.tag!==7?(v=as(g,f.mode,F,C),v.return=f,v):(v=o(v,g),v.return=f,v)}function h(f,v,g){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=wp(""+v,f.mode,g),v.return=f,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Cu:return g=ju(v.type,v.key,v.props,null,f.mode,g),bl(g,v),g.return=f,g;case El:return v=Ep(v,f.mode,g),v.return=f,v;case sr:var F=v._init;return v=F(v._payload),h(f,v,g)}if(Dl(v)||Sl(v))return v=as(v,f.mode,g,null),v.return=f,v;if(typeof v.then=="function")return h(f,Pu(v),g);if(v.$$typeof===Do)return h(f,Uu(f,v),g);Bu(f,v)}return null}function d(f,v,g,F){var C=v!==null?v.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return C!==null?null:i(f,v,""+g,F);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Cu:return g.key===C?l(f,v,g,F):null;case El:return g.key===C?c(f,v,g,F):null;case sr:return C=g._init,g=C(g._payload),d(f,v,g,F)}if(Dl(g)||Sl(g))return C!==null?null:u(f,v,g,F,null);if(typeof g.then=="function")return d(f,v,Pu(g),F);if(g.$$typeof===Do)return d(f,v,Uu(f,g),F);Bu(f,g)}return null}function p(f,v,g,F,C){if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return f=f.get(g)||null,i(v,f,""+F,C);if(typeof F=="object"&&F!==null){switch(F.$$typeof){case Cu:return f=f.get(F.key===null?g:F.key)||null,l(v,f,F,C);case El:return f=f.get(F.key===null?g:F.key)||null,c(v,f,F,C);case sr:var w=F._init;return F=w(F._payload),p(f,v,g,F,C)}if(Dl(F)||Sl(F))return f=f.get(g)||null,u(v,f,F,C,null);if(typeof F.then=="function")return p(f,v,g,Pu(F),C);if(F.$$typeof===Do)return p(f,v,g,Uu(v,F),C);Bu(v,F)}return null}function x(f,v,g,F){for(var C=null,w=null,R=v,B=v=0,m=null;R!==null&&B<g.length;B++){R.index>B?(m=R,R=null):m=R.sibling;var _=d(f,R,g[B],F);if(_===null){R===null&&(R=m);break}t&&R&&_.alternate===null&&e(f,R),v=r(_,v,B),w===null?C=_:w.sibling=_,w=_,R=m}if(B===g.length)return a(f,R),yt&&Kr(f,B),C;if(R===null){for(;B<g.length;B++)R=h(f,g[B],F),R!==null&&(v=r(R,v,B),w===null?C=R:w.sibling=R,w=R);return yt&&Kr(f,B),C}for(R=n(R);B<g.length;B++)m=p(R,f,B,g[B],F),m!==null&&(t&&m.alternate!==null&&R.delete(m.key===null?B:m.key),v=r(m,v,B),w===null?C=m:w.sibling=m,w=m);return t&&R.forEach(function(E){return e(f,E)}),yt&&Kr(f,B),C}function M(f,v,g,F){if(g==null)throw Error(Ce(151));for(var C=null,w=null,R=v,B=v=0,m=null,_=g.next();R!==null&&!_.done;B++,_=g.next()){R.index>B?(m=R,R=null):m=R.sibling;var E=d(f,R,_.value,F);if(E===null){R===null&&(R=m);break}t&&R&&E.alternate===null&&e(f,R),v=r(E,v,B),w===null?C=E:w.sibling=E,w=E,R=m}if(_.done)return a(f,R),yt&&Kr(f,B),C;if(R===null){for(;!_.done;B++,_=g.next())_=h(f,_.value,F),_!==null&&(v=r(_,v,B),w===null?C=_:w.sibling=_,w=_);return yt&&Kr(f,B),C}for(R=n(R);!_.done;B++,_=g.next())_=p(R,f,B,_.value,F),_!==null&&(t&&_.alternate!==null&&R.delete(_.key===null?B:_.key),v=r(_,v,B),w===null?C=_:w.sibling=_,w=_);return t&&R.forEach(function(X){return e(f,X)}),yt&&Kr(f,B),C}function I(f,v,g,F){if(typeof g=="object"&&g!==null&&g.type===Ks&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Cu:e:{for(var C=g.key;v!==null;){if(v.key===C){if(C=g.type,C===Ks){if(v.tag===7){a(f,v.sibling),F=o(v,g.props.children),F.return=f,f=F;break e}}else if(v.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===sr&&Lg(C)===v.type){a(f,v.sibling),F=o(v,g.props),bl(F,g),F.return=f,f=F;break e}a(f,v);break}else e(f,v);v=v.sibling}g.type===Ks?(F=as(g.props.children,f.mode,F,g.key),F.return=f,f=F):(F=ju(g.type,g.key,g.props,null,f.mode,F),bl(F,g),F.return=f,f=F)}return s(f);case El:e:{for(C=g.key;v!==null;){if(v.key===C)if(v.tag===4&&v.stateNode.containerInfo===g.containerInfo&&v.stateNode.implementation===g.implementation){a(f,v.sibling),F=o(v,g.children||[]),F.return=f,f=F;break e}else{a(f,v);break}else e(f,v);v=v.sibling}F=Ep(g,f.mode,F),F.return=f,f=F}return s(f);case sr:return C=g._init,g=C(g._payload),I(f,v,g,F)}if(Dl(g))return x(f,v,g,F);if(Sl(g)){if(C=Sl(g),typeof C!="function")throw Error(Ce(150));return g=C.call(g),M(f,v,g,F)}if(typeof g.then=="function")return I(f,v,Pu(g),F);if(g.$$typeof===Do)return I(f,v,Uu(f,g),F);Bu(f,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,v!==null&&v.tag===6?(a(f,v.sibling),F=o(v,g),F.return=f,f=F):(a(f,v),F=wp(g,f.mode,F),F.return=f,f=F),s(f)):a(f,v)}return function(f,v,g,F){try{ac=0;var C=I(f,v,g,F);return ci=null,C}catch(R){if(R===Nl)throw R;var w=wn(29,R,null,f.mode);return w.lanes=F,w.return=f,w}finally{}}}var ss=pF(!0),mF=pF(!1),xi=co(null),df=co(0);function Pg(t,e){t=Ho,zt(df,t),zt(xi,e),Ho=t|e.baseLanes}function em(){zt(df,Ho),zt(xi,xi.current)}function qm(){Ho=df.current,va(xi),va(df)}var Rn=co(null),io=null;function lr(t){var e=t.alternate;zt(ca,ca.current&1),zt(Rn,t),io===null&&(e===null||xi.current!==null||e.memoizedState!==null)&&(io=t)}function IF(t){if(t.tag===22){if(zt(ca,ca.current),zt(Rn,t),io===null){var e=t.alternate;e!==null&&e.memoizedState!==null&&(io=t)}}else cr(t)}function cr(){zt(ca,ca.current),zt(Rn,Rn.current)}function Bo(t){va(Rn),io===t&&(io=null),va(ca)}var ca=co(0);function hf(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Kb=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},Qb=ua.unstable_scheduleCallback,Jb=ua.unstable_NormalPriority,la={$$typeof:Do,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xm(){return{controller:new Kb,data:new Map,refCount:0}}function Ic(t){t.refCount--,t.refCount===0&&Qb(Jb,function(){t.controller.abort()})}var zl=null,tm=0,gi=0,ui=null;function jb(t,e){if(zl===null){var a=zl=[];tm=0,gi=m0(),ui={status:"pending",value:void 0,then:function(n){a.push(n)}}}return tm++,e.then(Bg,Bg),e}function Bg(){if(--tm===0&&zl!==null){ui!==null&&(ui.status="fulfilled");var t=zl;zl=null,gi=0,ui=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function $b(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(o){a.push(o)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var o=0;o<a.length;o++)(0,a[o])(e)},function(o){for(n.status="rejected",n.reason=o,o=0;o<a.length;o++)(0,a[o])(void 0)}),n}var Ug=lt.S;lt.S=function(t,e){typeof e=="object"&&e!==null&&typeof e.then=="function"&&jb(t,e),Ug!==null&&Ug(t,e)};var ts=co(null);function Ym(){var t=ts.current;return t!==null?t:Pt.pooledCache}function Zu(t,e){e===null?zt(ts,ts.current):zt(ts,e.pool)}function xF(){var t=Ym();return t===null?null:{parent:la._currentValue,pool:t}}var _r=0,pt=null,bt=null,aa=null,pf=!1,fi=!1,is=!1,mf=0,nc=0,di=null,eC=0;function jt(){throw Error(Ce(321))}function Zm(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!cn(t[a],e[a]))return!1;return!0}function Km(t,e,a,n,o,r){return _r=r,pt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,lt.H=t===null||t.memoizedState===null?hs:Tr,is=!1,r=a(n,o),is=!1,fi&&(r=vF(e,a,n,o)),gF(t),r}function gF(t){lt.H=lo;var e=bt!==null&&bt.next!==null;if(_r=0,aa=bt=pt=null,pf=!1,nc=0,di=null,e)throw Error(Ce(300));t===null||ga||(t=t.dependencies,t!==null&&gf(t)&&(ga=!0))}function vF(t,e,a,n){pt=t;var o=0;do{if(fi&&(di=null),nc=0,fi=!1,25<=o)throw Error(Ce(301));if(o+=1,aa=bt=null,t.updateQueue!=null){var r=t.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}lt.H=ps,r=e(a,n)}while(fi);return r}function tC(){var t=lt.H,e=t.useState()[0];return e=typeof e.then=="function"?xc(e):e,t=t.useState()[0],(bt!==null?bt.memoizedState:null)!==t&&(pt.flags|=1024),e}function Qm(){var t=mf!==0;return mf=0,t}function Jm(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function jm(t){if(pf){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}pf=!1}_r=0,aa=bt=pt=null,fi=!1,nc=mf=0,di=null}function Qa(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return aa===null?pt.memoizedState=aa=t:aa=aa.next=t,aa}function na(){if(bt===null){var t=pt.alternate;t=t!==null?t.memoizedState:null}else t=bt.next;var e=aa===null?pt.memoizedState:aa.next;if(e!==null)aa=e,bt=t;else{if(t===null)throw pt.alternate===null?Error(Ce(467)):Error(Ce(310));bt=t,t={memoizedState:bt.memoizedState,baseState:bt.baseState,baseQueue:bt.baseQueue,queue:bt.queue,next:null},aa===null?pt.memoizedState=aa=t:aa=aa.next=t}return aa}var kf;kf=function(){return{lastEffect:null,events:null,stores:null,memoCache:null}};function xc(t){var e=nc;return nc+=1,di===null&&(di=[]),t=hF(di,t,e),e=pt,(aa===null?e.memoizedState:aa.next)===null&&(e=e.alternate,lt.H=e===null||e.memoizedState===null?hs:Tr),t}function Nf(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return xc(t);if(t.$$typeof===Do)return Ba(t)}throw Error(Ce(438,String(t)))}function $m(t){var e=null,a=pt.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=pt.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(o){return o.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=kf(),pt.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=kM;return e.index++,a}function Oo(t,e){return typeof e=="function"?e(t):e}function Ku(t){var e=na();return e0(e,bt,t)}function e0(t,e,a){var n=t.queue;if(n===null)throw Error(Ce(311));n.lastRenderedReducer=a;var o=t.baseQueue,r=n.pending;if(r!==null){if(o!==null){var s=o.next;o.next=r.next,r.next=s}e.baseQueue=o=r,n.pending=null}if(r=t.baseState,o===null)t.memoizedState=r;else{e=o.next;var i=s=null,l=null,c=e,u=!1;do{var h=c.lane&-536870913;if(h!==c.lane?(vt&h)===h:(_r&h)===h){var d=c.revertLane;if(d===0)l!==null&&(l=l.next={lane:0,revertLane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),h===gi&&(u=!0);else if((_r&d)===d){c=c.next,d===gi&&(u=!0);continue}else h={lane:0,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(i=l=h,s=r):l=l.next=h,pt.lanes|=d,br|=d;h=c.action,is&&a(r,h),r=c.hasEagerState?c.eagerState:a(r,h)}else d={lane:h,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(i=l=d,s=r):l=l.next=d,pt.lanes|=h,br|=h;c=c.next}while(c!==null&&c!==e);if(l===null?s=r:l.next=i,!cn(r,t.memoizedState)&&(ga=!0,u&&(a=ui,a!==null)))throw a;t.memoizedState=r,t.baseState=s,t.baseQueue=l,n.lastRenderedState=r}return o===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function gp(t){var e=na(),a=e.queue;if(a===null)throw Error(Ce(311));a.lastRenderedReducer=t;var n=a.dispatch,o=a.pending,r=e.memoizedState;if(o!==null){a.pending=null;var s=o=o.next;do r=t(r,s.action),s=s.next;while(s!==o);cn(r,e.memoizedState)||(ga=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),a.lastRenderedState=r}return[r,n]}function FF(t,e,a){var n=pt,o=na(),r=yt;if(r){if(a===void 0)throw Error(Ce(407));a=a()}else a=e();var s=!cn((bt||o).memoizedState,a);if(s&&(o.memoizedState=a,ga=!0),o=o.queue,t0(_F.bind(null,n,o,t),[t]),o.getSnapshot!==e||s||aa!==null&&aa.memoizedState.tag&1){if(n.flags|=2048,vi(9,SF.bind(null,n,o,a,e),{destroy:void 0},null),Pt===null)throw Error(Ce(349));r||(_r&60)!==0||yF(n,e,a)}return a}function yF(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=pt.updateQueue,e===null?(e=kf(),pt.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function SF(t,e,a,n){e.value=a,e.getSnapshot=n,MF(e)&&bF(t)}function _F(t,e,a){return a(function(){MF(e)&&bF(t)})}function MF(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!cn(t,a)}catch{return!0}}function bF(t){var e=Sr(t,2);e!==null&&Ga(e,t,2)}function am(t){var e=Qa();if(typeof t=="function"){var a=t;if(t=a(),is){dr(!0);try{a()}finally{dr(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oo,lastRenderedState:t},e}function CF(t,e,a,n){return t.baseState=a,e0(t,bt,typeof n=="function"?n:Oo)}function aC(t,e,a,n,o){if(zf(t))throw Error(Ce(485));if(t=e.action,t!==null){var r={payload:o,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){r.listeners.push(s)}};lt.T!==null?a(!0):r.isTransition=!1,n(r),a=e.pending,a===null?(r.next=e.pending=r,TF(e,r)):(r.next=a.next,e.pending=a.next=r)}}function TF(t,e){var a=e.action,n=e.payload,o=t.state;if(e.isTransition){var r=lt.T,s={};lt.T=s;try{var i=a(o,n),l=lt.S;l!==null&&l(s,i),kg(t,e,i)}catch(c){nm(t,e,c)}finally{lt.T=r}}else try{r=a(o,n),kg(t,e,r)}catch(c){nm(t,e,c)}}function kg(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Ng(t,e,n)},function(n){return nm(t,e,n)}):Ng(t,e,a)}function Ng(t,e,a){e.status="fulfilled",e.value=a,AF(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,TF(t,a)))}function nm(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,AF(e),e=e.next;while(e!==n)}t.action=null}function AF(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function wF(t,e){return e}function EF(t,e){if(yt){var a=Pt.formState;if(a!==null){e:{var n=pt;if(yt){if(Ta){t:{for(var o=Ta,r=no;o.nodeType!==8;){if(!r){o=null;break t}if(o=Wn(o.nextSibling),o===null){o=null;break t}}r=o.data,o=r==="F!"||r==="F"?o:null}if(o){Ta=Wn(o.nextSibling),n=o.data==="F!";break e}}rs(n)}n=!1}n&&(e=a[0])}}return a=Qa(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wF,lastRenderedState:e},a.queue=n,a=YF.bind(null,pt,n),n.dispatch=a,n=am(!1),r=r0.bind(null,pt,!1,n.queue),n=Qa(),o={state:e,dispatch:null,action:t,pending:null},n.queue=o,a=aC.bind(null,pt,o,r,a),o.dispatch=a,n.memoizedState=t,[e,a,!1]}function RF(t){var e=na();return DF(e,bt,t)}function DF(t,e,a){e=e0(t,e,wF)[0],t=Ku(Oo)[0],e=typeof e=="object"&&e!==null&&typeof e.then=="function"?xc(e):e;var n=na(),o=n.queue,r=o.dispatch;return a!==n.memoizedState&&(pt.flags|=2048,vi(9,nC.bind(null,o,a),{destroy:void 0},null)),[e,r,t]}function nC(t,e){t.action=e}function LF(t){var e=na(),a=bt;if(a!==null)return DF(e,a,t);na(),e=e.memoizedState,a=na();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function vi(t,e,a,n){return t={tag:t,create:e,inst:a,deps:n,next:null},e=pt.updateQueue,e===null&&(e=kf(),pt.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function PF(){return na().memoizedState}function Qu(t,e,a,n){var o=Qa();pt.flags|=t,o.memoizedState=vi(1|e,a,{destroy:void 0},n===void 0?null:n)}function Of(t,e,a,n){var o=na();n=n===void 0?null:n;var r=o.memoizedState.inst;bt!==null&&n!==null&&Zm(n,bt.memoizedState.deps)?o.memoizedState=vi(e,a,r,n):(pt.flags|=t,o.memoizedState=vi(1|e,a,r,n))}function Og(t,e){Qu(8390656,8,t,e)}function t0(t,e){Of(2048,8,t,e)}function BF(t,e){return Of(4,2,t,e)}function UF(t,e){return Of(4,4,t,e)}function kF(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function NF(t,e,a){a=a!=null?a.concat([t]):null,Of(4,4,kF.bind(null,e,t),a)}function a0(){}function OF(t,e){var a=na();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&Zm(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function zF(t,e){var a=na();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&Zm(e,n[1]))return n[0];if(n=t(),is){dr(!0);try{t()}finally{dr(!1)}}return a.memoizedState=[n,e],n}function n0(t,e,a){return a===void 0||(_r&1073741824)!==0?t.memoizedState=e:(t.memoizedState=a,t=Ay(),pt.lanes|=t,br|=t,a)}function HF(t,e,a,n){return cn(a,e)?a:xi.current!==null?(t=n0(t,a,n),cn(t,e)||(ga=!0),t):(_r&42)===0?(ga=!0,t.memoizedState=a):(t=Ay(),pt.lanes|=t,br|=t,e)}function VF(t,e,a,n,o){var r=Bt.p;Bt.p=r!==0&&8>r?r:8;var s=lt.T,i={};lt.T=i,r0(t,!1,e,a);try{var l=o(),c=lt.S;if(c!==null&&c(i,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=$b(l,n);Hl(t,e,u,ln(t))}else Hl(t,e,n,ln(t))}catch(h){Hl(t,e,{then:function(){},status:"rejected",reason:h},ln())}finally{Bt.p=r,lt.T=s}}function oC(){}function om(t,e,a,n){if(t.tag!==5)throw Error(Ce(476));var o=GF(t).queue;VF(t,o,e,$r,a===null?oC:function(){return WF(t),a(n)})}function GF(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:$r,baseState:$r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oo,lastRenderedState:$r},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oo,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function WF(t){var e=GF(t).next.queue;Hl(t,e,{},ln())}function o0(){return Ba(ic)}function qF(){return na().memoizedState}function XF(){return na().memoizedState}function rC(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=ln();t=mr(a);var n=Ir(e,t,a);n!==null&&(Ga(n,e,a),Gl(n,e,a)),e={cache:Xm()},t.payload=e;return}e=e.return}}function sC(t,e,a){var n=ln();a={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},zf(t)?ZF(e,a):(a=Vm(t,e,a,n),a!==null&&(Ga(a,t,n),KF(a,e,n)))}function YF(t,e,a){var n=ln();Hl(t,e,a,n)}function Hl(t,e,a,n){var o={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(zf(t))ZF(e,o);else{var r=t.alternate;if(t.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var s=e.lastRenderedState,i=r(s,a);if(o.hasEagerState=!0,o.eagerState=i,cn(i,s))return Uf(t,e,o,0),Pt===null&&Bf(),!1}catch{}finally{}if(a=Vm(t,e,o,n),a!==null)return Ga(a,t,n),KF(a,e,n),!0}return!1}function r0(t,e,a,n){if(n={lane:2,revertLane:m0(),action:n,hasEagerState:!1,eagerState:null,next:null},zf(t)){if(e)throw Error(Ce(479))}else e=Vm(t,a,n,2),e!==null&&Ga(e,t,2)}function zf(t){var e=t.alternate;return t===pt||e!==null&&e===pt}function ZF(t,e){fi=pf=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function KF(t,e,a){if((a&4194176)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,kv(t,a)}}var lo={readContext:Ba,use:Nf,useCallback:jt,useContext:jt,useEffect:jt,useImperativeHandle:jt,useLayoutEffect:jt,useInsertionEffect:jt,useMemo:jt,useReducer:jt,useRef:jt,useState:jt,useDebugValue:jt,useDeferredValue:jt,useTransition:jt,useSyncExternalStore:jt,useId:jt};lo.useCacheRefresh=jt;lo.useMemoCache=jt;lo.useHostTransitionStatus=jt;lo.useFormState=jt;lo.useActionState=jt;lo.useOptimistic=jt;var hs={readContext:Ba,use:Nf,useCallback:function(t,e){return Qa().memoizedState=[t,e===void 0?null:e],t},useContext:Ba,useEffect:Og,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Qu(4194308,4,kF.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Qu(4194308,4,t,e)},useInsertionEffect:function(t,e){Qu(4,2,t,e)},useMemo:function(t,e){var a=Qa();e=e===void 0?null:e;var n=t();if(is){dr(!0);try{t()}finally{dr(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Qa();if(a!==void 0){var o=a(e);if(is){dr(!0);try{a(e)}finally{dr(!1)}}}else o=e;return n.memoizedState=n.baseState=o,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:o},n.queue=t,t=t.dispatch=sC.bind(null,pt,t),[n.memoizedState,t]},useRef:function(t){var e=Qa();return t={current:t},e.memoizedState=t},useState:function(t){t=am(t);var e=t.queue,a=YF.bind(null,pt,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:a0,useDeferredValue:function(t,e){var a=Qa();return n0(a,t,e)},useTransition:function(){var t=am(!1);return t=VF.bind(null,pt,t.queue,!0,!1),Qa().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=pt,o=Qa();if(yt){if(a===void 0)throw Error(Ce(407));a=a()}else{if(a=e(),Pt===null)throw Error(Ce(349));(vt&60)!==0||yF(n,e,a)}o.memoizedState=a;var r={value:a,getSnapshot:e};return o.queue=r,Og(_F.bind(null,n,r,t),[t]),n.flags|=2048,vi(9,SF.bind(null,n,r,a,e),{destroy:void 0},null),a},useId:function(){var t=Qa(),e=Pt.identifierPrefix;if(yt){var a=Po,n=Lo;a=(n&~(1<<32-sn(n)-1)).toString(32)+a,e=":"+e+"R"+a,a=mf++,0<a&&(e+="H"+a.toString(32)),e+=":"}else a=eC++,e=":"+e+"r"+a.toString(32)+":";return t.memoizedState=e},useCacheRefresh:function(){return Qa().memoizedState=rC.bind(null,pt)}};hs.useMemoCache=$m;hs.useHostTransitionStatus=o0;hs.useFormState=EF;hs.useActionState=EF;hs.useOptimistic=function(t){var e=Qa();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=r0.bind(null,pt,!0,a),a.dispatch=e,[t,e]};var Tr={readContext:Ba,use:Nf,useCallback:OF,useContext:Ba,useEffect:t0,useImperativeHandle:NF,useInsertionEffect:BF,useLayoutEffect:UF,useMemo:zF,useReducer:Ku,useRef:PF,useState:function(){return Ku(Oo)},useDebugValue:a0,useDeferredValue:function(t,e){var a=na();return HF(a,bt.memoizedState,t,e)},useTransition:function(){var t=Ku(Oo)[0],e=na().memoizedState;return[typeof t=="boolean"?t:xc(t),e]},useSyncExternalStore:FF,useId:qF};Tr.useCacheRefresh=XF;Tr.useMemoCache=$m;Tr.useHostTransitionStatus=o0;Tr.useFormState=RF;Tr.useActionState=RF;Tr.useOptimistic=function(t,e){var a=na();return CF(a,bt,t,e)};var ps={readContext:Ba,use:Nf,useCallback:OF,useContext:Ba,useEffect:t0,useImperativeHandle:NF,useInsertionEffect:BF,useLayoutEffect:UF,useMemo:zF,useReducer:gp,useRef:PF,useState:function(){return gp(Oo)},useDebugValue:a0,useDeferredValue:function(t,e){var a=na();return bt===null?n0(a,t,e):HF(a,bt.memoizedState,t,e)},useTransition:function(){var t=gp(Oo)[0],e=na().memoizedState;return[typeof t=="boolean"?t:xc(t),e]},useSyncExternalStore:FF,useId:qF};ps.useCacheRefresh=XF;ps.useMemoCache=$m;ps.useHostTransitionStatus=o0;ps.useFormState=LF;ps.useActionState=LF;ps.useOptimistic=function(t,e){var a=na();return bt!==null?CF(a,bt,t,e):(a.baseState=t,[t,a.queue.dispatch])};function vp(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:Ut({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var rm={isMounted:function(t){return(t=t._reactInternals)?_i(t)===t:!1},enqueueSetState:function(t,e,a){t=t._reactInternals;var n=ln(),o=mr(n);o.payload=e,a!=null&&(o.callback=a),e=Ir(t,o,n),e!==null&&(Ga(e,t,n),Gl(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=ln(),o=mr(n);o.tag=1,o.payload=e,a!=null&&(o.callback=a),e=Ir(t,o,n),e!==null&&(Ga(e,t,n),Gl(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=ln(),n=mr(a);n.tag=2,e!=null&&(n.callback=e),e=Ir(t,n,a),e!==null&&(Ga(e,t,a),Gl(e,t,a))}};function zg(t,e,a,n,o,r,s){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,r,s):e.prototype&&e.prototype.isPureReactComponent?!ec(a,n)||!ec(o,r):!0}function Hg(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&rm.enqueueReplaceState(e,e.state,null)}function ls(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=Ut({},a));for(var o in t)a[o]===void 0&&(a[o]=t[o])}return a}var If=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function QF(t){If(t)}function JF(t){console.error(t)}function jF(t){If(t)}function xf(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function Vg(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function sm(t,e,a){return a=mr(a),a.tag=3,a.payload={element:null},a.callback=function(){xf(t,e)},a}function $F(t){return t=mr(t),t.tag=3,t}function ey(t,e,a,n){var o=a.type.getDerivedStateFromError;if(typeof o=="function"){var r=n.value;t.payload=function(){return o(r)},t.callback=function(){Vg(e,a,n)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Vg(e,a,n),typeof o!="function"&&(gr===null?gr=new Set([this]):gr.add(this));var i=n.stack;this.componentDidCatch(n.value,{componentStack:i!==null?i:""})})}function iC(t,e,a,n,o){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&gc(e,a,o,!0),a=Rn.current,a!==null){switch(a.tag){case 13:return io===null?ym():a.alternate===null&&Jt===0&&(Jt=3),a.flags&=-257,a.flags|=65536,a.lanes=o,n===$p?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Dp(t,n,o)),!1;case 22:return a.flags|=65536,n===$p?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Dp(t,n,o)),!1}throw Error(Ce(435,a.tag))}return Dp(t,n,o),ym(),!1}if(yt)return e=Rn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=o,n!==jp&&(t=Error(Ce(422),{cause:n}),tc(An(t,a)))):(n!==jp&&(e=Error(Ce(423),{cause:n}),tc(An(e,a))),t=t.current.alternate,t.flags|=65536,o&=-o,t.lanes|=o,n=An(n,a),o=sm(t.stateNode,n,o),bp(t,o),Jt!==4&&(Jt=2)),!1;var r=Error(Ce(520),{cause:n});if(r=An(r,a),Yl===null?Yl=[r]:Yl.push(r),Jt!==4&&(Jt=2),e===null)return!0;n=An(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=o&-o,a.lanes|=t,t=sm(a.stateNode,n,t),bp(a,t),!1;case 1:if(e=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(gr===null||!gr.has(r))))return a.flags|=65536,o&=-o,a.lanes|=o,o=$F(o),ey(o,t,a,n),bp(a,o),!1}a=a.return}while(a!==null);return!1}var ty=Error(Ce(461)),ga=!1;function Ca(t,e,a,n){e.child=t===null?mF(e,null,a,n):ss(e,t.child,a,n)}function Gg(t,e,a,n,o){a=a.render;var r=e.ref;if("ref"in n){var s={};for(var i in n)i!=="ref"&&(s[i]=n[i])}else s=n;return cs(e),n=Km(t,e,a,s,r,o),i=Qm(),t!==null&&!ga?(Jm(t,e,o),zo(t,e,o)):(yt&&i&&Gm(e),e.flags|=1,Ca(t,e,n,o),e.child)}function Wg(t,e,a,n,o){if(t===null){var r=a.type;return typeof r=="function"&&!u0(r)&&r.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=r,ay(t,e,r,n,o)):(t=ju(a.type,null,n,e,e.mode,o),t.ref=e.ref,t.return=e,e.child=t)}if(r=t.child,!s0(t,o)){var s=r.memoizedProps;if(a=a.compare,a=a!==null?a:ec,a(s,n)&&t.ref===e.ref)return zo(t,e,o)}return e.flags|=1,t=xr(r,n),t.ref=e.ref,t.return=e,e.child=t}function ay(t,e,a,n,o){if(t!==null){var r=t.memoizedProps;if(ec(r,n)&&t.ref===e.ref)if(ga=!1,e.pendingProps=n=r,s0(t,o))(t.flags&131072)!==0&&(ga=!0);else return e.lanes=t.lanes,zo(t,e,o)}return im(t,e,a,n,o)}function ny(t,e,a){var n=e.pendingProps,o=n.children,r=(e.stateNode._pendingVisibility&2)!==0,s=t!==null?t.memoizedState:null;if(Vl(t,e),n.mode==="hidden"||r){if((e.flags&128)!==0){if(n=s!==null?s.baseLanes|a:a,t!==null){for(o=e.child=t.child,r=0;o!==null;)r=r|o.lanes|o.childLanes,o=o.sibling;e.childLanes=r&~n}else e.childLanes=0,e.child=null;return qg(t,e,n,a)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Zu(e,s!==null?s.cachePool:null),s!==null?Pg(e,s):em(),IF(e);else return e.lanes=e.childLanes=536870912,qg(t,e,s!==null?s.baseLanes|a:a,a)}else s!==null?(Zu(e,s.cachePool),Pg(e,s),cr(e),e.memoizedState=null):(t!==null&&Zu(e,null),em(),cr(e));return Ca(t,e,o,a),e.child}function qg(t,e,a,n){var o=Ym();return o=o===null?null:{parent:la._currentValue,pool:o},e.memoizedState={baseLanes:a,cachePool:o},t!==null&&Zu(e,null),em(),IF(e),t!==null&&gc(t,e,n,!0),null}function Vl(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=2097664);else{if(typeof a!="function"&&typeof a!="object")throw Error(Ce(284));(t===null||t.ref!==a)&&(e.flags|=2097664)}}function im(t,e,a,n,o){return cs(e),a=Km(t,e,a,n,void 0,o),n=Qm(),t!==null&&!ga?(Jm(t,e,o),zo(t,e,o)):(yt&&n&&Gm(e),e.flags|=1,Ca(t,e,a,o),e.child)}function Xg(t,e,a,n,o,r){return cs(e),e.updateQueue=null,a=vF(e,n,a,o),gF(t),n=Qm(),t!==null&&!ga?(Jm(t,e,r),zo(t,e,r)):(yt&&n&&Gm(e),e.flags|=1,Ca(t,e,a,r),e.child)}function Yg(t,e,a,n,o){if(cs(e),e.stateNode===null){var r=ai,s=a.contextType;typeof s=="object"&&s!==null&&(r=Ba(s)),r=new a(n,r),e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=rm,e.stateNode=r,r._reactInternals=e,r=e.stateNode,r.props=n,r.state=e.memoizedState,r.refs={},i0(e),s=a.contextType,r.context=typeof s=="object"&&s!==null?Ba(s):ai,r.state=e.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(vp(e,a,s,n),r.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(s=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),s!==r.state&&rm.enqueueReplaceState(r,r.state,null),ql(e,n,r,o),Wl(),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){r=e.stateNode;var i=e.memoizedProps,l=ls(a,i);r.props=l;var c=r.context,u=a.contextType;s=ai,typeof u=="object"&&u!==null&&(s=Ba(u));var h=a.getDerivedStateFromProps;u=typeof h=="function"||typeof r.getSnapshotBeforeUpdate=="function",i=e.pendingProps!==i,u||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(i||c!==s)&&Hg(e,r,n,s),ir=!1;var d=e.memoizedState;r.state=d,ql(e,n,r,o),Wl(),c=e.memoizedState,i||d!==c||ir?(typeof h=="function"&&(vp(e,a,h,n),c=e.memoizedState),(l=ir||zg(e,a,l,n,d,c,s))?(u||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(e.flags|=4194308)):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=c),r.props=n,r.state=c,r.context=s,n=l):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{r=e.stateNode,hm(t,e),s=e.memoizedProps,u=ls(a,s),r.props=u,h=e.pendingProps,d=r.context,c=a.contextType,l=ai,typeof c=="object"&&c!==null&&(l=Ba(c)),i=a.getDerivedStateFromProps,(c=typeof i=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s!==h||d!==l)&&Hg(e,r,n,l),ir=!1,d=e.memoizedState,r.state=d,ql(e,n,r,o),Wl();var p=e.memoizedState;s!==h||d!==p||ir||t!==null&&t.dependencies!==null&&gf(t.dependencies)?(typeof i=="function"&&(vp(e,a,i,n),p=e.memoizedState),(u=ir||zg(e,a,u,n,d,p,l)||t!==null&&t.dependencies!==null&&gf(t.dependencies))?(c||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(n,p,l),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(n,p,l)),typeof r.componentDidUpdate=="function"&&(e.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof r.componentDidUpdate!="function"||s===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=p),r.props=n,r.state=p,r.context=l,n=u):(typeof r.componentDidUpdate!="function"||s===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),n=!1)}return r=n,Vl(t,e),n=(e.flags&128)!==0,r||n?(r=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:r.render(),e.flags|=1,t!==null&&n?(e.child=ss(e,t.child,null,o),e.child=ss(e,null,a,o)):Ca(t,e,a,o),e.memoizedState=r.state,t=e.child):t=zo(t,e,o),t}function Zg(t,e,a,n){return mc(),e.flags|=256,Ca(t,e,a,n),e.child}var Fp={dehydrated:null,treeContext:null,retryLane:0};function yp(t){return{baseLanes:t,cachePool:xF()}}function Sp(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=En),t}function oy(t,e,a){var n=e.pendingProps,o=!1,r=(e.flags&128)!==0,s;if((s=r)||(s=t!==null&&t.memoizedState===null?!1:(ca.current&2)!==0),s&&(o=!0,e.flags&=-129),s=(e.flags&32)!==0,e.flags&=-33,t===null){if(yt){if(o?lr(e):cr(e),yt){var i=Ta,l;if(l=i){e:{for(l=i,i=no;l.nodeType!==8;){if(!i){i=null;break e}if(l=Wn(l.nextSibling),l===null){i=null;break e}}i=l}i!==null?(e.memoizedState={dehydrated:i,treeContext:es!==null?{id:Lo,overflow:Po}:null,retryLane:536870912},l=wn(18,null,null,0),l.stateNode=i,l.return=e,e.child=l,Va=e,Ta=null,l=!0):l=!1}l||rs(e)}if(i=e.memoizedState,i!==null&&(i=i.dehydrated,i!==null))return i.data==="$!"?e.lanes=16:e.lanes=536870912,null;Bo(e)}return i=n.children,n=n.fallback,o?(cr(e),o=e.mode,i=cm({mode:"hidden",children:i},o),n=as(n,o,a,null),i.return=e,n.return=e,i.sibling=n,e.child=i,o=e.child,o.memoizedState=yp(a),o.childLanes=Sp(t,s,a),e.memoizedState=Fp,n):(lr(e),lm(e,i))}if(l=t.memoizedState,l!==null&&(i=l.dehydrated,i!==null)){if(r)e.flags&256?(lr(e),e.flags&=-257,e=_p(t,e,a)):e.memoizedState!==null?(cr(e),e.child=t.child,e.flags|=128,e=null):(cr(e),o=n.fallback,i=e.mode,n=cm({mode:"visible",children:n.children},i),o=as(o,i,a,null),o.flags|=2,n.return=e,o.return=e,n.sibling=o,e.child=n,ss(e,t.child,null,a),n=e.child,n.memoizedState=yp(a),n.childLanes=Sp(t,s,a),e.memoizedState=Fp,e=o);else if(lr(e),i.data==="$!"){if(s=i.nextSibling&&i.nextSibling.dataset,s)var c=s.dgst;s=c,n=Error(Ce(419)),n.stack="",n.digest=s,tc({value:n,source:null,stack:null}),e=_p(t,e,a)}else if(ga||gc(t,e,a,!1),s=(a&t.childLanes)!==0,ga||s){if(s=Pt,s!==null){if(n=a&-a,(n&42)!==0)n=1;else switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=64;break;case 268435456:n=134217728;break;default:n=0}if(n=(n&(s.suspendedLanes|a))!==0?0:n,n!==0&&n!==l.retryLane)throw l.retryLane=n,Sr(t,n),Ga(s,t,n),ty}i.data==="$?"||ym(),e=_p(t,e,a)}else i.data==="$?"?(e.flags|=128,e.child=t.child,e=SC.bind(null,t),i._reactRetry=e,e=null):(t=l.treeContext,Ta=Wn(i.nextSibling),Va=e,yt=!0,Gn=null,no=!1,t!==null&&(bn[Cn++]=Lo,bn[Cn++]=Po,bn[Cn++]=es,Lo=t.id,Po=t.overflow,es=e),e=lm(e,n.children),e.flags|=4096);return e}return o?(cr(e),o=n.fallback,i=e.mode,l=t.child,c=l.sibling,n=xr(l,{mode:"hidden",children:n.children}),n.subtreeFlags=l.subtreeFlags&31457280,c!==null?o=xr(c,o):(o=as(o,i,a,null),o.flags|=2),o.return=e,n.return=e,n.sibling=o,e.child=n,n=o,o=e.child,i=t.child.memoizedState,i===null?i=yp(a):(l=i.cachePool,l!==null?(c=la._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=xF(),i={baseLanes:i.baseLanes|a,cachePool:l}),o.memoizedState=i,o.childLanes=Sp(t,s,a),e.memoizedState=Fp,n):(lr(e),a=t.child,t=a.sibling,a=xr(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(s=e.deletions,s===null?(e.deletions=[t],e.flags|=16):s.push(t)),e.child=a,e.memoizedState=null,a)}function lm(t,e){return e=cm({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function cm(t,e){return Cy(t,e,0,null)}function _p(t,e,a){return ss(e,t.child,null,a),t=lm(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Kg(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),fm(t.return,e,a)}function Mp(t,e,a,n,o){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:o}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=o)}function ry(t,e,a){var n=e.pendingProps,o=n.revealOrder,r=n.tail;if(Ca(t,e,n.children,a),n=ca.current,(n&2)!==0)n=n&1|2,e.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Kg(t,a,e);else if(t.tag===19)Kg(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}n&=1}switch(zt(ca,n),o){case"forwards":for(a=e.child,o=null;a!==null;)t=a.alternate,t!==null&&hf(t)===null&&(o=a),a=a.sibling;a=o,a===null?(o=e.child,e.child=null):(o=a.sibling,a.sibling=null),Mp(e,!1,o,a,r);break;case"backwards":for(a=null,o=e.child,e.child=null;o!==null;){if(t=o.alternate,t!==null&&hf(t)===null){e.child=o;break}t=o.sibling,o.sibling=a,a=o,o=t}Mp(e,!0,a,null,r);break;case"together":Mp(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function zo(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),br|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(gc(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(Ce(153));if(e.child!==null){for(t=e.child,a=xr(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=xr(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function s0(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&gf(t)))}function lC(t,e,a){switch(e.tag){case 3:nf(e,e.stateNode.containerInfo),ur(e,la,t.memoizedState.cache),mc();break;case 27:case 5:Gp(e);break;case 4:nf(e,e.stateNode.containerInfo);break;case 10:ur(e,e.type,e.memoizedProps.value);break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(lr(e),e.flags|=128,null):(a&e.child.childLanes)!==0?oy(t,e,a):(lr(e),t=zo(t,e,a),t!==null?t.sibling:null);lr(e);break;case 19:var o=(t.flags&128)!==0;if(n=(a&e.childLanes)!==0,n||(gc(t,e,a,!1),n=(a&e.childLanes)!==0),o){if(n)return ry(t,e,a);e.flags|=128}if(o=e.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),zt(ca,ca.current),n)break;return null;case 22:case 23:return e.lanes=0,ny(t,e,a);case 24:ur(e,la,t.memoizedState.cache)}return zo(t,e,a)}function sy(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)ga=!0;else{if(!s0(t,a)&&(e.flags&128)===0)return ga=!1,lC(t,e,a);ga=(t.flags&131072)!==0}else ga=!1,yt&&(e.flags&1048576)!==0&&fF(e,ff,e.index);switch(e.lanes=0,e.tag){case 16:e:{t=e.pendingProps;var n=e.elementType,o=n._init;if(n=o(n._payload),e.type=n,typeof n=="function")u0(n)?(t=ls(n,t),e.tag=1,e=Yg(null,e,n,t,a)):(e.tag=0,e=im(null,e,n,t,a));else{if(n!=null){if(o=n.$$typeof,o===Rm){e.tag=11,e=Gg(null,e,n,t,a);break e}else if(o===Dm){e.tag=14,e=Wg(null,e,n,t,a);break e}}throw e=Hp(n)||n,Error(Ce(306,e,""))}}return e;case 0:return im(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,o=ls(n,e.pendingProps),Yg(t,e,n,o,a);case 3:e:{if(nf(e,e.stateNode.containerInfo),t===null)throw Error(Ce(387));var r=e.pendingProps;o=e.memoizedState,n=o.element,hm(t,e),ql(e,r,null,a);var s=e.memoizedState;if(r=s.cache,ur(e,la,r),r!==o.cache&&dm(e,[la],a,!0),Wl(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){e=Zg(t,e,r,a);break e}else if(r!==n){n=An(Error(Ce(424)),e),tc(n),e=Zg(t,e,r,a);break e}else for(Ta=Wn(e.stateNode.containerInfo.firstChild),Va=e,yt=!0,Gn=null,no=!0,a=mF(e,null,r,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(mc(),r===n){e=zo(t,e,a);break e}Ca(t,e,r,a)}e=e.child}return e;case 26:return Vl(t,e),t===null?(a=mv(e.type,null,e.pendingProps,null))?e.memoizedState=a:yt||(a=e.type,t=e.pendingProps,n=bf(pr.current).createElement(a),n[Pa]=e,n[Ja]=t,Aa(n,a,t),xa(n),e.stateNode=n):e.memoizedState=mv(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Gp(e),t===null&&yt&&(n=e.stateNode=Wy(e.type,e.pendingProps,pr.current),Va=e,no=!0,Ta=Wn(n.firstChild)),n=e.pendingProps.children,t!==null||yt?Ca(t,e,n,a):e.child=ss(e,null,n,a),Vl(t,e),e.child;case 5:return t===null&&yt&&((o=n=Ta)&&(n=UC(n,e.type,e.pendingProps,no),n!==null?(e.stateNode=n,Va=e,Ta=Wn(n.firstChild),no=!1,o=!0):o=!1),o||rs(e)),Gp(e),o=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,n=r.children,Cm(o,r)?n=null:s!==null&&Cm(o,s)&&(e.flags|=32),e.memoizedState!==null&&(o=Km(t,e,tC,null,null,a),ic._currentValue=o),Vl(t,e),Ca(t,e,n,a),e.child;case 6:return t===null&&yt&&((t=a=Ta)&&(a=kC(a,e.pendingProps,no),a!==null?(e.stateNode=a,Va=e,Ta=null,t=!0):t=!1),t||rs(e)),null;case 13:return oy(t,e,a);case 4:return nf(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=ss(e,null,n,a):Ca(t,e,n,a),e.child;case 11:return Gg(t,e,e.type,e.pendingProps,a);case 7:return Ca(t,e,e.pendingProps,a),e.child;case 8:return Ca(t,e,e.pendingProps.children,a),e.child;case 12:return Ca(t,e,e.pendingProps.children,a),e.child;case 10:return n=e.pendingProps,ur(e,e.type,n.value),Ca(t,e,n.children,a),e.child;case 9:return o=e.type._context,n=e.pendingProps.children,cs(e),o=Ba(o),n=n(o),e.flags|=1,Ca(t,e,n,a),e.child;case 14:return Wg(t,e,e.type,e.pendingProps,a);case 15:return ay(t,e,e.type,e.pendingProps,a);case 19:return ry(t,e,a);case 22:return ny(t,e,a);case 24:return cs(e),n=Ba(la),t===null?(o=Ym(),o===null&&(o=Pt,r=Xm(),o.pooledCache=r,r.refCount++,r!==null&&(o.pooledCacheLanes|=a),o=r),e.memoizedState={parent:n,cache:o},i0(e),ur(e,la,o)):((t.lanes&a)!==0&&(hm(t,e),ql(e,null,null,a),Wl()),o=t.memoizedState,r=e.memoizedState,o.parent!==n?(o={parent:n,cache:n},e.memoizedState=o,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=o),ur(e,la,n)):(n=r.cache,ur(e,la,n),n!==o.cache&&dm(e,[la],a,!0))),Ca(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(Ce(156,e.tag))}var um=co(null),ms=null,Uo=null;function ur(t,e,a){zt(um,e._currentValue),e._currentValue=a}function ko(t){t._currentValue=um.current,va(um)}function fm(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function dm(t,e,a,n){var o=t.child;for(o!==null&&(o.return=t);o!==null;){var r=o.dependencies;if(r!==null){var s=o.child;r=r.firstContext;e:for(;r!==null;){var i=r;r=o;for(var l=0;l<e.length;l++)if(i.context===e[l]){r.lanes|=a,i=r.alternate,i!==null&&(i.lanes|=a),fm(r.return,a,t),n||(s=null);break e}r=i.next}}else if(o.tag===18){if(s=o.return,s===null)throw Error(Ce(341));s.lanes|=a,r=s.alternate,r!==null&&(r.lanes|=a),fm(s,a,t),s=null}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===t){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}}function gc(t,e,a,n){t=null;for(var o=e,r=!1;o!==null;){if(!r){if((o.flags&524288)!==0)r=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var s=o.alternate;if(s===null)throw Error(Ce(387));if(s=s.memoizedProps,s!==null){var i=o.type;cn(o.pendingProps.value,s.value)||(t!==null?t.push(i):t=[i])}}else if(o===af.current){if(s=o.alternate,s===null)throw Error(Ce(387));s.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(t!==null?t.push(ic):t=[ic])}o=o.return}t!==null&&dm(e,t,a,n),e.flags|=262144}function gf(t){for(t=t.firstContext;t!==null;){if(!cn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function cs(t){ms=t,Uo=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ba(t){return iy(ms,t)}function Uu(t,e){return ms===null&&cs(t),iy(t,e)}function iy(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Uo===null){if(t===null)throw Error(Ce(308));Uo=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Uo=Uo.next=e;return a}var ir=!1;function i0(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hm(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function mr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ir(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(Wt&2)!==0){var o=n.pending;return o===null?e.next=e:(e.next=o.next,o.next=e),n.pending=e,e=cf(t),uF(t,null,a),e}return Uf(t,n,e,a),cf(t)}function Gl(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194176)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,kv(t,a)}}function bp(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var o=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?o=r=s:r=r.next=s,a=a.next}while(a!==null);r===null?o=r=e:r=r.next=e}else o=r=e;a={baseState:n.baseState,firstBaseUpdate:o,lastBaseUpdate:r,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var pm=!1;function Wl(){if(pm){var t=ui;if(t!==null)throw t}}function ql(t,e,a,n){pm=!1;var o=t.updateQueue;ir=!1;var r=o.firstBaseUpdate,s=o.lastBaseUpdate,i=o.shared.pending;if(i!==null){o.shared.pending=null;var l=i,c=l.next;l.next=null,s===null?r=c:s.next=c,s=l;var u=t.alternate;u!==null&&(u=u.updateQueue,i=u.lastBaseUpdate,i!==s&&(i===null?u.firstBaseUpdate=c:i.next=c,u.lastBaseUpdate=l))}if(r!==null){var h=o.baseState;s=0,u=c=l=null,i=r;do{var d=i.lane&-536870913,p=d!==i.lane;if(p?(vt&d)===d:(n&d)===d){d!==0&&d===gi&&(pm=!0),u!==null&&(u=u.next={lane:0,tag:i.tag,payload:i.payload,callback:null,next:null});e:{var x=t,M=i;d=e;var I=a;switch(M.tag){case 1:if(x=M.payload,typeof x=="function"){h=x.call(I,h,d);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=M.payload,d=typeof x=="function"?x.call(I,h,d):x,d==null)break e;h=Ut({},h,d);break e;case 2:ir=!0}}d=i.callback,d!==null&&(t.flags|=64,p&&(t.flags|=8192),p=o.callbacks,p===null?o.callbacks=[d]:p.push(d))}else p={lane:d,tag:i.tag,payload:i.payload,callback:i.callback,next:null},u===null?(c=u=p,l=h):u=u.next=p,s|=d;if(i=i.next,i===null){if(i=o.shared.pending,i===null)break;p=i,i=p.next,p.next=null,o.lastBaseUpdate=p,o.shared.pending=null}}while(!0);u===null&&(l=h),o.baseState=l,o.firstBaseUpdate=c,o.lastBaseUpdate=u,r===null&&(o.shared.lanes=0),br|=s,t.lanes=s,t.memoizedState=h}}function ly(t,e){if(typeof t!="function")throw Error(Ce(191,t));t.call(e)}function cy(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)ly(a[t],e)}function vc(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var o=n.next;a=o;do{if((a.tag&t)===t){n=void 0;var r=a.create,s=a.inst;n=r(),s.destroy=n}a=a.next}while(a!==o)}}catch(i){At(e,e.return,i)}}function Mr(t,e,a){try{var n=e.updateQueue,o=n!==null?n.lastEffect:null;if(o!==null){var r=o.next;n=r;do{if((n.tag&t)===t){var s=n.inst,i=s.destroy;if(i!==void 0){s.destroy=void 0,o=e;var l=a;try{i()}catch(c){At(o,l,c)}}}n=n.next}while(n!==r)}}catch(c){At(e,e.return,c)}}function uy(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{cy(e,a)}catch(n){At(t,t.return,n)}}}function fy(t,e,a){a.props=ls(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){At(t,e,n)}}function jr(t,e){try{var a=t.ref;if(a!==null){var n=t.stateNode;switch(t.tag){case 26:case 27:case 5:var o=n;break;default:o=n}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(r){At(t,e,r)}}function on(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(o){At(t,e,o)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(o){At(t,e,o)}else a.current=null}function dy(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(o){At(t,t.return,o)}}function Qg(t,e,a){try{var n=t.stateNode;RC(n,t.type,a,e),n[Ja]=e}catch(o){At(t,t.return,o)}}function hy(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27||t.tag===4}function Cp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||hy(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==27&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function mm(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.nodeType===8?a.parentNode.insertBefore(t,e):a.insertBefore(t,e):(a.nodeType===8?(e=a.parentNode,e.insertBefore(t,a)):(e=a,e.appendChild(t)),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Gf));else if(n!==4&&n!==27&&(t=t.child,t!==null))for(mm(t,e,a),t=t.sibling;t!==null;)mm(t,e,a),t=t.sibling}function vf(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(n!==4&&n!==27&&(t=t.child,t!==null))for(vf(t,e,a),t=t.sibling;t!==null;)vf(t,e,a),t=t.sibling}var wo=!1,Qt=!1,Tp=!1,Jg=typeof WeakSet=="function"?WeakSet:Set,Ia=null,jg=!1;function cC(t,e){if(t=t.containerInfo,Mm=wf,t=nF(t),zm(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var o=n.anchorOffset,r=n.focusNode;n=n.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var s=0,i=-1,l=-1,c=0,u=0,h=t,d=null;t:for(;;){for(var p;h!==a||o!==0&&h.nodeType!==3||(i=s+o),h!==r||n!==0&&h.nodeType!==3||(l=s+n),h.nodeType===3&&(s+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===t)break t;if(d===a&&++c===o&&(i=s),d===r&&++u===n&&(l=s),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}a=i===-1||l===-1?null:{start:i,end:l}}else a=null}a=a||{start:0,end:0}}else a=null;for(bm={focusedElem:t,selectionRange:a},wf=!1,Ia=e;Ia!==null;)if(e=Ia,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ia=t;else for(;Ia!==null;){switch(e=Ia,r=e.alternate,t=e.flags,e.tag){case 0:break;case 11:case 15:break;case 1:if((t&1024)!==0&&r!==null){t=void 0,a=e,o=r.memoizedProps,r=r.memoizedState,n=a.stateNode;try{var x=ls(a.type,o,a.elementType===a.type);t=n.getSnapshotBeforeUpdate(x,r),n.__reactInternalSnapshotBeforeUpdate=t}catch(M){At(a,a.return,M)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)Tm(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Tm(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(Ce(163))}if(t=e.sibling,t!==null){t.return=e.return,Ia=t;break}Ia=e.return}return x=jg,jg=!1,x}function py(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:To(t,a),n&4&&vc(5,a);break;case 1:if(To(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(i){At(a,a.return,i)}else{var o=ls(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(o,e,t.__reactInternalSnapshotBeforeUpdate)}catch(i){At(a,a.return,i)}}n&64&&uy(a),n&512&&jr(a,a.return);break;case 3:if(To(t,a),n&64&&(n=a.updateQueue,n!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{cy(n,t)}catch(i){At(a,a.return,i)}}break;case 26:To(t,a),n&512&&jr(a,a.return);break;case 27:case 5:To(t,a),e===null&&n&4&&dy(a),n&512&&jr(a,a.return);break;case 12:To(t,a);break;case 13:To(t,a),n&4&&xy(t,a);break;case 22:if(o=a.memoizedState!==null||wo,!o){e=e!==null&&e.memoizedState!==null||Qt;var r=wo,s=Qt;wo=o,(Qt=e)&&!s?rr(t,a,(a.subtreeFlags&8772)!==0):To(t,a),wo=r,Qt=s}n&512&&(a.memoizedProps.mode==="manual"?jr(a,a.return):on(a,a.return));break;default:To(t,a)}}function my(t){var e=t.alternate;e!==null&&(t.alternate=null,my(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Pm(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var ta=null,an=!1;function Co(t,e,a){for(a=a.child;a!==null;)Iy(t,e,a),a=a.sibling}function Iy(t,e,a){if(rn&&typeof rn.onCommitFiberUnmount=="function")try{rn.onCommitFiberUnmount(fc,a)}catch{}switch(a.tag){case 26:Qt||on(a,e),Co(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Qt||on(a,e);var n=ta,o=an;for(ta=a.stateNode,Co(t,e,a),a=a.stateNode,e=a.attributes;e.length;)a.removeAttributeNode(e[0]);Pm(a),ta=n,an=o;break;case 5:Qt||on(a,e);case 6:o=ta;var r=an;if(ta=null,Co(t,e,a),ta=o,an=r,ta!==null)if(an)try{t=ta,n=a.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)}catch(s){At(a,e,s)}else try{ta.removeChild(a.stateNode)}catch(s){At(a,e,s)}break;case 18:ta!==null&&(an?(e=ta,a=a.stateNode,e.nodeType===8?kp(e.parentNode,a):e.nodeType===1&&kp(e,a),uc(e)):kp(ta,a.stateNode));break;case 4:n=ta,o=an,ta=a.stateNode.containerInfo,an=!0,Co(t,e,a),ta=n,an=o;break;case 0:case 11:case 14:case 15:Qt||Mr(2,a,e),Qt||Mr(4,a,e),Co(t,e,a);break;case 1:Qt||(on(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&fy(a,e,n)),Co(t,e,a);break;case 21:Co(t,e,a);break;case 22:Qt||on(a,e),Qt=(n=Qt)||a.memoizedState!==null,Co(t,e,a),Qt=n;break;default:Co(t,e,a)}}function xy(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{uc(t)}catch(a){At(e,e.return,a)}}function uC(t){switch(t.tag){case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Jg),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Jg),e;default:throw Error(Ce(435,t.tag))}}function Ap(t,e){var a=uC(t);e.forEach(function(n){var o=_C.bind(null,t,n);a.has(n)||(a.add(n),n.then(o,o))})}function yn(t,e){var a=e.deletions;if(a!==null)for(var n=0;n<a.length;n++){var o=a[n],r=t,s=e,i=s;e:for(;i!==null;){switch(i.tag){case 27:case 5:ta=i.stateNode,an=!1;break e;case 3:ta=i.stateNode.containerInfo,an=!0;break e;case 4:ta=i.stateNode.containerInfo,an=!0;break e}i=i.return}if(ta===null)throw Error(Ce(160));Iy(r,s,o),ta=null,an=!1,r=o.alternate,r!==null&&(r.return=null),o.return=null}if(e.subtreeFlags&13878)for(e=e.child;e!==null;)gy(e,t),e=e.sibling}var Vn=null;function gy(t,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:yn(e,t),Sn(t),n&4&&(Mr(3,t,t.return),vc(3,t),Mr(5,t,t.return));break;case 1:yn(e,t),Sn(t),n&512&&(Qt||a===null||on(a,a.return)),n&64&&wo&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var o=Vn;if(yn(e,t),Sn(t),n&512&&(Qt||a===null||on(a,a.return)),n&4){var r=a!==null?a.memoizedState:null;if(n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null){e:{n=t.type,a=t.memoizedProps,o=o.ownerDocument||o;t:switch(n){case"title":r=o.getElementsByTagName("title")[0],(!r||r[Jl]||r[Pa]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=o.createElement(n),o.head.insertBefore(r,o.querySelector("head > title"))),Aa(r,n,a),r[Pa]=t,xa(r),n=r;break e;case"link":var s=xv("link","href",o).get(n+(a.href||""));if(s){for(var i=0;i<s.length;i++)if(r=s[i],r.getAttribute("href")===(a.href==null?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(i,1);break t}}r=o.createElement(n),Aa(r,n,a),o.head.appendChild(r);break;case"meta":if(s=xv("meta","content",o).get(n+(a.content||""))){for(i=0;i<s.length;i++)if(r=s[i],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(i,1);break t}}r=o.createElement(n),Aa(r,n,a),o.head.appendChild(r);break;default:throw Error(Ce(468,n))}r[Pa]=t,xa(r),n=r}t.stateNode=n}else gv(o,t.type,t.stateNode);else t.stateNode=Iv(o,n,t.memoizedProps);else r!==n?(r===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):r.count--,n===null?gv(o,t.type,t.stateNode):Iv(o,n,t.memoizedProps)):n===null&&t.stateNode!==null&&Qg(t,t.memoizedProps,a.memoizedProps)}break;case 27:if(n&4&&t.alternate===null){o=t.stateNode,r=t.memoizedProps;try{for(var l=o.firstChild;l;){var c=l.nextSibling,u=l.nodeName;l[Jl]||u==="HEAD"||u==="BODY"||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&l.rel.toLowerCase()==="stylesheet"||o.removeChild(l),l=c}for(var h=t.type,d=o.attributes;d.length;)o.removeAttributeNode(d[0]);Aa(o,h,r),o[Pa]=t,o[Ja]=r}catch(x){At(t,t.return,x)}}case 5:if(yn(e,t),Sn(t),n&512&&(Qt||a===null||on(a,a.return)),t.flags&32){o=t.stateNode;try{Ii(o,"")}catch(x){At(t,t.return,x)}}n&4&&t.stateNode!=null&&(o=t.memoizedProps,Qg(t,o,a!==null?a.memoizedProps:o)),n&1024&&(Tp=!0);break;case 6:if(yn(e,t),Sn(t),n&4){if(t.stateNode===null)throw Error(Ce(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n}catch(x){At(t,t.return,x)}}break;case 3:if(ef=null,o=Vn,Vn=Cf(e.containerInfo),yn(e,t),Vn=o,Sn(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{uc(e.containerInfo)}catch(x){At(t,t.return,x)}Tp&&(Tp=!1,vy(t));break;case 4:n=Vn,Vn=Cf(t.stateNode.containerInfo),yn(e,t),Sn(t),Vn=n;break;case 12:yn(e,t),Sn(t);break;case 13:yn(e,t),Sn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(h0=so()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ap(t,n)));break;case 22:if(n&512&&(Qt||a===null||on(a,a.return)),l=t.memoizedState!==null,c=a!==null&&a.memoizedState!==null,u=wo,h=Qt,wo=u||l,Qt=h||c,yn(e,t),Qt=h,wo=u,Sn(t),e=t.stateNode,e._current=t,e._visibility&=-3,e._visibility|=e._pendingVisibility&2,n&8192&&(e._visibility=l?e._visibility&-2:e._visibility|1,l&&(e=wo||Qt,a===null||c||e||Xs(t)),t.memoizedProps===null||t.memoizedProps.mode!=="manual"))e:for(a=null,e=t;;){if(e.tag===5||e.tag===26||e.tag===27){if(a===null){c=a=e;try{if(o=c.stateNode,l)r=o.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{s=c.stateNode,i=c.memoizedProps.style;var p=i!=null&&i.hasOwnProperty("display")?i.display:null;s.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(x){At(c,c.return,x)}}}else if(e.tag===6){if(a===null){c=e;try{c.stateNode.nodeValue=l?"":c.memoizedProps}catch(x){At(c,c.return,x)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Ap(t,a))));break;case 19:yn(e,t),Sn(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ap(t,n)));break;case 21:break;default:yn(e,t),Sn(t)}}function Sn(t){var e=t.flags;if(e&2){try{if(t.tag!==27){e:{for(var a=t.return;a!==null;){if(hy(a)){var n=a;break e}a=a.return}throw Error(Ce(160))}switch(n.tag){case 27:var o=n.stateNode,r=Cp(t);vf(t,r,o);break;case 5:var s=n.stateNode;n.flags&32&&(Ii(s,""),n.flags&=-33);var i=Cp(t);vf(t,i,s);break;case 3:case 4:var l=n.stateNode.containerInfo,c=Cp(t);mm(t,c,l);break;default:throw Error(Ce(161))}}}catch(u){At(t,t.return,u)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function vy(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;vy(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function To(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)py(t,e.alternate,e),e=e.sibling}function Xs(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Mr(4,e,e.return),Xs(e);break;case 1:on(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&fy(e,e.return,a),Xs(e);break;case 26:case 27:case 5:on(e,e.return),Xs(e);break;case 22:on(e,e.return),e.memoizedState===null&&Xs(e);break;default:Xs(e)}t=t.sibling}}function rr(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,o=t,r=e,s=r.flags;switch(r.tag){case 0:case 11:case 15:rr(o,r,a),vc(4,r);break;case 1:if(rr(o,r,a),n=r,o=n.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(c){At(n,n.return,c)}if(n=r,o=n.updateQueue,o!==null){var i=n.stateNode;try{var l=o.shared.hiddenCallbacks;if(l!==null)for(o.shared.hiddenCallbacks=null,o=0;o<l.length;o++)ly(l[o],i)}catch(c){At(n,n.return,c)}}a&&s&64&&uy(r),jr(r,r.return);break;case 26:case 27:case 5:rr(o,r,a),a&&n===null&&s&4&&dy(r),jr(r,r.return);break;case 12:rr(o,r,a);break;case 13:rr(o,r,a),a&&s&4&&xy(o,r);break;case 22:r.memoizedState===null&&rr(o,r,a),jr(r,r.return);break;default:rr(o,r,a)}e=e.sibling}}function l0(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ic(a))}function c0(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ic(t))}function or(t,e,a,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fy(t,e,a,n),e=e.sibling}function Fy(t,e,a,n){var o=e.flags;switch(e.tag){case 0:case 11:case 15:or(t,e,a,n),o&2048&&vc(9,e);break;case 3:or(t,e,a,n),o&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ic(t)));break;case 12:if(o&2048){or(t,e,a,n),t=e.stateNode;try{var r=e.memoizedProps,s=r.id,i=r.onPostCommit;typeof i=="function"&&i(s,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){At(e,e.return,l)}}else or(t,e,a,n);break;case 23:break;case 22:r=e.stateNode,e.memoizedState!==null?r._visibility&4?or(t,e,a,n):Xl(t,e):r._visibility&4?or(t,e,a,n):(r._visibility|=4,Ys(t,e,a,n,(e.subtreeFlags&10256)!==0)),o&2048&&l0(e.alternate,e);break;case 24:or(t,e,a,n),o&2048&&c0(e.alternate,e);break;default:or(t,e,a,n)}}function Ys(t,e,a,n,o){for(o=o&&(e.subtreeFlags&10256)!==0,e=e.child;e!==null;){var r=t,s=e,i=a,l=n,c=s.flags;switch(s.tag){case 0:case 11:case 15:Ys(r,s,i,l,o),vc(8,s);break;case 23:break;case 22:var u=s.stateNode;s.memoizedState!==null?u._visibility&4?Ys(r,s,i,l,o):Xl(r,s):(u._visibility|=4,Ys(r,s,i,l,o)),o&&c&2048&&l0(s.alternate,s);break;case 24:Ys(r,s,i,l,o),o&&c&2048&&c0(s.alternate,s);break;default:Ys(r,s,i,l,o)}e=e.sibling}}function Xl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,o=n.flags;switch(n.tag){case 22:Xl(a,n),o&2048&&l0(n.alternate,n);break;case 24:Xl(a,n),o&2048&&c0(n.alternate,n);break;default:Xl(a,n)}e=e.sibling}}var Pl=8192;function Ws(t){if(t.subtreeFlags&Pl)for(t=t.child;t!==null;)yy(t),t=t.sibling}function yy(t){switch(t.tag){case 26:Ws(t),t.flags&Pl&&t.memoizedState!==null&&QC(Vn,t.memoizedState,t.memoizedProps);break;case 5:Ws(t);break;case 3:case 4:var e=Vn;Vn=Cf(t.stateNode.containerInfo),Ws(t),Vn=e;break;case 22:t.memoizedState===null&&(e=t.alternate,e!==null&&e.memoizedState!==null?(e=Pl,Pl=16777216,Ws(t),Pl=e):Ws(t));break;default:Ws(t)}}function Sy(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Cl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Ia=n,My(n,t)}Sy(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)_y(t),t=t.sibling}function _y(t){switch(t.tag){case 0:case 11:case 15:Cl(t),t.flags&2048&&Mr(9,t,t.return);break;case 3:Cl(t);break;case 12:Cl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&4&&(t.return===null||t.return.tag!==13)?(e._visibility&=-5,Ju(t)):Cl(t);break;default:Cl(t)}}function Ju(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Ia=n,My(n,t)}Sy(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Mr(8,e,e.return),Ju(e);break;case 22:a=e.stateNode,a._visibility&4&&(a._visibility&=-5,Ju(e));break;default:Ju(e)}t=t.sibling}}function My(t,e){for(;Ia!==null;){var a=Ia;switch(a.tag){case 0:case 11:case 15:Mr(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Ic(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Ia=n;else e:for(a=t;Ia!==null;){n=Ia;var o=n.sibling,r=n.return;if(my(n),n===a){Ia=null;break e}if(o!==null){o.return=r,Ia=o;break e}Ia=r}}}function fC(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wn(t,e,a,n){return new fC(t,e,a,n)}function u0(t){return t=t.prototype,!(!t||!t.isReactComponent)}function xr(t,e){var a=t.alternate;return a===null?(a=wn(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&31457280,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function by(t,e){t.flags&=31457282;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function ju(t,e,a,n,o,r){var s=0;if(n=t,typeof t=="function")u0(t)&&(s=1);else if(typeof t=="string")s=ZC(t,a,ro.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Ks:return as(a.children,o,r,e);case Cv:s=8,o|=24;break;case Np:return t=wn(12,a,e,o|2),t.elementType=Np,t.lanes=r,t;case Op:return t=wn(13,a,e,o),t.elementType=Op,t.lanes=r,t;case zp:return t=wn(19,a,e,o),t.elementType=zp,t.lanes=r,t;case Av:return Cy(a,o,r,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case UM:case Do:s=10;break e;case Tv:s=9;break e;case Rm:s=11;break e;case Dm:s=14;break e;case sr:s=16,n=null;break e}s=29,a=Error(Ce(130,t===null?"null":typeof t,"")),n=null}return e=wn(s,a,e,o),e.elementType=t,e.type=n,e.lanes=r,e}function as(t,e,a,n){return t=wn(7,t,n,e),t.lanes=a,t}function Cy(t,e,a,n){t=wn(22,t,n,e),t.elementType=Av,t.lanes=a;var o={_visibility:1,_pendingVisibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null,_current:null,detach:function(){var r=o._current;if(r===null)throw Error(Ce(456));if((o._pendingVisibility&2)===0){var s=Sr(r,2);s!==null&&(o._pendingVisibility|=2,Ga(s,r,2))}},attach:function(){var r=o._current;if(r===null)throw Error(Ce(456));if((o._pendingVisibility&2)!==0){var s=Sr(r,2);s!==null&&(o._pendingVisibility&=-3,Ga(s,r,2))}}};return t.stateNode=o,t}function wp(t,e,a){return t=wn(6,t,null,e),t.lanes=a,t}function Ep(t,e,a){return e=wn(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Ao(t){t.flags|=4}function $g(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Yy(e)){if(e=Rn.current,e!==null&&((vt&4194176)===vt?io!==null:(vt&62914560)!==vt&&(vt&536870912)===0||e!==io))throw Ol=$p,dF;t.flags|=8192}}function ku(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Bv():536870912,t.lanes|=e,Fi|=e)}function Tl(t,e){if(!yt)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function Gt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var o=t.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags&31457280,n|=o.flags&31457280,o.return=t,o=o.sibling;else for(o=t.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags,n|=o.flags,o.return=t,o=o.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function dC(t,e,a){var n=e.pendingProps;switch(Wm(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gt(e),null;case 1:return Gt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),ko(la),pi(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ml(e)?Ao(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Gn!==null&&(Fm(Gn),Gn=null))),Gt(e),null;case 26:return a=e.memoizedState,t===null?(Ao(e),a!==null?(Gt(e),$g(e,a)):(Gt(e),e.flags&=-16777217)):a?a!==t.memoizedState?(Ao(e),Gt(e),$g(e,a)):(Gt(e),e.flags&=-16777217):(t.memoizedProps!==n&&Ao(e),Gt(e),e.flags&=-16777217),null;case 27:of(e),a=pr.current;var o=e.type;if(t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Ao(e);else{if(!n){if(e.stateNode===null)throw Error(Ce(166));return Gt(e),null}t=ro.current,Ml(e)?wg(e,t):(t=Wy(o,n,a),e.stateNode=t,Ao(e))}return Gt(e),null;case 5:if(of(e),a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Ao(e);else{if(!n){if(e.stateNode===null)throw Error(Ce(166));return Gt(e),null}if(t=ro.current,Ml(e))wg(e,t);else{switch(o=bf(pr.current),t){case 1:t=o.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:t=o.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":t=o.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":t=o.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild);break;case"select":t=typeof n.is=="string"?o.createElement("select",{is:n.is}):o.createElement("select"),n.multiple?t.multiple=!0:n.size&&(t.size=n.size);break;default:t=typeof n.is=="string"?o.createElement(a,{is:n.is}):o.createElement(a)}}t[Pa]=e,t[Ja]=n;e:for(o=e.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===e)break e;for(;o.sibling===null;){if(o.return===null||o.return===e)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}e.stateNode=t;e:switch(Aa(t,a,n),a){case"button":case"input":case"select":case"textarea":t=!!n.autoFocus;break e;case"img":t=!0;break e;default:t=!1}t&&Ao(e)}}return Gt(e),e.flags&=-16777217,null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&Ao(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(Ce(166));if(t=pr.current,Ml(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,o=Va,o!==null)switch(o.tag){case 27:case 5:n=o.memoizedProps}t[Pa]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Hy(t.nodeValue,a)),t||rs(e)}else t=bf(t).createTextNode(n),t[Pa]=e,e.stateNode=t}return Gt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(o=Ml(e),n!==null&&n.dehydrated!==null){if(t===null){if(!o)throw Error(Ce(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(Ce(317));o[Pa]=e}else mc(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Gt(e),o=!1}else Gn!==null&&(Fm(Gn),Gn=null),o=!0;if(!o)return e.flags&256?(Bo(e),e):(Bo(e),null)}if(Bo(e),(e.flags&128)!==0)return e.lanes=a,e;if(a=n!==null,t=t!==null&&t.memoizedState!==null,a){n=e.child,o=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(o=n.alternate.memoizedState.cachePool.pool);var r=null;n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==o&&(n.flags|=2048)}return a!==t&&a&&(e.child.flags|=8192),ku(e,e.updateQueue),Gt(e),null;case 4:return pi(),t===null&&I0(e.stateNode.containerInfo),Gt(e),null;case 10:return ko(e.type),Gt(e),null;case 19:if(va(ca),o=e.memoizedState,o===null)return Gt(e),null;if(n=(e.flags&128)!==0,r=o.rendering,r===null)if(n)Tl(o,!1);else{if(Jt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(r=hf(t),r!==null){for(e.flags|=128,Tl(o,!1),t=r.updateQueue,e.updateQueue=t,ku(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)by(a,t),a=a.sibling;return zt(ca,ca.current&1|2),e.child}t=t.sibling}o.tail!==null&&so()>Ff&&(e.flags|=128,n=!0,Tl(o,!1),e.lanes=4194304)}else{if(!n)if(t=hf(r),t!==null){if(e.flags|=128,n=!0,t=t.updateQueue,e.updateQueue=t,ku(e,t),Tl(o,!0),o.tail===null&&o.tailMode==="hidden"&&!r.alternate&&!yt)return Gt(e),null}else 2*so()-o.renderingStartTime>Ff&&a!==536870912&&(e.flags|=128,n=!0,Tl(o,!1),e.lanes=4194304);o.isBackwards?(r.sibling=e.child,e.child=r):(t=o.last,t!==null?t.sibling=r:e.child=r,o.last=r)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=so(),e.sibling=null,t=ca.current,zt(ca,n?t&1|2:t&1),e):(Gt(e),null);case 22:case 23:return Bo(e),qm(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Gt(e),e.subtreeFlags&6&&(e.flags|=8192)):Gt(e),a=e.updateQueue,a!==null&&ku(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&va(ts),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),ko(la),Gt(e),null;case 25:return null}throw Error(Ce(156,e.tag))}function hC(t,e){switch(Wm(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ko(la),pi(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return of(e),null;case 13:if(Bo(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Ce(340));mc()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return va(ca),null;case 4:return pi(),null;case 10:return ko(e.type),null;case 22:case 23:return Bo(e),qm(),t!==null&&va(ts),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ko(la),null;case 25:return null;default:return null}}function Ty(t,e){switch(Wm(e),e.tag){case 3:ko(la),pi();break;case 26:case 27:case 5:of(e);break;case 4:pi();break;case 13:Bo(e);break;case 19:va(ca);break;case 10:ko(e.type);break;case 22:case 23:Bo(e),qm(),t!==null&&va(ts);break;case 24:ko(la)}}var pC={getCacheForType:function(t){var e=Ba(la),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a}},mC=typeof WeakMap=="function"?WeakMap:Map,Wt=0,Pt=null,xt=null,vt=0,Lt=0,nn=null,Eo=!1,Ci=!1,f0=!1,Ho=0,Jt=0,br=0,ns=0,d0=0,En=0,Fi=0,Yl=null,oo=null,Im=!1,h0=0,Ff=1/0,yf=null,gr=null,Nu=!1,Qr=null,Zl=0,xm=0,gm=null,Kl=0,vm=null;function ln(){if((Wt&2)!==0&&vt!==0)return vt&-vt;if(lt.T!==null){var t=gi;return t!==0?t:m0()}return Ov()}function Ay(){En===0&&(En=(vt&536870912)===0||yt?Pv():536870912);var t=Rn.current;return t!==null&&(t.flags|=32),En}function Ga(t,e,a){(t===Pt&&Lt===2||t.cancelPendingCommit!==null)&&(yi(t,0),Ro(t,vt,En,!1)),hc(t,a),((Wt&2)===0||t!==Pt)&&(t===Pt&&((Wt&2)===0&&(ns|=a),Jt===4&&Ro(t,vt,En,!1)),uo(t))}function wy(t,e,a){if((Wt&6)!==0)throw Error(Ce(327));var n=!a&&(e&60)===0&&(e&t.expiredLanes)===0||dc(t,e),o=n?gC(t,e):Rp(t,e,!0),r=n;do{if(o===0){Ci&&!n&&Ro(t,e,0,!1);break}else if(o===6)Ro(t,e,0,!Eo);else{if(a=t.current.alternate,r&&!IC(a)){o=Rp(t,e,!1),r=!1;continue}if(o===2){if(r=e,t.errorRecoveryDisabledLanes&r)var s=0;else s=t.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){e=s;e:{var i=t;o=Yl;var l=i.current.memoizedState.isDehydrated;if(l&&(yi(i,s).flags|=256),s=Rp(i,s,!1),s!==2){if(f0&&!l){i.errorRecoveryDisabledLanes|=r,ns|=r,o=4;break e}r=oo,oo=o,r!==null&&Fm(r)}o=s}if(r=!1,o!==2)continue}}if(o===1){yi(t,0),Ro(t,e,0,!0);break}e:{switch(n=t,o){case 0:case 1:throw Error(Ce(345));case 4:if((e&4194176)===e){Ro(n,e,En,!Eo);break e}break;case 2:oo=null;break;case 3:case 5:break;default:throw Error(Ce(329))}if(n.finishedWork=a,n.finishedLanes=e,(e&62914560)===e&&(r=h0+300-so(),10<r)){if(Ro(n,e,En,!Eo),Rf(n,0)!==0)break e;n.timeoutHandle=Gy(ev.bind(null,n,a,oo,yf,Im,e,En,ns,Fi,Eo,2,-0,0),r);break e}ev(n,a,oo,yf,Im,e,En,ns,Fi,Eo,0,-0,0)}}break}while(!0);uo(t)}function Fm(t){oo===null?oo=t:oo.push.apply(oo,t)}function ev(t,e,a,n,o,r,s,i,l,c,u,h,d){var p=e.subtreeFlags;if((p&8192||(p&16785408)===16785408)&&(sc={stylesheets:null,count:0,unsuspend:KC},yy(e),e=JC(),e!==null)){t.cancelPendingCommit=e(av.bind(null,t,a,n,o,s,i,l,1,h,d)),Ro(t,r,s,!c);return}av(t,a,n,o,s,i,l,u,h,d)}function IC(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var o=a[n],r=o.getSnapshot;o=o.value;try{if(!cn(r(),o))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ro(t,e,a,n){e&=~d0,e&=~ns,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var o=e;0<o;){var r=31-sn(o),s=1<<r;n[r]=-1,o&=~s}a!==0&&Uv(t,a,e)}function Hf(){return(Wt&6)===0?(Fc(0,!1),!1):!0}function p0(){if(xt!==null){if(Lt===0)var t=xt.return;else t=xt,Uo=ms=null,jm(t),ci=null,ac=0,t=xt;for(;t!==null;)Ty(t.alternate,t),t=t.return;xt=null}}function yi(t,e){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,LC(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),p0(),Pt=t,xt=a=xr(t.current,null),vt=e,Lt=0,nn=null,Eo=!1,Ci=dc(t,e),f0=!1,Fi=En=d0=ns=br=Jt=0,oo=Yl=null,Im=!1,(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var o=31-sn(n),r=1<<o;e|=t[o],n&=~r}return Ho=e,Bf(),a}function Ey(t,e){pt=null,lt.H=lo,e===Nl?(e=Dg(),Lt=3):e===dF?(e=Dg(),Lt=4):Lt=e===ty?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,nn=e,xt===null&&(Jt=1,xf(t,An(e,t.current)))}function Ry(){var t=lt.H;return lt.H=lo,t===null?lo:t}function Dy(){var t=lt.A;return lt.A=pC,t}function ym(){Jt=4,Eo||(vt&4194176)!==vt&&Rn.current!==null||(Ci=!0),(br&134217727)===0&&(ns&134217727)===0||Pt===null||Ro(Pt,vt,En,!1)}function Rp(t,e,a){var n=Wt;Wt|=2;var o=Ry(),r=Dy();(Pt!==t||vt!==e)&&(yf=null,yi(t,e)),e=!1;var s=Jt;e:do try{if(Lt!==0&&xt!==null){var i=xt,l=nn;switch(Lt){case 8:p0(),s=6;break e;case 3:case 2:case 6:Rn.current===null&&(e=!0);var c=Lt;if(Lt=0,nn=null,ri(t,i,l,c),a&&Ci){s=0;break e}break;default:c=Lt,Lt=0,nn=null,ri(t,i,l,c)}}xC(),s=Jt;break}catch(u){Ey(t,u)}while(!0);return e&&t.shellSuspendCounter++,Uo=ms=null,Wt=n,lt.H=o,lt.A=r,xt===null&&(Pt=null,vt=0,Bf()),s}function xC(){for(;xt!==null;)Ly(xt)}function gC(t,e){var a=Wt;Wt|=2;var n=Ry(),o=Dy();Pt!==t||vt!==e?(yf=null,Ff=so()+500,yi(t,e)):Ci=dc(t,e);e:do try{if(Lt!==0&&xt!==null){e=xt;var r=nn;t:switch(Lt){case 1:Lt=0,nn=null,ri(t,e,r,1);break;case 2:if(Rg(r)){Lt=0,nn=null,tv(e);break}e=function(){Lt===2&&Pt===t&&(Lt=7),uo(t)},r.then(e,e);break e;case 3:Lt=7;break e;case 4:Lt=5;break e;case 7:Rg(r)?(Lt=0,nn=null,tv(e)):(Lt=0,nn=null,ri(t,e,r,7));break;case 5:var s=null;switch(xt.tag){case 26:s=xt.memoizedState;case 5:case 27:var i=xt;if(!s||Yy(s)){Lt=0,nn=null;var l=i.sibling;if(l!==null)xt=l;else{var c=i.return;c!==null?(xt=c,Vf(c)):xt=null}break t}}Lt=0,nn=null,ri(t,e,r,5);break;case 6:Lt=0,nn=null,ri(t,e,r,6);break;case 8:p0(),Jt=6;break e;default:throw Error(Ce(462))}}vC();break}catch(u){Ey(t,u)}while(!0);return Uo=ms=null,lt.H=n,lt.A=o,Wt=a,xt!==null?0:(Pt=null,vt=0,Bf(),Jt)}function vC(){for(;xt!==null&&!HM();)Ly(xt)}function Ly(t){var e=sy(t.alternate,t,Ho);t.memoizedProps=t.pendingProps,e===null?Vf(t):xt=e}function tv(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Xg(a,e,e.pendingProps,e.type,void 0,vt);break;case 11:e=Xg(a,e,e.pendingProps,e.type.render,e.ref,vt);break;case 5:jm(e);default:Ty(a,e),e=xt=by(e,Ho),e=sy(a,e,Ho)}t.memoizedProps=t.pendingProps,e===null?Vf(t):xt=e}function ri(t,e,a,n){Uo=ms=null,jm(e),ci=null,ac=0;var o=e.return;try{if(iC(t,o,e,a,vt)){Jt=1,xf(t,An(a,t.current)),xt=null;return}}catch(r){if(o!==null)throw xt=o,r;Jt=1,xf(t,An(a,t.current)),xt=null;return}e.flags&32768?(yt||n===1?t=!0:Ci||(vt&536870912)!==0?t=!1:(Eo=t=!0,(n===2||n===3||n===6)&&(n=Rn.current,n!==null&&n.tag===13&&(n.flags|=16384))),Py(e,t)):Vf(e)}function Vf(t){var e=t;do{if((e.flags&32768)!==0){Py(e,Eo);return}t=e.return;var a=dC(e.alternate,e,Ho);if(a!==null){xt=a;return}if(e=e.sibling,e!==null){xt=e;return}xt=e=t}while(e!==null);Jt===0&&(Jt=5)}function Py(t,e){do{var a=hC(t.alternate,t);if(a!==null){a.flags&=32767,xt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){xt=t;return}xt=t=a}while(t!==null);Jt=6,xt=null}function av(t,e,a,n,o,r,s,i,l,c){var u=lt.T,h=Bt.p;try{Bt.p=2,lt.T=null,FC(t,e,a,n,h,o,r,s,i,l,c)}finally{lt.T=u,Bt.p=h}}function FC(t,e,a,n,o,r,s,i){do hi();while(Qr!==null);if((Wt&6)!==0)throw Error(Ce(327));var l=t.finishedWork;if(n=t.finishedLanes,l===null)return null;if(t.finishedWork=null,t.finishedLanes=0,l===t.current)throw Error(Ce(177));t.callbackNode=null,t.callbackPriority=0,t.cancelPendingCommit=null;var c=l.lanes|l.childLanes;if(c|=Hm,jM(t,n,c,r,s,i),t===Pt&&(xt=Pt=null,vt=0),(l.subtreeFlags&10256)===0&&(l.flags&10256)===0||Nu||(Nu=!0,xm=c,gm=a,MC(rf,function(){return hi(!0),null})),a=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||a?(a=lt.T,lt.T=null,r=Bt.p,Bt.p=2,s=Wt,Wt|=4,cC(t,l),gy(l,t),Wb(bm,t.containerInfo),wf=!!Mm,bm=Mm=null,t.current=l,py(t,l.alternate,l),VM(),Wt=s,Bt.p=r,lt.T=a):t.current=l,Nu?(Nu=!1,Qr=t,Zl=n):By(t,c),c=t.pendingLanes,c===0&&(gr=null),YM(l.stateNode,o),uo(t),e!==null)for(o=t.onRecoverableError,l=0;l<e.length;l++)c=e[l],o(c.value,{componentStack:c.stack});return(Zl&3)!==0&&hi(),c=t.pendingLanes,(n&4194218)!==0&&(c&42)!==0?t===vm?Kl++:(Kl=0,vm=t):Kl=0,Fc(0,!1),null}function By(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Ic(e)))}function hi(){if(Qr!==null){var t=Qr,e=xm;xm=0;var a=Nv(Zl),n=lt.T,o=Bt.p;try{if(Bt.p=32>a?32:a,lt.T=null,Qr===null)var r=!1;else{a=gm,gm=null;var s=Qr,i=Zl;if(Qr=null,Zl=0,(Wt&6)!==0)throw Error(Ce(331));var l=Wt;if(Wt|=4,_y(s.current),Fy(s,s.current,i,a),Wt=l,Fc(0,!1),rn&&typeof rn.onPostCommitFiberRoot=="function")try{rn.onPostCommitFiberRoot(fc,s)}catch{}r=!0}return r}finally{Bt.p=o,lt.T=n,By(t,e)}}return!1}function nv(t,e,a){e=An(a,e),e=sm(t.stateNode,e,2),t=Ir(t,e,2),t!==null&&(hc(t,2),uo(t))}function At(t,e,a){if(t.tag===3)nv(t,t,a);else for(;e!==null;){if(e.tag===3){nv(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(gr===null||!gr.has(n))){t=An(a,t),a=$F(2),n=Ir(e,a,2),n!==null&&(ey(a,n,e,t),hc(n,2),uo(n));break}}e=e.return}}function Dp(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new mC;var o=new Set;n.set(e,o)}else o=n.get(e),o===void 0&&(o=new Set,n.set(e,o));o.has(a)||(f0=!0,o.add(a),t=yC.bind(null,t,e,a),e.then(t,t))}function yC(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Pt===t&&(vt&a)===a&&(Jt===4||Jt===3&&(vt&62914560)===vt&&300>so()-h0?(Wt&2)===0&&yi(t,0):d0|=a,Fi===vt&&(Fi=0)),uo(t)}function Uy(t,e){e===0&&(e=Bv()),t=Sr(t,e),t!==null&&(hc(t,e),uo(t))}function SC(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),Uy(t,a)}function _C(t,e){var a=0;switch(t.tag){case 13:var n=t.stateNode,o=t.memoizedState;o!==null&&(a=o.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(Ce(314))}n!==null&&n.delete(e),Uy(t,a)}function MC(t,e){return Lm(t,e)}var Sf=null,Zs=null,Sm=!1,_f=!1,Lp=!1,os=0;function uo(t){t!==Zs&&t.next===null&&(Zs===null?Sf=Zs=t:Zs=Zs.next=t),_f=!0,Sm||(Sm=!0,CC(bC))}function Fc(t,e){if(!Lp&&_f){Lp=!0;do for(var a=!1,n=Sf;n!==null;){if(!e)if(t!==0){var o=n.pendingLanes;if(o===0)var r=0;else{var s=n.suspendedLanes,i=n.pingedLanes;r=(1<<31-sn(42|t)+1)-1,r&=o&~(s&~i),r=r&201326677?r&201326677|1:r?r|2:0}r!==0&&(a=!0,ov(n,r))}else r=vt,r=Rf(n,n===Pt?r:0),(r&3)===0||dc(n,r)||(a=!0,ov(n,r));n=n.next}while(a);Lp=!1}}function bC(){_f=Sm=!1;var t=0;os!==0&&(DC()&&(t=os),os=0);for(var e=so(),a=null,n=Sf;n!==null;){var o=n.next,r=ky(n,e);r===0?(n.next=null,a===null?Sf=o:a.next=o,o===null&&(Zs=a)):(a=n,(t!==0||(r&3)!==0)&&(_f=!0)),n=o}Fc(t,!1)}function ky(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,o=t.expirationTimes,r=t.pendingLanes&-62914561;0<r;){var s=31-sn(r),i=1<<s,l=o[s];l===-1?((i&a)===0||(i&n)!==0)&&(o[s]=JM(i,e)):l<=e&&(t.expiredLanes|=i),r&=~i}if(e=Pt,a=vt,a=Rf(t,t===e?a:0),n=t.callbackNode,a===0||t===e&&Lt===2||t.cancelPendingCommit!==null)return n!==null&&n!==null&&up(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||dc(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&up(n),Nv(a)){case 2:case 8:a=Dv;break;case 32:a=rf;break;case 268435456:a=Lv;break;default:a=rf}return n=Ny.bind(null,t),a=Lm(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&up(n),t.callbackPriority=2,t.callbackNode=null,2}function Ny(t,e){var a=t.callbackNode;if(hi()&&t.callbackNode!==a)return null;var n=vt;return n=Rf(t,t===Pt?n:0),n===0?null:(wy(t,n,e),ky(t,so()),t.callbackNode!=null&&t.callbackNode===a?Ny.bind(null,t):null)}function ov(t,e){if(hi())return null;wy(t,e,!0)}function CC(t){PC(function(){(Wt&6)!==0?Lm(Rv,t):t()})}function m0(){return os===0&&(os=Pv()),os}function rv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:qu(""+t)}function sv(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function TC(t,e,a,n,o){if(e==="submit"&&a&&a.stateNode===o){var r=rv((o[Ja]||null).action),s=n.submitter;s&&(e=(e=s[Ja]||null)?rv(e.formAction):s.getAttribute("formAction"),e!==null&&(r=e,s=null));var i=new Df("action","action",null,n,o);t.push({event:i,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(os!==0){var l=s?sv(o,s):new FormData(o);om(a,{pending:!0,data:l,method:o.method,action:r},null,l)}}else typeof r=="function"&&(i.preventDefault(),l=s?sv(o,s):new FormData(o),om(a,{pending:!0,data:l,method:o.method,action:r},r,l))},currentTarget:o}]})}}for(Ou=0;Ou<Tg.length;Ou++)zu=Tg[Ou],iv=zu.toLowerCase(),lv=zu[0].toUpperCase()+zu.slice(1),qn(iv,"on"+lv);var zu,iv,lv,Ou;qn(rF,"onAnimationEnd");qn(sF,"onAnimationIteration");qn(iF,"onAnimationStart");qn("dblclick","onDoubleClick");qn("focusin","onFocus");qn("focusout","onBlur");qn(Xb,"onTransitionRun");qn(Yb,"onTransitionStart");qn(Zb,"onTransitionCancel");qn(lF,"onTransitionEnd");mi("onMouseEnter",["mouseout","mouseover"]);mi("onMouseLeave",["mouseout","mouseover"]);mi("onPointerEnter",["pointerout","pointerover"]);mi("onPointerLeave",["pointerout","pointerover"]);us("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));us("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));us("onBeforeInput",["compositionend","keypress","textInput","paste"]);us("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));us("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));us("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),AC=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oc));function Oy(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],o=n.event;n=n.listeners;e:{var r=void 0;if(e)for(var s=n.length-1;0<=s;s--){var i=n[s],l=i.instance,c=i.currentTarget;if(i=i.listener,l!==r&&o.isPropagationStopped())break e;r=i,o.currentTarget=c;try{r(o)}catch(u){If(u)}o.currentTarget=null,r=l}else for(s=0;s<n.length;s++){if(i=n[s],l=i.instance,c=i.currentTarget,i=i.listener,l!==r&&o.isPropagationStopped())break e;r=i,o.currentTarget=c;try{r(o)}catch(u){If(u)}o.currentTarget=null,r=l}}}}function gt(t,e){var a=e[qp];a===void 0&&(a=e[qp]=new Set);var n=t+"__bubble";a.has(n)||(zy(e,t,2,!1),a.add(n))}function Pp(t,e,a){var n=0;e&&(n|=4),zy(a,t,n,e)}var Hu="_reactListening"+Math.random().toString(36).slice(2);function I0(t){if(!t[Hu]){t[Hu]=!0,zv.forEach(function(a){a!=="selectionchange"&&(AC.has(a)||Pp(a,!1,t),Pp(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Hu]||(e[Hu]=!0,Pp("selectionchange",!1,e))}}function zy(t,e,a,n){switch(jy(e)){case 2:var o=eT;break;case 8:o=tT;break;default:o=F0}a=o.bind(null,e,a,t),o=void 0,!Kp||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(o=!0),n?o!==void 0?t.addEventListener(e,a,{capture:!0,passive:o}):t.addEventListener(e,a,!0):o!==void 0?t.addEventListener(e,a,{passive:o}):t.addEventListener(e,a,!1)}function Bp(t,e,a,n,o){var r=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var i=n.stateNode.containerInfo;if(i===o||i.nodeType===8&&i.parentNode===o)break;if(s===4)for(s=n.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===o||l.nodeType===8&&l.parentNode===o))return;s=s.return}for(;i!==null;){if(s=Jr(i),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){n=r=s;continue e}i=i.parentNode}}n=n.return}Zv(function(){var c=r,u=Um(a),h=[];e:{var d=cF.get(t);if(d!==void 0){var p=Df,x=t;switch(t){case"keypress":if(Yu(a)===0)break e;case"keydown":case"keyup":p=_b;break;case"focusin":x="focus",p=mp;break;case"focusout":x="blur",p=mp;break;case"beforeblur":case"afterblur":p=mp;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Ig;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=fb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=Cb;break;case rF:case sF:case iF:p=pb;break;case lF:p=Ab;break;case"scroll":case"scrollend":p=cb;break;case"wheel":p=Eb;break;case"copy":case"cut":case"paste":p=Ib;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=gg;break;case"toggle":case"beforetoggle":p=Db}var M=(e&4)!==0,I=!M&&(t==="scroll"||t==="scrollend"),f=M?d!==null?d+"Capture":null:d;M=[];for(var v=c,g;v!==null;){var F=v;if(g=F.stateNode,F=F.tag,F!==5&&F!==26&&F!==27||g===null||f===null||(F=jl(v,f),F!=null&&M.push(rc(v,F,g))),I)break;v=v.return}0<M.length&&(d=new p(d,x,null,a,u),h.push({event:d,listeners:M}))}}if((e&7)===0){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&a!==Zp&&(x=a.relatedTarget||a.fromElement)&&(Jr(x)||x[Mi]))break e;if((p||d)&&(d=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,p?(x=a.relatedTarget||a.toElement,p=c,x=x?Jr(x):null,x!==null&&(I=_i(x),M=x.tag,x!==I||M!==5&&M!==27&&M!==6)&&(x=null)):(p=null,x=c),p!==x)){if(M=Ig,F="onMouseLeave",f="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(M=gg,F="onPointerLeave",f="onPointerEnter",v="pointer"),I=p==null?d:Ll(p),g=x==null?d:Ll(x),d=new M(F,v+"leave",p,a,u),d.target=I,d.relatedTarget=g,F=null,Jr(u)===c&&(M=new M(f,v+"enter",x,a,u),M.target=g,M.relatedTarget=I,F=M),I=F,p&&x)t:{for(M=p,f=x,v=0,g=M;g;g=qs(g))v++;for(g=0,F=f;F;F=qs(F))g++;for(;0<v-g;)M=qs(M),v--;for(;0<g-v;)f=qs(f),g--;for(;v--;){if(M===f||f!==null&&M===f.alternate)break t;M=qs(M),f=qs(f)}M=null}else M=null;p!==null&&cv(h,d,p,M,!1),x!==null&&I!==null&&cv(h,I,x,M,!0)}}e:{if(d=c?Ll(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var C=Sg;else if(yg(d))if(eF)C=Vb;else{C=zb;var w=Ob}else p=d.nodeName,!p||p.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?c&&Bm(c.elementType)&&(C=Sg):C=Hb;if(C&&(C=C(t,c))){$v(h,C,a,u);break e}w&&w(t,d,c),t==="focusout"&&c&&d.type==="number"&&c.memoizedProps.value!=null&&Yp(d,"number",d.value)}switch(w=c?Ll(c):window,t){case"focusin":(yg(w)||w.contentEditable==="true")&&($s=w,Qp=c,kl=null);break;case"focusout":kl=Qp=$s=null;break;case"mousedown":Jp=!0;break;case"contextmenu":case"mouseup":case"dragend":Jp=!1,Cg(h,a,u);break;case"selectionchange":if(qb)break;case"keydown":case"keyup":Cg(h,a,u)}var R;if(Om)e:{switch(t){case"compositionstart":var B="onCompositionStart";break e;case"compositionend":B="onCompositionEnd";break e;case"compositionupdate":B="onCompositionUpdate";break e}B=void 0}else js?Jv(t,a)&&(B="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(B="onCompositionStart");B&&(Qv&&a.locale!=="ko"&&(js||B!=="onCompositionStart"?B==="onCompositionEnd"&&js&&(R=Kv()):(hr=u,km="value"in hr?hr.value:hr.textContent,js=!0)),w=Mf(c,B),0<w.length&&(B=new xg(B,t,null,a,u),h.push({event:B,listeners:w}),R?B.data=R:(R=jv(a),R!==null&&(B.data=R)))),(R=Pb?Bb(t,a):Ub(t,a))&&(B=Mf(c,"onBeforeInput"),0<B.length&&(w=new xg("onBeforeInput","beforeinput",null,a,u),h.push({event:w,listeners:B}),w.data=R)),TC(h,t,c,a,u)}Oy(h,e)})}function rc(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Mf(t,e){for(var a=e+"Capture",n=[];t!==null;){var o=t,r=o.stateNode;o=o.tag,o!==5&&o!==26&&o!==27||r===null||(o=jl(t,a),o!=null&&n.unshift(rc(t,o,r)),o=jl(t,e),o!=null&&n.push(rc(t,o,r))),t=t.return}return n}function qs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function cv(t,e,a,n,o){for(var r=e._reactName,s=[];a!==null&&a!==n;){var i=a,l=i.alternate,c=i.stateNode;if(i=i.tag,l!==null&&l===n)break;i!==5&&i!==26&&i!==27||c===null||(l=c,o?(c=jl(a,r),c!=null&&s.unshift(rc(a,c,l))):o||(c=jl(a,r),c!=null&&s.push(rc(a,c,l)))),a=a.return}s.length!==0&&t.push({event:e,listeners:s})}var wC=/\r\n?/g,EC=/\u0000|\uFFFD/g;function uv(t){return(typeof t=="string"?t:""+t).replace(wC,`
`).replace(EC,"")}function Hy(t,e){return e=uv(e),uv(t)===e}function Gf(){}function Mt(t,e,a,n,o,r){switch(a){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||Ii(t,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&Ii(t,""+n);break;case"className":wu(t,"class",n);break;case"tabIndex":wu(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":wu(t,a,n);break;case"style":Yv(t,n,r);break;case"data":if(e!=="object"){wu(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=qu(""+n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(e!=="input"&&Mt(t,e,"name",o.name,o,null),Mt(t,e,"formEncType",o.formEncType,o,null),Mt(t,e,"formMethod",o.formMethod,o,null),Mt(t,e,"formTarget",o.formTarget,o,null)):(Mt(t,e,"encType",o.encType,o,null),Mt(t,e,"method",o.method,o,null),Mt(t,e,"target",o.target,o,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=qu(""+n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=Gf);break;case"onScroll":n!=null&&gt("scroll",t);break;case"onScrollEnd":n!=null&&gt("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Ce(61));if(a=n.__html,a!=null){if(o.children!=null)throw Error(Ce(60));t.innerHTML=a}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=qu(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""+n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":gt("beforetoggle",t),gt("toggle",t),Wu(t,"popover",n);break;case"xlinkActuate":bo(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":bo(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":bo(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":bo(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":bo(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":bo(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":bo(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":bo(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":bo(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Wu(t,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=ib.get(a)||a,Wu(t,a,n))}}function _m(t,e,a,n,o,r){switch(a){case"style":Yv(t,n,r);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Ce(61));if(a=n.__html,a!=null){if(o.children!=null)throw Error(Ce(60));t.innerHTML=a}}break;case"children":typeof n=="string"?Ii(t,n):(typeof n=="number"||typeof n=="bigint")&&Ii(t,""+n);break;case"onScroll":n!=null&&gt("scroll",t);break;case"onScrollEnd":n!=null&&gt("scrollend",t);break;case"onClick":n!=null&&(t.onclick=Gf);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Hv.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(o=a.endsWith("Capture"),e=a.slice(2,o?a.length-7:void 0),r=t[Ja]||null,r=r!=null?r[a]:null,typeof r=="function"&&t.removeEventListener(e,r,o),typeof n=="function")){typeof r!="function"&&r!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,n,o);break e}a in t?t[a]=n:n===!0?t.setAttribute(a,""):Wu(t,a,n)}}}function Aa(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":gt("error",t),gt("load",t);var n=!1,o=!1,r;for(r in a)if(a.hasOwnProperty(r)){var s=a[r];if(s!=null)switch(r){case"src":n=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Ce(137,e));default:Mt(t,e,r,s,a,null)}}o&&Mt(t,e,"srcSet",a.srcSet,a,null),n&&Mt(t,e,"src",a.src,a,null);return;case"input":gt("invalid",t);var i=r=s=o=null,l=null,c=null;for(n in a)if(a.hasOwnProperty(n)){var u=a[n];if(u!=null)switch(n){case"name":o=u;break;case"type":s=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":r=u;break;case"defaultValue":i=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(Ce(137,e));break;default:Mt(t,e,n,u,a,null)}}Wv(t,r,i,l,c,s,o,!1),sf(t);return;case"select":gt("invalid",t),n=s=r=null;for(o in a)if(a.hasOwnProperty(o)&&(i=a[o],i!=null))switch(o){case"value":r=i;break;case"defaultValue":s=i;break;case"multiple":n=i;default:Mt(t,e,o,i,a,null)}e=r,a=s,t.multiple=!!n,e!=null?ii(t,!!n,e,!1):a!=null&&ii(t,!!n,a,!0);return;case"textarea":gt("invalid",t),r=o=n=null;for(s in a)if(a.hasOwnProperty(s)&&(i=a[s],i!=null))switch(s){case"value":n=i;break;case"defaultValue":o=i;break;case"children":r=i;break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(Ce(91));break;default:Mt(t,e,s,i,a,null)}Xv(t,n,o,r),sf(t);return;case"option":for(l in a)if(a.hasOwnProperty(l)&&(n=a[l],n!=null))switch(l){case"selected":t.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Mt(t,e,l,n,a,null)}return;case"dialog":gt("cancel",t),gt("close",t);break;case"iframe":case"object":gt("load",t);break;case"video":case"audio":for(n=0;n<oc.length;n++)gt(oc[n],t);break;case"image":gt("error",t),gt("load",t);break;case"details":gt("toggle",t);break;case"embed":case"source":case"link":gt("error",t),gt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(Ce(137,e));default:Mt(t,e,c,n,a,null)}return;default:if(Bm(e)){for(u in a)a.hasOwnProperty(u)&&(n=a[u],n!==void 0&&_m(t,e,u,n,a,void 0));return}}for(i in a)a.hasOwnProperty(i)&&(n=a[i],n!=null&&Mt(t,e,i,n,a,null))}function RC(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,r=null,s=null,i=null,l=null,c=null,u=null;for(p in a){var h=a[p];if(a.hasOwnProperty(p)&&h!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=h;default:n.hasOwnProperty(p)||Mt(t,e,p,null,n,h)}}for(var d in n){var p=n[d];if(h=a[d],n.hasOwnProperty(d)&&(p!=null||h!=null))switch(d){case"type":r=p;break;case"name":o=p;break;case"checked":c=p;break;case"defaultChecked":u=p;break;case"value":s=p;break;case"defaultValue":i=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(Ce(137,e));break;default:p!==h&&Mt(t,e,d,p,n,h)}}Xp(t,s,i,l,c,u,r,o);return;case"select":p=s=i=d=null;for(r in a)if(l=a[r],a.hasOwnProperty(r)&&l!=null)switch(r){case"value":break;case"multiple":p=l;default:n.hasOwnProperty(r)||Mt(t,e,r,null,n,l)}for(o in n)if(r=n[o],l=a[o],n.hasOwnProperty(o)&&(r!=null||l!=null))switch(o){case"value":d=r;break;case"defaultValue":i=r;break;case"multiple":s=r;default:r!==l&&Mt(t,e,o,r,n,l)}e=i,a=s,n=p,d!=null?ii(t,!!a,d,!1):!!n!=!!a&&(e!=null?ii(t,!!a,e,!0):ii(t,!!a,a?[]:"",!1));return;case"textarea":p=d=null;for(i in a)if(o=a[i],a.hasOwnProperty(i)&&o!=null&&!n.hasOwnProperty(i))switch(i){case"value":break;case"children":break;default:Mt(t,e,i,null,n,o)}for(s in n)if(o=n[s],r=a[s],n.hasOwnProperty(s)&&(o!=null||r!=null))switch(s){case"value":d=o;break;case"defaultValue":p=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(Ce(91));break;default:o!==r&&Mt(t,e,s,o,n,r)}qv(t,d,p);return;case"option":for(var x in a)if(d=a[x],a.hasOwnProperty(x)&&d!=null&&!n.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:Mt(t,e,x,null,n,d)}for(l in n)if(d=n[l],p=a[l],n.hasOwnProperty(l)&&d!==p&&(d!=null||p!=null))switch(l){case"selected":t.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:Mt(t,e,l,d,n,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in a)d=a[M],a.hasOwnProperty(M)&&d!=null&&!n.hasOwnProperty(M)&&Mt(t,e,M,null,n,d);for(c in n)if(d=n[c],p=a[c],n.hasOwnProperty(c)&&d!==p&&(d!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(Ce(137,e));break;default:Mt(t,e,c,d,n,p)}return;default:if(Bm(e)){for(var I in a)d=a[I],a.hasOwnProperty(I)&&d!==void 0&&!n.hasOwnProperty(I)&&_m(t,e,I,void 0,n,d);for(u in n)d=n[u],p=a[u],!n.hasOwnProperty(u)||d===p||d===void 0&&p===void 0||_m(t,e,u,d,n,p);return}}for(var f in a)d=a[f],a.hasOwnProperty(f)&&d!=null&&!n.hasOwnProperty(f)&&Mt(t,e,f,null,n,d);for(h in n)d=n[h],p=a[h],!n.hasOwnProperty(h)||d===p||d==null&&p==null||Mt(t,e,h,d,n,p)}var Mm=null,bm=null;function bf(t){return t.nodeType===9?t:t.ownerDocument}function fv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Vy(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Cm(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Up=null;function DC(){var t=window.event;return t&&t.type==="popstate"?t===Up?!1:(Up=t,!0):(Up=null,!1)}var Gy=typeof setTimeout=="function"?setTimeout:void 0,LC=typeof clearTimeout=="function"?clearTimeout:void 0,dv=typeof Promise=="function"?Promise:void 0,PC=typeof queueMicrotask=="function"?queueMicrotask:typeof dv<"u"?function(t){return dv.resolve(null).then(t).catch(BC)}:Gy;function BC(t){setTimeout(function(){throw t})}function kp(t,e){var a=e,n=0;do{var o=a.nextSibling;if(t.removeChild(a),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(n===0){t.removeChild(o),uc(e);return}n--}else a!=="$"&&a!=="$?"&&a!=="$!"||n++;a=o}while(a);uc(e)}function Tm(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Tm(a),Pm(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function UC(t,e,a,n){for(;t.nodeType===1;){var o=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[Jl])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(r=t.getAttribute("rel"),r==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(r!==o.rel||t.getAttribute("href")!==(o.href==null?null:o.href)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||t.getAttribute("title")!==(o.title==null?null:o.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(r=t.getAttribute("src"),(r!==(o.src==null?null:o.src)||t.getAttribute("type")!==(o.type==null?null:o.type)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&r&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var r=o.name==null?null:""+o.name;if(o.type==="hidden"&&t.getAttribute("name")===r)return t}else return t;if(t=Wn(t.nextSibling),t===null)break}return null}function kC(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Wn(t.nextSibling),t===null))return null;return t}function Wn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="F!"||e==="F")break;if(e==="/$")return null}}return t}function hv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(e===0)return t;e--}else a==="/$"&&e++}t=t.previousSibling}return null}function Wy(t,e,a){switch(e=bf(a),t){case"html":if(t=e.documentElement,!t)throw Error(Ce(452));return t;case"head":if(t=e.head,!t)throw Error(Ce(453));return t;case"body":if(t=e.body,!t)throw Error(Ce(454));return t;default:throw Error(Ce(451))}}var Dn=new Map,pv=new Set;function Cf(t){return typeof t.getRootNode=="function"?t.getRootNode():t.ownerDocument}var Vo=Bt.d;Bt.d={f:NC,r:OC,D:zC,C:HC,L:VC,m:GC,X:qC,S:WC,M:XC};function NC(){var t=Vo.f(),e=Hf();return t||e}function OC(t){var e=bi(t);e!==null&&e.tag===5&&e.type==="form"?WF(e):Vo.r(t)}var Ti=typeof document>"u"?null:document;function qy(t,e,a){var n=Ti;if(n&&typeof e=="string"&&e){var o=Tn(e);o='link[rel="'+t+'"][href="'+o+'"]',typeof a=="string"&&(o+='[crossorigin="'+a+'"]'),pv.has(o)||(pv.add(o),t={rel:t,crossOrigin:a,href:e},n.querySelector(o)===null&&(e=n.createElement("link"),Aa(e,"link",t),xa(e),n.head.appendChild(e)))}}function zC(t){Vo.D(t),qy("dns-prefetch",t,null)}function HC(t,e){Vo.C(t,e),qy("preconnect",t,e)}function VC(t,e,a){Vo.L(t,e,a);var n=Ti;if(n&&t&&e){var o='link[rel="preload"][as="'+Tn(e)+'"]';e==="image"&&a&&a.imageSrcSet?(o+='[imagesrcset="'+Tn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(o+='[imagesizes="'+Tn(a.imageSizes)+'"]')):o+='[href="'+Tn(t)+'"]';var r=o;switch(e){case"style":r=Si(t);break;case"script":r=Ai(t)}Dn.has(r)||(t=Ut({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Dn.set(r,t),n.querySelector(o)!==null||e==="style"&&n.querySelector(yc(r))||e==="script"&&n.querySelector(Sc(r))||(e=n.createElement("link"),Aa(e,"link",t),xa(e),n.head.appendChild(e)))}}function GC(t,e){Vo.m(t,e);var a=Ti;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",o='link[rel="modulepreload"][as="'+Tn(n)+'"][href="'+Tn(t)+'"]',r=o;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Ai(t)}if(!Dn.has(r)&&(t=Ut({rel:"modulepreload",href:t},e),Dn.set(r,t),a.querySelector(o)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Sc(r)))return}n=a.createElement("link"),Aa(n,"link",t),xa(n),a.head.appendChild(n)}}}function WC(t,e,a){Vo.S(t,e,a);var n=Ti;if(n&&t){var o=si(n).hoistableStyles,r=Si(t);e=e||"default";var s=o.get(r);if(!s){var i={loading:0,preload:null};if(s=n.querySelector(yc(r)))i.loading=5;else{t=Ut({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Dn.get(r))&&x0(t,a);var l=s=n.createElement("link");xa(l),Aa(l,"link",t),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){i.loading|=1}),l.addEventListener("error",function(){i.loading|=2}),i.loading|=4,$u(s,e,n)}s={type:"stylesheet",instance:s,count:1,state:i},o.set(r,s)}}}function qC(t,e){Vo.X(t,e);var a=Ti;if(a&&t){var n=si(a).hoistableScripts,o=Ai(t),r=n.get(o);r||(r=a.querySelector(Sc(o)),r||(t=Ut({src:t,async:!0},e),(e=Dn.get(o))&&g0(t,e),r=a.createElement("script"),xa(r),Aa(r,"link",t),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(o,r))}}function XC(t,e){Vo.M(t,e);var a=Ti;if(a&&t){var n=si(a).hoistableScripts,o=Ai(t),r=n.get(o);r||(r=a.querySelector(Sc(o)),r||(t=Ut({src:t,async:!0,type:"module"},e),(e=Dn.get(o))&&g0(t,e),r=a.createElement("script"),xa(r),Aa(r,"link",t),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(o,r))}}function mv(t,e,a,n){var o=(o=pr.current)?Cf(o):null;if(!o)throw Error(Ce(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=Si(a.href),a=si(o).hoistableStyles,n=a.get(e),n||(n={type:"style",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Si(a.href);var r=si(o).hoistableStyles,s=r.get(t);if(s||(o=o.ownerDocument||o,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(t,s),(r=o.querySelector(yc(t)))&&!r._p&&(s.instance=r,s.state.loading=5),Dn.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Dn.set(t,a),r||YC(o,t,a,s.state))),e&&n===null)throw Error(Ce(528,""));return s}if(e&&n!==null)throw Error(Ce(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Ai(a),a=si(o).hoistableScripts,n=a.get(e),n||(n={type:"script",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(Ce(444,t))}}function Si(t){return'href="'+Tn(t)+'"'}function yc(t){return'link[rel="stylesheet"]['+t+"]"}function Xy(t){return Ut({},t,{"data-precedence":t.precedence,precedence:null})}function YC(t,e,a,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),Aa(e,"link",a),xa(e),t.head.appendChild(e))}function Ai(t){return'[src="'+Tn(t)+'"]'}function Sc(t){return"script[async]"+t}function Iv(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+Tn(a.href)+'"]');if(n)return e.instance=n,xa(n),n;var o=Ut({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),xa(n),Aa(n,"style",o),$u(n,a.precedence,t),e.instance=n;case"stylesheet":o=Si(a.href);var r=t.querySelector(yc(o));if(r)return e.state.loading|=4,e.instance=r,xa(r),r;n=Xy(a),(o=Dn.get(o))&&x0(n,o),r=(t.ownerDocument||t).createElement("link"),xa(r);var s=r;return s._p=new Promise(function(i,l){s.onload=i,s.onerror=l}),Aa(r,"link",n),e.state.loading|=4,$u(r,a.precedence,t),e.instance=r;case"script":return r=Ai(a.src),(o=t.querySelector(Sc(r)))?(e.instance=o,xa(o),o):(n=a,(o=Dn.get(r))&&(n=Ut({},a),g0(n,o)),t=t.ownerDocument||t,o=t.createElement("script"),xa(o),Aa(o,"link",n),t.head.appendChild(o),e.instance=o);case"void":return null;default:throw Error(Ce(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,$u(n,a.precedence,t));return e.instance}function $u(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=n.length?n[n.length-1]:null,r=o,s=0;s<n.length;s++){var i=n[s];if(i.dataset.precedence===e)r=i;else if(r!==o)break}r?r.parentNode.insertBefore(t,r.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function x0(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function g0(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var ef=null;function xv(t,e,a){if(ef===null){var n=new Map,o=ef=new Map;o.set(a,n)}else o=ef,n=o.get(a),n||(n=new Map,o.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),o=0;o<a.length;o++){var r=a[o];if(!(r[Jl]||r[Pa]||t==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var s=r.getAttribute(e)||"";s=t+s;var i=n.get(s);i?i.push(r):n.set(s,[r])}}return n}function gv(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function ZC(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Yy(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}var sc=null;function KC(){}function QC(t,e,a){if(sc===null)throw Error(Ce(475));var n=sc;if(e.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(e.state.loading&4)===0){if(e.instance===null){var o=Si(a.href),r=t.querySelector(yc(o));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(n.count++,n=Tf.bind(n),t.then(n,n)),e.state.loading|=4,e.instance=r,xa(r);return}r=t.ownerDocument||t,a=Xy(a),(o=Dn.get(o))&&x0(a,o),r=r.createElement("link"),xa(r);var s=r;s._p=new Promise(function(i,l){s.onload=i,s.onerror=l}),Aa(r,"link",a),e.instance=r}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(e,t),(t=e.state.preload)&&(e.state.loading&3)===0&&(n.count++,e=Tf.bind(n),t.addEventListener("load",e),t.addEventListener("error",e))}}function JC(){if(sc===null)throw Error(Ce(475));var t=sc;return t.stylesheets&&t.count===0&&Am(t,t.stylesheets),0<t.count?function(e){var a=setTimeout(function(){if(t.stylesheets&&Am(t,t.stylesheets),t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}},6e4);return t.unsuspend=e,function(){t.unsuspend=null,clearTimeout(a)}}:null}function Tf(){if(this.count--,this.count===0){if(this.stylesheets)Am(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Af=null;function Am(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Af=new Map,e.forEach(jC,t),Af=null,Tf.call(t))}function jC(t,e){if(!(e.state.loading&4)){var a=Af.get(t);if(a)var n=a.get(null);else{a=new Map,Af.set(t,a);for(var o=t.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<o.length;r++){var s=o[r];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),n=s)}n&&a.set(null,n)}o=e.instance,s=o.getAttribute("data-precedence"),r=a.get(s)||n,r===n&&a.set(null,o),a.set(s,o),this.count++,n=Tf.bind(this),o.addEventListener("load",n),o.addEventListener("error",n),r?r.parentNode.insertBefore(o,r.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(o,t.firstChild)),e.state.loading|=4}}var ic={$$typeof:Do,Provider:null,Consumer:null,_currentValue:$r,_currentValue2:$r,_threadCount:0};function $C(t,e,a,n,o,r,s,i){this.tag=1,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.finishedLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fp(0),this.hiddenUpdates=fp(null),this.identifierPrefix=n,this.onUncaughtError=o,this.onCaughtError=r,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=i,this.incompleteTransitions=new Map}function Zy(t,e,a,n,o,r,s,i,l,c,u,h){return t=new $C(t,e,a,s,i,l,c,h),e=1,r===!0&&(e|=24),r=wn(3,null,null,e),t.current=r,r.stateNode=t,e=Xm(),e.refCount++,t.pooledCache=e,e.refCount++,r.memoizedState={element:n,isDehydrated:a,cache:e},i0(r),t}function Ky(t){return t?(t=ai,t):ai}function Qy(t,e,a,n,o,r){o=Ky(o),n.context===null?n.context=o:n.pendingContext=o,n=mr(e),n.payload={element:a},r=r===void 0?null:r,r!==null&&(n.callback=r),a=Ir(t,n,e),a!==null&&(Ga(a,t,e),Gl(a,t,e))}function vv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function v0(t,e){vv(t,e),(t=t.alternate)&&vv(t,e)}function Jy(t){if(t.tag===13){var e=Sr(t,67108864);e!==null&&Ga(e,t,67108864),v0(t,67108864)}}var wf=!0;function eT(t,e,a,n){var o=lt.T;lt.T=null;var r=Bt.p;try{Bt.p=2,F0(t,e,a,n)}finally{Bt.p=r,lt.T=o}}function tT(t,e,a,n){var o=lt.T;lt.T=null;var r=Bt.p;try{Bt.p=8,F0(t,e,a,n)}finally{Bt.p=r,lt.T=o}}function F0(t,e,a,n){if(wf){var o=wm(n);if(o===null)Bp(t,e,n,Ef,a),Fv(t,n);else if(nT(o,t,e,a,n))n.stopPropagation();else if(Fv(t,n),e&4&&-1<aT.indexOf(t)){for(;o!==null;){var r=bi(o);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var s=Zr(r.pendingLanes);if(s!==0){var i=r;for(i.pendingLanes|=2,i.entangledLanes|=2;s;){var l=1<<31-sn(s);i.entanglements[1]|=l,s&=~l}uo(r),(Wt&6)===0&&(Ff=so()+500,Fc(0,!1))}}break;case 13:i=Sr(r,2),i!==null&&Ga(i,r,2),Hf(),v0(r,2)}if(r=wm(n),r===null&&Bp(t,e,n,Ef,a),r===o)break;o=r}o!==null&&n.stopPropagation()}else Bp(t,e,n,null,a)}}function wm(t){return t=Um(t),y0(t)}var Ef=null;function y0(t){if(Ef=null,t=Jr(t),t!==null){var e=_i(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=wv(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Ef=t,null}function jy(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(GM()){case Rv:return 2;case Dv:return 8;case rf:case WM:return 32;case Lv:return 268435456;default:return 32}default:return 32}}var Em=!1,vr=null,Fr=null,yr=null,lc=new Map,cc=new Map,fr=[],aT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Fv(t,e){switch(t){case"focusin":case"focusout":vr=null;break;case"dragenter":case"dragleave":Fr=null;break;case"mouseover":case"mouseout":yr=null;break;case"pointerover":case"pointerout":lc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":cc.delete(e.pointerId)}}function Al(t,e,a,n,o,r){return t===null||t.nativeEvent!==r?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:r,targetContainers:[o]},e!==null&&(e=bi(e),e!==null&&Jy(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,o!==null&&e.indexOf(o)===-1&&e.push(o),t)}function nT(t,e,a,n,o){switch(e){case"focusin":return vr=Al(vr,t,e,a,n,o),!0;case"dragenter":return Fr=Al(Fr,t,e,a,n,o),!0;case"mouseover":return yr=Al(yr,t,e,a,n,o),!0;case"pointerover":var r=o.pointerId;return lc.set(r,Al(lc.get(r)||null,t,e,a,n,o)),!0;case"gotpointercapture":return r=o.pointerId,cc.set(r,Al(cc.get(r)||null,t,e,a,n,o)),!0}return!1}function $y(t){var e=Jr(t.target);if(e!==null){var a=_i(e);if(a!==null){if(e=a.tag,e===13){if(e=wv(a),e!==null){t.blockedOn=e,$M(t.priority,function(){if(a.tag===13){var n=ln(),o=Sr(a,n);o!==null&&Ga(o,a,n),v0(a,n)}});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function tf(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=wm(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);Zp=n,a.target.dispatchEvent(n),Zp=null}else return e=bi(a),e!==null&&Jy(e),t.blockedOn=a,!1;e.shift()}return!0}function yv(t,e,a){tf(t)&&a.delete(e)}function oT(){Em=!1,vr!==null&&tf(vr)&&(vr=null),Fr!==null&&tf(Fr)&&(Fr=null),yr!==null&&tf(yr)&&(yr=null),lc.forEach(yv),cc.forEach(yv)}function Vu(t,e){t.blockedOn===e&&(t.blockedOn=null,Em||(Em=!0,ua.unstable_scheduleCallback(ua.unstable_NormalPriority,oT)))}var Gu=null;function Sv(t){Gu!==t&&(Gu=t,ua.unstable_scheduleCallback(ua.unstable_NormalPriority,function(){Gu===t&&(Gu=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],o=t[e+2];if(typeof n!="function"){if(y0(n||a)===null)continue;break}var r=bi(a);r!==null&&(t.splice(e,3),e-=3,om(r,{pending:!0,data:o,method:a.method,action:n},n,o))}}))}function uc(t){function e(l){return Vu(l,t)}vr!==null&&Vu(vr,t),Fr!==null&&Vu(Fr,t),yr!==null&&Vu(yr,t),lc.forEach(e),cc.forEach(e);for(var a=0;a<fr.length;a++){var n=fr[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<fr.length&&(a=fr[0],a.blockedOn===null);)$y(a),a.blockedOn===null&&fr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var o=a[n],r=a[n+1],s=o[Ja]||null;if(typeof r=="function")s||Sv(a);else if(s){var i=null;if(r&&r.hasAttribute("formAction")){if(o=r,s=r[Ja]||null)i=s.formAction;else if(y0(o)!==null)continue}else i=s.action;typeof i=="function"?a[n+1]=i:(a.splice(n,3),n-=3),Sv(a)}}}function S0(t){this._internalRoot=t}Wf.prototype.render=S0.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Ce(409));var a=e.current,n=ln();Qy(a,n,t,e,null,null)};Wf.prototype.unmount=S0.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;t.tag===0&&hi(),Qy(t.current,2,null,t,null,null),Hf(),e[Mi]=null}};function Wf(t){this._internalRoot=t}Wf.prototype.unstable_scheduleHydration=function(t){if(t){var e=Ov();t={blockedOn:null,target:t,priority:e};for(var a=0;a<fr.length&&e!==0&&e<fr[a].priority;a++);fr.splice(a,0,t),a===0&&$y(t)}};var _v=Mv.version;if(_v!=="19.0.0")throw Error(Ce(527,_v,"19.0.0"));Bt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Ce(188)):(t=Object.keys(t).join(","),Error(Ce(268,t)));return t=zM(e),t=t!==null?Ev(t):null,t=t===null?null:t.stateNode,t};var rT={bundleType:0,version:"19.0.0",rendererPackageName:"react-dom",currentDispatcherRef:lt,findFiberByHostInstance:Jr,reconcilerVersion:"19.0.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(wl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!wl.isDisabled&&wl.supportsFiber))try{fc=wl.inject(rT),rn=wl}catch{}var wl;qf.createRoot=function(t,e){if(!bv(t))throw Error(Ce(299));var a=!1,n="",o=QF,r=JF,s=jF,i=null;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(o=e.onUncaughtError),e.onCaughtError!==void 0&&(r=e.onCaughtError),e.onRecoverableError!==void 0&&(s=e.onRecoverableError),e.unstable_transitionCallbacks!==void 0&&(i=e.unstable_transitionCallbacks)),e=Zy(t,1,!1,null,null,a,n,o,r,s,i,null),t[Mi]=e.current,I0(t.nodeType===8?t.parentNode:t),new S0(e)};qf.hydrateRoot=function(t,e,a){if(!bv(t))throw Error(Ce(299));var n=!1,o="",r=QF,s=JF,i=jF,l=null,c=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(o=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(i=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(l=a.unstable_transitionCallbacks),a.formState!==void 0&&(c=a.formState)),e=Zy(t,1,!0,e,a??null,n,o,r,s,i,l,c),e.context=Ky(null),a=e.current,n=ln(),o=mr(n),o.callback=null,Ir(a,o,n),e.current.lanes=n,hc(e,n),uo(e),t[Mi]=e.current,I0(t),new Wf(e)};qf.version="19.0.0"});var nS=eo((oL,aS)=>{"use strict";function tS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(tS)}catch(t){console.error(t)}}tS(),aS.exports=eS()});var zs=Rt(vn());var tr=Rt(Ma()),Z_=["slices","rgb","scan","noise"],Mx="#%&@$?<>/\\=+*~^!",xu=[[20,50],[10,60],[15,55],[25,35],[30,40],[40,20],[10,60],[15,55],[25,35],[30,40],[20,50],[10,60],[15,55],[25,35],[30,40],[40,20],[20,50],[10,60],[15,55],[25,35],[30,40]],gu=(t,e,a)=>Math.min(a,Math.max(e,t)),bx=t=>{let e=gu(t,0,1)*(xu.length-1),a=Math.min(xu.length-2,Math.floor(e)),n=e-a,[o,r]=xu[a],[s,i]=xu[a+1];return[o+(s-o)*n,r+(i-r)*n]},Cx=(t,e)=>{let a=t/e%2;return a<1?1-a:a-1},Tx=(t,e)=>{let a=gu(t,0,100),n=gu(e,0,100);return a+n>=100?[0,100]:[a,n]},Ax=(t,e)=>{let a=Math.random,n=()=>a()<.5?-1:1;return{until:t+e*(1+Math.floor(a()*3)),aTop:a()*80,aHeight:5+a()*22,bTop:a()*85,bHeight:3+a()*14,ax:n()*(1.3+a()*1.5),bx:n()*(1.1+a()*1.2),ay:(a()-.5)*.5,by:(a()-.5)*.5,skew:n()*(.4+a()*.6),fresh:!0}},wx=t=>70*Math.sqrt(Math.max(.05,t)/.5),K_=({children:t,speed:e=.5,enableShadows:a=!0,enableOnHover:n=!1,offset:o=10,shadowColors:r=["#ff0000","#00ffff"],className:s="",mode:i="slices",intensity:l=.5,skew:c=0,flicker:u=!1,trigger:h="always",burstDuration:d=.6,color:p,fontSize:x,fontWeight:M})=>{let I=(0,zs.useRef)(null),f=(0,zs.useRef)([]),v={speed:e,offset:o,intensity:l,skew:c,flicker:u,enableShadows:a,shadowColors:r,burstDuration:d},g=(0,zs.useRef)(v);g.current=v;let F=Z_.includes(i)?i:"slices",C=h==="hover"||h==="click"?h:n?"hover":"always",w=F==="noise"&&typeof t=="string"?Array.from(t):null,R=w?w.length:0;(0,zs.useEffect)(()=>{let m=I.current;if(!m)return;let _=!!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,E=f.current.slice(0,R).filter(z=>!!z),X={},Z=new Map,oe=0,$=0,W=0,fe=!0,b=!1,Se=0,Te=0,De=0,Ne=null,Xe=1,Oe=[1,1,0,0],G=(z,J)=>{X[z]!==J&&(X[z]=J,m.style.setProperty(z,J))},ce=()=>{G("--glitch-a-top","0%"),G("--glitch-a-bottom","100%"),G("--glitch-b-top","0%"),G("--glitch-b-bottom","100%"),G("--glitch-a-x","0px"),G("--glitch-a-y","0px"),G("--glitch-b-x","0px"),G("--glitch-b-y","0px"),G("--glitch-a-shadow","none"),G("--glitch-b-shadow","none"),G("--glitch-skew","0deg"),G("--glitch-alpha","1"),G("--glitch-split","0"),Z.forEach((z,J)=>E[J].removeAttribute("data-glyph")),Z.clear(),Ne=null},se=z=>!_&&fe&&(C==="always"||C==="hover"&&b||z<Te),Ue=(z,J,ie,Fe)=>{let ye=E[z];!ye||ye.textContent===" "||(ye.setAttribute("data-glyph",Mx[Math.floor(Math.random()*Mx.length)]),ye.style.setProperty("--glitch-glyph",Fe.enableShadows?Fe.shadowColors[z%2]:"currentColor"),Z.set(z,J+ie*(1+Math.floor(Math.random()*3))))},Pe=(z,J,ie)=>{let Fe=wx(J.speed);if(Ne&&z>=Ne.until&&(Ne=null),!Ne&&Math.random()<ie*ie*.35&&(Ne=Ax(z,Fe)),Oe=[.6+Math.random()*.8,.6+Math.random()*.8,Math.random()*2-1,Math.random()*2-1],Xe=J.flicker&&Math.random()<.04+.16*ie?.45+Math.random()*.35:1,E.length){Z.forEach((We,we)=>{z<We||(E[we].removeAttribute("data-glyph"),Z.delete(we))});let ye=.01+.16*ie*ie;if(E.forEach((We,we)=>{Math.random()<(Z.has(we)?.35:ye)&&Ue(we,z,Fe,J)}),Ne?.fresh){let We=Math.floor(Math.random()*E.length),we=2+Math.floor(Math.random()*3);for(let T=0;T<we;T++)Ue((We+T)%E.length,z,Fe,J)}}Ne&&(Ne.fresh=!1),De=z+Fe*(.7+Math.random()*.6)},ze=z=>{if(oe=0,!se(z)){ce(),$=0;return}let J=g.current,ie=$?Math.min(.1,(z-$)/1e3):0;$=z,W+=ie;let ye=z<Te?1-(z-Se)/Math.max(1,Te-Se)*.55:0,We=Math.max(gu(J.intensity,0,1),ye);z>=De&&Pe(z,J,We);let we=Ne&&z<Ne.until?Ne:null,T=.4+1.2*We,S=Math.max(0,J.offset),P=Math.max(.05,J.speed),q=[0,100],ae=[0,100],ne=0,ke=0,j=0,Re=0,Ve=0;if(F==="slices")q=bx(Cx(W,3*P)),ae=bx(Cx(W,2*P)),ne=S*T,j=-S*T,we&&(q=[we.aTop,100-we.aTop-we.aHeight],ae=[we.bTop,100-we.bTop-we.bHeight],ne=S*T*we.ax,j=S*T*we.bx,ke=S*we.ay,Re=S*we.by);else if(F==="rgb"){let V=S*(.22+.45*We);ne=V*Oe[0],j=-V*Oe[1],ke=S*.06*Oe[2],Re=S*.06*Oe[3],we&&(ne=S*T*Math.abs(we.ax),j=-S*T*Math.abs(we.bx),ke=S*we.ay,Re=S*we.by),Ve=J.enableShadows?.9:.4}else if(F==="scan"){let V=2.4*P,le=V*(1+(1-We)*1.2),ee=W%le,Y=9+9*We;if(ee<V){let Ae=Math.floor(W/le)%2?-1:1,L=-Y+ee/V*(100+2*Y),he=L-Y*1.5,ve=Y*.35;q=[L-Y/2,100-(L+Y/2)],ae=[he-ve/2,100-(he+ve/2)],ne=S*T*1.5*Ae*(.75+.25*Math.sin(W*23)),j=-ne*.5}we&&(ae=[we.bTop,100-we.bTop-we.bHeight],j=S*T*we.bx*1.4)}q=Tx(q[0],q[1]),ae=Tx(ae[0],ae[1]);let Me=J.enableShadows&&F!=="rgb";G("--glitch-a-top",`${q[0].toFixed(2)}%`),G("--glitch-a-bottom",`${q[1].toFixed(2)}%`),G("--glitch-b-top",`${ae[0].toFixed(2)}%`),G("--glitch-b-bottom",`${ae[1].toFixed(2)}%`),G("--glitch-a-x",`${ne.toFixed(2)}px`),G("--glitch-a-y",`${ke.toFixed(2)}px`),G("--glitch-b-x",`${j.toFixed(2)}px`),G("--glitch-b-y",`${Re.toFixed(2)}px`),G("--glitch-a-shadow",Me?`${(-ne/2).toFixed(2)}px 0 ${J.shadowColors[0]}`:"none"),G("--glitch-b-shadow",Me?`${(-j/2).toFixed(2)}px 0 ${J.shadowColors[1]}`:"none"),G("--glitch-skew",`${(we?J.skew*we.skew:0).toFixed(2)}deg`),G("--glitch-alpha",Xe.toFixed(2)),G("--glitch-split",String(Ve)),oe=requestAnimationFrame(ze)},be=()=>{oe||!se(performance.now())||($=0,oe=requestAnimationFrame(ze))},ge=()=>{b=!0,be()},A=()=>{b=!1},re=()=>{let z=performance.now(),J=g.current;Se=z,Te=z+Math.max(.1,J.burstDuration)*1e3,Ne=Ax(z,wx(J.speed)),De=z,be()};C==="hover"&&(m.addEventListener("pointerenter",ge),m.addEventListener("pointerleave",A)),C==="click"&&m.addEventListener("click",re);let Q=typeof IntersectionObserver<"u"?new IntersectionObserver(([z])=>{fe=z.isIntersecting,fe&&be()}):null;return Q?.observe(m),be(),()=>{cancelAnimationFrame(oe),Q?.disconnect(),m.removeEventListener("pointerenter",ge),m.removeEventListener("pointerleave",A),m.removeEventListener("click",re),ce()}},[F,C,R]);let B={color:p,fontSize:typeof x=="number"?`${x}px`:x,fontWeight:M,"--glitch-color-a":a?r[0]:"currentColor","--glitch-color-b":a?r[1]:"currentColor"};return(0,tr.jsxs)("div",{ref:I,className:`glitch glitch--${F} ${s}`,style:B,children:[(0,tr.jsx)("span",{className:"glitch__text","aria-hidden":w?"true":void 0,children:w?w.map((m,_)=>(0,tr.jsx)("span",{ref:E=>{f.current[_]=E},className:"glitch__char",children:m},_)):t}),w&&(0,tr.jsx)("span",{className:"glitch__sr",children:t}),(0,tr.jsx)("span",{className:"glitch__slice glitch__slice--b","aria-hidden":"true",children:t}),(0,tr.jsx)("span",{className:"glitch__slice glitch__slice--a","aria-hidden":"true",children:t})]})},Ex=K_;var Hs=Rt(vn());var ml=Rt(Ma()),Q_=`#version 300 es
in vec2 aPosition;
uniform vec2 uTexel;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(uTexel.x, 0.0);
  vR = vUv + vec2(uTexel.x, 0.0);
  vT = vUv + vec2(0.0, uTexel.y);
  vB = vUv - vec2(0.0, uTexel.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,zn=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
`,J_=`${zn}
uniform sampler2D uTarget;
uniform float uAspect;
uniform vec2 uA;
uniform vec2 uB;
uniform float uRadius;
uniform float uWide;
uniform vec3 uValue;
uniform float uMode;
uniform float uStrength;
float erf(float x) {
  float x2 = x * x;
  float a = 0.147;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + a * x2) / (1.0 + a * x2)));
}
float sweep(float along, float length, float across, float radius) {
  return exp(-across * across / (radius * radius)) * 0.5 * (erf(along / radius) - erf((along - length) / radius));
}
void main() {
  vec2 p = vec2(vUv.x * uAspect, vUv.y);
  vec2 a = vec2(uA.x * uAspect, uA.y);
  vec2 ab = vec2(uB.x * uAspect, uB.y) - a;
  float len = length(ab);
  vec2 dir = len > 1e-6 ? ab / len : vec2(1.0, 0.0);
  vec2 ap = p - a;
  vec3 base = texture(uTarget, vUv).xyz;
  if (uMode > 1.5) {
    float along = dot(ap, dir);
    float across = dot(ap, vec2(-dir.y, dir.x));
    if (uMode > 2.5) {
      outColor = vec4(mix(base, uValue, sweep(along, len, across, uRadius) * uStrength), 1.0);
      return;
    }
    vec3 add = vec3(uValue.xy * sweep(along, len, across, uRadius), uValue.z * sweep(along, len, across, uWide));
    outColor = vec4(base + add, 1.0);
    return;
  }
  float h = clamp(dot(ap, ab) / max(dot(ab, ab), 1e-9), 0.0, 1.0);
  vec2 d = ap - ab * h;
  float r2 = dot(d, d);
  float falloff = exp(-r2 / (uRadius * uRadius));
  float wide = exp(-r2 / (uWide * uWide));
  vec3 result = uMode > 0.5 ? mix(base, uValue, falloff * uStrength) : base + vec3(uValue.xy * falloff, uValue.z * wide);
  outColor = vec4(result, 1.0);
}`,j_=`${zn}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uVelocityTexel;
uniform float uDt;
uniform vec4 uDecay;
void main() {
  vec2 coord = vUv - uDt * texture(uVelocity, vUv).xy * uVelocityTexel;
  outColor = texture(uSource, coord) * uDecay;
}`,$_=`${zn}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform sampler2D uForward;
uniform sampler2D uBack;
uniform vec2 uVelocityTexel;
uniform vec2 uSourceTexel;
uniform float uDt;
uniform vec4 uDecay;
void main() {
  vec2 coord = vUv - uDt * texture(uVelocity, vUv).xy * uVelocityTexel;
  vec4 forward = texture(uForward, vUv);
  vec4 corrected = forward + 0.5 * (texture(uSource, vUv) - texture(uBack, vUv));
  vec2 base = (floor(coord / uSourceTexel - 0.5) + 0.5) * uSourceTexel;
  vec4 a = texture(uSource, base);
  vec4 b = texture(uSource, base + vec2(uSourceTexel.x, 0.0));
  vec4 c = texture(uSource, base + vec2(0.0, uSourceTexel.y));
  vec4 d = texture(uSource, base + uSourceTexel);
  vec4 low = min(min(a, b), min(c, d));
  vec4 high = max(max(a, b), max(c, d));
  outColor = clamp(corrected, low, high) * uDecay;
}`,eM=`${zn}
uniform sampler2D uVelocity;
void main() {
  float left = texture(uVelocity, vL).x;
  float right = texture(uVelocity, vR).x;
  float top = texture(uVelocity, vT).y;
  float bottom = texture(uVelocity, vB).y;
  vec2 center = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) left = -center.x;
  if (vR.x > 1.0) right = -center.x;
  if (vT.y > 1.0) top = -center.y;
  if (vB.y < 0.0) bottom = -center.y;
  outColor = vec4(0.5 * (right - left + top - bottom), 0.0, 0.0, 1.0);
}`,tM=`${zn}
uniform sampler2D uSource;
uniform float uValue;
void main() {
  outColor = texture(uSource, vUv) * uValue;
}`,aM=`${zn}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  outColor = vec4((left + right + bottom + top - divergence) * 0.25, 0.0, 0.0, 1.0);
}`,nM=`${zn}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy - vec2(right - left, top - bottom);
  outColor = vec4(velocity, 0.0, 1.0);
}`,Px=`
uniform vec3 uColor;
uniform vec3 uSecondary;
uniform float uIntensity;
uniform float uHotspot;
vec3 shade(vec3 dye) {
  float energy = max(dye.x, 0.0);
  float heat = clamp(dye.y, 0.0, energy);
  float gas = max(dye.z, 0.0);
  float fresh = heat / max(energy, 0.0001);
  vec3 tint = mix(uSecondary, uColor, fresh);
  return (tint * energy + uSecondary * gas + vec3(heat * heat * 0.3 * uHotspot)) * uIntensity;
}
`,oM=`${zn}${Px}
uniform sampler2D uDye;
uniform vec2 uDyeTexel;
void main() {
  vec2 o = uDyeTexel * 0.5;
  vec3 light = shade(texture(uDye, vUv + vec2(-o.x, -o.y)).xyz);
  light += shade(texture(uDye, vUv + vec2(o.x, -o.y)).xyz);
  light += shade(texture(uDye, vUv + vec2(-o.x, o.y)).xyz);
  light += shade(texture(uDye, vUv + vec2(o.x, o.y)).xyz);
  outColor = vec4(light * 0.25, 1.0);
}`,rM=`${zn}
uniform sampler2D uSource;
uniform vec2 uSourceTexel;
void main() {
  vec2 o = uSourceTexel;
  vec3 color = texture(uSource, vUv).rgb * 4.0;
  color += texture(uSource, vUv + vec2(-o.x, -o.y)).rgb;
  color += texture(uSource, vUv + vec2(o.x, -o.y)).rgb;
  color += texture(uSource, vUv + vec2(-o.x, o.y)).rgb;
  color += texture(uSource, vUv + vec2(o.x, o.y)).rgb;
  outColor = vec4(color / 8.0, 1.0);
}`,sM=`${zn}
uniform sampler2D uSource;
uniform vec2 uSourceTexel;
void main() {
  vec2 o = uSourceTexel;
  vec3 color = texture(uSource, vUv + vec2(-o.x * 2.0, 0.0)).rgb;
  color += texture(uSource, vUv + vec2(o.x * 2.0, 0.0)).rgb;
  color += texture(uSource, vUv + vec2(0.0, -o.y * 2.0)).rgb;
  color += texture(uSource, vUv + vec2(0.0, o.y * 2.0)).rgb;
  color += texture(uSource, vUv + vec2(-o.x, -o.y)).rgb * 2.0;
  color += texture(uSource, vUv + vec2(o.x, -o.y)).rgb * 2.0;
  color += texture(uSource, vUv + vec2(-o.x, o.y)).rgb * 2.0;
  color += texture(uSource, vUv + vec2(o.x, o.y)).rgb * 2.0;
  outColor = vec4(color / 12.0, 1.0);
}`,iM=`${zn}${Px}
uniform sampler2D uDye;
uniform sampler2D uBloom;
uniform float uGlow;
uniform float uGrain;
uniform float uTime;
uniform float uLight;
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
void main() {
  vec3 dye = texture(uDye, vUv).xyz;
  vec3 light = shade(dye);
  vec3 bloom = texture(uBloom, vUv).rgb * uGlow;
  float edge = smoothstep(0.0, 0.02, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
  float grain = 1.0 + (hash(gl_FragCoord.xy + fract(uTime * 13.7) * 97.0) - 0.5) * uGrain * 2.0;
  if (uLight > 0.5) {
    float energy = max(dye.x, 0.0);
    float heat = clamp(dye.y, 0.0, energy);
    float gas = max(dye.z, 0.0);
    float fresh = heat / max(energy, 0.0001);
    vec3 tint = mix(uSecondary, uColor, fresh);
    float halo = dot(bloom, vec3(0.2126, 0.7152, 0.0722));
    float density = 1.0 - exp(-((energy * 1.1 + gas * 0.8) * uIntensity + halo * 0.25));
    float tone = dot(tint, vec3(0.2126, 0.7152, 0.0722));
    vec3 ink = tint * min(1.0, 0.5 / max(tone, 0.001)) * mix(0.95, 0.72, smoothstep(0.5, 3.0, energy));
    ink = mix(ink, vec3(1.0), clamp(heat * heat * 0.05 * uHotspot, 0.0, 0.45));
    density = clamp(density * grain, 0.0, 1.0) * edge;
    outColor = vec4(ink * density, density);
  } else {
    vec3 color = 1.0 - exp(-(light + bloom) * grain);
    color *= edge;
    outColor = vec4(color, max(color.r, max(color.g, color.b)));
  }
}`,Rx={low:{sim:64,dye:256},medium:{sim:96,dye:384},high:{sim:160,dye:768}},lM=20,cM=.75,Dx=5,Qh=(t,e,a)=>Math.min(a,Math.max(e,t)),Lx=(t,e,a)=>{let n=t.createShader(e);return n?(t.shaderSource(n,a),t.compileShader(n),t.getShaderParameter(n,t.COMPILE_STATUS)?n:(t.deleteShader(n),null)):null},uM=([t,e,a])=>{let n=Math.max(t,e,a),o=Math.min(t,e,a),r=n-o,s=0;return r>0&&(n===t?s=(e-a)/r%6:n===e?s=(a-t)/r+2:s=(t-e)/r+4),[(s*60+360)%360,n>0?r/n:0,n]},fM=(t,e,a)=>{let n=(t%360+360)%360/60,o=a*e,r=o*(1-Math.abs(n%2-1)),s=a-o,[i,l,c]=n<1?[o,r,0]:n<2?[r,o,0]:n<3?[0,o,r]:n<4?[0,r,o]:n<5?[r,0,o]:[o,0,r];return[i+s,l+s,c+s]},dM=({color:t="#5f8bff",secondaryColor:e,intensity:a=1.3,trailWidth:n=3,linger:o=1.4,glow:r=1.2,hotspot:s=.8,followSpeed:i=.6,grain:l=0,clickBurst:c=!0,quality:u="high",theme:h="dark",blendMode:d,maxDevicePixelRatio:p=2,enabled:x=!0,children:M,className:I="",style:f,...v})=>{let g=(0,Hs.useRef)(null),F=(0,Hs.useRef)(null),C=(0,Hs.useRef)(null);C.current={color:String(t),secondaryColor:e?String(e):"",intensity:Math.max(0,a),trailWidth:Qh(n,.5,40),linger:Qh(o,.1,10),glow:Math.max(0,r),hotspot:Math.max(0,s),followSpeed:Qh(i,0,1),grain:Math.max(0,l),clickBurst:c,quality:Rx[u]?u:"high",theme:h,maxDevicePixelRatio:p,enabled:x},(0,Hs.useEffect)(()=>{let R=g.current,B=F.current,m=B?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!R||!B||!m||!m.getExtension("EXT_color_buffer_float"))return;let _=Lx(m,m.VERTEX_SHADER,Q_);if(!_)return;let E=V=>{let le=Lx(m,m.FRAGMENT_SHADER,V),ee=m.createProgram();if(!le||!ee)return null;if(m.attachShader(ee,_),m.attachShader(ee,le),m.bindAttribLocation(ee,0,"aPosition"),m.linkProgram(ee),m.deleteShader(le),!m.getProgramParameter(ee,m.LINK_STATUS))return m.deleteProgram(ee),null;let Y={},Ae=m.getProgramParameter(ee,m.ACTIVE_UNIFORMS);for(let L=0;L<Ae;L++){let he=m.getActiveUniform(ee,L);he&&(Y[he.name]=m.getUniformLocation(ee,he.name))}return{program:ee,uniforms:Y}},X={splat:E(J_),advect:E(j_),maccormack:E($_),divergence:E(eM),scale:E(tM),pressure:E(aM),gradient:E(nM),prefilter:E(oM),down:E(rM),up:E(sM),display:E(iM)};if(Object.values(X).some(V=>!V))return;let Z=m.createVertexArray(),oe=m.createBuffer();m.bindVertexArray(Z),m.bindBuffer(m.ARRAY_BUFFER,oe),m.bufferData(m.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),m.STATIC_DRAW),m.enableVertexAttribArray(0),m.vertexAttribPointer(0,2,m.FLOAT,!1,0,0);let $=document.createElement("canvas");$.width=1,$.height=1;let W=$.getContext("2d",{willReadFrequently:!0}),fe=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,b={width:1,height:1,ratio:1,colorKey:"",color:[.37,.55,1],secondary:[.25,.3,1],pointer:{x:0,y:0,inside:!1},emitter:{x:0,y:0,vx:0,vy:0,px:0,py:0,travelled:0},ready:!1,bursts:[],active:-1/0,time:0,allocated:"",targets:null},Se=0,Te=0,De=!0,Ne=!0,Xe=(V,le)=>{if(!W||!V)return le;let ee=/^[0-9a-f]{3,8}$/i.test(V)?`#${V}`:V;W.clearRect(0,0,1,1),W.fillStyle="#000000",W.fillStyle=ee,W.fillRect(0,0,1,1);let[Y,Ae,L]=W.getImageData(0,0,1,1).data;return[Y/255,Ae/255,L/255]},Oe=V=>{let le=`${V.color}|${V.secondaryColor}`;if(le!==b.colorKey)if(b.colorKey=le,b.color=Xe(V.color,[.37,.55,1]),V.secondaryColor)b.secondary=Xe(V.secondaryColor,b.color);else{let[ee,Y,Ae]=uM(b.color);b.secondary=fM(ee+8,Math.min(1,Y*1.1+.05),Ae)}},G=(V,le,ee,Y,Ae)=>{let L=m.createTexture();m.bindTexture(m.TEXTURE_2D,L),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,Ae),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MAG_FILTER,Ae),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE),m.texImage2D(m.TEXTURE_2D,0,ee,V,le,0,Y,m.HALF_FLOAT,null);let he=m.createFramebuffer();return m.bindFramebuffer(m.FRAMEBUFFER,he),m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,L,0),m.viewport(0,0,V,le),m.clearColor(0,0,0,0),m.clear(m.COLOR_BUFFER_BIT),{texture:L,fbo:he,width:V,height:le,texel:[1/V,1/le]}},ce=(V,le,ee,Y,Ae)=>{let L=G(V,le,ee,Y,Ae),he=G(V,le,ee,Y,Ae);return{get read(){return L},get write(){return he},swap(){let ve=L;L=he,he=ve},targets(){return[L,he]}}},se=V=>{m.deleteTexture(V.texture),m.deleteFramebuffer(V.fbo)},Ue=()=>{let V=b.targets;V&&([...V.velocity.targets(),...V.dye.targets(),...V.pressure.targets(),V.divergence,V.forward,V.back,...V.bloom].forEach(se),b.targets=null)},Pe=()=>{let V=b.targets;V&&(m.clearColor(0,0,0,0),[...V.velocity.targets(),...V.dye.targets(),...V.pressure.targets()].forEach(le=>{m.bindFramebuffer(m.FRAMEBUFFER,le.fbo),m.clear(m.COLOR_BUFFER_BIT)}))},ze=()=>{let V=C.current,le=`${V.quality}|${b.width}|${b.height}|${B.width}|${B.height}`;if(le===b.allocated&&b.targets)return;Ue(),b.allocated=le;let ee=Rx[V.quality],Y=b.width/b.height,Ae=tt=>Y>=1?[Math.round(tt*Y),tt]:[tt,Math.round(tt/Y)],[L,he]=Ae(ee.sim),[ve,Be]=Ae(ee.dye),xe=Math.min(1,B.width/ve,B.height/Be);ve=Math.max(2,Math.round(ve*xe)),Be=Math.max(2,Math.round(Be*xe));let te=[],He=ve>>1,Ke=Be>>1;for(let tt=0;tt<Dx;tt++)te.push(G(Math.max(1,He),Math.max(1,Ke),m.RGBA16F,m.RGBA,m.LINEAR)),He>>=1,Ke>>=1;b.targets={velocity:ce(L,he,m.RG16F,m.RG,m.LINEAR),dye:ce(ve,Be,m.RGBA16F,m.RGBA,m.LINEAR),forward:G(ve,Be,m.RGBA16F,m.RGBA,m.LINEAR),back:G(ve,Be,m.RGBA16F,m.RGBA,m.LINEAR),pressure:ce(L,he,m.R16F,m.RED,m.NEAREST),divergence:G(L,he,m.R16F,m.RED,m.NEAREST),bloom:te}},be=!1,ge=()=>{let V=C.current,le=Math.max(1,R.clientWidth),ee=Math.max(1,R.clientHeight),Y=Math.min(window.devicePixelRatio||1,Math.max(.5,V.maxDevicePixelRatio||2)),Ae=Math.max(1,Math.round(le*Y)),L=Math.max(1,Math.round(ee*Y));(B.width!==Ae||B.height!==L)&&(B.width=Ae,B.height=L),b.width=le,b.height=ee,b.ratio=Y,ze()},A=()=>{be=!0,ae()},re=V=>{V?(m.bindFramebuffer(m.FRAMEBUFFER,V.fbo),m.viewport(0,0,V.width,V.height)):(m.bindFramebuffer(m.FRAMEBUFFER,null),m.viewport(0,0,B.width,B.height)),m.drawArrays(m.TRIANGLES,0,3)},Q=(V,le)=>(m.useProgram(V.program),V.uniforms.uTexel&&m.uniform2f(V.uniforms.uTexel,le[0],le[1]),V.uniforms),z=(V,le)=>(m.activeTexture(m.TEXTURE0+V),m.bindTexture(m.TEXTURE_2D,le.texture),V),J=(V,le,ee,Y,Ae,L,he,ve,Be,xe=L)=>{let te=Q(X.splat,V.read.texel);m.uniform1i(te.uTarget,z(0,V.read)),m.uniform1f(te.uAspect,b.width/b.height),m.uniform2f(te.uA,le/b.width,1-ee/b.height),m.uniform2f(te.uB,Y/b.width,1-Ae/b.height),m.uniform1f(te.uRadius,L/b.height),m.uniform1f(te.uWide,xe/b.height),m.uniform3f(te.uValue,he[0],he[1],he[2]),m.uniform1f(te.uMode,ve),m.uniform1f(te.uStrength,Be),re(V.write),V.swap()},ie=(V,le)=>{let{velocity:ee}=b.targets;return[V*ee.read.width/b.width,-le*ee.read.height/b.height]},Fe=V=>Math.max(V.trailWidth*.5,b.height/b.targets.dye.read.height*.9),ye=(V,le,ee)=>{let{emitter:Y,pointer:Ae}=b,{velocity:L,dye:he}=b.targets;if(Y.px=Y.x,Y.py=Y.y,fe||V.followSpeed>=1)Y.x=Ae.x,Y.y=Ae.y;else{let He=10+V.followSpeed*50,Ke=Math.max(1,Math.ceil(le/.004)),tt=le/Ke;for(let st=0;st<Ke;st++)Y.vx+=(He*He*(Ae.x-Y.x)-2*He*Y.vx)*tt,Y.vy+=(He*He*(Ae.y-Y.y)-2*He*Y.vy)*tt,Y.x+=Y.vx*tt,Y.y+=Y.vy*tt}let ve=Y.x-Y.px,Be=Y.y-Y.py;if(Math.hypot(ve,Be)<.05||!V.enabled)return;let te=Fe(V);if(!fe){let He=ie(ve/Math.max(le,.001),Be/Math.max(le,.001));J(L,Y.px,Y.py,Y.x,Y.y,te*4+18,[He[0],He[1],0],3,cM*.6)}J(he,Y.px,Y.py,Y.x,Y.y,te,[5.6,5.6,.7],2,1,te*5+6),b.active=ee},We=(V,le,ee,Y)=>{let{velocity:Ae,dye:L}=b.targets,he=Fe(V),ve=V.quality==="low"?3:6,Be=Math.random()*Math.PI*2;for(let xe=0;xe<ve;xe++){let te=Be+xe/ve*Math.PI*2+(Math.random()-.5)*.5,He=Math.cos(te),Ke=Math.sin(te),tt=20+Math.random()*14,st=le+He*3,Ot=ee+Ke*3,Yt=le+He*tt,gn=ee+Ke*tt;if(!fe){let Ht=ie(Math.cos(te+.6)*760,Math.sin(te+.6)*760);J(Ae,st,Ot,Yt,gn,18,[Ht[0],Ht[1],0],1,.9)}J(L,st,Ot,Yt,gn,he*1.1,[2.4,2.4,.3],0,1,he*5+6)}J(L,le,ee,le+.01,ee,he*2.2,[1.8,1.8,.4],0,1,he*7+10),b.active=Y},we=(V,le)=>{let{velocity:ee,dye:Y,pressure:Ae,divergence:L}=b.targets;if(!fe){let te=Q(X.divergence,ee.read.texel);m.uniform1i(te.uVelocity,z(0,ee.read)),re(L),te=Q(X.scale,Ae.read.texel),m.uniform1i(te.uSource,z(0,Ae.read)),m.uniform1f(te.uValue,.8),re(Ae.write),Ae.swap(),te=Q(X.pressure,Ae.read.texel),m.uniform1i(te.uDivergence,z(1,L));for(let Ke=0;Ke<(V.quality==="low"?6:V.quality==="medium"?12:lM);Ke++)m.uniform1i(te.uPressure,z(0,Ae.read)),re(Ae.write),Ae.swap();te=Q(X.gradient,ee.read.texel),m.uniform1i(te.uPressure,z(0,Ae.read)),m.uniform1i(te.uVelocity,z(1,ee.read)),re(ee.write),ee.swap(),te=Q(X.advect,ee.read.texel),m.uniform2f(te.uVelocityTexel,ee.read.texel[0],ee.read.texel[1]),m.uniform1i(te.uVelocity,z(0,ee.read)),m.uniform1i(te.uSource,z(0,ee.read)),m.uniform1f(te.uDt,le);let He=Math.exp(-le*1.2);m.uniform4f(te.uDecay,He,He,1,1),re(ee.write),ee.swap()}let he=[Math.exp(-le*4.6/(V.linger*.8)),Math.exp(-le*4.6/(V.linger*.2)),Math.exp(-le*4.6/(V.linger*1.2)),1],{forward:ve,back:Be}=b.targets;if(fe){let te=Q(X.advect,Y.read.texel);m.uniform2f(te.uVelocityTexel,ee.read.texel[0],ee.read.texel[1]),m.uniform1i(te.uVelocity,z(0,ee.read)),m.uniform1i(te.uSource,z(1,Y.read)),m.uniform1f(te.uDt,0),m.uniform4f(te.uDecay,he[0],he[1],he[2],he[3]),re(Y.write),Y.swap();return}let xe=Q(X.advect,Y.read.texel);m.uniform2f(xe.uVelocityTexel,ee.read.texel[0],ee.read.texel[1]),m.uniform1i(xe.uVelocity,z(0,ee.read)),m.uniform1i(xe.uSource,z(1,Y.read)),m.uniform1f(xe.uDt,le),m.uniform4f(xe.uDecay,1,1,1,1),re(ve),m.uniform1i(xe.uSource,z(1,ve)),m.uniform1f(xe.uDt,-le),re(Be),xe=Q(X.maccormack,Y.read.texel),m.uniform2f(xe.uVelocityTexel,ee.read.texel[0],ee.read.texel[1]),m.uniform2f(xe.uSourceTexel,Y.read.texel[0],Y.read.texel[1]),m.uniform1i(xe.uVelocity,z(0,ee.read)),m.uniform1i(xe.uSource,z(1,Y.read)),m.uniform1i(xe.uForward,z(2,ve)),m.uniform1i(xe.uBack,z(3,Be)),m.uniform1f(xe.uDt,le),m.uniform4f(xe.uDecay,he[0],he[1],he[2],he[3]),re(Y.write),Y.swap()},T=(V,le)=>{m.uniform3f(V.uColor,b.color[0],b.color[1],b.color[2]),m.uniform3f(V.uSecondary,b.secondary[0],b.secondary[1],b.secondary[2]),m.uniform1f(V.uIntensity,le.intensity),m.uniform1f(V.uHotspot,le.hotspot)},S=V=>{let{dye:le,bloom:ee}=b.targets;if(V.glow>0){let Ae=Q(X.prefilter,ee[0].texel);m.uniform1i(Ae.uDye,z(0,le.read)),m.uniform2f(Ae.uDyeTexel,le.read.texel[0],le.read.texel[1]),T(Ae,V),re(ee[0]),Ae=Q(X.down,ee[0].texel);for(let L=1;L<ee.length;L++)m.uniform1i(Ae.uSource,z(0,ee[L-1])),m.uniform2f(Ae.uSourceTexel,ee[L-1].texel[0],ee[L-1].texel[1]),re(ee[L]);m.enable(m.BLEND),m.blendFunc(m.ONE,m.ONE),Ae=Q(X.up,ee[0].texel);for(let L=ee.length-1;L>0;L--)m.uniform1i(Ae.uSource,z(0,ee[L])),m.uniform2f(Ae.uSourceTexel,ee[L].texel[0],ee[L].texel[1]),re(ee[L-1]);m.disable(m.BLEND)}let Y=Q(X.display,[1/B.width,1/B.height]);m.uniform1i(Y.uDye,z(0,le.read)),m.uniform1i(Y.uBloom,z(1,ee[0])),T(Y,V),m.uniform1f(Y.uGlow,V.glow>0?V.glow*1.4/Dx:0),m.uniform1f(Y.uGrain,V.grain),m.uniform1f(Y.uTime,b.time),m.uniform1f(Y.uLight,V.theme==="light"?1:0),re(null)},P=()=>{m.bindFramebuffer(m.FRAMEBUFFER,null),m.viewport(0,0,B.width,B.height),m.clearColor(0,0,0,0),m.clear(m.COLOR_BUFFER_BIT)},q=V=>{if(Se=0,be&&(be=!1,ge()),!De||!Ne||document.hidden)return;let le=C.current,ee=Te?Math.min(1/30,(V-Te)/1e3):1/60;Te=V,b.time+=ee;let Y=Math.min(window.devicePixelRatio||1,Math.max(.5,le.maxDevicePixelRatio||2));for(Math.abs(Y-b.ratio)>.01&&ge(),ze(),Oe(le),m.bindVertexArray(Z),m.disable(m.BLEND),b.ready&&ye(le,ee,V);b.bursts.length;){let[he,ve]=b.bursts.shift();We(le,he,ve,V)}we(le,ee),S(le);let Ae=V-b.active>le.linger*1200+(le.quality==="low"?350:900),L=Math.hypot(b.emitter.vx,b.emitter.vy)<1;if(Ae&&L){Pe(),P(),Te=0;return}Se=requestAnimationFrame(q)},ae=()=>{!Se&&De&&Ne&&!document.hidden&&(Se=requestAnimationFrame(q))},ne=V=>{let le=R.getBoundingClientRect(),ee=V.clientX-le.left,Y=V.clientY-le.top;if(!(ee>=0&&Y>=0&&ee<=le.width&&Y<=le.height)){b.pointer.inside&&(b.pointer.inside=!1,b.ready=!1,ae());return}b.ready||(b.emitter.x=ee,b.emitter.y=Y,b.emitter.px=ee,b.emitter.py=Y,b.emitter.vx=0,b.emitter.vy=0,b.ready=!0),b.pointer.x=ee,b.pointer.y=Y,b.pointer.inside=!0,ae()},ke=V=>{let le=C.current;if(!le.clickBurst||!le.enabled)return;let ee=R.getBoundingClientRect(),Y=V.clientX-ee.left,Ae=V.clientY-ee.top;Y<0||Ae<0||Y>ee.width||Ae>ee.height||(b.bursts.push([Y,Ae]),ae())},j=()=>{b.pointer.inside=!1,b.ready=!1,ae()},Re=()=>{Te=0,ae()},Ve=new ResizeObserver(()=>{A(),ae()});Ve.observe(R);let Me=new IntersectionObserver(V=>{Ne=V.some(le=>le.isIntersecting),Ne&&(Te=0,ae())});return Me.observe(R),window.addEventListener("pointermove",ne,{passive:!0}),window.addEventListener("pointerdown",ke,{passive:!0}),document.documentElement.addEventListener("pointerleave",j),document.addEventListener("visibilitychange",Re),A(),P(),()=>{De=!1,cancelAnimationFrame(Se),Ve.disconnect(),Me.disconnect(),window.removeEventListener("pointermove",ne),window.removeEventListener("pointerdown",ke),document.documentElement.removeEventListener("pointerleave",j),document.removeEventListener("visibilitychange",Re),Ue(),Object.values(X).forEach(V=>m.deleteProgram(V.program)),m.deleteShader(_),m.deleteBuffer(oe),m.deleteVertexArray(Z)}},[]);let w=d??(h==="light"?"normal":"screen");return(0,ml.jsxs)("div",{ref:g,className:`glow-cursor${I?` ${I}`:""}`,style:f,...v,children:[(0,ml.jsx)("canvas",{ref:F,className:"glow-cursor__canvas",style:{mixBlendMode:w},"aria-hidden":"true"}),M&&(0,ml.jsx)("div",{className:"glow-cursor__content",children:M})]})},Bx=dM;var ma=Rt(vn());var to=Rt(Ma()),hM=["bursts","stars","shards","cosmos","rainbow","swirl","glitter","gold"],Ux=1100,pM=63/88,mM=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,IM=`#version 300 es
precision highp float;

uniform sampler2D uArt;
uniform vec2 uSize;
uniform float uAspect;
uniform vec2 uTilt;
uniform vec2 uLight;
uniform float uDistance;
uniform int uPreset;
uniform float uIntensity;
uniform float uScale;
uniform float uEdge;
uniform float uFrame;
uniform float uRadius;
uniform float uGlare;
uniform vec3 uFoil;
uniform float uReady;

out vec4 outColor;

const float TAU = 6.28318530718;

struct Foil {
  float mask;
  float angle;
  float jitter;
  vec2 facet;
};

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

vec2 hash2(vec2 p) {
  return vec2(hash(p), hash(p + 17.31));
}

vec3 hue(float t) {
  t = abs(fract(t * 0.5) * 2.0 - 1.0);
  vec3 c = mix(vec3(0.1, 0.25, 1.0), vec3(0.0, 0.85, 1.0), smoothstep(0.0, 0.25, t));
  c = mix(c, vec3(0.25, 1.0, 0.2), smoothstep(0.25, 0.45, t));
  c = mix(c, vec3(1.0, 0.92, 0.05), smoothstep(0.45, 0.65, t));
  c = mix(c, vec3(1.0, 0.45, 0.05), smoothstep(0.65, 0.85, t));
  return mix(c, vec3(0.95, 0.12, 0.3), smoothstep(0.85, 1.0, t));
}

Foil bursts(vec2 p) {
  vec2 q = mat2(0.7071068, 0.7071068, -0.7071068, 0.7071068) * (p - vec2(0.5, 0.5 * uAspect)) / (0.283 / uScale);
  vec2 d = fract(q) - 0.5;
  float u = length(d) / 0.49;
  float angle = atan(d.y, d.x);
  if (u < 0.12) {
    float ring = min(floor(u / 0.045 + 0.5), 2.0);
    float count = max(1.0, ring * 6.0);
    float spot = (floor(angle / TAU * count) + 0.5) / count * TAU;
    vec2 dot = vec2(cos(spot), sin(spot)) * ring * 0.045;
    float m = smoothstep(0.024, 0.012, length(d / 0.49 - dot));
    return Foil(m, angle, 0.5, vec2(0.0));
  }
  bool inner = u < 0.66;
  float slot = angle / TAU * (inner ? 56.0 : 72.0);
  bool shifted = mod(floor(slot), 2.0) > 0.5;
  vec2 band = inner ? (shifted ? vec2(0.45, 0.61) : vec2(0.33, 0.49)) : (shifted ? vec2(0.84, 0.99) : vec2(0.7, 0.85));
  float across = abs(u - (band.x + band.y) * 0.5) / ((band.y - band.x) * 0.5);
  float along = abs(fract(slot) - 0.5) * 2.0;
  float width = inner ? 0.72 : 0.6;
  float m = smoothstep(1.0, 0.78, across) * smoothstep(width, width - 0.2, along);
  return Foil(m, angle, 0.5, vec2(0.0));
}

Foil stars(vec2 p) {
  Foil best = Foil(0.0, 0.0, 0.0, vec2(0.0));
  vec2 g = p / (0.08 / uScale);
  vec2 base = floor(g);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 id = base + vec2(float(i), float(j));
      float pick = hash(id + 1.3);
      vec2 d = g - (id + 0.5 + (hash2(id) - 0.5) * 0.55);
      float m = smoothstep(0.07, 0.035, length(d));
      if (pick < 0.62) {
        float size = mix(0.16, 0.5, pow(hash(id + 9.0), 1.8));
        float sector = TAU / (pick < 0.3 ? 4.0 : 5.0);
        float k = abs(fract((atan(d.y, d.x) + hash(id + 4.0) * TAU) / sector) - 0.5) * 2.0;
        float edge = size * mix(1.0, 0.36, pow(k, 0.6));
        m = smoothstep(edge, edge * 0.8, length(d));
      }
      if (m > best.mask) best = Foil(m, hash(id + 6.0) * TAU, hash(id + 8.0), (hash2(id + 2.0) - 0.5) * 0.6);
    }
  }
  return best;
}

Foil shards(vec2 p) {
  vec2 g = p * 19.0 * uScale;
  vec2 base = floor(g);
  float best = 9.0;
  float second = 9.0;
  vec2 id = base;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = base + vec2(float(i), float(j));
      float d = length(cell + 0.08 + hash2(cell) * 0.84 - g);
      if (d < best) {
        second = best;
        best = d;
        id = cell;
      } else if (d < second) {
        second = d;
      }
    }
  }
  float crack = smoothstep(0.015, 0.07, second - best);
  float shine = 0.25 + 0.75 * pow(hash(id + 7.7), 2.0);
  return Foil((0.2 + 0.8 * crack) * shine, hash(id + 3.17) * TAU, hash(id + 11.73), (hash2(id + 5.0) - 0.5) * 0.5);
}

Foil cosmos(vec2 p) {
  Foil best = Foil(0.0, 0.0, 0.0, vec2(0.0));
  vec2 g = p / (0.16 / uScale);
  vec2 base = floor(g);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 id = base + vec2(float(i), float(j));
      vec2 d = g - (id + 0.5 + (hash2(id) - 0.5) * 0.7);
      float size = mix(0.16, 0.52, hash(id + 2.0));
      float r = length(d);
      float m = max(smoothstep(0.05, 0.0, abs(r - size)), smoothstep(size, size - 0.04, r) * 0.22);
      if (m > best.mask) best = Foil(m, hash(id + 6.0) * TAU + atan(d.y, d.x) * 0.5, hash(id + 1.0), (hash2(id + 4.0) - 0.5) * 0.5);
    }
  }
  vec2 fine = p / (0.035 / uScale);
  vec2 cell = floor(fine);
  float dots = smoothstep(0.2, 0.1, length(fine - cell - 0.5 - (hash2(cell + 9.0) - 0.5) * 0.6)) * step(0.55, hash(cell + 2.0));
  if (dots > best.mask) best = Foil(dots, hash(cell) * TAU, hash(cell + 3.0), (hash2(cell + 7.0) - 0.5) * 0.6);
  return best;
}

Foil rainbow(vec2 p) {
  return Foil(0.86 + 0.14 * hash(floor(p * 700.0 * uScale)), 0.2, 0.5, vec2(0.0));
}

Foil swirl(vec2 p) {
  vec2 d = p - vec2(0.5, 0.42 * uAspect);
  float angle = atan(d.y, d.x);
  float rays = 0.55 + 0.45 * smoothstep(0.3, 0.7, abs(fract(angle / TAU * 60.0 * uScale) - 0.5) * 2.0);
  return Foil(rays, angle, length(d), vec2(0.0));
}

Foil glitter(vec2 p) {
  vec2 g = p * 72.0 * uScale;
  vec2 cell = floor(g);
  float size = mix(0.18, 0.4, hash(cell + 3.0));
  float m = smoothstep(size, size * 0.55, length(fract(g) - 0.5 - (hash2(cell) - 0.5) * 0.5)) * step(0.25, hash(cell + 5.0));
  return Foil(m, hash(cell + 7.0) * TAU, hash(cell + 9.0), (hash2(cell + 11.0) - 0.5) * 0.9);
}

Foil gold(vec2 p) {
  Foil flake = glitter(p * 0.8);
  if (flake.mask > 0.5) return flake;
  float etch = 0.55 + 0.45 * smoothstep(0.2, 0.8, abs(fract((p.x * 0.6 + p.y) * 140.0 * uScale) - 0.5) * 2.0);
  return Foil(etch, 0.9, 0.4, vec2(0.0));
}

vec3 sparkles(vec2 p, vec3 halfway, vec2 sweep, float awake) {
  vec2 g = p * 62.0;
  vec2 cell = floor(g);
  vec2 d = fract(g) - 0.5 - (hash2(cell) - 0.5) * 0.36;
  float spin = hash(cell + 3.0) * TAU;
  d = mat2(cos(spin), -sin(spin), sin(spin), cos(spin)) * d;
  vec2 a = abs(d);
  float hexagon = max(a.x * 0.866 + a.y * 0.5, a.y);
  float size = mix(0.22, 0.38, hash(cell + 2.0));
  float piece = smoothstep(size, size - 0.07, hexagon) * step(0.42, hash(cell + 4.0));
  vec3 facet = normalize(vec3((hash2(cell + 6.0) - 0.5) * 0.9, 1.0));
  float flash = pow(max(dot(facet, halfway), 0.0), 6.0);
  vec3 tint = hue(dot(sweep, vec2(cos(spin), sin(spin))) * 1.2 + dot(sweep, vec2(0.8, 0.6)) * 0.8 + hash(cell + 8.0) * 0.5);
  vec3 color = piece * tint * (0.3 + 1.6 * flash) * awake;
  vec2 fine = p * 210.0;
  vec2 speckCell = floor(fine);
  float speck = smoothstep(0.24, 0.0, length(fract(fine) - 0.5 - (hash2(speckCell) - 0.5) * 0.5)) * step(0.72, hash(speckCell + 1.0));
  float speckFlash = pow(max(dot(normalize(vec3((hash2(speckCell + 2.0) - 0.5) * 0.9, 1.0)), halfway), 0.0), 10.0);
  return color + vec3(1.2) * speck * speckFlash * (1.0 - piece);
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x / uSize.x, 1.0 - gl_FragCoord.y / uSize.y);
  vec2 p = vec2(uv.x, uv.y * uAspect);
  vec2 center = vec2(0.5, 0.5 * uAspect);
  vec2 q = abs(p - center) - center + uRadius;
  float outside = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float pixel = 1.0 / uSize.x;
  float alpha = clamp(0.5 - outside / pixel, 0.0, 1.0);
  vec4 sampled = texture(uArt, uv);
  if (uReady > 0.5) alpha *= sampled.a;
  if (alpha <= 0.0) {
    outColor = vec4(0.0);
    return;
  }
  vec3 art = uReady > 0.5 ? pow(sampled.rgb, vec3(2.2)) : vec3(0.12);

  mat3 rx = mat3(1.0, 0.0, 0.0, 0.0, cos(uTilt.x), sin(uTilt.x), 0.0, -sin(uTilt.x), cos(uTilt.x));
  mat3 ry = mat3(cos(uTilt.y), 0.0, -sin(uTilt.y), 0.0, 1.0, 0.0, sin(uTilt.y), 0.0, cos(uTilt.y));
  mat3 turn = rx * ry;
  vec3 world = turn * vec3(p - center, 0.0);
  vec3 view = normalize(transpose(turn) * (vec3(0.0, 0.0, uDistance) - world));
  vec3 lamp = vec3((uLight - 0.5) * vec2(1.1, 1.1 * uAspect), 0.9);
  vec3 light = normalize(transpose(turn) * (lamp - world));
  vec3 halfway = normalize(light + view);
  vec2 sweep = light.xy + view.xy;
  float sheen = pow(max(halfway.z, 0.0), 10.0);
  float shine = pow(max(halfway.z, 0.0), 80.0);
  float frame = 1.0 - smoothstep(uFrame - pixel, uFrame + pixel, -outside);

  Foil f;
  if (uPreset == 0) f = bursts(p);
  else if (uPreset == 1) f = stars(p);
  else if (uPreset == 2) f = shards(p);
  else if (uPreset == 3) f = cosmos(p);
  else if (uPreset == 4) f = rainbow(p);
  else if (uPreset == 5) f = swirl(p);
  else if (uPreset == 6) f = glitter(p);
  else f = gold(p);

  vec3 metal = uPreset == 7 ? vec3(1.0, 0.74, 0.38) * dot(uFoil, vec3(0.3333)) * 1.15 : uFoil;
  vec4 look = uPreset == 0 ? vec4(0.25, 1.9, 0.12, 1.0)
    : uPreset == 1 ? vec4(0.6, 1.4, 0.3, 1.0)
    : uPreset == 2 ? vec4(0.9, 0.9, 0.6, 0.5)
    : uPreset == 3 ? vec4(0.7, 1.2, 0.35, 0.85)
    : uPreset == 4 ? vec4(0.0, 2.2, 0.0, 0.45)
    : uPreset == 5 ? vec4(1.6, 0.3, 0.0, 0.4)
    : uPreset == 6 ? vec4(0.9, 1.0, 0.6, 1.0)
    : vec4(0.3, 1.0, 0.2, 0.95);
  vec2 dir = vec2(cos(f.angle), sin(f.angle));
  float phase = dot(sweep, dir) * look.x + dot(sweep, vec2(0.8, 0.6)) * look.y + f.jitter * look.z;
  float spoke = 1.0;
  if (uPreset == 5) {
    float facing = dot(normalize(sweep + 0.0001), dir);
    phase = f.jitter * 2.4 + facing * 0.6 + length(sweep) * 0.8;
    spoke = 0.3 + 0.7 * smoothstep(0.25, 0.95, abs(facing));
  }
  vec3 tint = hue(phase);
  if (uPreset == 7) tint = mix(tint, metal, 0.65);
  float glint = pow(max(dot(normalize(vec3(f.facet, 1.0)), halfway), 0.0), 24.0) * step(0.001, length(f.facet));
  bool layered = uPreset == 2 || uPreset == 4 || uPreset == 5 || uPreset == 7;
  vec3 foil = (layered ? tint : mix(tint, vec3(1.0), 0.12)) * (1.15 + 0.3 * sheen) + metal * glint * 1.2;
  float tilted = smoothstep(0.02, 0.21, length(sin(uTilt)));
  float awake = mix(0.2, 1.0, tilted);
  float strength = uIntensity * f.mask * (1.0 - frame) * awake;
  float band = uPreset == 5 ? spoke : layered ? 0.25 + 0.75 * smoothstep(0.3, 0.95, 0.5 + 0.5 * cos(phase * TAU * 0.5 + 1.3)) : 1.0;
  vec3 color = layered
    ? 1.0 - (1.0 - art) * (1.0 - clamp(foil * look.w * band * strength, 0.0, 1.0))
    : mix(art, foil, clamp(strength * look.w, 0.0, 1.0));
  color += sparkles(p, halfway, sweep, mix(0.55, 1.0, tilted)) * uEdge * frame;
  color += uFoil * sheen * 0.12 * frame;
  color += vec3(sheen * 0.07 + shine * 0.3) * uGlare;
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));
  outColor = vec4(color * alpha, alpha);
}
`,Mo=(t,e,a)=>Math.min(a,Math.max(e,t)),xM=t=>{let e=[.78,.8,.84];if(typeof document>"u")return e;let a=document.createElement("canvas").getContext("2d");if(!a)return e;a.fillStyle="#000000",a.fillStyle=t;let n=a.fillStyle;return!n.startsWith("#")||n.length!==7?e:[1,3,5].map(o=>Math.pow(parseInt(n.slice(o,o+2),16)/255,2.2))},kx=(t,e,a)=>{let n=t.createShader(e);return n?(t.shaderSource(n,a),t.compileShader(n),t.getShaderParameter(n,t.COMPILE_STATUS)?n:(t.deleteShader(n),null)):null};function Jh({image:t,backImage:e,alt:a="",preset:n="bursts",intensity:o=.85,scale:r=1,edgeSparkle:s=.8,frame:i=4,glare:l=.5,foilColor:c="#e2e6ec",width:u=320,radius:h=14,tiltMax:d=14,hoverScale:p=1.04,idle:x=!0,shadow:M=!0,className:I="",style:f}){let v=(0,ma.useRef)(null),g=(0,ma.useRef)(null),F=(0,ma.useRef)(null),C=(0,ma.useRef)(null),w=(0,ma.useRef)(null),R=(0,ma.useRef)({x:.5,y:.5,inside:!1}),B=(0,ma.useRef)(null),m=(0,ma.useRef)(null),_=(0,ma.useRef)(!1),[E,X]=(0,ma.useState)(pM),[Z,oe]=(0,ma.useState)(!1),[$,W]=(0,ma.useState)(!1),fe=!!e;w.current={preset:Math.max(0,hM.indexOf(n)),intensity:Mo(o,0,1),scale:Mo(r,.25,4),edgeSparkle:Mo(s,0,1),frame:Mo(i,0,20)/100,glare:Mo(l,0,1),foil:xM(c),radius:Math.max(0,h),tiltMax:Mo(d,0,45),hoverScale:Mo(p,.8,1.3),idle:x},_.current=fe&&$,(0,ma.useEffect)(()=>{B.current?.()}),(0,ma.useEffect)(()=>{m.current?.(t)},[t]),(0,ma.useEffect)(()=>{let De=v.current,Ne=g.current,Xe=C.current;if(!De||!Ne||!Xe)return;let Oe=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,G=Xe.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),ce=null,se=null,Ue=null,Pe={},ze=!1;if(G){let S=kx(G,G.VERTEX_SHADER,mM),P=kx(G,G.FRAGMENT_SHADER,IM);if(S&&P&&(ce=G.createProgram(),G.attachShader(ce,S),G.attachShader(ce,P),G.bindAttribLocation(ce,0,"position"),G.linkProgram(ce),G.deleteShader(S),G.deleteShader(P),G.getProgramParameter(ce,G.LINK_STATUS)||(G.deleteProgram(ce),ce=null)),ce){Ue=G.createBuffer(),G.bindBuffer(G.ARRAY_BUFFER,Ue),G.bufferData(G.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),G.STATIC_DRAW),G.enableVertexAttribArray(0),G.vertexAttribPointer(0,2,G.FLOAT,!1,0,0),se=G.createTexture(),G.bindTexture(G.TEXTURE_2D,se),G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,G.LINEAR_MIPMAP_LINEAR),G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,G.LINEAR),G.texParameteri(G.TEXTURE_2D,G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE),G.texParameteri(G.TEXTURE_2D,G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE),G.texImage2D(G.TEXTURE_2D,0,G.RGBA,1,1,0,G.RGBA,G.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));for(let q of["uArt","uSize","uAspect","uTilt","uLight","uDistance","uPreset","uIntensity","uScale","uEdge","uFrame","uRadius","uGlare","uFoil","uReady"])Pe[q]=G.getUniformLocation(ce,q)}}let be={tiltX:0,tiltY:0,tiltVX:0,tiltVY:0,lightX:.36,lightY:.26,lightVX:0,lightVY:0,lift:1,liftV:0,turn:0,turnV:0,clock:Math.random()*40},ge=0,A=0,re=!0,Q=!0,z=0,J=()=>{if(!G||!ce)return;let S=w.current,P=Xe.width,q=Xe.height;!P||!q||(G.viewport(0,0,P,q),G.clearColor(0,0,0,0),G.clear(G.COLOR_BUFFER_BIT),G.useProgram(ce),G.activeTexture(G.TEXTURE0),G.bindTexture(G.TEXTURE_2D,se),G.uniform1i(Pe.uArt,0),G.uniform2f(Pe.uSize,P,q),G.uniform1f(Pe.uAspect,q/P),G.uniform2f(Pe.uTilt,be.tiltX*Math.PI/180,(be.tiltY+be.turn)*Math.PI/180),G.uniform2f(Pe.uLight,be.lightX,be.lightY),G.uniform1f(Pe.uDistance,Ux/Math.max(1,Xe.clientWidth)),G.uniform1i(Pe.uPreset,S.preset),G.uniform1f(Pe.uIntensity,S.intensity),G.uniform1f(Pe.uScale,S.scale),G.uniform1f(Pe.uEdge,S.edgeSparkle),G.uniform1f(Pe.uFrame,S.frame),G.uniform1f(Pe.uRadius,S.radius/Math.max(1,Xe.clientWidth)),G.uniform1f(Pe.uGlare,S.glare),G.uniform3f(Pe.uFoil,S.foil[0],S.foil[1],S.foil[2]),G.uniform1f(Pe.uReady,ze?1:0),G.drawArrays(G.TRIANGLES,0,3))},ie=(S,P,q,ae,ne,ke)=>{let j=P+((q-S)*ae-P*ne)*ke;return[S+j*ke,j]},Fe=S=>{if(ge=0,!Q)return;let P=Math.min(1/30,Math.max(1/240,(S-A)/1e3));A=S;let q=w.current,ae=R.current,ne=0,ke=0,j=.36,Re=.26,Ve=1,Me=q.idle&&!Oe&&!ae.inside;if(ae.inside&&!Oe)ne=(.5-ae.y)*2*q.tiltMax,ke=(ae.x-.5)*2*q.tiltMax,j=ae.x,Re=ae.y,Ve=q.hoverScale;else if(Me){be.clock+=P;let Y=be.clock;ne=Math.sin(Y*.7)*q.tiltMax*.28,ke=Math.sin(Y*.53+1.2)*q.tiltMax*.4,j=.5+Math.sin(Y*.41)*.42,Re=.38+Math.sin(Y*.33+.6)*.3}let V=Math.ceil(P/(1/240)),le=P/V;for(let Y=0;Y<V;Y++)[be.tiltX,be.tiltVX]=ie(be.tiltX,be.tiltVX,ne,150,16,le),[be.tiltY,be.tiltVY]=ie(be.tiltY,be.tiltVY,ke,150,16,le),[be.lightX,be.lightVX]=ie(be.lightX,be.lightVX,j,220,30,le),[be.lightY,be.lightVY]=ie(be.lightY,be.lightVY,Re,220,30,le),[be.lift,be.liftV]=ie(be.lift,be.liftV,Ve,320,30,le),[be.turn,be.turnV]=Oe?[_.current?180:0,0]:ie(be.turn,be.turnV,_.current?180:0,170,20,le);Ne.style.transform=`perspective(${Ux}px) scale(${be.lift}) rotateX(${be.tiltX}deg) rotateY(${be.tiltY+be.turn}deg)`,F.current&&(F.current.style.transform=`translate(${-be.tiltY*.7}px, ${be.tiltX*.7}px) scale(${.9+(be.lift-1)*1.5})`),Math.cos((be.tiltY+be.turn)*Math.PI/180)>-.05&&J(),z=Math.abs(be.tiltVX)+Math.abs(be.tiltVY)+Math.abs(be.liftV)*40+Math.abs(be.turnV)+(Math.abs(be.lightVX)+Math.abs(be.lightVY))*60+Math.abs(be.tiltX-ne)+Math.abs(be.tiltY-ke)>.02?0:z+P,!(!re||!Me&&!ae.inside&&z>.3)&&(ge=requestAnimationFrame(Fe))},ye=()=>{ge||!Q||(z=0,A=performance.now(),ge=requestAnimationFrame(Fe))};B.current=ye;let We=()=>{let S=Math.min(window.devicePixelRatio||1,2),P=Math.max(1,Math.round(Xe.clientWidth*S)),q=Math.max(1,Math.round(Xe.clientHeight*S));(Xe.width!==P||Xe.height!==q)&&(Xe.width=P,Xe.height=q),J(),ye()};m.current=S=>{if(ze=!1,oe(!1),!S)return;let P=new Image;P.crossOrigin="anonymous",P.decoding="async",P.onload=()=>{if(Q&&(P.naturalWidth&&P.naturalHeight&&X(P.naturalWidth/P.naturalHeight),!(!G||!ce)))try{G.bindTexture(G.TEXTURE_2D,se),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,!1),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,P),G.generateMipmap(G.TEXTURE_2D),ze=!0,oe(!0),J(),ye()}catch{ze=!1}},P.src=S},m.current(t);let we=new ResizeObserver(We);we.observe(Xe);let T=new IntersectionObserver(S=>{re=S.some(P=>P.isIntersecting),re&&ye()});return T.observe(De),We(),()=>{Q=!1,cancelAnimationFrame(ge),B.current=null,m.current=null,we.disconnect(),T.disconnect(),G&&(G.deleteTexture(se),G.deleteBuffer(Ue),G.deleteProgram(ce))}},[]);let b=De=>{if(De.pointerType==="touch"&&De.type==="pointermove"&&!De.buttons)return;let Ne=De.currentTarget.getBoundingClientRect();R.current={x:Mo((De.clientX-Ne.left)/Ne.width,0,1),y:Mo((De.clientY-Ne.top)/Ne.height,0,1),inside:!0},B.current?.()},Se=()=>{R.current={...R.current,inside:!1},B.current?.()},Te=()=>{fe&&W(De=>!De)};return(0,to.jsxs)("div",{ref:v,className:`holo-card${I?` ${I}`:""}`,role:fe?"button":"img",tabIndex:fe?0:void 0,"aria-label":a||void 0,"aria-pressed":fe?$:void 0,"data-ready":Z?"":void 0,"data-flippable":fe?"":void 0,onPointerEnter:b,onPointerMove:b,onPointerDown:b,onPointerLeave:Se,onPointerCancel:Se,onClick:Te,onKeyDown:De=>{!fe||De.key!=="Enter"&&De.key!==" "||(De.preventDefault(),De.repeat||Te())},style:{"--hc-w":`${u}px`,"--hc-ratio":E,"--hc-radius":`${h}px`,...f},children:[M?(0,to.jsx)("span",{ref:F,className:"holo-card__shadow","aria-hidden":"true"}):null,(0,to.jsxs)("div",{ref:g,className:"holo-card__rotor",children:[(0,to.jsxs)("div",{className:"holo-card__face holo-card__face--front",children:[t?(0,to.jsx)("img",{src:t,alt:"",draggable:!1}):null,(0,to.jsx)("canvas",{ref:C})]}),fe?(0,to.jsx)("div",{className:"holo-card__face holo-card__face--back",children:(0,to.jsx)("img",{src:e,alt:"",draggable:!1})}):null]})]})}var ia=Rt(vn());var Il=Rt(vn(),1),gM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none"},xl=(0,Il.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:a,absoluteStrokeWidth:n=!1,className:o="",altIcon:r,showAlt:s=!1,icon:i,primaryColor:l,secondaryColor:c,disableSecondaryOpacity:u=!1,...h},d)=>{let p=a!==void 0?n?Number(a)*24/Number(e):a:void 0,x=p!==void 0?{strokeWidth:p,stroke:"currentColor"}:{},M={ref:d,...gM,width:e,height:e,color:l||t,className:o,...x,...h},f=[...s&&r?r:i].sort(([,v],[,g])=>{let F=v.opacity!==void 0;return g.opacity!==void 0?1:F?-1:0}).map(([v,g])=>{let F=g.opacity!==void 0,C=F&&!u?g.opacity:void 0,w=c?{...g.stroke!==void 0?{stroke:F?c:l||t}:{fill:F?c:l||t}}:{};return(0,Il.createElement)(v,{...g,...x,...w,opacity:C,key:g.key})});return(0,Il.createElement)("svg",M,f)});xl.displayName="HugeiconsIcon";var Vs=[["path",{d:"M18.9905 19H19M18.9905 19C18.3678 19.6175 17.2393 19.4637 16.4479 19.4637C15.4765 19.4637 15.0087 19.6537 14.3154 20.347C13.7251 20.9374 12.9337 22 12 22C11.0663 22 10.2749 20.9374 9.68457 20.347C8.99128 19.6537 8.52349 19.4637 7.55206 19.4637C6.76068 19.4637 5.63218 19.6175 5.00949 19C4.38181 18.3776 4.53628 17.2444 4.53628 16.4479C4.53628 15.4414 4.31616 14.9786 3.59938 14.2618C2.53314 13.1956 2.00002 12.6624 2 12C2.00001 11.3375 2.53312 10.8044 3.59935 9.73817C4.2392 9.09832 4.53628 8.46428 4.53628 7.55206C4.53628 6.76065 4.38249 5.63214 5 5.00944C5.62243 4.38178 6.7556 4.53626 7.55208 4.53626C8.46427 4.53626 9.09832 4.2392 9.73815 3.59937C10.8044 2.53312 11.3375 2 12 2C12.6625 2 13.1956 2.53312 14.2618 3.59937C14.9015 4.23907 15.5355 4.53626 16.4479 4.53626C17.2393 4.53626 18.3679 4.38247 18.9906 5C19.6182 5.62243 19.4637 6.75559 19.4637 7.55206C19.4637 8.55858 19.6839 9.02137 20.4006 9.73817C21.4669 10.8044 22 11.3375 22 12C22 12.6624 21.4669 13.1956 20.4006 14.2618C19.6838 14.9786 19.4637 15.4414 19.4637 16.4479C19.4637 17.2444 19.6182 18.3776 18.9905 19Z",stroke:"currentColor",strokeWidth:"1.5",key:"0"}],["path",{d:"M9 12.8929C9 12.8929 10.2 13.5447 10.8 14.5C10.8 14.5 12.6 10.75 15 9.5",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",key:"1"}]];var vu=[["path",{d:"M7.42857 3.36201C11.3996 0.664089 17.136 2.12432 19.2301 6.41803M10.8571 21.9236C15.5839 22.5822 20 18.8952 20 14.2103V10.3333M7.42857 20.6058C5.35602 19.1977 4 16.8583 4 14.2103V9.75757C4 8.57285 4.27144 7.44988 4.75704 6.44444",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",key:"0"}],["path",{d:"M16 13.8C16 16.1196 14.2091 18 12 18C9.79086 18 8 16.1196 8 13.8V10.2C8 9.55584 8.13811 8.94555 8.38493 8.4M12 6C14.2091 6 16 7.8804 16 10.2",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",key:"1"}],["path",{d:"M12 10.5L12 13.5",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",key:"2"}]];var Dt=Rt(Ma()),vM={dark:{"--rc-base":"#1d1c22","--rc-shadow":"0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)","--rc-ink":"#f4f4f5","--rc-muted":"rgba(244, 244, 245, 0.6)","--rc-tile":"linear-gradient(180deg, #3a3644 0%, #27242f 100%)","--rc-tile-edge":"rgba(255, 255, 255, 0.07)","--rc-tile-highlight":"rgba(255, 255, 255, 0.12)","--rc-tile-shadow":"0 4px 10px -4px rgba(0, 0, 0, 0.7)","--rc-rim":"rgba(255, 255, 255, 0.07)","--rc-rim-highlight":"rgba(255, 255, 255, 0.1)"},light:{"--rc-base":"#e7e7ea","--rc-shadow":"0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)","--rc-ink":"#18181b","--rc-muted":"rgba(24, 24, 27, 0.6)","--rc-tile":"linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)","--rc-tile-edge":"rgba(24, 24, 27, 0.08)","--rc-tile-highlight":"rgba(255, 255, 255, 1)","--rc-tile-shadow":"0 4px 10px -5px rgba(24, 24, 27, 0.25)","--rc-rim":"rgba(24, 24, 27, 0.08)","--rc-rim-highlight":"rgba(255, 255, 255, 0.8)"}},FM=900,$h=1.2,yM=1400,SM=.35,_M=`#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,MM=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uVideo;
uniform sampler2D uCam;
uniform vec4 uVideoMap;
uniform vec4 uCamMap;
uniform vec2 uWeights;
uniform vec2 uLod;
float level(sampler2D source) {
  vec3 mean = pow(textureLod(source, vec2(0.5), 14.0).rgb, vec3(2.2));
  return pow(dot(mean, vec3(0.2126, 0.7152, 0.0722)), 1.0 / 2.2);
}
void main() {
  vec3 color = vec3(0.0);
  float mean = 0.0;
  if (uWeights.x > 0.0) {
    color += textureLod(uVideo, vUv * uVideoMap.xy + uVideoMap.zw, uLod.x).rgb * uWeights.x;
    mean += level(uVideo) * uWeights.x;
  }
  if (uWeights.y > 0.0) {
    color += textureLod(uCam, vUv * uCamMap.xy + uCamMap.zw, uLod.y).rgb * uWeights.y;
    mean += level(uCam) * uWeights.y;
  }
  fragColor = vec4(color, mean);
}`,bM=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uTexture;
uniform vec2 uStep;
uniform float uSigma;
void main() {
  vec4 sum = texture(uTexture, vUv);
  if (uSigma < 0.35) {
    fragColor = sum;
    return;
  }
  float falloff = -0.5 / (uSigma * uSigma);
  int radius = int(min(ceil(uSigma * 2.8), 40.0));
  float total = 1.0;
  for (int i = 1; i <= 40; i++) {
    if (i > radius) break;
    float offset = float(i);
    float weight = exp(offset * offset * falloff);
    sum += (texture(uTexture, vUv + uStep * offset) + texture(uTexture, vUv - uStep * offset)) * weight;
    total += 2.0 * weight;
  }
  fragColor = sum / total;
}`,CM=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uEnv;
uniform vec2 uEnvSize;
uniform vec2 uSize;
uniform float uRadius;
uniform float uScale;
uniform mat3 uRotate;
uniform float uCapture;
uniform float uBlur;
uniform float uRough;
uniform float uMetal;
uniform vec3 uTint;
uniform float uGray;
uniform float uWarp;
uniform float uWarpScale;
uniform float uShine;
uniform float uBevel;
uniform float uGlare;
uniform vec2 uPointer;
uniform float uTheme;

const float VIEW = ${FM.toFixed(1)};
const float OVERSCAN = ${$h.toFixed(2)};
const float CONTENT = 46.0;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy) * 2.0 - 1.0;
}

vec3 gradientNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  vec2 ga = hash2(i);
  vec2 gb = hash2(i + vec2(1.0, 0.0));
  vec2 gc = hash2(i + vec2(0.0, 1.0));
  vec2 gd = hash2(i + vec2(1.0, 1.0));
  float va = dot(ga, f);
  float vb = dot(gb, f - vec2(1.0, 0.0));
  float vc = dot(gc, f - vec2(0.0, 1.0));
  float vd = dot(gd, f - vec2(1.0, 1.0));
  float k = va - vb - vc + vd;
  float value = va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k;
  vec2 slope = ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd) + du * (u.yx * k + vec2(vb, vc) - va);
  return vec3(value, slope);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float erf(float x) {
  float x2 = x * x;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + 0.147 * x2) / (1.0 + 0.147 * x2)));
}

float band(float x, float halfWidth, float sigma) {
  float s = 1.4142136 * max(sigma, 0.0001);
  return 0.5 * (erf((x + halfWidth) / s) - erf((x - halfWidth) / s));
}

float strip(vec2 q, vec2 center, vec2 dir, float halfWidth, vec2 sigma) {
  vec2 normal = vec2(-dir.y, dir.x);
  return band(dot(q - center, normal), halfWidth, length(sigma * normal));
}

const vec2 SWEEP = vec2(0.5, 0.86);
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

float softbox(vec2 q, vec2 sigma) {
  float key = strip(q, vec2(-0.1, -0.16), normalize(SWEEP), 0.022, sigma + 0.018);
  float top = band(q.y + 0.6, 0.12, sigma.y + 0.05);
  float side = band(q.x - 0.46, 0.05, sigma.x + 0.05);
  return key + top * 0.8 + side * 0.35;
}

float room(vec2 q, vec2 sigma) {
  float fall = smoothstep(-0.55, 0.5, q.y);
  float flag = strip(q, vec2(0.24, -0.02), normalize(SWEEP), 0.09, sigma + 0.08);
  return mix(0.85, 0.12, fall) * (1.0 - 0.6 * flag);
}

vec4 sampleEnv(vec2 uv) {
  vec2 st = uv * uEnvSize - 0.5;
  vec2 i = floor(st);
  vec2 f = st - i;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1;
  vec2 g1 = w2 + w3;
  vec2 c0 = (i + 0.5 + w1 / g0 - 1.0) / uEnvSize;
  vec2 c1 = (i + 0.5 + w3 / g1 + 1.0) / uEnvSize;
  vec4 a = texture(uEnv, c0) * g0.x + texture(uEnv, vec2(c1.x, c0.y)) * g1.x;
  vec4 b = texture(uEnv, vec2(c0.x, c1.y)) * g0.x + texture(uEnv, c1) * g1.x;
  return a * g0.y + b * g1.y;
}

vec3 toLinear(vec3 c) {
  return pow(max(c, 0.0), vec3(2.2));
}

void main() {
  vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uSize;
  vec2 halfSize = uSize * 0.5;
  float r = min(uRadius, min(halfSize.x, halfSize.y));
  vec2 corner = abs(p) - halfSize + r;
  vec2 side = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
  float d;
  vec2 outward;
  if (corner.x > 0.0 && corner.y > 0.0) {
    d = length(corner) - r;
    outward = normalize(corner) * side;
  } else if (corner.x > corner.y) {
    d = corner.x - r;
    outward = vec2(side.x, 0.0);
  } else {
    d = corner.y - r;
    outward = vec2(0.0, side.y);
  }
  float coverage = clamp(0.5 - d * uScale, 0.0, 1.0);

  float chamferWidth = min(uBevel, max(r, 1.0));
  float chamfer = chamferWidth > 0.01 ? 1.0 - smoothstep(0.0, chamferWidth, -d) : 0.0;
  vec2 slope = outward * chamfer;

  vec2 wp = p / (220.0 * uWarpScale);
  vec3 w1 = gradientNoise(wp);
  vec3 w2 = gradientNoise(wp * 2.07 + 13.7);
  vec2 ripple = (w1.yz + w2.yz * 0.5) * uWarp;
  slope += ripple * 0.008;

  float grain = valueNoise(vec2(p.x * 0.008, p.y * 0.55)) * 0.45 + valueNoise(vec2(p.x * 0.019 + 3.7, p.y * 0.23)) * 0.35 + valueNoise(vec2(p.x * 0.004 + 9.2, p.y * 0.09)) * 0.2;
  float brush = uRough * uRough;
  slope.y += (grain - 0.5) * brush * 0.004;

  vec3 normal = uRotate * normalize(vec3(slope, 1.0));
  vec3 position = uRotate * vec3(p, 0.0);
  vec3 view = normalize(position - vec3(0.0, 0.0, VIEW));
  vec3 bounce = reflect(view, normal);
  vec2 q = bounce.xy / max(bounce.z, 0.2);

  vec2 footprint = fwidth(q);
  vec2 sigma = sqrt(vec2(uBlur / VIEW) * vec2(uBlur / VIEW) + footprint * footprint * 0.5);
  sigma += vec2(0.004, 0.05) * uRough;

  vec2 shift = clamp((q - p / VIEW) * CONTENT + ripple * 10.0, -uSize, uSize);
  vec2 cp = (p + shift) / (uSize * OVERSCAN);
  vec4 reflected = uCapture > 0.0 ? sampleEnv(vec2(0.5 + cp.x, 0.5 - cp.y)) : vec4(0.0, 0.0, 0.0, 1.0);
  vec3 captured = toLinear(reflected.rgb) * (0.5 / max(pow(reflected.a, 2.2), 0.02));
  captured = mix(vec3(dot(captured, LUMA)), captured, 1.0 - uGray);
  captured = pow(max(captured * 1.2, 0.0), vec3(mix(2.0, 1.5, uTheme)));

  vec3 scene = mix(vec3(room(q, sigma)), captured, uCapture * (1.0 - chamfer) * mix(1.0, 0.6, uTheme));
  scene *= 1.0 + (grain - 0.5) * brush * 0.3;

  vec2 toPointer = (uPointer - p) / (120.0 + uBlur * 4.0);
  vec2 spread = toPointer * vec2(1.0, 1.0 / (1.0 + 2.5 * uRough));
  float reach = dot(spread, spread);
  float glint = max(1.0 + 3.0 * dot(slope, toPointer), 0.0);
  float glare = (exp(-reach * 1.6) + exp(-reach * 0.35) * 0.15) * glint * uGlare * (1.0 + 0.8 * (grain - 0.5) * brush);
  float highlight = (softbox(q, sigma) * uShine + glare) * mix(0.4, 1.0, uMetal);

  vec3 dark = vec3(0.005, 0.005, 0.006) + uTint * (scene * 0.05 * uMetal + highlight * 0.36);
  vec3 light = uTint * (vec3(0.83, 0.83, 0.85) * (1.0 - 0.45 * uMetal * (1.0 - clamp(scene, 0.0, 1.0))) + highlight * 0.35);
  vec3 color = mix(dark, light, uTheme);
  color = min(color, 0.7) + 0.3 * (1.0 - exp(-max(color - 0.7, 0.0) / 0.3));
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));

  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  color = clamp(color, 0.0, 1.0);
  fragColor = vec4(color * coverage, coverage);
}`,ba=(t,e,a)=>Math.min(a,Math.max(e,t)),Nx=t=>typeof t=="number"?`${t}px`:t,TM=t=>{let e=String(t||"").trim(),a=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);if(a){let o=a[1].length===3?a[1].replace(/./g,r=>r+r):a[1];return[0,2,4].map(r=>parseInt(o.slice(r,r+2),16)/255)}let n=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(e);return n?[n[1],n[2],n[3]].map(o=>ba(parseFloat(o)/255,0,1)):[1,1,1]},Ox=(t,e,a)=>{let n=t.createShader(e);return n?(t.shaderSource(n,a),t.compileShader(n),t.getShaderParameter(n,t.COMPILE_STATUS)?n:(console.error(t.getShaderInfoLog(n)),t.deleteShader(n),null)):null},jh=(t,e)=>{let a=Ox(t,t.VERTEX_SHADER,_M),n=Ox(t,t.FRAGMENT_SHADER,e),o=a&&n?t.createProgram():null;if(!a||!n||!o)return a&&t.deleteShader(a),n&&t.deleteShader(n),null;if(t.attachShader(o,a),t.attachShader(o,n),t.bindAttribLocation(o,0,"aPosition"),t.linkProgram(o),t.deleteShader(a),t.deleteShader(n),!t.getProgramParameter(o,t.LINK_STATUS))return console.error(t.getProgramInfoLog(o)),t.deleteProgram(o),null;let r={},s=t.getProgramParameter(o,t.ACTIVE_UNIFORMS);for(let i=0;i<s;i++){let l=t.getActiveUniform(o,i);l&&(r[l.name]=t.getUniformLocation(o,l.name))}return{program:o,uniforms:r}},zx=(t,e,a,n)=>{let o=t/Math.max(1,e),r=o>a?a/o:1,s=o>a?1:o/a,i=n?-r:r;return[i,-s,.5-i*.5,.5+s*.5]},Hx=(t,e,a,n)=>{let o=t/Math.max(1,e),r=t*(o>n?n/o:1);return Math.max(0,Math.log2(Math.max(1,r/Math.max(1,a)))-.5)},AM=t=>{let e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"default"});if(!e)return null;let a=jh(e,MM),n=jh(e,bM),o=jh(e,CM);if(!a||!n||!o){for(let C of[a,n,o])C&&e.deleteProgram(C.program);return null}let r=(C,w)=>{let R=e.createTexture();return e.bindTexture(e.TEXTURE_2D,R),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,C?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,w),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,w),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),R},s=()=>{let C=r(!1,e.MIRRORED_REPEAT),w=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,w),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,C,0),e.bindFramebuffer(e.FRAMEBUFFER,null),{texture:C,framebuffer:w,width:1,height:1}},i=(C,w,R)=>{C.width===w&&C.height===R||(C.width=w,C.height=R,e.bindTexture(e.TEXTURE_2D,C.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,w,R,0,e.RGBA,e.UNSIGNED_BYTE,null))},l=e.createVertexArray();e.bindVertexArray(l);let c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST);let u={video:r(!0,e.CLAMP_TO_EDGE),cam:r(!0,e.CLAMP_TO_EDGE)},h=s(),d=s(),p=s(),x=new Float32Array(9),M=(C,w)=>(e.bindFramebuffer(e.FRAMEBUFFER,C?C.framebuffer:null),e.viewport(0,0,C?C.width:t.width,C?C.height:t.height),e.useProgram(w.program),w.uniforms),I=(C,w)=>{e.activeTexture(e.TEXTURE0+C),e.bindTexture(e.TEXTURE_2D,w)};return{upload:(C,w)=>{try{return e.bindTexture(e.TEXTURE_2D,u[C]),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,w),e.generateMipmap(e.TEXTURE_2D),!0}catch{return!1}},renderEnv:({width:C,height:w,scale:R,blur:B,roughness:m,video:_,cam:E})=>{let X=ba(2.5/Math.max(B,.01),.12,R),Z=Math.max(8,Math.ceil(C*$h*X)),oe=Math.max(8,Math.ceil(w*$h*X));i(h,Z,oe),i(d,Z,oe),i(p,Z,oe);let $=C/Math.max(1,w),W=1-(1-_.mix)*(1-E.mix),fe=W>0?E.mix/W:0,b=M(h,a);I(0,u.video),I(1,u.cam),e.uniform1i(b.uVideo,0),e.uniform1i(b.uCam,1),e.uniform4fv(b.uVideoMap,_.ready?zx(_.width,_.height,$,!1):[1,1,0,0]),e.uniform4fv(b.uCamMap,E.ready?zx(E.width,E.height,$,!0):[1,1,0,0]),e.uniform2f(b.uWeights,_.ready&&W>0?1-fe:0,E.ready?fe:0),e.uniform2f(b.uLod,_.ready?Hx(_.width,_.height,Z,$):0,E.ready?Hx(E.width,E.height,Z,$):0),e.drawArrays(e.TRIANGLES,0,3),b=M(d,n),I(0,h.texture),e.uniform1i(b.uTexture,0),e.uniform2f(b.uStep,1/Z,0),e.uniform1f(b.uSigma,B*X),e.drawArrays(e.TRIANGLES,0,3),b=M(p,n),I(0,d.texture),e.uniform1i(b.uTexture,0),e.uniform2f(b.uStep,0,1/oe),e.uniform1f(b.uSigma,(B*(1+1.5*m)+10*m)*X),e.drawArrays(e.TRIANGLES,0,3)},renderPlate:({width:C,height:w,rotateX:R,rotateY:B,capture:m,glare:_,pointerX:E,pointerY:X,settings:Z})=>{let oe=Math.cos(R),$=Math.sin(R),W=Math.cos(B),fe=Math.sin(B);x.set([W,$*fe,-oe*fe,0,oe,$,fe,-$*W,oe*W]);let b=M(null,o);I(0,p.texture),e.uniform1i(b.uEnv,0),e.uniform2f(b.uEnvSize,p.width,p.height),e.uniform2f(b.uSize,C,w),e.uniform1f(b.uRadius,Z.radius),e.uniform1f(b.uScale,t.width/Math.max(1,C)),e.uniformMatrix3fv(b.uRotate,!1,x),e.uniform1f(b.uCapture,m),e.uniform1f(b.uBlur,Z.blurStrength),e.uniform1f(b.uRough,Z.roughness),e.uniform1f(b.uMetal,Z.metalness),e.uniform3fv(b.uTint,Z.tint),e.uniform1f(b.uGray,Z.grayscale),e.uniform1f(b.uWarp,Z.warp),e.uniform1f(b.uWarpScale,Z.warpScale),e.uniform1f(b.uShine,Z.shine),e.uniform1f(b.uBevel,Z.bevel),e.uniform1f(b.uGlare,_),e.uniform2f(b.uPointer,E,X),e.uniform1f(b.uTheme,Z.theme),e.drawArrays(e.TRIANGLES,0,3)},dispose:()=>{if(!e.isContextLost()){for(let C of[h,d,p])e.deleteFramebuffer(C.framebuffer),e.deleteTexture(C.texture);e.deleteTexture(u.video),e.deleteTexture(u.cam),e.deleteBuffer(c),e.deleteVertexArray(l);for(let C of[a,n,o])e.deleteProgram(C.program)}}}},wM=({name:t="Alexander Doe",role:e="Senior Developer",badge:a="Verified",status:n="Active",statusColor:o="#22c55e",idLabel:r="ID number",idValue:s="8901 2345 6789",children:i,theme:l="dark",videoSrc:c,onWebcamError:u,tint:h="#ffffff",metalness:d=1,roughness:p=.3,blurStrength:x=6,grayscale:M=1,warp:I=.6,warpScale:f=1,shine:v=1,bevel:g=3,glare:F=.5,enableTilt:C=!0,tiltStrength:w=12,intro:R=!0,width:B=320,height:m=500,radius:_=24,className:E="",style:X})=>{let Z=(0,ia.useRef)(null),oe=(0,ia.useRef)(null),$=(0,ia.useRef)(null),W=(0,ia.useRef)(null),fe=(0,ia.useRef)(null),b=(0,ia.useRef)(null),Se=(0,ia.useRef)(u),[Te,De]=(0,ia.useState)(0),Ne=l==="light"?"light":"dark",Xe={tint:TM(h).map(se=>Math.pow(se,2.2)),metalness:ba(d,0,1),roughness:ba(p,0,1),blurStrength:ba(x,0,40),grayscale:ba(M,0,1),warp:ba(I,0,2),warpScale:ba(f,.2,4),shine:ba(v,0,3),bevel:ba(g,0,16),glare:ba(F,0,1),enableTilt:C,tiltStrength:ba(w,0,30),radius:Math.max(0,_),theme:Ne==="light"?1:0,intro:R},Oe=(0,ia.useRef)(Xe);Oe.current=Xe,Se.current=u,(0,ia.useEffect)(()=>{b.current?.()}),(0,ia.useLayoutEffect)(()=>{let se=Z.current;!se||!Oe.current.intro||window.matchMedia("(prefers-reduced-motion: reduce)").matches||(se.style.setProperty("--rc-presence","0"),se.style.setProperty("--rc-lift","14px"))},[]),(0,ia.useEffect)(()=>{let se=Z.current,Ue=oe.current,Pe=$.current,ze=W.current,be=fe.current;if(!se||!Ue||!Pe||!ze||!be)return;let ge=window.matchMedia("(prefers-reduced-motion: reduce)").matches,A=AM(Pe),re={p:0,v:0,target:0},Q={p:0,v:0,target:0},z={p:0,target:0},J={x:0,y:0},ie={width:Ue.offsetWidth,height:Ue.offsetHeight,scale:1},Fe=Qe=>({element:Qe,src:"",time:-1,ready:!1,failed:!1,width:0,height:0,mix:0}),ye={video:Fe(ze),cam:Fe(be)},We=1,we=0,T=0,S=null,P=0,q=0,ae=!0,ne=document.visibilityState!=="hidden",ke=!1,j="",Re=!1,Ve=()=>{let{enableTilt:Qe,tiltStrength:$e}=Oe.current,it=Qe&&!ge?$e:0,Ct=se.style;Ct.setProperty("--rc-rotate-x",`${(Q.p*it).toFixed(3)}deg`),Ct.setProperty("--rc-rotate-y",`${(-re.p*it).toFixed(3)}deg`);let Ra=1-Math.pow(1-We,3);Ct.setProperty("--rc-presence",Ra.toFixed(4)),Ct.setProperty("--rc-lift",`${((1-Ra)*14).toFixed(2)}px`)},Me=(Qe,$e)=>{let it=$e.element,Ct=it.srcObject?"stream":it.currentSrc;if(Ct!==$e.src&&($e.src=Ct,$e.failed=!1,$e.time=-1),!Ct)return $e.ready=!1,!1;if(it.error)return $e.failed=!0,!1;if(it.readyState<2||!it.videoWidth)return!1;let Ra=it.currentTime;return $e.ready&&Ra===$e.time?!1:!A||!A.upload(Qe,it)?($e.failed=!0,!1):($e.time=Ra,$e.width=it.videoWidth,$e.height=it.videoHeight,$e.ready=!0,!0)},V=(Qe,$e)=>{let it=Qe.ready&&!Qe.failed&&Qe.src?1:0,Ct=Qe.mix;return Qe.mix+=(it-Qe.mix)*(1-Math.exp(-$e/SM)),Math.abs(it-Qe.mix)<.002&&(Qe.mix=it),Qe.mix!==Ct},le=!1,ee=()=>{ie.width=Ue.offsetWidth,ie.height=Ue.offsetHeight,ie.scale=Math.min(window.devicePixelRatio||1,2);let Qe=Math.max(1,Math.round(ie.width*ie.scale)),$e=Math.max(1,Math.round(ie.height*ie.scale));(Pe.width!==Qe||Pe.height!==$e)&&(Pe.width=Qe,Pe.height=$e),Re=!0},Y=()=>{le=!0,L()},Ae=Qe=>{if(P=0,le&&(le=!1,ee()),ke)return;let $e=Math.min(.05,(Qe-q)/1e3||0);q=Qe;let it=Qe<T,Ct=it?24:120,Ra=it?9:16,Za=Math.max(1,Math.ceil($e/(1/120))),Nn=$e/Za;for(let de=0;de<Za;de++)for(let Ie of[re,Q])Ie.v+=(Ct*(Ie.target-Ie.p)-Ra*Ie.v)*Nn,Ie.p+=Ie.v*Nn;let $n=z.target>z.p?.18:it?.9:.45;z.p+=(z.target-z.p)*(1-Math.exp(-$e/$n)),We<1&&(We=ba((Qe-we)/650,0,1));let _o=Math.abs(re.target-re.p)>5e-4||Math.abs(Q.target-Q.p)>5e-4||Math.abs(re.v)>5e-4||Math.abs(Q.v)>5e-4||Math.abs(z.target-z.p)>.002||We<1;_o||(re.p=re.target,Q.p=Q.target,re.v=0,Q.v=0,z.p=z.target),Ve();let On=!1;if(A){ye.cam.mix<1&&Me("video",ye.video)&&(Re=!0),Me("cam",ye.cam)&&(Re=!0);for(let D of[ye.video,ye.cam])D.src&&!D.failed&&!D.element.paused&&(On=!0),V(D,$e)&&(Re=!0),D.mix>0&&D.mix<1&&(On=!0);let de=Oe.current,Ie=`${de.blurStrength}|${de.roughness}|${ie.width}|${ie.height}|${ie.scale}`;Ie!==j&&(j=Ie,Re=!0),Re&&(ye.video.mix>0||ye.cam.mix>0)&&A.renderEnv({width:ie.width,height:ie.height,scale:ie.scale,blur:de.blurStrength,roughness:de.roughness,video:ye.video,cam:ye.cam}),Re=!1;let y=(de.enableTilt&&!ge?de.tiltStrength:0)*(Math.PI/180);A.renderPlate({width:ie.width,height:ie.height,rotateX:Q.p*y,rotateY:-re.p*y,capture:1-(1-ye.video.mix)*(1-ye.cam.mix),glare:de.glare*z.p,pointerX:J.x,pointerY:J.y,settings:de})}(_o||On)&&ae&&ne&&(P=requestAnimationFrame(Ae))},L=()=>{P||ke||!ae||!ne||(q=performance.now(),P=requestAnimationFrame(Ae))};b.current=L;let he=(Qe,$e,it=!0)=>{re.target=ba(Qe,-1,1),Q.target=ba($e,-1,1),z.target=it?1:0,T=0,L()},ve=Qe=>{let $e=se.getBoundingClientRect();if(!$e.width||!$e.height)return;let it=(Qe.clientX-$e.left)/$e.width*2-1,Ct=(Qe.clientY-$e.top)/$e.height*2-1;J.x=it*ie.width*.5,J.y=Ct*ie.height*.5,he(it,Ct)},Be=()=>he(0,0,!1),xe=Qe=>{Qe.pointerType==="mouse"&&ve(Qe)},te=Qe=>{(Qe.pointerType==="mouse"||Qe.pointerId===S)&&ve(Qe)},He=Qe=>{Qe.pointerType==="mouse"&&Be()},Ke=Qe=>{Qe.pointerType!=="mouse"&&(S=Qe.pointerId,ve(Qe))},tt=Qe=>{Qe.pointerId===S&&(S=null,Be())};se.addEventListener("pointerenter",xe),se.addEventListener("pointermove",te),se.addEventListener("pointerleave",He),se.addEventListener("pointerdown",Ke),se.addEventListener("pointerup",tt),se.addEventListener("pointercancel",tt);let st=Qe=>{Qe.preventDefault(),ke=!0,cancelAnimationFrame(P),P=0},Ot=()=>De(Qe=>Qe+1);Pe.addEventListener("webglcontextlost",st),Pe.addEventListener("webglcontextrestored",Ot);let Yt=new ResizeObserver(()=>{Y(),L()});Yt.observe(Ue),Y();let gn=new IntersectionObserver(Qe=>{if(ae=Qe.some($e=>$e.isIntersecting),!ge)for(let $e of[ze,be])ae&&($e.currentSrc||$e.srcObject)?$e.play().catch(()=>{}):!ae&&$e.currentSrc&&!$e.srcObject&&$e.pause();L()});gn.observe(se);let Ht=()=>{ne=document.visibilityState!=="hidden",L()};document.addEventListener("visibilitychange",Ht);let kn=()=>L(),sa=["loadeddata","playing","seeked","emptied","error"];for(let Qe of[ze,be])for(let $e of sa)Qe.addEventListener($e,kn);return Oe.current.intro&&!ge&&Te===0&&(re.p=.62,Q.p=-.55,z.p=1,J.x=.62*ie.width*.5,J.y=-.55*ie.height*.5,We=0,we=performance.now(),T=performance.now()+yM),Ve(),L(),()=>{cancelAnimationFrame(P),b.current=null,Yt.disconnect(),gn.disconnect(),document.removeEventListener("visibilitychange",Ht),se.removeEventListener("pointerenter",xe),se.removeEventListener("pointermove",te),se.removeEventListener("pointerleave",He),se.removeEventListener("pointerdown",Ke),se.removeEventListener("pointerup",tt),se.removeEventListener("pointercancel",tt),Pe.removeEventListener("webglcontextlost",st),Pe.removeEventListener("webglcontextrestored",Ot);for(let Qe of[ze,be])for(let $e of sa)Qe.removeEventListener($e,kn);A?.dispose()}},[Te]),(0,ia.useEffect)(()=>{let se=W.current;if(se){if(!c){se.removeAttribute("src"),se.load(),b.current?.();return}return se.src=c,window.matchMedia("(prefers-reduced-motion: reduce)").matches||se.play().catch(()=>{}),b.current?.(),()=>se.pause()}},[c]);let G=Math.max(0,_),ce={...vM[Ne],"--rc-width":Nx(B),"--rc-height":Nx(m),"--rc-radius":`${G}px`,"--rc-pad":`${Math.round(ba(G*.8,16,22))}px`,"--rc-tile-radius":`${Math.round(ba(G*.5,8,14))}px`,"--rc-status":o};return(0,Dt.jsxs)("div",{ref:Z,className:`reflective-card ${E}`.trim(),style:{...ce,...X},children:[(0,Dt.jsxs)("div",{ref:oe,className:"reflective-card__body",children:[(0,Dt.jsx)("canvas",{ref:$,className:"reflective-card__canvas","aria-hidden":"true"}),(0,Dt.jsx)("div",{className:"reflective-card__content",children:i??(0,Dt.jsxs)(Dt.Fragment,{children:[(a||n)&&(0,Dt.jsxs)("div",{className:"reflective-card__header",children:[a&&(0,Dt.jsxs)("span",{className:"reflective-card__badge",children:[(0,Dt.jsx)(xl,{icon:Vs,size:16,strokeWidth:1.8}),a]}),n&&(0,Dt.jsxs)("span",{className:"reflective-card__status",children:[(0,Dt.jsx)("span",{className:"reflective-card__dot"}),n]})]}),(0,Dt.jsxs)("div",{className:"reflective-card__identity",children:[t&&(0,Dt.jsx)("h3",{className:"reflective-card__name",children:t}),e&&(0,Dt.jsx)("p",{className:"reflective-card__role",children:e})]}),(r||s)&&(0,Dt.jsxs)("div",{className:"reflective-card__footer",children:[(0,Dt.jsxs)("div",{className:"reflective-card__id",children:[r&&(0,Dt.jsx)("span",{className:"reflective-card__label",children:r}),s&&(0,Dt.jsx)("span",{className:"reflective-card__value",children:s})]}),(0,Dt.jsx)("span",{className:"reflective-card__tile",children:(0,Dt.jsx)(xl,{icon:vu,size:22,strokeWidth:1.6})})]})]})}),(0,Dt.jsx)("span",{className:"reflective-card__rim"})]}),(0,Dt.jsx)("video",{ref:W,className:"reflective-card__media",muted:!0,loop:!0,playsInline:!0,crossOrigin:"anonymous","aria-hidden":"true"}),(0,Dt.jsx)("video",{ref:fe,className:"reflective-card__media",muted:!0,playsInline:!0,"aria-hidden":"true"})]})},Vx=(0,ia.memo)(wM);var ha=Rt(vn()),y_=Rt(nS());var Ar=Rt(vn());var M0=Rt(Ma()),oS="10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",rS=8,_0=320,sT=/^(currentcolor|inherit)$/i,iT=.15,lT=.62,Ln=(t,e,a,n)=>t+(e-t)*(1-Math.exp(-a/n)),_c=t=>Math.min(1,Math.max(0,Number(t)||0)),wi=(t,e,a)=>{let n=_c((a-t)/(e-t));return n*n*(3-2*n)},fo=(...t)=>{let e=2166136261;for(let a of t)e=Math.imul(e^(a|0),16777619),e^=e>>>13,e=Math.imul(e,1540483477),e^=e>>>15;return(e>>>0)/4294967296},sS=t=>t>0?`+${t}`:t<0?`\u2212${-t}`:"0",cT=({text:t="React Bits",fontFamily:e="",fontWeight:a=600,fontSize:n=150,letterSpacing:o=-.05,color:r="currentColor",accentColor:s="currentColor",align:i="center",reach:l=200,softness:c=.7,dashLength:u=4,dashGap:h=2,strokeWidth:d=1.5,lineStyle:p="dashed",reveal:x="letter",specks:M=15,selection:I=!0,labels:f=!0,draggable:v=!0,bounce:g=.4,sweep:F=!0,speed:C=1,clickKick:w=!0,intro:R="none",introDuration:B=2,guides:m=!1,className:_="",style:E})=>{let X=(0,Ar.useRef)(null),Z=(0,Ar.useRef)(null),oe=(0,Ar.useRef)(null),$=(0,Ar.useRef)(()=>{});return(0,Ar.useEffect)(()=>{oe.current={text:t,fontFamily:e,fontWeight:a,fontSize:n,letterSpacing:o,color:r,accentColor:s,align:i,reach:l,softness:c,dashLength:u,dashGap:h,strokeWidth:d,lineStyle:p,reveal:x,specks:M,selection:I,labels:f,draggable:v,bounce:g,sweep:F,speed:C,clickKick:w,intro:R,introDuration:B,guides:m},$.current()}),(0,Ar.useEffect)(()=>{let W=X.current,fe=Z.current,b=fe?.getContext("2d"),Se=document.createElement("canvas"),Te=Se.getContext("2d");if(!W||!fe||!b||!Te)return;let De=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,Ne=1,Xe=1,Oe=1,G=0,ce=performance.now(),se=!1,Ue=!0,Pe="",ze=!0,be="",ge=null,A=[],re=0,Q=0,z=0,J=!1,ie=-1,Fe="",ye=0,We="",we=!1,T=!document.fonts,S=0,P=[],q={x:0,y:0,time:0,index:-1},ae={x:0,y:0,inside:!1},ne={x:0,y:0},ke={x:0,y:0},j={x1:0,y1:0,x2:0,y2:0,alpha:0,index:-1},Re=()=>{Pe="",$.current()},Ve=()=>{T=!0,Re()},Me=de=>de.fontFamily||getComputedStyle(W).fontFamily||"sans-serif",V=(de,Ie)=>`${de.fontWeight} ${Ie}px ${Me(de)}`,le=de=>{let Ie=getComputedStyle(W).color||"#000000",y=D=>!D||sT.test(String(D).trim())?Ie:D;return{ink:y(de.color),accent:y(de.accentColor)}},ee=(de,Ie,y)=>{de.font=V(Ie,y),"letterSpacing"in de&&(de.letterSpacing=`${Ie.letterSpacing*y}px`),de.textAlign="left",de.textBaseline="alphabetic"},Y=(de,Ie,y,D,O)=>{let k=Math.ceil(de.strokeWidth*2+4),N=y.box.x1-k,U=y.box.y1-k,K=y.box.x2-y.box.x1+k*2,pe=y.box.y2-y.box.y1+k*2,ue=document.createElement("canvas");ue.addEventListener("contextrestored",Re),ue.width=Math.max(1,Math.ceil(K*Oe)),ue.height=Math.max(1,Math.ceil(pe*Oe));let _e=ue.getContext("2d");return _e?(_e.setTransform(Oe,0,0,Oe,-N*Oe,-U*Oe),ee(_e,de,Ie.size),D?(_e.lineJoin="round",_e.lineWidth=de.strokeWidth*2,_e.lineCap="butt",_e.strokeStyle=O,de.lineStyle!=="solid"&&_e.setLineDash([Math.max(1,de.dashLength),Math.max(1,de.dashGap)]),_e.strokeText(y.char,y.x,Ie.baseline),_e.setLineDash([]),_e.globalCompositeOperation="destination-out",_e.fillStyle="#000000",_e.fillText(y.char,y.x,Ie.baseline),_e.globalCompositeOperation="source-over"):(_e.fillStyle=O,_e.fillText(y.char,y.x,Ie.baseline)),{image:ue,left:N,top:U}):{image:ue,left:N,top:U}},Ae=(de,Ie)=>{let y=[de.text,Me(de),de.fontWeight,de.fontSize,de.letterSpacing,de.align,Ie,de.dashLength,de.dashGap,de.strokeWidth,de.lineStyle,Ne,Xe,Oe].join("|");if(y===Pe&&ge)return ge;Pe=y;let D=V(de,64);document.fonts&&D!==be&&(be=D,document.fonts.load(D,de.text).then(Re,Re));let O=Te;ee(O,de,de.fontSize);let k=O.measureText(de.text),N=Math.min(1,Ne*.9/Math.max(k.actualBoundingBoxLeft+k.actualBoundingBoxRight,1),Xe*.66/Math.max(k.actualBoundingBoxAscent+k.actualBoundingBoxDescent,1)),U=de.fontSize*N;ee(O,de,U),k=O.measureText(de.text);let K=k.actualBoundingBoxLeft+k.actualBoundingBoxRight,pe=k.actualBoundingBoxAscent+k.actualBoundingBoxDescent,ue=Ne*.05,Le=(de.align==="left"?ue:de.align==="right"?Ne-ue-K:(Ne-K)/2)+k.actualBoundingBoxLeft,Ee=(Xe-pe)/2+k.actualBoundingBoxAscent,Je=Ee-O.measureText("x").actualBoundingBoxAscent,Ye=Ee-O.measureText("H").actualBoundingBoxAscent,et=Ee-O.measureText("d").actualBoundingBoxAscent,nt=Ee+O.measureText("p").actualBoundingBoxDescent,ot=Ee-k.actualBoundingBoxAscent,me=Ee+k.actualBoundingBoxDescent,Ze=Math.min(ot,Ye)-2,je=Math.max(me,Ee)+2,at={size:U,baseline:Ee,left:Le-k.actualBoundingBoxLeft,right:Le+k.actualBoundingBoxRight,top:ot,bottom:me,lines:[{y:Ee,label:"baseline"},{y:Je,label:"x-height"},{y:Ye,label:"cap height"},...Ye-et>Math.max(11,U*.06)?[{y:et,label:"ascender"}]:[],{y:nt,label:"descender"}],bands:[{y0:Je,y1:Ee,up:!0,order:0},{y0:Ye,y1:Je,up:!0,order:1},{y0:Ze,y1:Ye,up:!0,order:2},{y0:Ee,y1:je,up:!1,order:1}].filter(mt=>mt.y1-mt.y0>.5)};ge=at;let wt=Array.from(de.text),rt=A;A=[];let pa="";return wt.forEach((mt,Zt)=>{pa+=mt;let ea=O.measureText(mt),Et=Le+O.measureText(pa).width-ea.width;if(!mt.trim())return;let Kt={char:mt,x:Et,box:{x1:Et-ea.actualBoundingBoxLeft,y1:Ee-ea.actualBoundingBoxAscent,x2:Et+ea.actualBoundingBoxRight,y2:Ee+ea.actualBoundingBoxDescent}},Ka=rt[A.length],Da=Ka?.char===mt&&Ka.index===Zt;A.push({...Kt,offset:Da?Ka.offset:{x:0,y:0},velocity:Da?Ka.velocity:{x:0,y:0},outline:Da?Ka.outline:0,shown:Da?Ka.shown:1,cells:null,assembled:0,index:Zt,fill:Y(de,at,Kt,!1,Ie),dashes:Y(de,at,Kt,!0,Ie)})}),ie>=0&&A[ie]?.index!==rt[ie]?.index&&(ie=-1),j.index>=0&&A[j.index]?.char!==rt[j.index]?.char&&(j.index=-1),at},L=(de,Ie)=>{if(!ge||Ie<ge.top-24||Ie>ge.bottom+24)return-1;let y=-1,D=1/0;return A.forEach((O,k)=>{let N=O.box.x1+O.offset.x,U=O.box.x2+O.offset.x,K=de<N?N-de:de>U?de-U:0;K<D&&(D=K,y=k)}),D<28?y:-1},he=(de,Ie,y,D,O,k)=>{let N=Math.min(1,Math.max(0,1-k)),U=de.createRadialGradient(Ie,y,0,Ie,y,D);if(U.addColorStop(0,`rgba(0, 0, 0, ${O})`),N>.995)return U.addColorStop(.995,`rgba(0, 0, 0, ${O})`),U.addColorStop(1,"rgba(0, 0, 0, 0)"),U;for(let K=0;K<=rS;K++){let pe=K/rS,ue=pe*pe*(3-2*pe);U.addColorStop(N+(1-N)*pe,`rgba(0, 0, 0, ${O*(1-ue)})`)}return U},ve=(de,Ie,y,D,O,k)=>{de.drawImage(Ie.image,Math.round((Ie.left+y)*Oe-O),Math.round((Ie.top+D)*Oe-k))},Be=de=>{let Ie=de.reach*Oe,y=ke.x*Oe,D=ke.y*Oe;b.globalCompositeOperation="destination-out",b.fillStyle=he(b,y,D,Ie,re,de.softness),b.fillRect(y-Ie,D-Ie,Ie*2,Ie*2),b.globalCompositeOperation="source-over";let O=Math.max(0,Math.floor(y-Ie)),k=Math.max(0,Math.floor(D-Ie)),N=Math.min(fe.width,Math.ceil(y+Ie)),U=Math.min(fe.height,Math.ceil(D+Ie));if(N<=O||U<=k)return;let K=N-O,pe=U-k;(Se.width<K||Se.height<pe)&&(Se.width=Math.max(Se.width,K),Se.height=Math.max(Se.height,pe)),Te.setTransform(1,0,0,1,0,0),Te.globalCompositeOperation="source-over",Te.clearRect(0,0,K,pe);for(let ue of A)ve(Te,ue.dashes,ue.offset.x,ue.offset.y,O,k);Te.globalCompositeOperation="destination-in",Te.fillStyle=he(Te,y-O,D-k,Ie,1,de.softness),Te.fillRect(0,0,K,pe),Te.globalCompositeOperation="source-over",b.globalAlpha=re,b.drawImage(Se,0,0,K,pe,O,k,K,pe),b.globalAlpha=1},xe=de=>(Math.round(de*Oe)+.5)/Oe,te=(de,Ie,y)=>{let D=(de%(2*(Ie+y))+2*(Ie+y))%(2*(Ie+y));return D<Ie?[j.x1+D,j.y1,0,-1]:(D-=Ie,D<y?[j.x2,j.y1+D,1,0]:(D-=y,D<Ie?[j.x2-D,j.y2,0,1]:(D-=Ie,[j.x1,j.y2-D,-1,0])))},He=(de,Ie,y)=>{let D=j.x2-j.x1,O=j.y2-j.y1;if(D<2||O<2)return;let k=2*(D+O),N=j.index+1,U=3;b.fillStyle=y,b.strokeStyle=y;for(let K=0;K<de.specks;K++){let pe=.5+fo(N,K,11)*1.2,ue=z/pe+fo(N,K,17),_e=Math.floor(ue),Le=ue-_e;if(Le>.7)continue;let[Ee,Je,Ye,et]=te(fo(N,K,_e)*k,D,O),nt=fo(N,K,_e,2),ot=nt<.46?2:nt<.7?3:nt<.84?5:nt<.94?8:11,me=ot>=8,Ze=(me?9:4)+Math.floor(fo(N,K,_e,1)*5)*U,je=j.x1+Math.round((Ee+Ye*Ze-j.x1)/U)*U,at=j.y1+Math.round((Je+et*Ze-j.y1)/U)*U,wt=fo(N,K,_e,3),rt=Le<.06||Le>.32&&Le<.36?.35:1,pa=Ie*(me?.3+.4*wt:.3+.6*wt)*rt,mt=Math.round(je-ot/2),Zt=Math.round(at-ot/2);b.globalAlpha=pa,wt<.26||me&&wt<.78?(b.strokeRect(mt+.5,Zt+.5,ot,ot),me&&wt>.5&&b.fillRect(Math.round(je)-1,Math.round(at)-1,2,2)):b.fillRect(mt,Zt,ot,ot)}for(let K=0;K<2;K++){let pe=(z*.42*de.speed+K*.5)*k;for(let ue=0;ue<4;ue++){let[_e,Le]=te(pe-ue*6,D,O),Ee=ue===0?3:2;b.globalAlpha=Ie*[.95,.55,.32,.16][ue],b.fillRect(Math.round(_e-Ee/2),Math.round(Le-Ee/2),Ee,Ee)}}b.globalAlpha=1},Ke=(de,Ie)=>{let y=A[j.index];if(!y||j.alpha<.01)return;let D=j.alpha,O=xe(j.x1),k=xe(j.y1),N=xe(j.x2),U=xe(j.y2);b.setTransform(Oe,0,0,Oe,0,0),b.fillStyle=Ie,b.strokeStyle=Ie,b.lineWidth=1;let K=Math.hypot(y.offset.x,y.offset.y);if(K>1){let ue=(y.box.x1+y.box.x2)/2,_e=(y.box.y1+y.box.y2)/2;b.beginPath(),b.moveTo(ue,_e),b.lineTo(ue+y.offset.x,_e+y.offset.y),b.setLineDash([3,4]),b.globalAlpha=.45*D,b.stroke(),b.setLineDash([]),b.beginPath(),b.rect(Math.round(ue)-2,Math.round(_e)-2,4,4),b.globalAlpha=.7*D,b.fill()}b.beginPath(),b.rect(O,k,N-O,U-k),b.globalAlpha=.5*D,b.stroke(),b.beginPath();for(let[ue,_e]of[[O,k],[N,k],[N,U],[O,U]])b.rect(Math.round(ue)-2,Math.round(_e)-2,5,5);if(b.globalAlpha=.95*D,b.fill(),b.globalAlpha=1,de.specks>0&&He(de,D,Ie),!de.labels)return;b.font=oS,b.textAlign="left",b.textBaseline="bottom",b.fillStyle=Ie,b.globalAlpha=.62*D;let pe=K>1?`${sS(Math.round(y.offset.x))}, ${sS(Math.round(-y.offset.y))}`:`${y.char}  ${Math.round(y.box.x2-y.box.x1)} \xD7 ${Math.round(y.box.y2-y.box.y1)}`;b.fillText(pe,Math.round(j.x1),Math.round(j.y1)-7),b.globalAlpha=1},tt=(de,Ie,y,D,O)=>{let k=Math.max(12,Ie.size*.12),N=Math.round(Ie.left-k),U=Math.round(Ie.right+k),K=Ne-U>N;b.setTransform(Oe,0,0,Oe,0,0),b.strokeStyle=y,b.fillStyle=y,b.lineWidth=1,b.font=oS,b.textBaseline="middle",b.textAlign=K?"left":"right",Ie.lines.forEach((pe,ue)=>{let _e=O(ue);if(_e<=.001)return;let Le=xe(pe.y),Ee=N+(U-N)*_e;b.globalAlpha=D*.4,b.beginPath(),b.moveTo(N,Le),b.lineTo(Ee,Le),b.stroke(),b.globalAlpha=D*.9,b.fillRect(N-1,Math.round(pe.y)-1,3,3),b.fillRect(Math.round(Ee)-1,Math.round(pe.y)-1,3,3),de.labels&&(b.globalAlpha=D*.62*wi(.7,1,_e),b.fillText(pe.label,K?U+8:N-8,Math.round(pe.y)))}),b.textAlign="left",b.setTransform(1,0,0,1,0,0),b.globalAlpha=1},st=(de,Ie)=>{if(de.cells)return de.cells;let y=de.fill,D=Math.max(3,Math.round(Ie.size/26)),O=y.image.width,k=y.image.height,N=y.image.getContext("2d"),U=[];if(de.cells=U,de.assembled=0,!N||O<2||k<2)return U;let K=N.getImageData(0,0,O,k).data,pe=Math.floor(y.left/D)*D,ue=Math.floor(y.top/D)*D,_e=Math.ceil((y.left+O/Oe-pe)/D)+1,Le=Math.ceil((y.top+k/Oe-ue)/D)+1,Ee=new Uint8Array(_e*Le);for(let et=0;et<k;et++)for(let nt=0;nt<O;nt++){if(K[(et*O+nt)*4+3]<24)continue;let ot=Math.floor((y.left+nt/Oe-pe)/D),me=Math.floor((y.top+et/Oe-ue)/D);Ee[me*_e+ot]=1}let Je=(de.box.x1+de.box.x2)/2,Ye=_c((Je-Ie.left)/Math.max(1,Ie.right-Ie.left));for(let et=0;et<Ee.length;et++){if(!Ee[et])continue;let nt=fo(de.index,et,1)*Math.PI*2,ot=Ie.size*(.25+.6*fo(de.index,et,2)),me=.03+.36*Ye+.12*fo(de.index,et,3),Ze=me+.3+.14*fo(de.index,et,4);U.push({x:pe+et%_e*D,y:ue+Math.floor(et/_e)*D,size:D,dx:Math.cos(nt)*ot,dy:Math.sin(nt)*ot*.7,start:me,land:Ze}),de.assembled=Math.max(de.assembled,Ze)}return U},Ot=(de,Ie,y)=>{let D=Math.round(de*Oe),O=Math.round(Ie*Oe);return[D,O,Math.round((de+y)*Oe)-D,Math.round((Ie+y)*Oe)-O]},Yt=(de,Ie,y)=>{let D=de.cells||[];b.save(),b.beginPath();let O=0;for(let k of D){if(Ie<k.land)continue;let[N,U,K,pe]=Ot(k.x,k.y,k.size);b.rect(N,U,K,pe),O++}O&&(b.clip(),ve(b,de.fill,0,0,0,0)),b.restore(),b.fillStyle=y;for(let k of D){if(Ie<k.start||Ie>=k.land)continue;let N=(Ie-k.start)/(k.land-k.start),U=1-Math.pow(1-N,4),K=k.size*(.4+.6*U),pe=k.x+(k.size-K)/2+k.dx*(1-U),ue=k.y+(k.size-K)/2+k.dy*(1-U),[_e,Le,Ee,Je]=Ot(pe,ue,K);b.globalAlpha=Math.min(1,N*4)*(.55+.45*U),b.fillRect(_e,Le,Math.max(1,Ee),Math.max(1,Je))}b.globalAlpha=1},gn=(de,Ie,y,D)=>{let O=de.fill,k=Math.floor(O.left*Oe),N=Math.floor(O.top*Oe),U=O.image.width+2,K=O.image.height+2,pe=_c((y-.24-.28*Ie)/.48),ue=[];for(let Le of D.bands){let Ee=wi(.3*Le.order,.3*Le.order+.4,pe);if(Ee<=0)continue;let Je=(Le.y1-Le.y0)*Ee,Ye=Math.round((Le.up?Le.y1-Je:Le.y0)*Oe),et=Math.round((Le.up?Le.y1:Le.y0+Je)*Oe);et>Ye&&ue.push([Ye,et-Ye])}let _e=wi(.08+.2*Ie,.22+.2*Ie,y);if(_e>.001){b.save(),b.beginPath(),b.rect(k-2,N-2,U+2,K+2);for(let[Le,Ee]of ue)b.rect(k-2,Le,U+2,Ee);b.clip("evenodd"),b.globalAlpha=_e,ve(b,de.dashes,0,0,0,0),b.restore()}if(ue.length){b.save(),b.beginPath();for(let[Le,Ee]of ue)b.rect(k-2,Le,U+2,Ee);b.clip(),ve(b,de.fill,0,0,0,0),b.restore()}b.globalAlpha=1},Ht=de=>{let Ie=(ge?ge.size:120)*11;P.push({index:de,at:z,velocity:Ie});for(let y=1;y<A.length;y++){let D=Ie*Math.pow(lT,y);if(D<30)break;for(let O of[de-y,de+y])O>=0&&O<A.length&&P.push({index:O,at:z+y*.055,velocity:D})}$.current()},kn=de=>{G=0;let Ie=oe.current;if(!Ie)return;if(ze){ze=!1,Ne=Math.max(1,W.clientWidth),Xe=Math.max(1,W.clientHeight),Oe=Math.min(window.devicePixelRatio||1,2);let me=Math.round(Ne*Oe),Ze=Math.round(Xe*Oe);fe.width!==me&&(fe.width=me),fe.height!==Ze&&(fe.height=Ze)}let y=Math.min(.05,Math.max(.001,(de-ce)/1e3));ce=de;let{ink:D,accent:O}=le(Ie),k=Ae(Ie,D),N=2*Math.sqrt(_0)*(1-_c(Ie.bounce)*.96);Ie.intro!==We&&(We=Ie.intro,ye=0);let U=We!=="none"&&!De&&A.length>0;U&&T&&(ye+=y);let K=U?_c((ye-iT)/Math.max(.3,Ie.introDuration)):1;we=U&&K<1;let pe=!we&&Ie.sweep&&!De&&!ae.inside&&ie<0;pe&&(Q+=y*Ie.speed),z+=y;let ue=ae.x,_e=ae.y;pe&&(ue=k.left+(k.right-k.left)*(.5-.5*Math.cos(Q*.45)),_e=k.top+(k.bottom-k.top)*(.45+.1*Math.sin(Q*.8)));let Le=!we&&(ae.inside||pe||ie>=0);if(Le&&!J&&(ke.x=ue,ke.y=_e),Le){let me=ae.inside?.05:.22;ke.x=Ln(ke.x,ue,y,me),ke.y=Ln(ke.y,_e,y,me)}J=Le,re=Ln(re,Ie.reveal==="area"&&Le&&ie<0?1:0,y,.16);for(let me=P.length-1;me>=0;me--){if(P[me].at>z)continue;let Ze=A[P[me].index];Ze&&(Ze.velocity.y-=P[me].velocity),P.splice(me,1)}let Ee=!1;A.forEach((me,Ze)=>{if(Ze===ie){me.offset.x=Ln(me.offset.x,ae.x-ne.x,y,.03),me.offset.y=Ln(me.offset.y,ae.y-ne.y,y,.03),me.velocity.x=0,me.velocity.y=0,Ee=!0;return}let{offset:je,velocity:at}=me;if(Math.abs(je.x)<.05&&Math.abs(je.y)<.05&&Math.hypot(at.x,at.y)<.5){je.x=0,je.y=0,at.x=0,at.y=0;return}at.x+=(-_0*je.x-N*at.x)*y,at.y+=(-_0*je.y-N*at.y)*y,je.x+=at.x*y,je.y+=at.y*y,Ee=!0});let Je=-1;if(we&&We==="type"){let me=.86/A.length,Ze=Math.min(A.length-1,Math.floor(K/me));Je=K<.93?Ze:-1,A.forEach((je,at)=>{je.shown=at<Ze?1:at===Ze?wi(0,me*.3,K-at*me):0})}else A.forEach(me=>{me.shown=1});let Ye=we?Je:ie>=0?ie:Le?L(ke.x,ke.y):-1;if(Ye>=0&&Ie.selection){let me=A[Ye],Ze=me.box.x1+me.offset.x-6,je=me.box.y1+me.offset.y-6,at=me.box.x2+me.offset.x+6,wt=me.box.y2+me.offset.y+6;(j.index<0||j.alpha<.02)&&(j.x1=Ze,j.y1=je,j.x2=at,j.y2=wt);let rt=Ye===ie?.02:.08;j.x1=Ln(j.x1,Ze,y,rt),j.y1=Ln(j.y1,je,y,rt),j.x2=Ln(j.x2,at,y,rt),j.y2=Ln(j.y2,wt,y,rt),j.index=Ye}j.alpha=Ln(j.alpha,Ye>=0&&Ie.selection?1:0,y,.1),A.forEach((me,Ze)=>{let je=we?We==="type"&&(Ze===Je||Je>=0&&Ze>Je)?1:0:Ie.reveal==="letter"&&Ze===Ye&&Ze!==ie?1:0;we&&me.shown===0&&(me.outline=je),me.outline=Ln(me.outline,je,y,.09),Math.abs(me.outline-je)>.002?Ee=!0:me.outline=je}),S=Ln(S,Ie.guides&&!we&&(Ye>=0||re>.4)?1:0,y,.14);let et=!we&&Ye>=0&&ae.inside,nt=ie>=0?"grabbing":et&&Ie.draggable?"grab":et&&Ie.clickKick?"pointer":"";nt!==Fe&&(Fe=nt,W.style.cursor=nt),b.setTransform(1,0,0,1,0,0),b.globalCompositeOperation="source-over",b.globalAlpha=1,b.clearRect(0,0,fe.width,fe.height);for(let me of A){let Ze=Math.hypot(me.offset.x,me.offset.y);Ze>1&&(b.globalAlpha=Math.min(1,Ze/24)*.55,ve(b,me.dashes,0,0,0,0),b.globalAlpha=1)}we&&We==="metrics"?tt(Ie,k,O,1-wi(.84,1,K),me=>wi(.02+.04*me,.2+.04*me,K)):S>.005&&tt(Ie,k,O,S*.6,()=>1),A.forEach((me,Ze)=>{if(we&&We==="assemble"&&(st(me,k),K<me.assembled)){Yt(me,K,O);return}if(we&&We==="metrics"){let je=A.length>1?Ze/(A.length-1):0;if(K<.72+.28*je){gn(me,je,K,k);return}}me.shown<.001||(me.outline<.999&&(b.globalAlpha=(1-me.outline)*me.shown,ve(b,me.fill,me.offset.x,me.offset.y,0,0)),me.outline>.001&&(b.globalAlpha=me.outline*me.shown,ve(b,me.dashes,me.offset.x,me.offset.y,0,0)),b.globalAlpha=1)}),re>.001&&Be(Ie),Ke(Ie,O);let ot=Ee||we||P.length>0||S>.005&&S<.995||Math.abs(re-(Ie.reveal==="area"&&Le&&ie<0?1:0))>.002||j.alpha>.01&&j.alpha<.99;(Le||ot)&&se&&Ue&&(G=requestAnimationFrame(kn))},sa=()=>{G||!se||!Ue||(ce=performance.now(),G=requestAnimationFrame(kn))};$.current=sa;let Qe=()=>{ze=!0,sa()},$e=de=>{let Ie=W.getBoundingClientRect();ae.x=de.clientX-Ie.left,ae.y=de.clientY-Ie.top},it=de=>{$e(de),ae.inside=!0,sa()},Ct=()=>{ie>=0||(ae.inside=!1,sa())},Ra=de=>{$e(de),ae.inside=!0;let Ie=oe.current,y=de.pointerType!=="mouse"||de.button===0,D=we||!y?-1:L(ae.x,ae.y);q.x=ae.x,q.y=ae.y,q.time=performance.now(),q.index=D,Ie?.draggable&&D>=0&&(ie=D,ne.x=ae.x-A[D].offset.x,ne.y=ae.y-A[D].offset.y,W.setPointerCapture?.(de.pointerId)),sa()},Za=de=>{if(ie>=0){ie=-1,W.releasePointerCapture?.(de.pointerId);let Ie=W.getBoundingClientRect();ae.inside=de.clientX>=Ie.left&&de.clientX<=Ie.right&&de.clientY>=Ie.top&&de.clientY<=Ie.bottom}if(de.type==="pointerup"&&q.index>=0&&oe.current?.clickKick&&!De&&performance.now()-q.time<450){let Ie=W.getBoundingClientRect();Math.hypot(de.clientX-Ie.left-q.x,de.clientY-Ie.top-q.y)<6&&Ht(q.index)}q.index=-1,sa()};W.addEventListener("pointermove",it,{passive:!0}),W.addEventListener("pointerenter",it,{passive:!0}),W.addEventListener("pointerdown",Ra,{passive:!0}),W.addEventListener("pointerup",Za,{passive:!0}),W.addEventListener("pointercancel",Za,{passive:!0}),W.addEventListener("pointerleave",Ct,{passive:!0}),fe.addEventListener("contextrestored",Re);let Nn=new ResizeObserver(Qe);Nn.observe(W),window.addEventListener("resize",Qe,{passive:!0});let $n=new IntersectionObserver(([de])=>{se=de.isIntersecting,sa()});$n.observe(W);let _o=new MutationObserver(sa);for(let de of[document.documentElement,document.body])de&&_o.observe(de,{attributes:!0,attributeFilter:["class","style","data-theme"]});let On=window.matchMedia?.("(prefers-color-scheme: dark)");return On?.addEventListener?.("change",sa),document.fonts&&document.fonts.ready.then(Ve,Ve),Qe(),()=>{Ue=!1,cancelAnimationFrame(G),$.current=()=>{},Nn.disconnect(),window.removeEventListener("resize",Qe),$n.disconnect(),_o.disconnect(),On?.removeEventListener?.("change",sa),W.style.cursor="",W.removeEventListener("pointermove",it),W.removeEventListener("pointerenter",it),W.removeEventListener("pointerdown",Ra),W.removeEventListener("pointerup",Za),W.removeEventListener("pointercancel",Za),W.removeEventListener("pointerleave",Ct),fe.removeEventListener("contextrestored",Re)}},[]),(0,M0.jsx)("div",{ref:X,className:`tech-text ${_}`.trim(),style:E,role:"img","aria-label":t,children:(0,M0.jsx)("canvas",{ref:Z,className:"tech-text-canvas"})})},iS=cT;var ks=Rt(vn());var LS=0,fI=1,PS=2;var dI=1,BS=2,vo=3,Ko=0,Xa=1,In=2,Jo=0,ys=1,hI=2,pI=3,mI=4,US=5,Ur=100,kS=101,NS=102,OS=103,zS=104,HS=200,VS=201,GS=202,WS=203,pd=204,md=205,qS=206,XS=207,YS=208,ZS=209,KS=210,QS=211,JS=212,jS=213,$S=214,Vd=0,Gd=1,Wd=2,Ss=3,qd=4,Xd=5,Yd=6,Zd=7,II=0,e1=1,t1=2,jo=0,a1=1,n1=2,o1=3,r1=4,s1=5,i1=6,Kd=7;var xI=300,Es=301,Rs=302,Qd=303,Jd=304,au=306,xo=1e3,po=1001,Id=1002,en=1003,l1=1004;var nu=1005;var dn=1006,jd=1007;var Fo=1008;var jn=1009,gI=1010,vI=1011,rl=1012,$d=1013,Gr=1014,yo=1015,sl=1016,eh=1017,th=1018,il=1020,FI=35902,yI=35899,SI=1021,_I=1022,Bn=1023,Gi=1026,ll=1027,MI=1028,ah=1029,bI=1030,nh=1031;var oh=1033,ou=33776,ru=33777,su=33778,iu=33779,rh=35840,sh=35841,ih=35842,lh=35843,ch=36196,uh=37492,fh=37496,dh=37808,hh=37809,ph=37810,mh=37811,Ih=37812,xh=37813,gh=37814,vh=37815,Fh=37816,yh=37817,Sh=37818,_h=37819,Mh=37820,bh=37821,Ch=36492,Th=36494,Ah=36495,wh=36283,Eh=36284,Rh=36285,Dh=36286;var Dc=2300,xd=2301,hd=2302,j0=2400,$0=2401,eI=2402;var c1=3200,u1=3201;var CI=0,f1=1,$o="",wa="srgb",_s="srgb-linear",Lc="linear",St="srgb";var Fs=7680;var tI=519,d1=512,h1=513,p1=514,TI=515,m1=516,I1=517,x1=518,g1=519,aI=35044;var AI="300 es",Kn=2e3,Pc=2001;var Qo=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let o=n[e];if(o!==void 0){let r=o.indexOf(a);r!==-1&&o.splice(r,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let o=n.slice(0);for(let r=0,s=o.length;r<s;r++)o[r].call(this,e);e.target=null}}},Ua=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var b0=Math.PI/180,gd=180/Math.PI;function cl(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ua[t&255]+Ua[t>>8&255]+Ua[t>>16&255]+Ua[t>>24&255]+"-"+Ua[e&255]+Ua[e>>8&255]+"-"+Ua[e>>16&15|64]+Ua[e>>24&255]+"-"+Ua[a&63|128]+Ua[a>>8&255]+"-"+Ua[a>>16&255]+Ua[a>>24&255]+Ua[n&255]+Ua[n>>8&255]+Ua[n>>16&255]+Ua[n>>24&255]).toLowerCase()}function It(t,e,a){return Math.max(e,Math.min(a,t))}function uT(t,e){return(t%e+e)%e}function C0(t,e,a){return(1-a)*t+a*e}function Mc(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function $a(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Ge=class t{constructor(e=0,a=0){t.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,o=e.elements;return this.x=o[0]*a+o[3]*n+o[6],this.y=o[1]*a+o[4]*n+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=It(this.x,e.x,a.x),this.y=It(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=It(this.x,e,a),this.y=It(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),o=Math.sin(a),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*o+e.x,this.y=r*o+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,a=0,n=0,o=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=o}static slerpFlat(e,a,n,o,r,s,i){let l=n[o+0],c=n[o+1],u=n[o+2],h=n[o+3],d=r[s+0],p=r[s+1],x=r[s+2],M=r[s+3];if(i===0){e[a+0]=l,e[a+1]=c,e[a+2]=u,e[a+3]=h;return}if(i===1){e[a+0]=d,e[a+1]=p,e[a+2]=x,e[a+3]=M;return}if(h!==M||l!==d||c!==p||u!==x){let I=1-i,f=l*d+c*p+u*x+h*M,v=f>=0?1:-1,g=1-f*f;if(g>Number.EPSILON){let C=Math.sqrt(g),w=Math.atan2(C,f*v);I=Math.sin(I*w)/C,i=Math.sin(i*w)/C}let F=i*v;if(l=l*I+d*F,c=c*I+p*F,u=u*I+x*F,h=h*I+M*F,I===1-i){let C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[a]=l,e[a+1]=c,e[a+2]=u,e[a+3]=h}static multiplyQuaternionsFlat(e,a,n,o,r,s){let i=n[o],l=n[o+1],c=n[o+2],u=n[o+3],h=r[s],d=r[s+1],p=r[s+2],x=r[s+3];return e[a]=i*x+u*h+l*p-c*d,e[a+1]=l*x+u*d+c*h-i*p,e[a+2]=c*x+u*p+i*d-l*h,e[a+3]=u*x-i*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,o){return this._x=e,this._y=a,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,o=e._y,r=e._z,s=e._order,i=Math.cos,l=Math.sin,c=i(n/2),u=i(o/2),h=i(r/2),d=l(n/2),p=l(o/2),x=l(r/2);switch(s){case"XYZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"YZX":this._x=d*u*h+c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h-d*p*x;break;case"XZY":this._x=d*u*h-c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,o=Math.sin(n);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],o=a[4],r=a[8],s=a[1],i=a[5],l=a[9],c=a[2],u=a[6],h=a[10],d=n+i+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(s-o)*p}else if(n>i&&n>h){let p=2*Math.sqrt(1+n-i-h);this._w=(u-l)/p,this._x=.25*p,this._y=(o+s)/p,this._z=(r+c)/p}else if(i>h){let p=2*Math.sqrt(1+i-n-h);this._w=(r-c)/p,this._x=(o+s)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-i);this._w=(s-o)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let o=Math.min(1,a/n);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,o=e._y,r=e._z,s=e._w,i=a._x,l=a._y,c=a._z,u=a._w;return this._x=n*u+s*i+o*c-r*l,this._y=o*u+s*l+r*i-n*c,this._z=r*u+s*c+n*l-o*i,this._w=s*u-n*i-o*l-r*c,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);let n=this._x,o=this._y,r=this._z,s=this._w,i=s*e._w+n*e._x+o*e._y+r*e._z;if(i<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,i=-i):this.copy(e),i>=1)return this._w=s,this._x=n,this._y=o,this._z=r,this;let l=1-i*i;if(l<=Number.EPSILON){let p=1-a;return this._w=p*s+a*this._w,this._x=p*n+a*this._x,this._y=p*o+a*this._y,this._z=p*r+a*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,i),h=Math.sin((1-a)*u)/c,d=Math.sin(a*u)/c;return this._w=s*h+this._w*d,this._x=n*h+this._x*d,this._y=o*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(o*Math.sin(e),o*Math.cos(e),r*Math.sin(a),r*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class t{constructor(e=0,a=0,n=0){t.prototype.isVector3=!0,this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(lS.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(lS.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,o=this.z,r=e.elements;return this.x=r[0]*a+r[3]*n+r[6]*o,this.y=r[1]*a+r[4]*n+r[7]*o,this.z=r[2]*a+r[5]*n+r[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,o=this.z,r=e.elements,s=1/(r[3]*a+r[7]*n+r[11]*o+r[15]);return this.x=(r[0]*a+r[4]*n+r[8]*o+r[12])*s,this.y=(r[1]*a+r[5]*n+r[9]*o+r[13])*s,this.z=(r[2]*a+r[6]*n+r[10]*o+r[14])*s,this}applyQuaternion(e){let a=this.x,n=this.y,o=this.z,r=e.x,s=e.y,i=e.z,l=e.w,c=2*(s*o-i*n),u=2*(i*a-r*o),h=2*(r*n-s*a);return this.x=a+l*c+s*h-i*u,this.y=n+l*u+i*c-r*h,this.z=o+l*h+r*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,o=this.z,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*o,this.y=r[1]*a+r[5]*n+r[9]*o,this.z=r[2]*a+r[6]*n+r[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=It(this.x,e.x,a.x),this.y=It(this.y,e.y,a.y),this.z=It(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=It(this.x,e,a),this.y=It(this.y,e,a),this.z=It(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,o=e.y,r=e.z,s=a.x,i=a.y,l=a.z;return this.x=o*l-r*i,this.y=r*s-n*l,this.z=n*i-o*s,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return T0.copy(this).projectOnVector(e),this.sub(T0)}reflect(e){return this.sub(T0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,o=this.z-e.z;return a*a+n*n+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let o=Math.sin(a)*e;return this.x=o*Math.sin(n),this.y=Math.cos(a)*e,this.z=o*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=o,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},T0=new H,lS=new tn,ct=class t{constructor(e,a,n,o,r,s,i,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,o,r,s,i,l,c)}set(e,a,n,o,r,s,i,l,c){let u=this.elements;return u[0]=e,u[1]=o,u[2]=i,u[3]=a,u[4]=r,u[5]=l,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,o=a.elements,r=this.elements,s=n[0],i=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],x=n[8],M=o[0],I=o[3],f=o[6],v=o[1],g=o[4],F=o[7],C=o[2],w=o[5],R=o[8];return r[0]=s*M+i*v+l*C,r[3]=s*I+i*g+l*w,r[6]=s*f+i*F+l*R,r[1]=c*M+u*v+h*C,r[4]=c*I+u*g+h*w,r[7]=c*f+u*F+h*R,r[2]=d*M+p*v+x*C,r[5]=d*I+p*g+x*w,r[8]=d*f+p*F+x*R,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],o=e[2],r=e[3],s=e[4],i=e[5],l=e[6],c=e[7],u=e[8];return a*s*u-a*i*c-n*r*u+n*i*l+o*r*c-o*s*l}invert(){let e=this.elements,a=e[0],n=e[1],o=e[2],r=e[3],s=e[4],i=e[5],l=e[6],c=e[7],u=e[8],h=u*s-i*c,d=i*l-u*r,p=c*r-s*l,x=a*h+n*d+o*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=h*M,e[1]=(o*c-u*n)*M,e[2]=(i*n-o*s)*M,e[3]=d*M,e[4]=(u*a-o*l)*M,e[5]=(o*r-i*a)*M,e[6]=p*M,e[7]=(n*l-c*a)*M,e[8]=(s*a-n*r)*M,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,o,r,s,i){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*i)+s+e,-o*c,o*l,-o*(-c*s+l*i)+i+a,0,0,1),this}scale(e,a){return this.premultiply(A0.makeScale(e,a)),this}rotate(e){return this.premultiply(A0.makeRotation(-e)),this}translate(e,a){return this.premultiply(A0.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let o=0;o<9;o++)if(a[o]!==n[o])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},A0=new ct;function wI(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Bc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function v1(){let t=Bc("canvas");return t.style.display="block",t}var cS={};function Wi(t){t in cS||(cS[t]=!0,console.warn(t))}function F1(t,e,a){return new Promise(function(n,o){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:o();break;case t.TIMEOUT_EXPIRED:setTimeout(r,a);break;default:n()}}setTimeout(r,a)})}var uS=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fS=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fT(){let t={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(o,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===St&&(o.r=Zo(o.r),o.g=Zo(o.g),o.b=Zo(o.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(o.applyMatrix3(this.spaces[r].toXYZ),o.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===St&&(o.r=Vi(o.r),o.g=Vi(o.g),o.b=Vi(o.b))),o},workingToColorSpace:function(o,r){return this.convert(o,this.workingColorSpace,r)},colorSpaceToWorking:function(o,r){return this.convert(o,r,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===$o?Lc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,r=this.workingColorSpace){return o.fromArray(this.spaces[r].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,r,s){return o.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,r){return Wi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(o,r)},toWorkingColorSpace:function(o,r){return Wi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(o,r)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[_s]:{primaries:e,whitePoint:n,transfer:Lc,toXYZ:uS,fromXYZ:fS,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:wa},outputColorSpaceConfig:{drawingBufferColorSpace:wa}},[wa]:{primaries:e,whitePoint:n,transfer:St,toXYZ:uS,fromXYZ:fS,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:wa}}}),t}var Ft=fT();function Zo(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Vi(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Ei,vd=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ei===void 0&&(Ei=Bc("canvas")),Ei.width=e.width,Ei.height=e.height;let o=Ei.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),n=Ei}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=Bc("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let o=n.getImageData(0,0,e.width,e.height),r=o.data;for(let s=0;s<r.length;s++)r[s]=Zo(r[s]/255)*255;return n.putImageData(o,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(Zo(a[n]/255)*255):a[n]=Zo(a[n]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dT=0,qi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dT++}),this.uuid=cl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let r;if(Array.isArray(o)){r=[];for(let s=0,i=o.length;s<i;s++)o[s].isDataTexture?r.push(w0(o[s].image)):r.push(w0(o[s]))}else r=w0(o);n.url=r}return a||(e.images[this.uuid]=n),n}};function w0(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?vd.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hT=0,E0=new H,Wa=class t extends Qo{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=po,o=po,r=dn,s=Fo,i=Bn,l=jn,c=t.DEFAULT_ANISOTROPY,u=$o){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hT++}),this.uuid=cl(),this.name="",this.source=new qi(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=i,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(E0).x}get height(){return this.source.getSize(E0).y}get depth(){return this.source.getSize(E0).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let o=this[a];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}o&&n&&o.isVector2&&n.isVector2||o&&n&&o.isVector3&&n.isVector3||o&&n&&o.isMatrix3&&n.isMatrix3?o.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xI)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xo:e.x=e.x-Math.floor(e.x);break;case po:e.x=e.x<0?0:1;break;case Id:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xo:e.y=e.y-Math.floor(e.y);break;case po:e.y=e.y<0?0:1;break;case Id:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wa.DEFAULT_IMAGE=null;Wa.DEFAULT_MAPPING=xI;Wa.DEFAULT_ANISOTROPY=1;var Xt=class t{constructor(e=0,a=0,n=0,o=1){t.prototype.isVector4=!0,this.x=e,this.y=a,this.z=n,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,o){return this.x=e,this.y=a,this.z=n,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,o=this.z,r=this.w,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*o+s[12]*r,this.y=s[1]*a+s[5]*n+s[9]*o+s[13]*r,this.z=s[2]*a+s[6]*n+s[10]*o+s[14]*r,this.w=s[3]*a+s[7]*n+s[11]*o+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,o,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],x=l[9],M=l[2],I=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-M)<.01&&Math.abs(x-I)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+M)<.1&&Math.abs(x+I)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let g=(c+1)/2,F=(p+1)/2,C=(f+1)/2,w=(u+d)/4,R=(h+M)/4,B=(x+I)/4;return g>F&&g>C?g<.01?(n=0,o=.707106781,r=.707106781):(n=Math.sqrt(g),o=w/n,r=R/n):F>C?F<.01?(n=.707106781,o=0,r=.707106781):(o=Math.sqrt(F),n=w/o,r=B/o):C<.01?(n=.707106781,o=.707106781,r=0):(r=Math.sqrt(C),n=R/r,o=B/r),this.set(n,o,r,a),this}let v=Math.sqrt((I-x)*(I-x)+(h-M)*(h-M)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(I-x)/v,this.y=(h-M)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=It(this.x,e.x,a.x),this.y=It(this.y,e.y,a.y),this.z=It(this.z,e.z,a.z),this.w=It(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=It(this.x,e,a),this.y=It(this.y,e,a),this.z=It(this.z,e,a),this.w=It(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fd=class extends Qo{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new Xt(0,0,e,a),this.scissorTest=!1,this.viewport=new Xt(0,0,e,a);let o={width:e,height:a,depth:n.depth},r=new Wa(o);this.textures=[];let s=n.count;for(let i=0;i<s;i++)this.textures[i]=r.clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let a={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let o=0,r=this.textures.length;o<r;o++)this.textures[o].image.width=e,this.textures[o].image.height=a,this.textures[o].image.depth=n,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let o=Object.assign({},e.textures[a].image);this.textures[a].source=new qi(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},go=class extends Fd{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},Uc=class extends Wa{constructor(e=null,a=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:o},this.magFilter=en,this.minFilter=en,this.wrapR=po,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yd=class extends Wa{constructor(e=null,a=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:o},this.magFilter=en,this.minFilter=en,this.wrapR=po,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kr=class{constructor(e=new H(1/0,1/0,1/0),a=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(Xn.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(Xn.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=Xn.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(a===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,i=r.count;s<i;s++)e.isMesh===!0?e.getVertexPosition(s,Xn):Xn.fromBufferAttribute(r,s),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xf.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xf.copy(n.boundingBox)),Xf.applyMatrix4(e.matrixWorld),this.union(Xf)}let o=e.children;for(let r=0,s=o.length;r<s;r++)this.expandByObject(o[r],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bc),Yf.subVectors(this.max,bc),Ri.subVectors(e.a,bc),Di.subVectors(e.b,bc),Li.subVectors(e.c,bc),wr.subVectors(Di,Ri),Er.subVectors(Li,Di),Is.subVectors(Ri,Li);let a=[0,-wr.z,wr.y,0,-Er.z,Er.y,0,-Is.z,Is.y,wr.z,0,-wr.x,Er.z,0,-Er.x,Is.z,0,-Is.x,-wr.y,wr.x,0,-Er.y,Er.x,0,-Is.y,Is.x,0];return!R0(a,Ri,Di,Li,Yf)||(a=[1,0,0,0,1,0,0,0,1],!R0(a,Ri,Di,Li,Yf))?!1:(Zf.crossVectors(wr,Er),a=[Zf.x,Zf.y,Zf.z],R0(a,Ri,Di,Li,Yf))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Go[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Go[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Go[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Go[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Go[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Go[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Go[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Go[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Go),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Go=[new H,new H,new H,new H,new H,new H,new H,new H],Xn=new H,Xf=new kr,Ri=new H,Di=new H,Li=new H,wr=new H,Er=new H,Is=new H,bc=new H,Yf=new H,Zf=new H,xs=new H;function R0(t,e,a,n,o){for(let r=0,s=t.length-3;r<=s;r+=3){xs.fromArray(t,r);let i=o.x*Math.abs(xs.x)+o.y*Math.abs(xs.y)+o.z*Math.abs(xs.z),l=e.dot(xs),c=a.dot(xs),u=n.dot(xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>i)return!1}return!0}var pT=new kr,Cc=new H,D0=new H,Xi=class{constructor(e=new H,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):pT.setFromPoints(e).getCenter(n);let o=0;for(let r=0,s=e.length;r<s;r++)o=Math.max(o,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cc.subVectors(e,this.center);let a=Cc.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),o=(n-this.radius)*.5;this.center.addScaledVector(Cc,o/n),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(D0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cc.copy(e.center).add(D0)),this.expandByPoint(Cc.copy(e.center).sub(D0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wo=new H,L0=new H,Kf=new H,Rr=new H,P0=new H,Qf=new H,B0=new H,kc=class{constructor(e=new H,a=new H(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wo)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=Wo.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(Wo.copy(this.origin).addScaledVector(this.direction,a),Wo.distanceToSquared(e))}distanceSqToSegment(e,a,n,o){L0.copy(e).add(a).multiplyScalar(.5),Kf.copy(a).sub(e).normalize(),Rr.copy(this.origin).sub(L0);let r=e.distanceTo(a)*.5,s=-this.direction.dot(Kf),i=Rr.dot(this.direction),l=-Rr.dot(Kf),c=Rr.lengthSq(),u=Math.abs(1-s*s),h,d,p,x;if(u>0)if(h=s*l-i,d=s*i-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let M=1/u;h*=M,d*=M,p=h*(h+s*d+2*i)+d*(s*h+d+2*l)+c}else d=r,h=Math.max(0,-(s*d+i)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(s*d+i)),p=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-s*r+i)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(s*r+i)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=s>0?-r:r,h=Math.max(0,-(s*d+i)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(L0).addScaledVector(Kf,d),p}intersectSphere(e,a){Wo.subVectors(e.center,this.origin);let n=Wo.dot(this.direction),o=Wo.dot(Wo)-n*n,r=e.radius*e.radius;if(o>r)return null;let s=Math.sqrt(r-o),i=n-s,l=n+s;return l<0?null:i<0?this.at(l,a):this.at(i,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,o,r,s,i,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,o=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,o=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),n>s||r>o||((r>n||isNaN(n))&&(n=r),(s<o||isNaN(o))&&(o=s),h>=0?(i=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(i=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||i>o)||((i>n||n!==n)&&(n=i),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,a)}intersectsBox(e){return this.intersectBox(e,Wo)!==null}intersectTriangle(e,a,n,o,r){P0.subVectors(a,e),Qf.subVectors(n,e),B0.crossVectors(P0,Qf);let s=this.direction.dot(B0),i;if(s>0){if(o)return null;i=1}else if(s<0)i=-1,s=-s;else return null;Rr.subVectors(this.origin,e);let l=i*this.direction.dot(Qf.crossVectors(Rr,Qf));if(l<0)return null;let c=i*this.direction.dot(P0.cross(Rr));if(c<0||l+c>s)return null;let u=-i*Rr.dot(B0);return u<0?null:this.at(u/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class t{constructor(e,a,n,o,r,s,i,l,c,u,h,d,p,x,M,I){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,o,r,s,i,l,c,u,h,d,p,x,M,I)}set(e,a,n,o,r,s,i,l,c,u,h,d,p,x,M,I){let f=this.elements;return f[0]=e,f[4]=a,f[8]=n,f[12]=o,f[1]=r,f[5]=s,f[9]=i,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=x,f[11]=M,f[15]=I,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){let a=this.elements,n=e.elements,o=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),s=1/Pi.setFromMatrixColumn(e,2).length();return a[0]=n[0]*o,a[1]=n[1]*o,a[2]=n[2]*o,a[3]=0,a[4]=n[4]*r,a[5]=n[5]*r,a[6]=n[6]*r,a[7]=0,a[8]=n[8]*s,a[9]=n[9]*s,a[10]=n[10]*s,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,o=e.y,r=e.z,s=Math.cos(n),i=Math.sin(n),l=Math.cos(o),c=Math.sin(o),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=s*u,p=s*h,x=i*u,M=i*h;a[0]=l*u,a[4]=-l*h,a[8]=c,a[1]=p+x*c,a[5]=d-M*c,a[9]=-i*l,a[2]=M-d*c,a[6]=x+p*c,a[10]=s*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,x=c*u,M=c*h;a[0]=d+M*i,a[4]=x*i-p,a[8]=s*c,a[1]=s*h,a[5]=s*u,a[9]=-i,a[2]=p*i-x,a[6]=M+d*i,a[10]=s*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,x=c*u,M=c*h;a[0]=d-M*i,a[4]=-s*h,a[8]=x+p*i,a[1]=p+x*i,a[5]=s*u,a[9]=M-d*i,a[2]=-s*c,a[6]=i,a[10]=s*l}else if(e.order==="ZYX"){let d=s*u,p=s*h,x=i*u,M=i*h;a[0]=l*u,a[4]=x*c-p,a[8]=d*c+M,a[1]=l*h,a[5]=M*c+d,a[9]=p*c-x,a[2]=-c,a[6]=i*l,a[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,x=i*l,M=i*c;a[0]=l*u,a[4]=M-d*h,a[8]=x*h+p,a[1]=h,a[5]=s*u,a[9]=-i*u,a[2]=-c*u,a[6]=p*h+x,a[10]=d-M*h}else if(e.order==="XZY"){let d=s*l,p=s*c,x=i*l,M=i*c;a[0]=l*u,a[4]=-h,a[8]=c*u,a[1]=d*h+M,a[5]=s*u,a[9]=p*h-x,a[2]=x*h-p,a[6]=i*u,a[10]=M*h+d}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mT,e,IT)}lookAt(e,a,n){let o=this.elements;return un.subVectors(e,a),un.lengthSq()===0&&(un.z=1),un.normalize(),Dr.crossVectors(n,un),Dr.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Dr.crossVectors(n,un)),Dr.normalize(),Jf.crossVectors(un,Dr),o[0]=Dr.x,o[4]=Jf.x,o[8]=un.x,o[1]=Dr.y,o[5]=Jf.y,o[9]=un.y,o[2]=Dr.z,o[6]=Jf.z,o[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,o=a.elements,r=this.elements,s=n[0],i=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],x=n[2],M=n[6],I=n[10],f=n[14],v=n[3],g=n[7],F=n[11],C=n[15],w=o[0],R=o[4],B=o[8],m=o[12],_=o[1],E=o[5],X=o[9],Z=o[13],oe=o[2],$=o[6],W=o[10],fe=o[14],b=o[3],Se=o[7],Te=o[11],De=o[15];return r[0]=s*w+i*_+l*oe+c*b,r[4]=s*R+i*E+l*$+c*Se,r[8]=s*B+i*X+l*W+c*Te,r[12]=s*m+i*Z+l*fe+c*De,r[1]=u*w+h*_+d*oe+p*b,r[5]=u*R+h*E+d*$+p*Se,r[9]=u*B+h*X+d*W+p*Te,r[13]=u*m+h*Z+d*fe+p*De,r[2]=x*w+M*_+I*oe+f*b,r[6]=x*R+M*E+I*$+f*Se,r[10]=x*B+M*X+I*W+f*Te,r[14]=x*m+M*Z+I*fe+f*De,r[3]=v*w+g*_+F*oe+C*b,r[7]=v*R+g*E+F*$+C*Se,r[11]=v*B+g*X+F*W+C*Te,r[15]=v*m+g*Z+F*fe+C*De,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],o=e[8],r=e[12],s=e[1],i=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],x=e[3],M=e[7],I=e[11],f=e[15];return x*(+r*l*h-o*c*h-r*i*d+n*c*d+o*i*p-n*l*p)+M*(+a*l*p-a*c*d+r*s*d-o*s*p+o*c*u-r*l*u)+I*(+a*c*h-a*i*p-r*s*h+n*s*p+r*i*u-n*c*u)+f*(-o*i*u-a*l*h+a*i*d+o*s*h-n*s*d+n*l*u)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=a,o[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],o=e[2],r=e[3],s=e[4],i=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],x=e[12],M=e[13],I=e[14],f=e[15],v=h*I*c-M*d*c+M*l*p-i*I*p-h*l*f+i*d*f,g=x*d*c-u*I*c-x*l*p+s*I*p+u*l*f-s*d*f,F=u*M*c-x*h*c+x*i*p-s*M*p-u*i*f+s*h*f,C=x*h*l-u*M*l-x*i*d+s*M*d+u*i*I-s*h*I,w=a*v+n*g+o*F+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=v*R,e[1]=(M*d*r-h*I*r-M*o*p+n*I*p+h*o*f-n*d*f)*R,e[2]=(i*I*r-M*l*r+M*o*c-n*I*c-i*o*f+n*l*f)*R,e[3]=(h*l*r-i*d*r-h*o*c+n*d*c+i*o*p-n*l*p)*R,e[4]=g*R,e[5]=(u*I*r-x*d*r+x*o*p-a*I*p-u*o*f+a*d*f)*R,e[6]=(x*l*r-s*I*r-x*o*c+a*I*c+s*o*f-a*l*f)*R,e[7]=(s*d*r-u*l*r+u*o*c-a*d*c-s*o*p+a*l*p)*R,e[8]=F*R,e[9]=(x*h*r-u*M*r-x*n*p+a*M*p+u*n*f-a*h*f)*R,e[10]=(s*M*r-x*i*r+x*n*c-a*M*c-s*n*f+a*i*f)*R,e[11]=(u*i*r-s*h*r-u*n*c+a*h*c+s*n*p-a*i*p)*R,e[12]=C*R,e[13]=(u*M*o-x*h*o+x*n*d-a*M*d-u*n*I+a*h*I)*R,e[14]=(x*i*o-s*M*o-x*n*l+a*M*l+s*n*I-a*i*I)*R,e[15]=(s*h*o-u*i*o+u*n*l-a*h*l-s*n*d+a*i*d)*R,this}scale(e){let a=this.elements,n=e.x,o=e.y,r=e.z;return a[0]*=n,a[4]*=o,a[8]*=r,a[1]*=n,a[5]*=o,a[9]*=r,a[2]*=n,a[6]*=o,a[10]*=r,a[3]*=n,a[7]*=o,a[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,o))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),o=Math.sin(a),r=1-n,s=e.x,i=e.y,l=e.z,c=r*s,u=r*i;return this.set(c*s+n,c*i-o*l,c*l+o*i,0,c*i+o*l,u*i+n,u*l-o*s,0,c*l-o*i,u*l+o*s,r*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,o,r,s){return this.set(1,n,r,0,e,1,s,0,a,o,1,0,0,0,0,1),this}compose(e,a,n){let o=this.elements,r=a._x,s=a._y,i=a._z,l=a._w,c=r+r,u=s+s,h=i+i,d=r*c,p=r*u,x=r*h,M=s*u,I=s*h,f=i*h,v=l*c,g=l*u,F=l*h,C=n.x,w=n.y,R=n.z;return o[0]=(1-(M+f))*C,o[1]=(p+F)*C,o[2]=(x-g)*C,o[3]=0,o[4]=(p-F)*w,o[5]=(1-(d+f))*w,o[6]=(I+v)*w,o[7]=0,o[8]=(x+g)*R,o[9]=(I-v)*R,o[10]=(1-(d+M))*R,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,a,n){let o=this.elements,r=Pi.set(o[0],o[1],o[2]).length(),s=Pi.set(o[4],o[5],o[6]).length(),i=Pi.set(o[8],o[9],o[10]).length();this.determinant()<0&&(r=-r),e.x=o[12],e.y=o[13],e.z=o[14],Yn.copy(this);let c=1/r,u=1/s,h=1/i;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,a.setFromRotationMatrix(Yn),n.x=r,n.y=s,n.z=i,this}makePerspective(e,a,n,o,r,s,i=Kn,l=!1){let c=this.elements,u=2*r/(a-e),h=2*r/(n-o),d=(a+e)/(a-e),p=(n+o)/(n-o),x,M;if(l)x=r/(s-r),M=s*r/(s-r);else if(i===Kn)x=-(s+r)/(s-r),M=-2*s*r/(s-r);else if(i===Pc)x=-s/(s-r),M=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+i);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,a,n,o,r,s,i=Kn,l=!1){let c=this.elements,u=2/(a-e),h=2/(n-o),d=-(a+e)/(a-e),p=-(n+o)/(n-o),x,M;if(l)x=1/(s-r),M=s/(s-r);else if(i===Kn)x=-2/(s-r),M=-(s+r)/(s-r);else if(i===Pc)x=-1/(s-r),M=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+i);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let o=0;o<16;o++)if(a[o]!==n[o])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}},Pi=new H,Yn=new Nt,mT=new H(0,0,0),IT=new H(1,1,1),Dr=new H,Jf=new H,un=new H,dS=new Nt,hS=new tn,Qn=class t{constructor(e=0,a=0,n=0,o=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,o=this._order){return this._x=e,this._y=a,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let o=e.elements,r=o[0],s=o[4],i=o[8],l=o[1],c=o[5],u=o[9],h=o[2],d=o[6],p=o[10];switch(a){case"XYZ":this._y=Math.asin(It(i,-1,1)),Math.abs(i)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(i,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(i,p));break;case"XZY":this._z=Math.asin(-It(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(i,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return dS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dS,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return hS.setFromEuler(this),this.setFromQuaternion(hS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Yi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xT=0,pS=new H,Bi=new tn,qo=new Nt,jf=new H,Tc=new H,gT=new H,vT=new tn,mS=new H(1,0,0),IS=new H(0,1,0),xS=new H(0,0,1),gS={type:"added"},FT={type:"removed"},Ui={type:"childadded",child:null},U0={type:"childremoved",child:null},qa=class t extends Qo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xT++}),this.uuid=cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new H,a=new Qn,n=new tn,o=new H(1,1,1);function r(){n.setFromEuler(a,!1)}function s(){a.setFromQuaternion(n,void 0,!1)}a._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Nt},normalMatrix:{value:new ct}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Bi.setFromAxisAngle(e,a),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,a){return Bi.setFromAxisAngle(e,a),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(mS,e)}rotateY(e){return this.rotateOnAxis(IS,e)}rotateZ(e){return this.rotateOnAxis(xS,e)}translateOnAxis(e,a){return pS.copy(e).applyQuaternion(this.quaternion),this.position.add(pS.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(mS,e)}translateY(e){return this.translateOnAxis(IS,e)}translateZ(e){return this.translateOnAxis(xS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qo.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?jf.copy(e):jf.set(e,a,n);let o=this.parent;this.updateWorldMatrix(!0,!1),Tc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qo.lookAt(Tc,jf,this.up):qo.lookAt(jf,Tc,this.up),this.quaternion.setFromRotationMatrix(qo),o&&(qo.extractRotation(o.matrixWorld),Bi.setFromRotationMatrix(qo),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gS),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(FT),U0.child=e,this.dispatchEvent(U0),U0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qo.multiply(e.parent.matrixWorld)),e.applyMatrix4(qo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gS),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,o=this.children.length;n<o;n++){let s=this.children[n].getObjectByProperty(e,a);if(s!==void 0)return s}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tc,e,gT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tc,vT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].updateWorldMatrix(!1,!0)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(i=>({...i,boundingBox:i.boundingBox?i.boundingBox.toJSON():void 0,boundingSphere:i.boundingSphere?i.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(i=>({...i})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function r(i,l){return i[l.uuid]===void 0&&(i[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=r(e.geometries,this.geometry);let i=this.geometry.parameters;if(i!==void 0&&i.shapes!==void 0){let l=i.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let i=[];for(let l=0,c=this.material.length;l<c;l++)i.push(r(e.materials,this.material[l]));o.material=i}else o.material=r(e.materials,this.material);if(this.children.length>0){o.children=[];for(let i=0;i<this.children.length;i++)o.children.push(this.children[i].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let i=0;i<this.animations.length;i++){let l=this.animations[i];o.animations.push(r(e.animations,l))}}if(a){let i=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),d=s(e.skeletons),p=s(e.animations),x=s(e.nodes);i.length>0&&(n.geometries=i),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=o,n;function s(i){let l=[];for(let c in i){let u=i[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let o=e.children[n];this.add(o.clone())}return this}};qa.DEFAULT_UP=new H(0,1,0);qa.DEFAULT_MATRIX_AUTO_UPDATE=!0;qa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new H,Xo=new H,k0=new H,Yo=new H,ki=new H,Ni=new H,vS=new H,N0=new H,O0=new H,z0=new H,H0=new Xt,V0=new Xt,G0=new Xt,Br=class t{constructor(e=new H,a=new H,n=new H){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,o){o.subVectors(n,a),Zn.subVectors(e,a),o.cross(Zn);let r=o.lengthSq();return r>0?o.multiplyScalar(1/Math.sqrt(r)):o.set(0,0,0)}static getBarycoord(e,a,n,o,r){Zn.subVectors(o,a),Xo.subVectors(n,a),k0.subVectors(e,a);let s=Zn.dot(Zn),i=Zn.dot(Xo),l=Zn.dot(k0),c=Xo.dot(Xo),u=Xo.dot(k0),h=s*c-i*i;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-i*u)*d,x=(s*u-i*l)*d;return r.set(1-p-x,x,p)}static containsPoint(e,a,n,o){return this.getBarycoord(e,a,n,o,Yo)===null?!1:Yo.x>=0&&Yo.y>=0&&Yo.x+Yo.y<=1}static getInterpolation(e,a,n,o,r,s,i,l){return this.getBarycoord(e,a,n,o,Yo)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yo.x),l.addScaledVector(s,Yo.y),l.addScaledVector(i,Yo.z),l)}static getInterpolatedAttribute(e,a,n,o,r,s){return H0.setScalar(0),V0.setScalar(0),G0.setScalar(0),H0.fromBufferAttribute(e,a),V0.fromBufferAttribute(e,n),G0.fromBufferAttribute(e,o),s.setScalar(0),s.addScaledVector(H0,r.x),s.addScaledVector(V0,r.y),s.addScaledVector(G0,r.z),s}static isFrontFacing(e,a,n,o){return Zn.subVectors(n,a),Xo.subVectors(e,a),Zn.cross(Xo).dot(o)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,o){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,a,n,o){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Xo.subVectors(this.a,this.b),Zn.cross(Xo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,o,r){return t.getInterpolation(e,this.a,this.b,this.c,a,n,o,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,o=this.b,r=this.c,s,i;ki.subVectors(o,n),Ni.subVectors(r,n),N0.subVectors(e,n);let l=ki.dot(N0),c=Ni.dot(N0);if(l<=0&&c<=0)return a.copy(n);O0.subVectors(e,o);let u=ki.dot(O0),h=Ni.dot(O0);if(u>=0&&h<=u)return a.copy(o);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return s=l/(l-u),a.copy(n).addScaledVector(ki,s);z0.subVectors(e,r);let p=ki.dot(z0),x=Ni.dot(z0);if(x>=0&&p<=x)return a.copy(r);let M=p*c-l*x;if(M<=0&&c>=0&&x<=0)return i=c/(c-x),a.copy(n).addScaledVector(Ni,i);let I=u*x-p*h;if(I<=0&&h-u>=0&&p-x>=0)return vS.subVectors(r,o),i=(h-u)/(h-u+(p-x)),a.copy(o).addScaledVector(vS,i);let f=1/(I+M+d);return s=M*f,i=d*f,a.copy(n).addScaledVector(ki,s).addScaledVector(Ni,i)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},y1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lr={h:0,s:0,l:0},$f={h:0,s:0,l:0};function W0(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var ut=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=wa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,a),this}setRGB(e,a,n,o=Ft.workingColorSpace){return this.r=e,this.g=a,this.b=n,Ft.colorSpaceToWorking(this,o),this}setHSL(e,a,n,o=Ft.workingColorSpace){if(e=uT(e,1),a=It(a,0,1),n=It(n,0,1),a===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+a):n+a-n*a,s=2*n-r;this.r=W0(s,r,e+1/3),this.g=W0(s,r,e),this.b=W0(s,r,e-1/3)}return Ft.colorSpaceToWorking(this,o),this}setStyle(e,a=wa){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=o[1],i=o[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,a);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,a);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=o[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,a);if(s===6)return this.setHex(parseInt(r,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=wa){let n=y1[e.toLowerCase()];return n!==void 0?this.setHex(n,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zo(e.r),this.g=Zo(e.g),this.b=Zo(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wa){return Ft.workingToColorSpace(ka.copy(this),e),Math.round(It(ka.r*255,0,255))*65536+Math.round(It(ka.g*255,0,255))*256+Math.round(It(ka.b*255,0,255))}getHexString(e=wa){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=Ft.workingColorSpace){Ft.workingToColorSpace(ka.copy(this),a);let n=ka.r,o=ka.g,r=ka.b,s=Math.max(n,o,r),i=Math.min(n,o,r),l,c,u=(i+s)/2;if(i===s)l=0,c=0;else{let h=s-i;switch(c=u<=.5?h/(s+i):h/(2-s-i),s){case n:l=(o-r)/h+(o<r?6:0);break;case o:l=(r-n)/h+2;break;case r:l=(n-o)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,a=Ft.workingColorSpace){return Ft.workingToColorSpace(ka.copy(this),a),e.r=ka.r,e.g=ka.g,e.b=ka.b,e}getStyle(e=wa){Ft.workingToColorSpace(ka.copy(this),e);let a=ka.r,n=ka.g,o=ka.b;return e!==wa?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(e,a,n){return this.getHSL(Lr),this.setHSL(Lr.h+e,Lr.s+a,Lr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(Lr),e.getHSL($f);let n=C0(Lr.h,$f.h,a),o=C0(Lr.s,$f.s,a),r=C0(Lr.l,$f.l,a);return this.setHSL(n,o,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,o=this.b,r=e.elements;return this.r=r[0]*a+r[3]*n+r[6]*o,this.g=r[1]*a+r[4]*n+r[7]*o,this.b=r[2]*a+r[5]*n+r[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ka=new ut;ut.NAMES=y1;var yT=0,Nr=class extends Qo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yT++}),this.uuid=cl(),this.name="",this.type="Material",this.blending=ys,this.side=Ko,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pd,this.blendDst=md,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tI,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}let o=this[a];if(o===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Ko&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pd&&(n.blendSrc=this.blendSrc),this.blendDst!==md&&(n.blendDst=this.blendDst),this.blendEquation!==Ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tI&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(r){let s=[];for(let i in r){let l=r[i];delete l.metadata,s.push(l)}return s}if(a){let r=o(e.textures),s=o(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let o=a.length;n=new Array(o);for(let r=0;r!==o;++r)n[r]=a[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ms=class extends Nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=II,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var oa=new H,ed=new Ge,ST=0,Ea=class{constructor(e,a,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ST++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=aI,this.updateRanges=[],this.gpuType=yo,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let o=0,r=this.itemSize;o<r;o++)this.array[e+o]=a.array[n+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)ed.fromBufferAttribute(this,a),ed.applyMatrix3(e),this.setXY(a,ed.x,ed.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)oa.fromBufferAttribute(this,a),oa.applyMatrix3(e),this.setXYZ(a,oa.x,oa.y,oa.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)oa.fromBufferAttribute(this,a),oa.applyMatrix4(e),this.setXYZ(a,oa.x,oa.y,oa.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)oa.fromBufferAttribute(this,a),oa.applyNormalMatrix(e),this.setXYZ(a,oa.x,oa.y,oa.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)oa.fromBufferAttribute(this,a),oa.transformDirection(e),this.setXYZ(a,oa.x,oa.y,oa.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=Mc(n,this.array)),n}setComponent(e,a,n){return this.normalized&&(n=$a(n,this.array)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=Mc(a,this.array)),a}setX(e,a){return this.normalized&&(a=$a(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=Mc(a,this.array)),a}setY(e,a){return this.normalized&&(a=$a(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=Mc(a,this.array)),a}setZ(e,a){return this.normalized&&(a=$a(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=Mc(a,this.array)),a}setW(e,a){return this.normalized&&(a=$a(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=$a(a,this.array),n=$a(n,this.array)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,o){return e*=this.itemSize,this.normalized&&(a=$a(a,this.array),n=$a(n,this.array),o=$a(o,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=o,this}setXYZW(e,a,n,o,r){return e*=this.itemSize,this.normalized&&(a=$a(a,this.array),n=$a(n,this.array),o=$a(o,this.array),r=$a(r,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=o,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==aI&&(e.usage=this.usage),e}};var Nc=class extends Ea{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var Oc=class extends Ea{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var ya=class extends Ea{constructor(e,a,n){super(new Float32Array(e),a,n)}},_T=0,Pn=new Nt,q0=new qa,Oi=new H,fn=new kr,Ac=new kr,Fa=new H,hn=class t extends Qo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_T++}),this.uuid=cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wI(e)?Oc:Nc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,a,n){return Pn.makeTranslation(e,a,n),this.applyMatrix4(Pn),this}scale(e,a,n){return Pn.makeScale(e,a,n),this.applyMatrix4(Pn),this}lookAt(e){return q0.lookAt(e),q0.updateMatrix(),this.applyMatrix4(q0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let o=0,r=e.length;o<r;o++){let s=e[o];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ya(n,3))}else{let n=Math.min(e.length,a.count);for(let o=0;o<n;o++){let r=e[o];a.setXYZ(o,r.x,r.y,r.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kr);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,o=a.length;n<o;n++){let r=a[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Fa),Fa.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),a)for(let r=0,s=a.length;r<s;r++){let i=a[r];Ac.setFromBufferAttribute(i),this.morphTargetsRelative?(Fa.addVectors(fn.min,Ac.min),fn.expandByPoint(Fa),Fa.addVectors(fn.max,Ac.max),fn.expandByPoint(Fa)):(fn.expandByPoint(Ac.min),fn.expandByPoint(Ac.max))}fn.getCenter(n);let o=0;for(let r=0,s=e.count;r<s;r++)Fa.fromBufferAttribute(e,r),o=Math.max(o,n.distanceToSquared(Fa));if(a)for(let r=0,s=a.length;r<s;r++){let i=a[r],l=this.morphTargetsRelative;for(let c=0,u=i.count;c<u;c++)Fa.fromBufferAttribute(i,c),l&&(Oi.fromBufferAttribute(e,c),Fa.add(Oi)),o=Math.max(o,n.distanceToSquared(Fa))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,o=a.normal,r=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ea(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),i=[],l=[];for(let B=0;B<n.count;B++)i[B]=new H,l[B]=new H;let c=new H,u=new H,h=new H,d=new Ge,p=new Ge,x=new Ge,M=new H,I=new H;function f(B,m,_){c.fromBufferAttribute(n,B),u.fromBufferAttribute(n,m),h.fromBufferAttribute(n,_),d.fromBufferAttribute(r,B),p.fromBufferAttribute(r,m),x.fromBufferAttribute(r,_),u.sub(c),h.sub(c),p.sub(d),x.sub(d);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(M.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(E),I.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(E),i[B].add(M),i[m].add(M),i[_].add(M),l[B].add(I),l[m].add(I),l[_].add(I))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let B=0,m=v.length;B<m;++B){let _=v[B],E=_.start,X=_.count;for(let Z=E,oe=E+X;Z<oe;Z+=3)f(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let g=new H,F=new H,C=new H,w=new H;function R(B){C.fromBufferAttribute(o,B),w.copy(C);let m=i[B];g.copy(m),g.sub(C.multiplyScalar(C.dot(m))).normalize(),F.crossVectors(w,m);let E=F.dot(l[B])<0?-1:1;s.setXYZW(B,g.x,g.y,g.z,E)}for(let B=0,m=v.length;B<m;++B){let _=v[B],E=_.start,X=_.count;for(let Z=E,oe=E+X;Z<oe;Z+=3)R(e.getX(Z+0)),R(e.getX(Z+1)),R(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ea(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let o=new H,r=new H,s=new H,i=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),M=e.getX(d+1),I=e.getX(d+2);o.fromBufferAttribute(a,x),r.fromBufferAttribute(a,M),s.fromBufferAttribute(a,I),u.subVectors(s,r),h.subVectors(o,r),u.cross(h),i.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,I),i.add(u),l.add(u),c.add(u),n.setXYZ(x,i.x,i.y,i.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(I,c.x,c.y,c.z)}else for(let d=0,p=a.count;d<p;d+=3)o.fromBufferAttribute(a,d+0),r.fromBufferAttribute(a,d+1),s.fromBufferAttribute(a,d+2),u.subVectors(s,r),h.subVectors(o,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)Fa.fromBufferAttribute(e,a),Fa.normalize(),e.setXYZ(a,Fa.x,Fa.y,Fa.z)}toNonIndexed(){function e(i,l){let c=i.array,u=i.itemSize,h=i.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let M=0,I=l.length;M<I;M++){i.isInterleavedBufferAttribute?p=l[M]*i.data.stride+i.offset:p=l[M]*u;for(let f=0;f<u;f++)d[x++]=c[p++]}return new Ea(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,o=this.attributes;for(let i in o){let l=o[i],c=e(l,n);a.setAttribute(i,c)}let r=this.morphAttributes;for(let i in r){let l=[],c=r[i];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,n);l.push(p)}a.morphAttributes[i]=l}a.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let i=0,l=s.length;i<l;i++){let c=s[i];a.addGroup(c.start,c.count,c.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let o={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(o[l]=u,r=!0)}r&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let i=this.boundingSphere;return i!==null&&(e.data.boundingSphere=i.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let o=e.attributes;for(let c in o){let u=o[c];this.setAttribute(c,u.clone(a))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(a));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let i=e.boundingBox;i!==null&&(this.boundingBox=i.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},FS=new Nt,gs=new kc,td=new Xi,yS=new H,ad=new H,nd=new H,od=new H,X0=new H,rd=new H,SS=new H,sd=new H,$t=class extends qa{constructor(e=new hn,a=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let o=a[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){let i=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[i]=r}}}}getVertexPosition(e,a){let n=this.geometry,o=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;a.fromBufferAttribute(o,e);let i=this.morphTargetInfluences;if(r&&i){rd.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=i[l],h=r[l];u!==0&&(X0.fromBufferAttribute(h,e),s?rd.addScaledVector(X0,u):rd.addScaledVector(X0.sub(a),u))}a.add(rd)}return a}raycast(e,a){let n=this.geometry,o=this.material,r=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),td.copy(n.boundingSphere),td.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(td.containsPoint(gs.origin)===!1&&(gs.intersectSphere(td,yS)===null||gs.origin.distanceToSquared(yS)>(e.far-e.near)**2))&&(FS.copy(r).invert(),gs.copy(e.ray).applyMatrix4(FS),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,gs)))}_computeIntersections(e,a,n){let o,r=this.geometry,s=this.material,i=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(i!==null)if(Array.isArray(s))for(let x=0,M=d.length;x<M;x++){let I=d[x],f=s[I.materialIndex],v=Math.max(I.start,p.start),g=Math.min(i.count,Math.min(I.start+I.count,p.start+p.count));for(let F=v,C=g;F<C;F+=3){let w=i.getX(F),R=i.getX(F+1),B=i.getX(F+2);o=id(this,f,e,n,c,u,h,w,R,B),o&&(o.faceIndex=Math.floor(F/3),o.face.materialIndex=I.materialIndex,a.push(o))}}else{let x=Math.max(0,p.start),M=Math.min(i.count,p.start+p.count);for(let I=x,f=M;I<f;I+=3){let v=i.getX(I),g=i.getX(I+1),F=i.getX(I+2);o=id(this,s,e,n,c,u,h,v,g,F),o&&(o.faceIndex=Math.floor(I/3),a.push(o))}}else if(l!==void 0)if(Array.isArray(s))for(let x=0,M=d.length;x<M;x++){let I=d[x],f=s[I.materialIndex],v=Math.max(I.start,p.start),g=Math.min(l.count,Math.min(I.start+I.count,p.start+p.count));for(let F=v,C=g;F<C;F+=3){let w=F,R=F+1,B=F+2;o=id(this,f,e,n,c,u,h,w,R,B),o&&(o.faceIndex=Math.floor(F/3),o.face.materialIndex=I.materialIndex,a.push(o))}}else{let x=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let I=x,f=M;I<f;I+=3){let v=I,g=I+1,F=I+2;o=id(this,s,e,n,c,u,h,v,g,F),o&&(o.faceIndex=Math.floor(I/3),a.push(o))}}}};function MT(t,e,a,n,o,r,s,i){let l;if(e.side===Xa?l=n.intersectTriangle(s,r,o,!0,i):l=n.intersectTriangle(o,r,s,e.side===Ko,i),l===null)return null;sd.copy(i),sd.applyMatrix4(t.matrixWorld);let c=a.ray.origin.distanceTo(sd);return c<a.near||c>a.far?null:{distance:c,point:sd.clone(),object:t}}function id(t,e,a,n,o,r,s,i,l,c){t.getVertexPosition(i,ad),t.getVertexPosition(l,nd),t.getVertexPosition(c,od);let u=MT(t,e,a,n,ad,nd,od,SS);if(u){let h=new H;Br.getBarycoord(SS,ad,nd,od,h),o&&(u.uv=Br.getInterpolatedAttribute(o,i,l,c,h,new Ge)),r&&(u.uv1=Br.getInterpolatedAttribute(r,i,l,c,h,new Ge)),s&&(u.normal=Br.getInterpolatedAttribute(s,i,l,c,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:i,b:l,c,normal:new H,materialIndex:0};Br.getNormal(ad,nd,od,d.normal),u.face=d,u.barycoord=h}return u}var Zi=class t extends hn{constructor(e=1,a=1,n=1,o=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:o,heightSegments:r,depthSegments:s};let i=this;o=Math.floor(o),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=0,p=0;x("z","y","x",-1,-1,n,a,e,s,r,0),x("z","y","x",1,-1,n,a,-e,s,r,1),x("x","z","y",1,1,e,n,a,o,s,2),x("x","z","y",1,-1,e,n,-a,o,s,3),x("x","y","z",1,-1,e,a,n,o,r,4),x("x","y","z",-1,-1,e,a,-n,o,r,5),this.setIndex(l),this.setAttribute("position",new ya(c,3)),this.setAttribute("normal",new ya(u,3)),this.setAttribute("uv",new ya(h,2));function x(M,I,f,v,g,F,C,w,R,B,m){let _=F/R,E=C/B,X=F/2,Z=C/2,oe=w/2,$=R+1,W=B+1,fe=0,b=0,Se=new H;for(let Te=0;Te<W;Te++){let De=Te*E-Z;for(let Ne=0;Ne<$;Ne++){let Xe=Ne*_-X;Se[M]=Xe*v,Se[I]=De*g,Se[f]=oe,c.push(Se.x,Se.y,Se.z),Se[M]=0,Se[I]=0,Se[f]=w>0?1:-1,u.push(Se.x,Se.y,Se.z),h.push(Ne/R),h.push(1-Te/B),fe+=1}}for(let Te=0;Te<B;Te++)for(let De=0;De<R;De++){let Ne=d+De+$*Te,Xe=d+De+$*(Te+1),Oe=d+(De+1)+$*(Te+1),G=d+(De+1)+$*Te;l.push(Ne,Xe,G),l.push(Xe,Oe,G),b+=6}i.addGroup(p,b,m),p+=b,d+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let o=t[a][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=o.clone():Array.isArray(o)?e[a][n]=o.slice():e[a][n]=o}}return e}function Oa(t){let e={};for(let a=0;a<t.length;a++){let n=Ds(t[a]);for(let o in n)e[o]=n[o]}return e}function bT(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function EI(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var S1={clone:Ds,merge:Oa},CT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CT,this.fragmentShader=TT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=bT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let o in this.uniforms){let s=this.uniforms[o].value;s&&s.isTexture?a.uniforms[o]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?a.uniforms[o]={type:"c",value:s.getHex()}:s&&s.isVector2?a.uniforms[o]={type:"v2",value:s.toArray()}:s&&s.isVector3?a.uniforms[o]={type:"v3",value:s.toArray()}:s&&s.isVector4?a.uniforms[o]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?a.uniforms[o]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?a.uniforms[o]={type:"m4",value:s.toArray()}:a.uniforms[o]={value:s}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}},zc=class extends qa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pr=new H,_S=new Ge,MS=new Ge,Na=class extends zc{constructor(e=50,a=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=gd*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(b0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gd*2*Math.atan(Math.tan(b0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,a){return this.getViewBounds(e,_S,MS),a.subVectors(MS,_S)}setViewOffset(e,a,n,o,r,s){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(b0*.5*this.fov)/this.zoom,n=2*a,o=this.aspect*n,r=-.5*o,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*o/l,a-=s.offsetY*n/c,o*=s.width/l,n*=s.height/c}let i=this.filmOffset;i!==0&&(r+=e*i/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+o,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}},zi=-90,Hi=1,Sd=class extends qa{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new Na(zi,Hi,e,a);o.layers=this.layers,this.add(o);let r=new Na(zi,Hi,e,a);r.layers=this.layers,this.add(r);let s=new Na(zi,Hi,e,a);s.layers=this.layers,this.add(s);let i=new Na(zi,Hi,e,a);i.layers=this.layers,this.add(i);let l=new Na(zi,Hi,e,a);l.layers=this.layers,this.add(l);let c=new Na(zi,Hi,e,a);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,o,r,s,i,l]=a;for(let c of a)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),i.up.set(0,1,0),i.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pc)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),i.up.set(0,-1,0),i.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of a)this.add(c),c.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,i,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,o),e.render(a,r),e.setRenderTarget(n,1,o),e.render(a,s),e.setRenderTarget(n,2,o),e.render(a,i),e.setRenderTarget(n,3,o),e.render(a,l),e.setRenderTarget(n,4,o),e.render(a,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,o),e.render(a,u),e.setRenderTarget(h,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Hc=class extends Wa{constructor(e=[],a=Es,n,o,r,s,i,l,c,u){super(e,a,n,o,r,s,i,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_d=class extends go{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},o=[n,n,n,n,n,n];this.texture=new Hc(o),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Zi(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xa,blending:Jo});r.uniforms.tEquirect.value=a;let s=new $t(o,r),i=a.minFilter;return a.minFilter===Fo&&(a.minFilter=dn),new Sd(1,10,this).update(e,s),a.minFilter=i,s.geometry.dispose(),s.material.dispose(),this}clear(e,a=!0,n=!0,o=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(a,n,o);e.setRenderTarget(r)}},mo=class extends qa{constructor(){super(),this.isGroup=!0,this.type="Group"}},AT={type:"move"},Ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let o=null,r=null,s=null,i=this._targetRay,l=this._grip,c=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let M of e.hand.values()){let I=a.getJointPose(M,n),f=this._getHandJoint(c,M);I!==null&&(f.matrix.fromArray(I.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=I.radius),f.visible=I!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=a.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));i!==null&&(o=a.getPose(e.targetRaySpace,n),o===null&&r!==null&&(o=r),o!==null&&(i.matrix.fromArray(o.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,o.linearVelocity?(i.hasLinearVelocity=!0,i.linearVelocity.copy(o.linearVelocity)):i.hasLinearVelocity=!1,o.angularVelocity?(i.hasAngularVelocity=!0,i.angularVelocity.copy(o.angularVelocity)):i.hasAngularVelocity=!1,this.dispatchEvent(AT)))}return i!==null&&(i.visible=o!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new mo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}};var Qi=class extends qa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}};var Vc=class extends Wa{constructor(e=null,a=1,n=1,o,r,s,i,l,c=en,u=en,h,d){super(null,s,i,l,c,u,o,r,h,d),this.isDataTexture=!0,this.image={data:e,width:a,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Y0=new H,wT=new H,ET=new ct,ho=class{constructor(e=new H(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,o){return this.normal.set(e,a,n),this.constant=o,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let o=Y0.subVectors(n,a).cross(wT.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){let n=e.delta(Y0),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/o;return r<0||r>1?null:a.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||ET.getNormalMatrix(e),o=this.coplanarPoint(Y0).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Xi,RT=new Ge(.5,.5),ld=new H,Ji=class{constructor(e=new ho,a=new ho,n=new ho,o=new ho,r=new ho,s=new ho){this.planes=[e,a,n,o,r,s]}set(e,a,n,o,r,s){let i=this.planes;return i[0].copy(e),i[1].copy(a),i[2].copy(n),i[3].copy(o),i[4].copy(r),i[5].copy(s),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=Kn,n=!1){let o=this.planes,r=e.elements,s=r[0],i=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],x=r[8],M=r[9],I=r[10],f=r[11],v=r[12],g=r[13],F=r[14],C=r[15];if(o[0].setComponents(c-s,p-u,f-x,C-v).normalize(),o[1].setComponents(c+s,p+u,f+x,C+v).normalize(),o[2].setComponents(c+i,p+h,f+M,C+g).normalize(),o[3].setComponents(c-i,p-h,f-M,C-g).normalize(),n)o[4].setComponents(l,d,I,F).normalize(),o[5].setComponents(c-l,p-d,f-I,C-F).normalize();else if(o[4].setComponents(c-l,p-d,f-I,C-F).normalize(),a===Kn)o[5].setComponents(c+l,p+d,f+I,C+F).normalize();else if(a===Pc)o[5].setComponents(l,d,I,F).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),vs.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let a=RT.distanceTo(e.center);return vs.radius=.7071067811865476+a,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let a=this.planes,n=e.center,o=-e.radius;for(let r=0;r<6;r++)if(a[r].distanceToPoint(n)<o)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let o=a[n];if(ld.x=o.normal.x>0?e.max.x:e.min.x,ld.y=o.normal.y>0?e.max.y:e.min.y,ld.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ld)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bs=class extends Wa{constructor(e,a,n,o,r,s,i,l,c){super(e,a,n,o,r,s,i,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gc=class extends Wa{constructor(e,a,n=Gr,o,r,s,i=en,l=en,c,u=Gi,h=1){if(u!==Gi&&u!==ll)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:a,depth:h};super(d,o,r,s,i,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}},Wc=class extends Wa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,a){let n=this.getUtoTmapping(e);return this.getPoint(n,a)}getPoints(e=5){let a=[];for(let n=0;n<=e;n++)a.push(this.getPoint(n/e));return a}getSpacedPoints(e=5){let a=[];for(let n=0;n<=e;n++)a.push(this.getPointAt(n/e));return a}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let a=[],n,o=this.getPoint(0),r=0;a.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),r+=n.distanceTo(o),a.push(r),o=n;return this.cacheArcLengths=a,a}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,a=null){let n=this.getLengths(),o=0,r=n.length,s;a?s=a:s=e*n[r-1];let i=0,l=r-1,c;for(;i<=l;)if(o=Math.floor(i+(l-i)/2),c=n[o]-s,c<0)i=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,n[o]===s)return o/(r-1);let u=n[o],d=n[o+1]-u,p=(s-u)/d;return(o+p)/(r-1)}getTangent(e,a){let o=e-1e-4,r=e+1e-4;o<0&&(o=0),r>1&&(r=1);let s=this.getPoint(o),i=this.getPoint(r),l=a||(s.isVector2?new Ge:new H);return l.copy(i).sub(s).normalize(),l}getTangentAt(e,a){let n=this.getUtoTmapping(e);return this.getTangent(n,a)}computeFrenetFrames(e,a=!1){let n=new H,o=[],r=[],s=[],i=new H,l=new Nt;for(let p=0;p<=e;p++){let x=p/e;o[p]=this.getTangentAt(x,new H)}r[0]=new H,s[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(o[0].x),h=Math.abs(o[0].y),d=Math.abs(o[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),i.crossVectors(o[0],n).normalize(),r[0].crossVectors(o[0],i),s[0].crossVectors(o[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),s[p]=s[p-1].clone(),i.crossVectors(o[p-1],o[p]),i.length()>Number.EPSILON){i.normalize();let x=Math.acos(It(o[p-1].dot(o[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(i,x))}s[p].crossVectors(o[p],r[p])}if(a===!0){let p=Math.acos(It(r[0].dot(r[e]),-1,1));p/=e,o[0].dot(i.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(o[x],p*x)),s[x].crossVectors(o[x],r[x])}return{tangents:o,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ji=class extends pn{constructor(e=0,a=0,n=1,o=1,r=0,s=Math.PI*2,i=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=a,this.xRadius=n,this.yRadius=o,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=i,this.aRotation=l}getPoint(e,a=new Ge){let n=a,o=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=o;for(;r>o;)r-=o;r<Number.EPSILON&&(s?r=0:r=o),this.aClockwise===!0&&!s&&(r===o?r=-o:r=r-o);let i=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(i),c=this.aY+this.yRadius*Math.sin(i);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Md=class extends ji{constructor(e,a,n,o,r,s){super(e,a,n,n,o,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function RI(){let t=0,e=0,a=0,n=0;function o(r,s,i,l){t=r,e=i,a=-3*r+3*s-2*i-l,n=2*r-2*s+i+l}return{initCatmullRom:function(r,s,i,l,c){o(s,i,c*(i-r),c*(l-s))},initNonuniformCatmullRom:function(r,s,i,l,c,u,h){let d=(s-r)/c-(i-r)/(c+u)+(i-s)/u,p=(i-s)/u-(l-s)/(u+h)+(l-i)/h;d*=u,p*=u,o(s,i,d,p)},calc:function(r){let s=r*r,i=s*r;return t+e*r+a*s+n*i}}}var cd=new H,Z0=new RI,K0=new RI,Q0=new RI,$i=class extends pn{constructor(e=[],a=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=a,this.curveType=n,this.tension=o}getPoint(e,a=new H){let n=a,o=this.points,r=o.length,s=(r-(this.closed?0:1))*e,i=Math.floor(s),l=s-i;this.closed?i+=i>0?0:(Math.floor(Math.abs(i)/r)+1)*r:l===0&&i===r-1&&(i=r-2,l=1);let c,u;this.closed||i>0?c=o[(i-1)%r]:(cd.subVectors(o[0],o[1]).add(o[0]),c=cd);let h=o[i%r],d=o[(i+1)%r];if(this.closed||i+2<r?u=o[(i+2)%r]:(cd.subVectors(o[r-1],o[r-2]).add(o[r-1]),u=cd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(d),p),I=Math.pow(d.distanceToSquared(u),p);M<1e-4&&(M=1),x<1e-4&&(x=M),I<1e-4&&(I=M),Z0.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,x,M,I),K0.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,x,M,I),Q0.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,x,M,I)}else this.curveType==="catmullrom"&&(Z0.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),K0.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Q0.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Z0.calc(l),K0.calc(l),Q0.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let o=e.points[a];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let a=0,n=this.points.length;a<n;a++){let o=this.points[a];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let o=e.points[a];this.points.push(new H().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bS(t,e,a,n,o){let r=(n-e)*.5,s=(o-a)*.5,i=t*t,l=t*i;return(2*a-2*n+r+s)*l+(-3*a+3*n-2*r-s)*i+r*t+a}function DT(t,e){let a=1-t;return a*a*e}function LT(t,e){return 2*(1-t)*t*e}function PT(t,e){return t*t*e}function Ec(t,e,a,n){return DT(t,e)+LT(t,a)+PT(t,n)}function BT(t,e){let a=1-t;return a*a*a*e}function UT(t,e){let a=1-t;return 3*a*a*t*e}function kT(t,e){return 3*(1-t)*t*t*e}function NT(t,e){return t*t*t*e}function Rc(t,e,a,n,o){return BT(t,e)+UT(t,a)+kT(t,n)+NT(t,o)}var qc=class extends pn{constructor(e=new Ge,a=new Ge,n=new Ge,o=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=a,this.v2=n,this.v3=o}getPoint(e,a=new Ge){let n=a,o=this.v0,r=this.v1,s=this.v2,i=this.v3;return n.set(Rc(e,o.x,r.x,s.x,i.x),Rc(e,o.y,r.y,s.y,i.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bd=class extends pn{constructor(e=new H,a=new H,n=new H,o=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=a,this.v2=n,this.v3=o}getPoint(e,a=new H){let n=a,o=this.v0,r=this.v1,s=this.v2,i=this.v3;return n.set(Rc(e,o.x,r.x,s.x,i.x),Rc(e,o.y,r.y,s.y,i.y),Rc(e,o.z,r.z,s.z,i.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xc=class extends pn{constructor(e=new Ge,a=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=a}getPoint(e,a=new Ge){let n=a;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,a){return this.getPoint(e,a)}getTangent(e,a=new Ge){return a.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,a){return this.getTangent(e,a)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cd=class extends pn{constructor(e=new H,a=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=a}getPoint(e,a=new H){let n=a;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,a){return this.getPoint(e,a)}getTangent(e,a=new H){return a.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,a){return this.getTangent(e,a)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends pn{constructor(e=new Ge,a=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=a,this.v2=n}getPoint(e,a=new Ge){let n=a,o=this.v0,r=this.v1,s=this.v2;return n.set(Ec(e,o.x,r.x,s.x),Ec(e,o.y,r.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Td=class extends pn{constructor(e=new H,a=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=a,this.v2=n}getPoint(e,a=new H){let n=a,o=this.v0,r=this.v1,s=this.v2;return n.set(Ec(e,o.x,r.x,s.x),Ec(e,o.y,r.y,s.y),Ec(e,o.z,r.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,a=new Ge){let n=a,o=this.points,r=(o.length-1)*e,s=Math.floor(r),i=r-s,l=o[s===0?s:s-1],c=o[s],u=o[s>o.length-2?o.length-1:s+1],h=o[s>o.length-3?o.length-1:s+2];return n.set(bS(i,l.x,c.x,u.x,h.x),bS(i,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let o=e.points[a];this.points.push(o.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let a=0,n=this.points.length;a<n;a++){let o=this.points[a];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let o=e.points[a];this.points.push(new Ge().fromArray(o))}return this}},nI=Object.freeze({__proto__:null,ArcCurve:Md,CatmullRomCurve3:$i,CubicBezierCurve:qc,CubicBezierCurve3:bd,EllipseCurve:ji,LineCurve:Xc,LineCurve3:Cd,QuadraticBezierCurve:Yc,QuadraticBezierCurve3:Td,SplineCurve:Zc}),Ad=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),a=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(a)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nI[n](a,e))}return this}getPoint(e,a){let n=e*this.getLength(),o=this.getCurveLengths(),r=0;for(;r<o.length;){if(o[r]>=n){let s=o[r]-n,i=this.curves[r],l=i.getLength(),c=l===0?0:1-s/l;return i.getPointAt(c,a)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],a=0;for(let n=0,o=this.curves.length;n<o;n++)a+=this.curves[n].getLength(),e.push(a);return this.cacheLengths=e,e}getSpacedPoints(e=40){let a=[];for(let n=0;n<=e;n++)a.push(this.getPoint(n/e));return this.autoClose&&a.push(a[0]),a}getPoints(e=12){let a=[],n;for(let o=0,r=this.curves;o<r.length;o++){let s=r[o],i=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(i);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(a.push(u),n=u)}}return this.autoClose&&a.length>1&&!a[a.length-1].equals(a[0])&&a.push(a[0]),a}copy(e){super.copy(e),this.curves=[];for(let a=0,n=e.curves.length;a<n;a++){let o=e.curves[a];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let a=0,n=this.curves.length;a<n;a++){let o=this.curves[a];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let a=0,n=e.curves.length;a<n;a++){let o=e.curves[a];this.curves.push(new nI[o.type]().fromJSON(o))}return this}},Cs=class extends Ad{constructor(e){super(),this.type="Path",this.currentPoint=new Ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let a=1,n=e.length;a<n;a++)this.lineTo(e[a].x,e[a].y);return this}moveTo(e,a){return this.currentPoint.set(e,a),this}lineTo(e,a){let n=new Xc(this.currentPoint.clone(),new Ge(e,a));return this.curves.push(n),this.currentPoint.set(e,a),this}quadraticCurveTo(e,a,n,o){let r=new Yc(this.currentPoint.clone(),new Ge(e,a),new Ge(n,o));return this.curves.push(r),this.currentPoint.set(n,o),this}bezierCurveTo(e,a,n,o,r,s){let i=new qc(this.currentPoint.clone(),new Ge(e,a),new Ge(n,o),new Ge(r,s));return this.curves.push(i),this.currentPoint.set(r,s),this}splineThru(e){let a=[this.currentPoint.clone()].concat(e),n=new Zc(a);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,a,n,o,r,s){let i=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+i,a+l,n,o,r,s),this}absarc(e,a,n,o,r,s){return this.absellipse(e,a,n,n,o,r,s),this}ellipse(e,a,n,o,r,s,i,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,a+u,n,o,r,s,i,l),this}absellipse(e,a,n,o,r,s,i,l){let c=new ji(e,a,n,o,r,s,i,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Or=class extends Cs{constructor(e){super(e),this.uuid=cl(),this.type="Shape",this.holes=[]}getPointsHoles(e){let a=[];for(let n=0,o=this.holes.length;n<o;n++)a[n]=this.holes[n].getPoints(e);return a}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let a=0,n=e.holes.length;a<n;a++){let o=e.holes[a];this.holes.push(o.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let a=0,n=this.holes.length;a<n;a++){let o=this.holes[a];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let a=0,n=e.holes.length;a<n;a++){let o=e.holes[a];this.holes.push(new Cs().fromJSON(o))}return this}};function OT(t,e,a=2){let n=e&&e.length,o=n?e[0]*a:t.length,r=_1(t,0,o,a,!0),s=[];if(!r||r.next===r.prev)return s;let i,l,c;if(n&&(r=WT(t,e,r,a)),t.length>80*a){i=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=a;d<o;d+=a){let p=t[d],x=t[d+1];p<i&&(i=p),x<l&&(l=x),p>u&&(u=p),x>h&&(h=x)}c=Math.max(u-i,h-l),c=c!==0?32767/c:0}return Kc(r,s,a,i,l,c,0),s}function _1(t,e,a,n,o){let r;if(o===t2(t,e,a,n)>0)for(let s=e;s<a;s+=n)r=CS(s/n|0,t[s],t[s+1],r);else for(let s=a-n;s>=e;s-=n)r=CS(s/n|0,t[s],t[s+1],r);return r&&el(r,r.next)&&(Jc(r),r=r.next),r}function Ts(t,e){if(!t)return t;e||(e=t);let a=t,n;do if(n=!1,!a.steiner&&(el(a,a.next)||qt(a.prev,a,a.next)===0)){if(Jc(a),a=e=a.prev,a===a.next)break;n=!0}else a=a.next;while(n||a!==e);return e}function Kc(t,e,a,n,o,r,s){if(!t)return;!s&&r&&KT(t,n,o,r);let i=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(r?HT(t,n,o,r):zT(t)){e.push(l.i,t.i,c.i),Jc(t),t=c.next,i=c.next;continue}if(t=c,t===i){s?s===1?(t=VT(Ts(t),e),Kc(t,e,a,n,o,r,2)):s===2&&GT(t,e,a,n,o,r):Kc(Ts(t),e,a,n,o,r,1);break}}}function zT(t){let e=t.prev,a=t,n=t.next;if(qt(e,a,n)>=0)return!1;let o=e.x,r=a.x,s=n.x,i=e.y,l=a.y,c=n.y,u=Math.min(o,r,s),h=Math.min(i,l,c),d=Math.max(o,r,s),p=Math.max(i,l,c),x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=d&&x.y>=h&&x.y<=p&&wc(o,i,r,l,s,c,x.x,x.y)&&qt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function HT(t,e,a,n){let o=t.prev,r=t,s=t.next;if(qt(o,r,s)>=0)return!1;let i=o.x,l=r.x,c=s.x,u=o.y,h=r.y,d=s.y,p=Math.min(i,l,c),x=Math.min(u,h,d),M=Math.max(i,l,c),I=Math.max(u,h,d),f=oI(p,x,e,a,n),v=oI(M,I,e,a,n),g=t.prevZ,F=t.nextZ;for(;g&&g.z>=f&&F&&F.z<=v;){if(g.x>=p&&g.x<=M&&g.y>=x&&g.y<=I&&g!==o&&g!==s&&wc(i,u,l,h,c,d,g.x,g.y)&&qt(g.prev,g,g.next)>=0||(g=g.prevZ,F.x>=p&&F.x<=M&&F.y>=x&&F.y<=I&&F!==o&&F!==s&&wc(i,u,l,h,c,d,F.x,F.y)&&qt(F.prev,F,F.next)>=0))return!1;F=F.nextZ}for(;g&&g.z>=f;){if(g.x>=p&&g.x<=M&&g.y>=x&&g.y<=I&&g!==o&&g!==s&&wc(i,u,l,h,c,d,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;F&&F.z<=v;){if(F.x>=p&&F.x<=M&&F.y>=x&&F.y<=I&&F!==o&&F!==s&&wc(i,u,l,h,c,d,F.x,F.y)&&qt(F.prev,F,F.next)>=0)return!1;F=F.nextZ}return!0}function VT(t,e){let a=t;do{let n=a.prev,o=a.next.next;!el(n,o)&&b1(n,a,a.next,o)&&Qc(n,o)&&Qc(o,n)&&(e.push(n.i,a.i,o.i),Jc(a),Jc(a.next),a=t=o),a=a.next}while(a!==t);return Ts(a)}function GT(t,e,a,n,o,r){let s=t;do{let i=s.next.next;for(;i!==s.prev;){if(s.i!==i.i&&jT(s,i)){let l=C1(s,i);s=Ts(s,s.next),l=Ts(l,l.next),Kc(s,e,a,n,o,r,0),Kc(l,e,a,n,o,r,0);return}i=i.next}s=s.next}while(s!==t)}function WT(t,e,a,n){let o=[];for(let r=0,s=e.length;r<s;r++){let i=e[r]*n,l=r<s-1?e[r+1]*n:t.length,c=_1(t,i,l,n,!1);c===c.next&&(c.steiner=!0),o.push(JT(c))}o.sort(qT);for(let r=0;r<o.length;r++)a=XT(o[r],a);return a}function qT(t,e){let a=t.x-e.x;if(a===0&&(a=t.y-e.y,a===0)){let n=(t.next.y-t.y)/(t.next.x-t.x),o=(e.next.y-e.y)/(e.next.x-e.x);a=n-o}return a}function XT(t,e){let a=YT(t,e);if(!a)return e;let n=C1(a,t);return Ts(n,n.next),Ts(a,a.next)}function YT(t,e){let a=e,n=t.x,o=t.y,r=-1/0,s;if(el(t,a))return a;do{if(el(t,a.next))return a.next;if(o<=a.y&&o>=a.next.y&&a.next.y!==a.y){let h=a.x+(o-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(h<=n&&h>r&&(r=h,s=a.x<a.next.x?a:a.next,h===n))return s}a=a.next}while(a!==e);if(!s)return null;let i=s,l=s.x,c=s.y,u=1/0;a=s;do{if(n>=a.x&&a.x>=l&&n!==a.x&&M1(o<c?n:r,o,l,c,o<c?r:n,o,a.x,a.y)){let h=Math.abs(o-a.y)/(n-a.x);Qc(a,t)&&(h<u||h===u&&(a.x>s.x||a.x===s.x&&ZT(s,a)))&&(s=a,u=h)}a=a.next}while(a!==i);return s}function ZT(t,e){return qt(t.prev,t,e.prev)<0&&qt(e.next,t,t.next)<0}function KT(t,e,a,n){let o=t;do o.z===0&&(o.z=oI(o.x,o.y,e,a,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==t);o.prevZ.nextZ=null,o.prevZ=null,QT(o)}function QT(t){let e,a=1;do{let n=t,o;t=null;let r=null;for(e=0;n;){e++;let s=n,i=0;for(let c=0;c<a&&(i++,s=s.nextZ,!!s);c++);let l=a;for(;i>0||l>0&&s;)i!==0&&(l===0||!s||n.z<=s.z)?(o=n,n=n.nextZ,i--):(o=s,s=s.nextZ,l--),r?r.nextZ=o:t=o,o.prevZ=r,r=o;n=s}r.nextZ=null,a*=2}while(e>1);return t}function oI(t,e,a,n,o){return t=(t-a)*o|0,e=(e-n)*o|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function JT(t){let e=t,a=t;do(e.x<a.x||e.x===a.x&&e.y<a.y)&&(a=e),e=e.next;while(e!==t);return a}function M1(t,e,a,n,o,r,s,i){return(o-s)*(e-i)>=(t-s)*(r-i)&&(t-s)*(n-i)>=(a-s)*(e-i)&&(a-s)*(r-i)>=(o-s)*(n-i)}function wc(t,e,a,n,o,r,s,i){return!(t===s&&e===i)&&M1(t,e,a,n,o,r,s,i)}function jT(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!$T(t,e)&&(Qc(t,e)&&Qc(e,t)&&e2(t,e)&&(qt(t.prev,t,e.prev)||qt(t,e.prev,e))||el(t,e)&&qt(t.prev,t,t.next)>0&&qt(e.prev,e,e.next)>0)}function qt(t,e,a){return(e.y-t.y)*(a.x-e.x)-(e.x-t.x)*(a.y-e.y)}function el(t,e){return t.x===e.x&&t.y===e.y}function b1(t,e,a,n){let o=fd(qt(t,e,a)),r=fd(qt(t,e,n)),s=fd(qt(a,n,t)),i=fd(qt(a,n,e));return!!(o!==r&&s!==i||o===0&&ud(t,a,e)||r===0&&ud(t,n,e)||s===0&&ud(a,t,n)||i===0&&ud(a,e,n))}function ud(t,e,a){return e.x<=Math.max(t.x,a.x)&&e.x>=Math.min(t.x,a.x)&&e.y<=Math.max(t.y,a.y)&&e.y>=Math.min(t.y,a.y)}function fd(t){return t>0?1:t<0?-1:0}function $T(t,e){let a=t;do{if(a.i!==t.i&&a.next.i!==t.i&&a.i!==e.i&&a.next.i!==e.i&&b1(a,a.next,t,e))return!0;a=a.next}while(a!==t);return!1}function Qc(t,e){return qt(t.prev,t,t.next)<0?qt(t,e,t.next)>=0&&qt(t,t.prev,e)>=0:qt(t,e,t.prev)<0||qt(t,t.next,e)<0}function e2(t,e){let a=t,n=!1,o=(t.x+e.x)/2,r=(t.y+e.y)/2;do a.y>r!=a.next.y>r&&a.next.y!==a.y&&o<(a.next.x-a.x)*(r-a.y)/(a.next.y-a.y)+a.x&&(n=!n),a=a.next;while(a!==t);return n}function C1(t,e){let a=rI(t.i,t.x,t.y),n=rI(e.i,e.x,e.y),o=t.next,r=e.prev;return t.next=e,e.prev=t,a.next=o,o.prev=a,n.next=a,a.prev=n,r.next=n,n.prev=r,n}function CS(t,e,a,n){let o=rI(t,e,a);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function Jc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function rI(t,e,a){return{i:t,x:e,y:a,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t2(t,e,a,n){let o=0;for(let r=e,s=a-n;r<a;r+=n)o+=(t[s]-t[r])*(t[r+1]+t[s+1]),s=r;return o}var sI=class{static triangulate(e,a,n=2){return OT(e,a,n)}},Io=class t{static area(e){let a=e.length,n=0;for(let o=a-1,r=0;r<a;o=r++)n+=e[o].x*e[r].y-e[r].x*e[o].y;return n*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,a){let n=[],o=[],r=[];TS(e),AS(n,e);let s=e.length;a.forEach(TS);for(let l=0;l<a.length;l++)o.push(s),s+=a[l].length,AS(n,a[l]);let i=sI.triangulate(n,o);for(let l=0;l<i.length;l+=3)r.push(i.slice(l,l+3));return r}};function TS(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function AS(t,e){for(let a=0;a<e.length;a++)t.push(e[a].x),t.push(e[a].y)}var tl=class t extends hn{constructor(e=new Or([new Ge(.5,.5),new Ge(-.5,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),a={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:a},e=Array.isArray(e)?e:[e];let n=this,o=[],r=[];for(let i=0,l=e.length;i<l;i++){let c=e[i];s(c)}this.setAttribute("position",new ya(o,3)),this.setAttribute("uv",new ya(r,2)),this.computeVertexNormals();function s(i){let l=[],c=a.curveSegments!==void 0?a.curveSegments:12,u=a.steps!==void 0?a.steps:1,h=a.depth!==void 0?a.depth:1,d=a.bevelEnabled!==void 0?a.bevelEnabled:!0,p=a.bevelThickness!==void 0?a.bevelThickness:.2,x=a.bevelSize!==void 0?a.bevelSize:p-.1,M=a.bevelOffset!==void 0?a.bevelOffset:0,I=a.bevelSegments!==void 0?a.bevelSegments:3,f=a.extrudePath,v=a.UVGenerator!==void 0?a.UVGenerator:a2,g,F=!1,C,w,R,B;f&&(g=f.getSpacedPoints(u),F=!0,d=!1,C=f.computeFrenetFrames(u,!1),w=new H,R=new H,B=new H),d||(I=0,p=0,x=0,M=0);let m=i.extractPoints(c),_=m.shape,E=m.holes;if(!Io.isClockWise(_)){_=_.reverse();for(let re=0,Q=E.length;re<Q;re++){let z=E[re];Io.isClockWise(z)&&(E[re]=z.reverse())}}function Z(re){let z=10000000000000001e-36,J=re[0];for(let ie=1;ie<=re.length;ie++){let Fe=ie%re.length,ye=re[Fe],We=ye.x-J.x,we=ye.y-J.y,T=We*We+we*we,S=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(J.x),Math.abs(J.y)),P=z*S*S;if(T<=P){re.splice(Fe,1),ie--;continue}J=ye}}Z(_),E.forEach(Z);let oe=E.length,$=_;for(let re=0;re<oe;re++){let Q=E[re];_=_.concat(Q)}function W(re,Q,z){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(Q,z)}let fe=_.length;function b(re,Q,z){let J,ie,Fe,ye=re.x-Q.x,We=re.y-Q.y,we=z.x-re.x,T=z.y-re.y,S=ye*ye+We*We,P=ye*T-We*we;if(Math.abs(P)>Number.EPSILON){let q=Math.sqrt(S),ae=Math.sqrt(we*we+T*T),ne=Q.x-We/q,ke=Q.y+ye/q,j=z.x-T/ae,Re=z.y+we/ae,Ve=((j-ne)*T-(Re-ke)*we)/(ye*T-We*we);J=ne+ye*Ve-re.x,ie=ke+We*Ve-re.y;let Me=J*J+ie*ie;if(Me<=2)return new Ge(J,ie);Fe=Math.sqrt(Me/2)}else{let q=!1;ye>Number.EPSILON?we>Number.EPSILON&&(q=!0):ye<-Number.EPSILON?we<-Number.EPSILON&&(q=!0):Math.sign(We)===Math.sign(T)&&(q=!0),q?(J=-We,ie=ye,Fe=Math.sqrt(S)):(J=ye,ie=We,Fe=Math.sqrt(S/2))}return new Ge(J/Fe,ie/Fe)}let Se=[];for(let re=0,Q=$.length,z=Q-1,J=re+1;re<Q;re++,z++,J++)z===Q&&(z=0),J===Q&&(J=0),Se[re]=b($[re],$[z],$[J]);let Te=[],De,Ne=Se.concat();for(let re=0,Q=oe;re<Q;re++){let z=E[re];De=[];for(let J=0,ie=z.length,Fe=ie-1,ye=J+1;J<ie;J++,Fe++,ye++)Fe===ie&&(Fe=0),ye===ie&&(ye=0),De[J]=b(z[J],z[Fe],z[ye]);Te.push(De),Ne=Ne.concat(De)}let Xe;if(I===0)Xe=Io.triangulateShape($,E);else{let re=[],Q=[];for(let z=0;z<I;z++){let J=z/I,ie=p*Math.cos(J*Math.PI/2),Fe=x*Math.sin(J*Math.PI/2)+M;for(let ye=0,We=$.length;ye<We;ye++){let we=W($[ye],Se[ye],Fe);Pe(we.x,we.y,-ie),J===0&&re.push(we)}for(let ye=0,We=oe;ye<We;ye++){let we=E[ye];De=Te[ye];let T=[];for(let S=0,P=we.length;S<P;S++){let q=W(we[S],De[S],Fe);Pe(q.x,q.y,-ie),J===0&&T.push(q)}J===0&&Q.push(T)}}Xe=Io.triangulateShape(re,Q)}let Oe=Xe.length,G=x+M;for(let re=0;re<fe;re++){let Q=d?W(_[re],Ne[re],G):_[re];F?(R.copy(C.normals[0]).multiplyScalar(Q.x),w.copy(C.binormals[0]).multiplyScalar(Q.y),B.copy(g[0]).add(R).add(w),Pe(B.x,B.y,B.z)):Pe(Q.x,Q.y,0)}for(let re=1;re<=u;re++)for(let Q=0;Q<fe;Q++){let z=d?W(_[Q],Ne[Q],G):_[Q];F?(R.copy(C.normals[re]).multiplyScalar(z.x),w.copy(C.binormals[re]).multiplyScalar(z.y),B.copy(g[re]).add(R).add(w),Pe(B.x,B.y,B.z)):Pe(z.x,z.y,h/u*re)}for(let re=I-1;re>=0;re--){let Q=re/I,z=p*Math.cos(Q*Math.PI/2),J=x*Math.sin(Q*Math.PI/2)+M;for(let ie=0,Fe=$.length;ie<Fe;ie++){let ye=W($[ie],Se[ie],J);Pe(ye.x,ye.y,h+z)}for(let ie=0,Fe=E.length;ie<Fe;ie++){let ye=E[ie];De=Te[ie];for(let We=0,we=ye.length;We<we;We++){let T=W(ye[We],De[We],J);F?Pe(T.x,T.y+g[u-1].y,g[u-1].x+z):Pe(T.x,T.y,h+z)}}}ce(),se();function ce(){let re=o.length/3;if(d){let Q=0,z=fe*Q;for(let J=0;J<Oe;J++){let ie=Xe[J];ze(ie[2]+z,ie[1]+z,ie[0]+z)}Q=u+I*2,z=fe*Q;for(let J=0;J<Oe;J++){let ie=Xe[J];ze(ie[0]+z,ie[1]+z,ie[2]+z)}}else{for(let Q=0;Q<Oe;Q++){let z=Xe[Q];ze(z[2],z[1],z[0])}for(let Q=0;Q<Oe;Q++){let z=Xe[Q];ze(z[0]+fe*u,z[1]+fe*u,z[2]+fe*u)}}n.addGroup(re,o.length/3-re,0)}function se(){let re=o.length/3,Q=0;Ue($,Q),Q+=$.length;for(let z=0,J=E.length;z<J;z++){let ie=E[z];Ue(ie,Q),Q+=ie.length}n.addGroup(re,o.length/3-re,1)}function Ue(re,Q){let z=re.length;for(;--z>=0;){let J=z,ie=z-1;ie<0&&(ie=re.length-1);for(let Fe=0,ye=u+I*2;Fe<ye;Fe++){let We=fe*Fe,we=fe*(Fe+1),T=Q+J+We,S=Q+ie+We,P=Q+ie+we,q=Q+J+we;be(T,S,P,q)}}}function Pe(re,Q,z){l.push(re),l.push(Q),l.push(z)}function ze(re,Q,z){ge(re),ge(Q),ge(z);let J=o.length/3,ie=v.generateTopUV(n,o,J-3,J-2,J-1);A(ie[0]),A(ie[1]),A(ie[2])}function be(re,Q,z,J){ge(re),ge(Q),ge(J),ge(Q),ge(z),ge(J);let ie=o.length/3,Fe=v.generateSideWallUV(n,o,ie-6,ie-3,ie-2,ie-1);A(Fe[0]),A(Fe[1]),A(Fe[3]),A(Fe[1]),A(Fe[2]),A(Fe[3])}function ge(re){o.push(l[re*3+0]),o.push(l[re*3+1]),o.push(l[re*3+2])}function A(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),a=this.parameters.shapes,n=this.parameters.options;return n2(a,n,e)}static fromJSON(e,a){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let i=a[e.shapes[r]];n.push(i)}let o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new nI[o.type]().fromJSON(o)),new t(n,e.options)}},a2={generateTopUV:function(t,e,a,n,o){let r=e[a*3],s=e[a*3+1],i=e[n*3],l=e[n*3+1],c=e[o*3],u=e[o*3+1];return[new Ge(r,s),new Ge(i,l),new Ge(c,u)]},generateSideWallUV:function(t,e,a,n,o,r){let s=e[a*3],i=e[a*3+1],l=e[a*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[o*3],p=e[o*3+1],x=e[o*3+2],M=e[r*3],I=e[r*3+1],f=e[r*3+2];return Math.abs(i-u)<Math.abs(s-c)?[new Ge(s,1-l),new Ge(c,1-h),new Ge(d,1-x),new Ge(M,1-f)]:[new Ge(i,1-l),new Ge(u,1-h),new Ge(p,1-x),new Ge(I,1-f)]}};function n2(t,e,a){if(a.shapes=[],Array.isArray(t))for(let n=0,o=t.length;n<o;n++){let r=t[n];a.shapes.push(r.uuid)}else a.shapes.push(t.uuid);return a.options=Object.assign({},e),e.extrudePath!==void 0&&(a.options.extrudePath=e.extrudePath.toJSON()),a}var As=class t extends hn{constructor(e=1,a=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:o};let r=e/2,s=a/2,i=Math.floor(n),l=Math.floor(o),c=i+1,u=l+1,h=e/i,d=a/l,p=[],x=[],M=[],I=[];for(let f=0;f<u;f++){let v=f*d-s;for(let g=0;g<c;g++){let F=g*h-r;x.push(F,-v,0),M.push(0,0,1),I.push(g/i),I.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<i;v++){let g=v+c*f,F=v+c*(f+1),C=v+1+c*(f+1),w=v+1+c*f;p.push(g,F,w),p.push(F,C,w)}this.setIndex(p),this.setAttribute("position",new ya(x,3)),this.setAttribute("normal",new ya(M,3)),this.setAttribute("uv",new ya(I,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var jc=class t extends hn{constructor(e=new Or([new Ge(0,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),a=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:a};let n=[],o=[],r=[],s=[],i=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(i,l,u),i+=l,l=0;this.setIndex(n),this.setAttribute("position",new ya(o,3)),this.setAttribute("normal",new ya(r,3)),this.setAttribute("uv",new ya(s,2));function c(u){let h=o.length/3,d=u.extractPoints(a),p=d.shape,x=d.holes;Io.isClockWise(p)===!1&&(p=p.reverse());for(let I=0,f=x.length;I<f;I++){let v=x[I];Io.isClockWise(v)===!0&&(x[I]=v.reverse())}let M=Io.triangulateShape(p,x);for(let I=0,f=x.length;I<f;I++){let v=x[I];p=p.concat(v)}for(let I=0,f=p.length;I<f;I++){let v=p[I];o.push(v.x,v.y,0),r.push(0,0,1),s.push(v.x,v.y)}for(let I=0,f=M.length;I<f;I++){let v=M[I],g=v[0]+h,F=v[1]+h,C=v[2]+h;n.push(g,F,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),a=this.parameters.shapes;return o2(a,e)}static fromJSON(e,a){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let s=a[e.shapes[o]];n.push(s)}return new t(n,e.curveSegments)}};function o2(t,e){if(e.shapes=[],Array.isArray(t))for(let a=0,n=t.length;a<n;a++){let o=t[a];e.shapes.push(o.uuid)}else e.shapes.push(t.uuid);return e}var al=class t extends hn{constructor(e=1,a=.4,n=12,o=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:n,tubularSegments:o,arc:r},n=Math.floor(n),o=Math.floor(o);let s=[],i=[],l=[],c=[],u=new H,h=new H,d=new H;for(let p=0;p<=n;p++)for(let x=0;x<=o;x++){let M=x/o*r,I=p/n*Math.PI*2;h.x=(e+a*Math.cos(I))*Math.cos(M),h.y=(e+a*Math.cos(I))*Math.sin(M),h.z=a*Math.sin(I),i.push(h.x,h.y,h.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(x/o),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=o;x++){let M=(o+1)*p+x-1,I=(o+1)*(p-1)+x-1,f=(o+1)*(p-1)+x,v=(o+1)*p+x;s.push(M,I,v),s.push(I,f,v)}this.setIndex(s),this.setAttribute("position",new ya(i,3)),this.setAttribute("normal",new ya(l,3)),this.setAttribute("uv",new ya(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var nl=class extends Nr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=CI,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zr=class extends nl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(a){this.ior=(1+.4*a)/(1-.4*a)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wd=class extends Nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ed=class extends Nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dd(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function r2(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var ws=class{constructor(e,a,n,o){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,o=a[n],r=a[n-1];e:{t:{let s;a:{n:if(!(e<o)){for(let i=n+2;;){if(o===void 0){if(e<r)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===i)break;if(r=o,o=a[++n],e<o)break t}s=a.length;break a}if(!(e>=r)){let i=a[1];e<i&&(n=2,r=i);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(o=r,r=a[--n-1],e>=r)break t}s=n,n=0;break a}break e}for(;n<s;){let i=n+s>>>1;e<a[i]?s=i:n=i+1}if(o=a[n],r=a[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,o)}return this.interpolate_(n,r,e,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,r=e*o;for(let s=0;s!==o;++s)a[s]=n[r+s];return a}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rd=class extends ws{constructor(e,a,n,o){super(e,a,n,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:j0,endingEnd:j0}}intervalChanged_(e,a,n){let o=this.parameterPositions,r=e-2,s=e+1,i=o[r],l=o[s];if(i===void 0)switch(this.getSettings_().endingStart){case $0:r=e,i=2*a-n;break;case eI:r=o.length-2,i=a+o[r]-o[r+1];break;default:r=e,i=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $0:s=e,l=2*n-a;break;case eI:s=1,l=n+o[1]-o[0];break;default:s=e-1,l=a}let c=(n-a)*.5,u=this.valueSize;this._weightPrev=c/(a-i),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=s*u}interpolate_(e,a,n,o){let r=this.resultBuffer,s=this.sampleValues,i=this.valueSize,l=e*i,c=l-i,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-a)/(o-a),M=x*x,I=M*x,f=-d*I+2*d*M-d*x,v=(1+d)*I+(-1.5-2*d)*M+(-.5+d)*x+1,g=(-1-p)*I+(1.5+p)*M+.5*x,F=p*I-p*M;for(let C=0;C!==i;++C)r[C]=f*s[u+C]+v*s[c+C]+g*s[l+C]+F*s[h+C];return r}},Dd=class extends ws{constructor(e,a,n,o){super(e,a,n,o)}interpolate_(e,a,n,o){let r=this.resultBuffer,s=this.sampleValues,i=this.valueSize,l=e*i,c=l-i,u=(n-a)/(o-a),h=1-u;for(let d=0;d!==i;++d)r[d]=s[c+d]*h+s[l+d]*u;return r}},Ld=class extends ws{constructor(e,a,n,o){super(e,a,n,o)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,a,n,o){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dd(a,this.TimeBufferType),this.values=dd(n,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:dd(e.times,Array),values:dd(e.values,Array)};let o=e.getInterpolation();o!==e.DefaultInterpolation&&(n.interpolation=o)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ld(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let a;switch(e){case Dc:a=this.InterpolantFactoryMethodDiscrete;break;case xd:a=this.InterpolantFactoryMethodLinear;break;case hd:a=this.InterpolantFactoryMethodSmooth;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dc;case this.InterpolantFactoryMethodLinear:return xd;case this.InterpolantFactoryMethodSmooth:return hd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,o=a.length;n!==o;++n)a[n]+=e}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,o=a.length;n!==o;++n)a[n]*=e}return this}trim(e,a){let n=this.times,o=n.length,r=0,s=o-1;for(;r!==o&&n[r]<e;)++r;for(;s!==-1&&n[s]>a;)--s;if(++s,r!==0||s!==o){r>=s&&(s=Math.max(s,1),r=s-1);let i=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*i,s*i)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,o=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let i=0;i!==r;i++){let l=n[i];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,i,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,i,l,s),e=!1;break}s=l}if(o!==void 0&&r2(o))for(let i=0,l=o.length;i!==l;++i){let c=o[i];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,i,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),o=this.getInterpolation()===hd,r=e.length-1,s=1;for(let i=1;i<r;++i){let l=!1,c=e[i],u=e[i+1];if(c!==u&&(i!==1||c!==e[0]))if(o)l=!0;else{let h=i*n,d=h-n,p=h+n;for(let x=0;x!==n;++x){let M=a[h+x];if(M!==a[d+x]||M!==a[p+x]){l=!0;break}}}if(l){if(i!==s){e[s]=e[i];let h=i*n,d=s*n;for(let p=0;p!==n;++p)a[d+p]=a[h+p]}++s}}if(r>0){e[s]=e[r];for(let i=r*n,l=s*n,c=0;c!==n;++c)a[l+c]=a[i+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=a.slice(0,s*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,o=new n(this.name,e,a);return o.createInterpolant=this.createInterpolant,o}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=xd;var Hr=class extends mn{constructor(e,a,n){super(e,a,n)}};Hr.prototype.ValueTypeName="bool";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=Dc;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pd=class extends mn{constructor(e,a,n,o){super(e,a,n,o)}};Pd.prototype.ValueTypeName="color";var Bd=class extends mn{constructor(e,a,n,o){super(e,a,n,o)}};Bd.prototype.ValueTypeName="number";var Ud=class extends ws{constructor(e,a,n,o){super(e,a,n,o)}interpolate_(e,a,n,o){let r=this.resultBuffer,s=this.sampleValues,i=this.valueSize,l=(n-a)/(o-a),c=e*i;for(let u=c+i;c!==u;c+=4)tn.slerpFlat(r,0,s,c-i,s,c,l);return r}},$c=class extends mn{constructor(e,a,n,o){super(e,a,n,o)}InterpolantFactoryMethodLinear(e){return new Ud(this.times,this.values,this.getValueSize(),e)}};$c.prototype.ValueTypeName="quaternion";$c.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends mn{constructor(e,a,n){super(e,a,n)}};Vr.prototype.ValueTypeName="string";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Dc;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var kd=class extends mn{constructor(e,a,n,o){super(e,a,n,o)}};kd.prototype.ValueTypeName="vector";var Nd=class{constructor(e,a,n){let o=this,r=!1,s=0,i=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){i++,r===!1&&o.onStart!==void 0&&o.onStart(u,s,i),r=!0},this.itemEnd=function(u){s++,o.onProgress!==void 0&&o.onProgress(u,s,i),s===i&&(r=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(u){o.onError!==void 0&&o.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],x=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},T1=new Nd,Od=class{constructor(e){this.manager=e!==void 0?e:T1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,a){let n=this;return new Promise(function(o,r){n.load(e,o,a,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Od.DEFAULT_MATERIAL_NAME="__DEFAULT";var zd=class extends qa{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}};var J0=new Nt,wS=new H,ES=new H,iI=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera,n=this.matrix;wS.setFromMatrixPosition(e.matrixWorld),a.position.copy(wS),ES.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(ES),a.updateMatrixWorld(),J0.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(J0,a.coordinateSystem,a.reversedDepth),a.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(J0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var eu=class extends zc{constructor(e=-1,a=1,n=1,o=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=o,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,o,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2,r=n-e,s=n+e,i=o+a,l=o-a;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,i-=u*this.view.offsetY,l=i-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,i,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},lI=class extends iI{constructor(){super(new eu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ol=class extends zd{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qa.DEFAULT_UP),this.updateMatrix(),this.target=new qa,this.shadow=new lI}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hd=class extends Na{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var DI="\\[\\]\\.:\\/",s2=new RegExp("["+DI+"]","g"),LI="[^"+DI+"]",i2="[^"+DI.replace("\\.","")+"]",l2=/((?:WC+[\/:])*)/.source.replace("WC",LI),c2=/(WCOD+)?/.source.replace("WCOD",i2),u2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",LI),f2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",LI),d2=new RegExp("^"+l2+c2+u2+f2+"$"),h2=["material","materials","bones","map"],cI=class{constructor(e,a,n){let o=n||kt.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,o)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,o=this._bindings[n];o!==void 0&&o.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let o=this._targetGroup.nCachedObjects_,r=n.length;o!==r;++o)n[o].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},kt=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(s2,"")}static parseTrackName(e){let a=d2.exec(e);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},o=n.nodeName&&n.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let r=n.nodeName.substring(o+1);h2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,o),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let i=r[s];if(i.name===a||i.uuid===a)return i;let l=n(i.children);if(l)return l}return null},o=n(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let o=0,r=n.length;o!==r;++o)e[a++]=n[o]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let o=0,r=n.length;o!==r;++o)n[o]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let o=0,r=n.length;o!==r;++o)n[o]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let o=0,r=n.length;o!==r;++o)n[o]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,o=a.propertyName,r=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=a.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[o];if(s===void 0){let c=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+o+" but it wasn't found.",e);return}let i=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?i=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(i=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=o;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][i]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=cI;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cL=new Float32Array(1);var RS=new Nt,tu=class{constructor(e,a,n=0,o=1/0){this.ray=new kc(e,a),this.near=n,this.far=o,this.camera=null,this.layers=new Yi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,a){this.ray.set(e,a)}setFromCamera(e,a){a.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a):a.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(a.near+a.far)/(a.near-a.far)).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a):console.error("THREE.Raycaster: Unsupported camera type: "+a.type)}setFromXRController(e){return RS.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(RS),this}intersectObject(e,a=!0,n=[]){return uI(e,this,n,a),n.sort(DS),n}intersectObjects(e,a=!0,n=[]){for(let o=0,r=e.length;o<r;o++)uI(e[o],this,n,a);return n.sort(DS),n}};function DS(t,e){return t.distance-e.distance}function uI(t,e,a,n){let o=!0;if(t.layers.test(e.layers)&&t.raycast(e,a)===!1&&(o=!1),o===!0&&n===!0){let r=t.children;for(let s=0,i=r.length;s<i;s++)uI(r[s],e,a,!0)}}function PI(t,e,a,n){let o=p2(n);switch(a){case SI:return t*e;case MI:return t*e/o.components*o.byteLength;case ah:return t*e/o.components*o.byteLength;case bI:return t*e*2/o.components*o.byteLength;case nh:return t*e*2/o.components*o.byteLength;case _I:return t*e*3/o.components*o.byteLength;case Bn:return t*e*4/o.components*o.byteLength;case oh:return t*e*4/o.components*o.byteLength;case ou:case ru:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case su:case iu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case sh:case lh:return Math.max(t,16)*Math.max(e,8)/4;case rh:case ih:return Math.max(t,8)*Math.max(e,8)/2;case ch:case uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case fh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case ph:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case mh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case xh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case gh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case vh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case _h:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case bh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ch:case Th:case Ah:return Math.ceil(t/4)*Math.ceil(e/4)*16;case wh:case Eh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Rh:case Dh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function p2(t){switch(t){case jn:case gI:return{byteLength:1,components:1};case rl:case vI:case sl:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case Gr:case $d:case yo:return{byteLength:4,components:1};case FI:case yI:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function J1(){let t=null,e=!1,a=null,n=null;function o(r,s){a(r,s),n=t.requestAnimationFrame(o)}return{start:function(){e!==!0&&a!==null&&(n=t.requestAnimationFrame(o),e=!0)},stop:function(){t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){a=r},setContext:function(r){t=r}}}function I2(t){let e=new WeakMap;function a(i,l){let c=i.array,u=i.usage,h=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,u),i.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)i.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:i.version,size:h}}function n(i,l,c){let u=l.array,h=l.updateRanges;if(t.bindBuffer(c,i),h.length===0)t.bufferSubData(c,0,u);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){let x=h[d],M=h[p];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++d,h[d]=M)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let M=h[p];t.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(i){return i.isInterleavedBufferAttribute&&(i=i.data),e.get(i)}function r(i){i.isInterleavedBufferAttribute&&(i=i.data);let l=e.get(i);l&&(t.deleteBuffer(l.buffer),e.delete(i))}function s(i,l){if(i.isInterleavedBufferAttribute&&(i=i.data),i.isGLBufferAttribute){let u=e.get(i);(!u||u.version<i.version)&&e.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version});return}let c=e.get(i);if(c===void 0)e.set(i,a(i,l));else if(c.version<i.version){if(c.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,i,l),c.version=i.version}}return{get:o,remove:r,update:s}}var x2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g2=`#ifdef USE_ALPHAHASH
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
#endif`,v2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_2=`#ifdef USE_AOMAP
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
#endif`,M2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b2=`#ifdef USE_BATCHING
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
#endif`,C2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E2=`#ifdef USE_IRIDESCENCE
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
#endif`,R2=`#ifdef USE_BUMPMAP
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z2=`#define PI 3.141592653589793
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
} // validated`,H2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V2=`vec3 transformedNormal = objectNormal;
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
#endif`,G2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y2="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J2=`#ifdef USE_ENVMAP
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
#endif`,j2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$2=`#ifdef USE_ENVMAP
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
#endif`,eA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oA=`#ifdef USE_GRADIENTMAP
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
}`,rA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lA=`uniform bool receiveShadow;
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
#endif`,cA=`#ifdef USE_ENVMAP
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
#endif`,uA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pA=`PhysicalMaterial material;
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
#endif`,mA=`struct PhysicalMaterial {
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
}`,IA=`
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
#endif`,xA=`#if defined( RE_IndirectDiffuse )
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
#endif`,gA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_A=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CA=`#if defined( USE_POINTS_UV )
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
#endif`,TA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,AA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,EA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,RA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DA=`#ifdef USE_MORPHTARGETS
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
#endif`,LA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,BA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,UA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,OA=`#ifdef USE_NORMALMAP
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
#endif`,zA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,GA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,WA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,XA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ZA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,QA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$A=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ew=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tw=`float getShadowMask() {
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
}`,aw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nw=`#ifdef USE_SKINNING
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
#endif`,ow=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rw=`#ifdef USE_SKINNING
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
#endif`,sw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uw=`#ifdef USE_TRANSMISSION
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
#endif`,fw=`#ifdef USE_TRANSMISSION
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
#endif`,dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xw=`uniform sampler2D t2D;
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
}`,gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sw=`#include <common>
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
}`,_w=`#if DEPTH_PACKING == 3200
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
}`,Mw=`#define DISTANCE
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
}`,bw=`#define DISTANCE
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
}`,Cw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Aw=`uniform float scale;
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
}`,ww=`uniform vec3 diffuse;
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
}`,Ew=`#include <common>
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
}`,Rw=`uniform vec3 diffuse;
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
}`,Dw=`#define LAMBERT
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
}`,Lw=`#define LAMBERT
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
}`,Pw=`#define MATCAP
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
}`,Bw=`#define MATCAP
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
}`,Uw=`#define NORMAL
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
}`,kw=`#define NORMAL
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
}`,Nw=`#define PHONG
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
}`,Ow=`#define PHONG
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
}`,zw=`#define STANDARD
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
}`,Hw=`#define STANDARD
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
}`,Vw=`#define TOON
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
}`,Gw=`#define TOON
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
}`,Ww=`uniform float size;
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
}`,qw=`uniform vec3 diffuse;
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
}`,Xw=`#include <common>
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
}`,Yw=`uniform vec3 color;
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
}`,Zw=`uniform float rotation;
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
}`,Kw=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:x2,alphahash_pars_fragment:g2,alphamap_fragment:v2,alphamap_pars_fragment:F2,alphatest_fragment:y2,alphatest_pars_fragment:S2,aomap_fragment:_2,aomap_pars_fragment:M2,batching_pars_vertex:b2,batching_vertex:C2,begin_vertex:T2,beginnormal_vertex:A2,bsdfs:w2,iridescence_fragment:E2,bumpmap_pars_fragment:R2,clipping_planes_fragment:D2,clipping_planes_pars_fragment:L2,clipping_planes_pars_vertex:P2,clipping_planes_vertex:B2,color_fragment:U2,color_pars_fragment:k2,color_pars_vertex:N2,color_vertex:O2,common:z2,cube_uv_reflection_fragment:H2,defaultnormal_vertex:V2,displacementmap_pars_vertex:G2,displacementmap_vertex:W2,emissivemap_fragment:q2,emissivemap_pars_fragment:X2,colorspace_fragment:Y2,colorspace_pars_fragment:Z2,envmap_fragment:K2,envmap_common_pars_fragment:Q2,envmap_pars_fragment:J2,envmap_pars_vertex:j2,envmap_physical_pars_fragment:cA,envmap_vertex:$2,fog_vertex:eA,fog_pars_vertex:tA,fog_fragment:aA,fog_pars_fragment:nA,gradientmap_pars_fragment:oA,lightmap_pars_fragment:rA,lights_lambert_fragment:sA,lights_lambert_pars_fragment:iA,lights_pars_begin:lA,lights_toon_fragment:uA,lights_toon_pars_fragment:fA,lights_phong_fragment:dA,lights_phong_pars_fragment:hA,lights_physical_fragment:pA,lights_physical_pars_fragment:mA,lights_fragment_begin:IA,lights_fragment_maps:xA,lights_fragment_end:gA,logdepthbuf_fragment:vA,logdepthbuf_pars_fragment:FA,logdepthbuf_pars_vertex:yA,logdepthbuf_vertex:SA,map_fragment:_A,map_pars_fragment:MA,map_particle_fragment:bA,map_particle_pars_fragment:CA,metalnessmap_fragment:TA,metalnessmap_pars_fragment:AA,morphinstance_vertex:wA,morphcolor_vertex:EA,morphnormal_vertex:RA,morphtarget_pars_vertex:DA,morphtarget_vertex:LA,normal_fragment_begin:PA,normal_fragment_maps:BA,normal_pars_fragment:UA,normal_pars_vertex:kA,normal_vertex:NA,normalmap_pars_fragment:OA,clearcoat_normal_fragment_begin:zA,clearcoat_normal_fragment_maps:HA,clearcoat_pars_fragment:VA,iridescence_pars_fragment:GA,opaque_fragment:WA,packing:qA,premultiplied_alpha_fragment:XA,project_vertex:YA,dithering_fragment:ZA,dithering_pars_fragment:KA,roughnessmap_fragment:QA,roughnessmap_pars_fragment:JA,shadowmap_pars_fragment:jA,shadowmap_pars_vertex:$A,shadowmap_vertex:ew,shadowmask_pars_fragment:tw,skinbase_vertex:aw,skinning_pars_vertex:nw,skinning_vertex:ow,skinnormal_vertex:rw,specularmap_fragment:sw,specularmap_pars_fragment:iw,tonemapping_fragment:lw,tonemapping_pars_fragment:cw,transmission_fragment:uw,transmission_pars_fragment:fw,uv_pars_fragment:dw,uv_pars_vertex:hw,uv_vertex:pw,worldpos_vertex:mw,background_vert:Iw,background_frag:xw,backgroundCube_vert:gw,backgroundCube_frag:vw,cube_vert:Fw,cube_frag:yw,depth_vert:Sw,depth_frag:_w,distanceRGBA_vert:Mw,distanceRGBA_frag:bw,equirect_vert:Cw,equirect_frag:Tw,linedashed_vert:Aw,linedashed_frag:ww,meshbasic_vert:Ew,meshbasic_frag:Rw,meshlambert_vert:Dw,meshlambert_frag:Lw,meshmatcap_vert:Pw,meshmatcap_frag:Bw,meshnormal_vert:Uw,meshnormal_frag:kw,meshphong_vert:Nw,meshphong_frag:Ow,meshphysical_vert:zw,meshphysical_frag:Hw,meshtoon_vert:Vw,meshtoon_frag:Gw,points_vert:Ww,points_frag:qw,shadow_vert:Xw,shadow_frag:Yw,sprite_vert:Zw,sprite_frag:Kw},qe={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},So={basic:{uniforms:Oa([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Oa([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ut(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Oa([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Oa([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Oa([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ut(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Oa([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Oa([qe.points,qe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Oa([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Oa([qe.common,qe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Oa([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Oa([qe.sprite,qe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:Oa([qe.common,qe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:Oa([qe.lights,qe.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};So.physical={uniforms:Oa([So.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Lh={r:0,b:0,g:0},Ls=new Qn,Qw=new Nt;function Jw(t,e,a,n,o,r,s){let i=new ut(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function x(g){let F=g.isScene===!0?g.background:null;return F&&F.isTexture&&(F=(g.backgroundBlurriness>0?a:e).get(F)),F}function M(g){let F=!1,C=x(g);C===null?f(i,l):C&&C.isColor&&(f(C,1),F=!0);let w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||F)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function I(g,F){let C=x(F);C&&(C.isCubeTexture||C.mapping===au)?(u===void 0&&(u=new $t(new Zi(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Ds(So.backgroundCube.uniforms),vertexShader:So.backgroundCube.vertexShader,fragmentShader:So.backgroundCube.fragmentShader,side:Xa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,R,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),Ls.copy(F.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qw.makeRotationFromEuler(Ls)),u.material.toneMapped=Ft.getTransfer(C.colorSpace)!==St,(h!==C||d!==C.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,p=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new $t(new As(2,2),new Jn({name:"BackgroundMaterial",uniforms:Ds(So.background.uniforms),vertexShader:So.background.vertexShader,fragmentShader:So.background.fragmentShader,side:Ko,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(C.colorSpace)!==St,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,h=C,d=C.version,p=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function f(g,F){g.getRGB(Lh,EI(t)),n.buffers.color.setClear(Lh.r,Lh.g,Lh.b,F,s)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return i},setClearColor:function(g,F=1){i.set(g),l=F,f(i,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,f(i,l)},render:M,addToRenderList:I,dispose:v}}function jw(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},o=d(null),r=o,s=!1;function i(_,E,X,Z,oe){let $=!1,W=h(Z,X,E);r!==W&&(r=W,c(r.object)),$=p(_,Z,X,oe),$&&x(_,Z,X,oe),oe!==null&&e.update(oe,t.ELEMENT_ARRAY_BUFFER),($||s)&&(s=!1,F(_,E,X,Z),oe!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function l(){return t.createVertexArray()}function c(_){return t.bindVertexArray(_)}function u(_){return t.deleteVertexArray(_)}function h(_,E,X){let Z=X.wireframe===!0,oe=n[_.id];oe===void 0&&(oe={},n[_.id]=oe);let $=oe[E.id];$===void 0&&($={},oe[E.id]=$);let W=$[Z];return W===void 0&&(W=d(l()),$[Z]=W),W}function d(_){let E=[],X=[],Z=[];for(let oe=0;oe<a;oe++)E[oe]=0,X[oe]=0,Z[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:X,attributeDivisors:Z,object:_,attributes:{},index:null}}function p(_,E,X,Z){let oe=r.attributes,$=E.attributes,W=0,fe=X.getAttributes();for(let b in fe)if(fe[b].location>=0){let Te=oe[b],De=$[b];if(De===void 0&&(b==="instanceMatrix"&&_.instanceMatrix&&(De=_.instanceMatrix),b==="instanceColor"&&_.instanceColor&&(De=_.instanceColor)),Te===void 0||Te.attribute!==De||De&&Te.data!==De.data)return!0;W++}return r.attributesNum!==W||r.index!==Z}function x(_,E,X,Z){let oe={},$=E.attributes,W=0,fe=X.getAttributes();for(let b in fe)if(fe[b].location>=0){let Te=$[b];Te===void 0&&(b==="instanceMatrix"&&_.instanceMatrix&&(Te=_.instanceMatrix),b==="instanceColor"&&_.instanceColor&&(Te=_.instanceColor));let De={};De.attribute=Te,Te&&Te.data&&(De.data=Te.data),oe[b]=De,W++}r.attributes=oe,r.attributesNum=W,r.index=Z}function M(){let _=r.newAttributes;for(let E=0,X=_.length;E<X;E++)_[E]=0}function I(_){f(_,0)}function f(_,E){let X=r.newAttributes,Z=r.enabledAttributes,oe=r.attributeDivisors;X[_]=1,Z[_]===0&&(t.enableVertexAttribArray(_),Z[_]=1),oe[_]!==E&&(t.vertexAttribDivisor(_,E),oe[_]=E)}function v(){let _=r.newAttributes,E=r.enabledAttributes;for(let X=0,Z=E.length;X<Z;X++)E[X]!==_[X]&&(t.disableVertexAttribArray(X),E[X]=0)}function g(_,E,X,Z,oe,$,W){W===!0?t.vertexAttribIPointer(_,E,X,oe,$):t.vertexAttribPointer(_,E,X,Z,oe,$)}function F(_,E,X,Z){M();let oe=Z.attributes,$=X.getAttributes(),W=E.defaultAttributeValues;for(let fe in $){let b=$[fe];if(b.location>=0){let Se=oe[fe];if(Se===void 0&&(fe==="instanceMatrix"&&_.instanceMatrix&&(Se=_.instanceMatrix),fe==="instanceColor"&&_.instanceColor&&(Se=_.instanceColor)),Se!==void 0){let Te=Se.normalized,De=Se.itemSize,Ne=e.get(Se);if(Ne===void 0)continue;let Xe=Ne.buffer,Oe=Ne.type,G=Ne.bytesPerElement,ce=Oe===t.INT||Oe===t.UNSIGNED_INT||Se.gpuType===$d;if(Se.isInterleavedBufferAttribute){let se=Se.data,Ue=se.stride,Pe=Se.offset;if(se.isInstancedInterleavedBuffer){for(let ze=0;ze<b.locationSize;ze++)f(b.location+ze,se.meshPerAttribute);_.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ze=0;ze<b.locationSize;ze++)I(b.location+ze);t.bindBuffer(t.ARRAY_BUFFER,Xe);for(let ze=0;ze<b.locationSize;ze++)g(b.location+ze,De/b.locationSize,Oe,Te,Ue*G,(Pe+De/b.locationSize*ze)*G,ce)}else{if(Se.isInstancedBufferAttribute){for(let se=0;se<b.locationSize;se++)f(b.location+se,Se.meshPerAttribute);_.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let se=0;se<b.locationSize;se++)I(b.location+se);t.bindBuffer(t.ARRAY_BUFFER,Xe);for(let se=0;se<b.locationSize;se++)g(b.location+se,De/b.locationSize,Oe,Te,De*G,De/b.locationSize*se*G,ce)}}else if(W!==void 0){let Te=W[fe];if(Te!==void 0)switch(Te.length){case 2:t.vertexAttrib2fv(b.location,Te);break;case 3:t.vertexAttrib3fv(b.location,Te);break;case 4:t.vertexAttrib4fv(b.location,Te);break;default:t.vertexAttrib1fv(b.location,Te)}}}}v()}function C(){B();for(let _ in n){let E=n[_];for(let X in E){let Z=E[X];for(let oe in Z)u(Z[oe].object),delete Z[oe];delete E[X]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let E=n[_.id];for(let X in E){let Z=E[X];for(let oe in Z)u(Z[oe].object),delete Z[oe];delete E[X]}delete n[_.id]}function R(_){for(let E in n){let X=n[E];if(X[_.id]===void 0)continue;let Z=X[_.id];for(let oe in Z)u(Z[oe].object),delete Z[oe];delete X[_.id]}}function B(){m(),s=!0,r!==o&&(r=o,c(r.object))}function m(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:i,reset:B,resetDefaultState:m,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:I,disableUnusedAttributes:v}}function $w(t,e,a){let n;function o(c){n=c}function r(c,u){t.drawArrays(n,c,u),a.update(u,n,1)}function s(c,u,h){h!==0&&(t.drawArraysInstanced(n,c,u,h),a.update(u,n,h))}function i(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x];a.update(p,n,1)}function l(c,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)s(c[x],u[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let x=0;for(let M=0;M<h;M++)x+=u[M]*d[M];a.update(x,n,1)}}this.setMode=o,this.render=r,this.renderInstances=s,this.renderMultiDraw=i,this.renderMultiDrawInstances=l}function eE(t,e,a,n){let o;function r(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");o=t.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function s(R){return!(R!==Bn&&n.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function i(R){let B=R===sl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==jn&&n.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==yo&&!B)}function l(R){if(R==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=a.precision!==void 0?a.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=a.logarithmicDepthBuffer===!0,d=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),I=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),g=t.getParameter(t.MAX_VARYING_VECTORS),F=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,w=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:i,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:I,maxAttributes:f,maxVertexUniforms:v,maxVaryings:g,maxFragmentUniforms:F,vertexTextures:C,maxSamples:w}}function tE(t){let e=this,a=null,n=0,o=!1,r=!1,s=new ho,i=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||o;return o=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){a=u(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,M=h.clipIntersection,I=h.clipShadows,f=t.get(h);if(!o||x===null||x.length===0||r&&!I)r?u(null):c();else{let v=r?0:n,g=v*4,F=f.clippingState||null;l.value=F,F=u(x,d,g,p);for(let C=0;C!==g;++C)F[C]=a[C];f.clippingState=F,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,x){let M=h!==null?h.length:0,I=null;if(M!==0){if(I=l.value,x!==!0||I===null){let f=p+M*4,v=d.matrixWorldInverse;i.getNormalMatrix(v),(I===null||I.length<f)&&(I=new Float32Array(f));for(let g=0,F=p;g!==M;++g,F+=4)s.copy(h[g]).applyMatrix4(v,i),s.normal.toArray(I,F),I[F+3]=s.constant}l.value=I,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,I}}function aE(t){let e=new WeakMap;function a(s,i){return i===Qd?s.mapping=Es:i===Jd&&(s.mapping=Rs),s}function n(s){if(s&&s.isTexture){let i=s.mapping;if(i===Qd||i===Jd)if(e.has(s)){let l=e.get(s).texture;return a(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new _d(l.height);return c.fromEquirectangularTexture(t,s),e.set(s,c),s.addEventListener("dispose",o),a(c.texture,s.mapping)}else return null}}return s}function o(s){let i=s.target;i.removeEventListener("dispose",o);let l=e.get(i);l!==void 0&&(e.delete(i),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var fl=4,A1=[.125,.215,.35,.446,.526,.582],Us=20,BI=new eu,w1=new ut,UI=null,kI=0,NI=0,OI=!1,Bs=(1+Math.sqrt(5))/2,ul=1/Bs,E1=[new H(-Bs,ul,0),new H(Bs,ul,0),new H(-ul,0,Bs),new H(ul,0,Bs),new H(0,Bs,-ul),new H(0,Bs,ul),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],nE=new H,hl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,n=.1,o=100,r={}){let{size:s=256,position:i=nE}=r;UI=this._renderer.getRenderTarget(),kI=this._renderer.getActiveCubeFace(),NI=this._renderer.getActiveMipmapLevel(),OI=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,o,l,i),a>0&&this._blur(l,0,0,a),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(UI,kI,NI),this._renderer.xr.enabled=OI,e.scissorTest=!1,Ph(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===Es||e.mapping===Rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),UI=this._renderer.getRenderTarget(),kI=this._renderer.getActiveCubeFace(),NI=this._renderer.getActiveMipmapLevel(),OI=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=a||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:sl,format:Bn,colorSpace:_s,depthBuffer:!1},o=R1(e,a,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=R1(e,a,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oE(r)),this._blurMaterial=rE(r,e,a)}return o}_compileMaterial(e){let a=new $t(this._lodPlanes[0],e);this._renderer.compile(a,BI)}_sceneToCubeUV(e,a,n,o,r){let l=new Na(90,1,a,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(w1),h.toneMapping=jo,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(o),h.clearDepth(),h.setRenderTarget(null));let M=new Ms({name:"PMREM.Background",side:Xa,depthWrite:!1,depthTest:!1}),I=new $t(new Zi,M),f=!1,v=e.background;v?v.isColor&&(M.color.copy(v),e.background=null,f=!0):(M.color.copy(w1),f=!0);for(let g=0;g<6;g++){let F=g%3;F===0?(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[g],r.y,r.z)):F===1?(l.up.set(0,0,c[g]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[g],r.z)):(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[g]));let C=this._cubeSize;Ph(o,F*C,g>2?C:0,C,C),h.setRenderTarget(o),f&&h.render(I,l),h.render(e,l)}I.geometry.dispose(),I.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=v}_textureToCubeUV(e,a){let n=this._renderer,o=e.mapping===Es||e.mapping===Rs;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=L1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=D1());let r=o?this._cubemapMaterial:this._equirectMaterial,s=new $t(this._lodPlanes[0],r),i=r.uniforms;i.envMap.value=e;let l=this._cubeSize;Ph(a,0,0,3*l,2*l),n.setRenderTarget(a),n.render(s,BI)}_applyPMREM(e){let a=this._renderer,n=a.autoClear;a.autoClear=!1;let o=this._lodPlanes.length;for(let r=1;r<o;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),i=E1[(o-r-1)%E1.length];this._blur(e,r-1,r,s,i)}a.autoClear=n}_blur(e,a,n,o,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,a,n,o,"latitudinal",r),this._halfBlur(s,e,n,n,o,"longitudinal",r)}_halfBlur(e,a,n,o,r,s,i){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new $t(this._lodPlanes[o],c),d=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Us-1),M=r/x,I=isFinite(r)?1+Math.floor(u*M):Us;I>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${I} samples when the maximum is set to ${Us}`);let f=[],v=0;for(let R=0;R<Us;++R){let B=R/M,m=Math.exp(-B*B/2);f.push(m),R===0?v+=m:R<I&&(v+=2*m)}for(let R=0;R<f.length;R++)f[R]=f[R]/v;d.envMap.value=e.texture,d.samples.value=I,d.weights.value=f,d.latitudinal.value=s==="latitudinal",i&&(d.poleAxis.value=i);let{_lodMax:g}=this;d.dTheta.value=x,d.mipInt.value=g-n;let F=this._sizeLods[o],C=3*F*(o>g-fl?o-g+fl:0),w=4*(this._cubeSize-F);Ph(a,C,w,3*F,2*F),l.setRenderTarget(a),l.render(h,BI)}};function oE(t){let e=[],a=[],n=[],o=t,r=t-fl+1+A1.length;for(let s=0;s<r;s++){let i=Math.pow(2,o);a.push(i);let l=1/i;s>t-fl?l=A1[s-t+fl-1]:s===0&&(l=0),n.push(l);let c=1/(i-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,x=6,M=3,I=2,f=1,v=new Float32Array(M*x*p),g=new Float32Array(I*x*p),F=new Float32Array(f*x*p);for(let w=0;w<p;w++){let R=w%3*2/3-1,B=w>2?0:-1,m=[R,B,0,R+2/3,B,0,R+2/3,B+1,0,R,B,0,R+2/3,B+1,0,R,B+1,0];v.set(m,M*x*w),g.set(d,I*x*w);let _=[w,w,w,w,w,w];F.set(_,f*x*w)}let C=new hn;C.setAttribute("position",new Ea(v,M)),C.setAttribute("uv",new Ea(g,I)),C.setAttribute("faceIndex",new Ea(F,f)),e.push(C),o>fl&&o--}return{lodPlanes:e,sizeLods:a,sigmas:n}}function R1(t,e,a){let n=new go(t,e,a);return n.texture.mapping=au,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ph(t,e,a,n,o){t.viewport.set(e,a,n,o),t.scissor.set(e,a,n,o)}function rE(t,e,a){let n=new Float32Array(Us),o=new H(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:KI(),fragmentShader:`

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
		`,blending:Jo,depthTest:!1,depthWrite:!1})}function D1(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:KI(),fragmentShader:`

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
		`,blending:Jo,depthTest:!1,depthWrite:!1})}function L1(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:KI(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jo,depthTest:!1,depthWrite:!1})}function KI(){return`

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
	`}function sE(t){let e=new WeakMap,a=null;function n(i){if(i&&i.isTexture){let l=i.mapping,c=l===Qd||l===Jd,u=l===Es||l===Rs;if(c||u){let h=e.get(i),d=h!==void 0?h.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==d)return a===null&&(a=new hl(t)),h=c?a.fromEquirectangular(i,h):a.fromCubemap(i,h),h.texture.pmremVersion=i.pmremVersion,e.set(i,h),h.texture;if(h!==void 0)return h.texture;{let p=i.image;return c&&p&&p.height>0||u&&p&&o(p)?(a===null&&(a=new hl(t)),h=c?a.fromEquirectangular(i):a.fromCubemap(i),h.texture.pmremVersion=i.pmremVersion,e.set(i,h),i.addEventListener("dispose",r),h.texture):null}}}return i}function o(i){let l=0,c=6;for(let u=0;u<c;u++)i[u]!==void 0&&l++;return l===c}function r(i){let l=i.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:n,dispose:s}}function iE(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let o;switch(n){case"WEBGL_depth_texture":o=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=t.getExtension(n)}return e[n]=o,o}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let o=a(n);return o===null&&Wi("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function lE(t,e,a,n){let o={},r=new WeakMap;function s(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",s),delete o[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,a.memory.geometries--}function i(h,d){return o[d.id]===!0||(d.addEventListener("dispose",s),o[d.id]=!0,a.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],t.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,x=h.attributes.position,M=0;if(p!==null){let v=p.array;M=p.version;for(let g=0,F=v.length;g<F;g+=3){let C=v[g+0],w=v[g+1],R=v[g+2];d.push(C,w,w,R,R,C)}}else if(x!==void 0){let v=x.array;M=x.version;for(let g=0,F=v.length/3-1;g<F;g+=3){let C=g+0,w=g+1,R=g+2;d.push(C,w,w,R,R,C)}}else return;let I=new(wI(d)?Oc:Nc)(d,1);I.version=M;let f=r.get(h);f&&e.remove(f),r.set(h,I)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:i,update:l,getWireframeAttribute:u}}function cE(t,e,a){let n;function o(d){n=d}let r,s;function i(d){r=d.type,s=d.bytesPerElement}function l(d,p){t.drawElements(n,p,r,d*s),a.update(p,n,1)}function c(d,p,x){x!==0&&(t.drawElementsInstanced(n,p,r,d*s,x),a.update(p,n,x))}function u(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,x);let I=0;for(let f=0;f<x;f++)I+=p[f];a.update(I,n,1)}function h(d,p,x,M){if(x===0)return;let I=e.get("WEBGL_multi_draw");if(I===null)for(let f=0;f<d.length;f++)c(d[f]/s,p[f],M[f]);else{I.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,M,0,x);let f=0;for(let v=0;v<x;v++)f+=p[v]*M[v];a.update(f,n,1)}}this.setMode=o,this.setIndex=i,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function uE(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,i){switch(a.calls++,s){case t.TRIANGLES:a.triangles+=i*(r/3);break;case t.LINES:a.lines+=i*(r/2);break;case t.LINE_STRIP:a.lines+=i*(r-1);break;case t.LINE_LOOP:a.lines+=i*r;break;case t.POINTS:a.points+=i*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function o(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:o,update:n}}function fE(t,e,a){let n=new WeakMap,o=new Xt;function r(s,i,l){let c=s.morphTargetInfluences,u=i.morphAttributes.position||i.morphAttributes.normal||i.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(i);if(d===void 0||d.count!==h){let m=function(){R.dispose(),n.delete(i),i.removeEventListener("dispose",m)};d!==void 0&&d.texture.dispose();let p=i.morphAttributes.position!==void 0,x=i.morphAttributes.normal!==void 0,M=i.morphAttributes.color!==void 0,I=i.morphAttributes.position||[],f=i.morphAttributes.normal||[],v=i.morphAttributes.color||[],g=0;p===!0&&(g=1),x===!0&&(g=2),M===!0&&(g=3);let F=i.attributes.position.count*g,C=1;F>e.maxTextureSize&&(C=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);let w=new Float32Array(F*C*4*h),R=new Uc(w,F,C,h);R.type=yo,R.needsUpdate=!0;let B=g*4;for(let _=0;_<h;_++){let E=I[_],X=f[_],Z=v[_],oe=F*C*4*_;for(let $=0;$<E.count;$++){let W=$*B;p===!0&&(o.fromBufferAttribute(E,$),w[oe+W+0]=o.x,w[oe+W+1]=o.y,w[oe+W+2]=o.z,w[oe+W+3]=0),x===!0&&(o.fromBufferAttribute(X,$),w[oe+W+4]=o.x,w[oe+W+5]=o.y,w[oe+W+6]=o.z,w[oe+W+7]=0),M===!0&&(o.fromBufferAttribute(Z,$),w[oe+W+8]=o.x,w[oe+W+9]=o.y,w[oe+W+10]=o.z,w[oe+W+11]=Z.itemSize===4?o.w:1)}}d={count:h,texture:R,size:new Ge(F,C)},n.set(i,d),i.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,a);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let x=i.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function dE(t,e,a,n){let o=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(o.get(h)!==c&&(e.update(h),o.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",i)===!1&&l.addEventListener("dispose",i),o.get(l)!==c&&(a.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&a.update(l.instanceColor,t.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;o.get(d)!==c&&(d.update(),o.set(d,c))}return h}function s(){o=new WeakMap}function i(l){let c=l.target;c.removeEventListener("dispose",i),a.remove(c.instanceMatrix),c.instanceColor!==null&&a.remove(c.instanceColor)}return{update:r,dispose:s}}var j1=new Wa,P1=new Gc(1,1),$1=new Uc,e_=new yd,t_=new Hc,B1=[],U1=[],k1=new Float32Array(16),N1=new Float32Array(9),O1=new Float32Array(4);function pl(t,e,a){let n=t[0];if(n<=0||n>0)return t;let o=e*a,r=B1[o];if(r===void 0&&(r=new Float32Array(o),B1[o]=r),e!==0){n.toArray(r,0);for(let s=1,i=0;s!==e;++s)i+=a,t[s].toArray(r,i)}return r}function fa(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function da(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function kh(t,e){let a=U1[e];a===void 0&&(a=new Int32Array(e),U1[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function hE(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function pE(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(fa(a,e))return;t.uniform2fv(this.addr,e),da(a,e)}}function mE(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(fa(a,e))return;t.uniform3fv(this.addr,e),da(a,e)}}function IE(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(fa(a,e))return;t.uniform4fv(this.addr,e),da(a,e)}}function xE(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(fa(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),da(a,e)}else{if(fa(a,n))return;O1.set(n),t.uniformMatrix2fv(this.addr,!1,O1),da(a,n)}}function gE(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(fa(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),da(a,e)}else{if(fa(a,n))return;N1.set(n),t.uniformMatrix3fv(this.addr,!1,N1),da(a,n)}}function vE(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(fa(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),da(a,e)}else{if(fa(a,n))return;k1.set(n),t.uniformMatrix4fv(this.addr,!1,k1),da(a,n)}}function FE(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function yE(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(fa(a,e))return;t.uniform2iv(this.addr,e),da(a,e)}}function SE(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(fa(a,e))return;t.uniform3iv(this.addr,e),da(a,e)}}function _E(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(fa(a,e))return;t.uniform4iv(this.addr,e),da(a,e)}}function ME(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function bE(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(fa(a,e))return;t.uniform2uiv(this.addr,e),da(a,e)}}function CE(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(fa(a,e))return;t.uniform3uiv(this.addr,e),da(a,e)}}function TE(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(fa(a,e))return;t.uniform4uiv(this.addr,e),da(a,e)}}function AE(t,e,a){let n=this.cache,o=a.allocateTextureUnit();n[0]!==o&&(t.uniform1i(this.addr,o),n[0]=o);let r;this.type===t.SAMPLER_2D_SHADOW?(P1.compareFunction=TI,r=P1):r=j1,a.setTexture2D(e||r,o)}function wE(t,e,a){let n=this.cache,o=a.allocateTextureUnit();n[0]!==o&&(t.uniform1i(this.addr,o),n[0]=o),a.setTexture3D(e||e_,o)}function EE(t,e,a){let n=this.cache,o=a.allocateTextureUnit();n[0]!==o&&(t.uniform1i(this.addr,o),n[0]=o),a.setTextureCube(e||t_,o)}function RE(t,e,a){let n=this.cache,o=a.allocateTextureUnit();n[0]!==o&&(t.uniform1i(this.addr,o),n[0]=o),a.setTexture2DArray(e||$1,o)}function DE(t){switch(t){case 5126:return hE;case 35664:return pE;case 35665:return mE;case 35666:return IE;case 35674:return xE;case 35675:return gE;case 35676:return vE;case 5124:case 35670:return FE;case 35667:case 35671:return yE;case 35668:case 35672:return SE;case 35669:case 35673:return _E;case 5125:return ME;case 36294:return bE;case 36295:return CE;case 36296:return TE;case 35678:case 36198:case 36298:case 36306:case 35682:return AE;case 35679:case 36299:case 36307:return wE;case 35680:case 36300:case 36308:case 36293:return EE;case 36289:case 36303:case 36311:case 36292:return RE}}function LE(t,e){t.uniform1fv(this.addr,e)}function PE(t,e){let a=pl(e,this.size,2);t.uniform2fv(this.addr,a)}function BE(t,e){let a=pl(e,this.size,3);t.uniform3fv(this.addr,a)}function UE(t,e){let a=pl(e,this.size,4);t.uniform4fv(this.addr,a)}function kE(t,e){let a=pl(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function NE(t,e){let a=pl(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function OE(t,e){let a=pl(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function zE(t,e){t.uniform1iv(this.addr,e)}function HE(t,e){t.uniform2iv(this.addr,e)}function VE(t,e){t.uniform3iv(this.addr,e)}function GE(t,e){t.uniform4iv(this.addr,e)}function WE(t,e){t.uniform1uiv(this.addr,e)}function qE(t,e){t.uniform2uiv(this.addr,e)}function XE(t,e){t.uniform3uiv(this.addr,e)}function YE(t,e){t.uniform4uiv(this.addr,e)}function ZE(t,e,a){let n=this.cache,o=e.length,r=kh(a,o);fa(n,r)||(t.uniform1iv(this.addr,r),da(n,r));for(let s=0;s!==o;++s)a.setTexture2D(e[s]||j1,r[s])}function KE(t,e,a){let n=this.cache,o=e.length,r=kh(a,o);fa(n,r)||(t.uniform1iv(this.addr,r),da(n,r));for(let s=0;s!==o;++s)a.setTexture3D(e[s]||e_,r[s])}function QE(t,e,a){let n=this.cache,o=e.length,r=kh(a,o);fa(n,r)||(t.uniform1iv(this.addr,r),da(n,r));for(let s=0;s!==o;++s)a.setTextureCube(e[s]||t_,r[s])}function JE(t,e,a){let n=this.cache,o=e.length,r=kh(a,o);fa(n,r)||(t.uniform1iv(this.addr,r),da(n,r));for(let s=0;s!==o;++s)a.setTexture2DArray(e[s]||$1,r[s])}function jE(t){switch(t){case 5126:return LE;case 35664:return PE;case 35665:return BE;case 35666:return UE;case 35674:return kE;case 35675:return NE;case 35676:return OE;case 5124:case 35670:return zE;case 35667:case 35671:return HE;case 35668:case 35672:return VE;case 35669:case 35673:return GE;case 5125:return WE;case 36294:return qE;case 36295:return XE;case 36296:return YE;case 35678:case 36198:case 36298:case 36306:case 35682:return ZE;case 35679:case 36299:case 36307:return KE;case 35680:case 36300:case 36308:case 36293:return QE;case 36289:case 36303:case 36311:case 36292:return JE}}var HI=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=DE(a.type)}},VI=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=jE(a.type)}},GI=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let o=this.seq;for(let r=0,s=o.length;r!==s;++r){let i=o[r];i.setValue(e,a[i.id],n)}}},zI=/(\w+)(\])?(\[|\.)?/g;function z1(t,e){t.seq.push(e),t.map[e.id]=e}function $E(t,e,a){let n=t.name,o=n.length;for(zI.lastIndex=0;;){let r=zI.exec(n),s=zI.lastIndex,i=r[1],l=r[2]==="]",c=r[3];if(l&&(i=i|0),c===void 0||c==="["&&s+2===o){z1(a,c===void 0?new HI(i,t,e):new VI(i,t,e));break}else{let h=a.map[i];h===void 0&&(h=new GI(i),z1(a,h)),a=h}}}var dl=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let r=e.getActiveUniform(a,o),s=e.getUniformLocation(a,r.name);$E(r,s,this)}}setValue(e,a,n,o){let r=this.map[a];r!==void 0&&r.setValue(e,n,o)}setOptional(e,a,n){let o=a[n];o!==void 0&&this.setValue(e,n,o)}static upload(e,a,n,o){for(let r=0,s=a.length;r!==s;++r){let i=a[r],l=n[i.id];l.needsUpdate!==!1&&i.setValue(e,l.value,o)}}static seqWithValue(e,a){let n=[];for(let o=0,r=e.length;o!==r;++o){let s=e[o];s.id in a&&n.push(s)}return n}};function H1(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var eR=37297,tR=0;function aR(t,e){let a=t.split(`
`),n=[],o=Math.max(e-6,0),r=Math.min(e+6,a.length);for(let s=o;s<r;s++){let i=s+1;n.push(`${i===e?">":" "} ${i}: ${a[s]}`)}return n.join(`
`)}var V1=new ct;function nR(t){Ft._getMatrix(V1,Ft.workingColorSpace,t);let e=`mat3( ${V1.elements.map(a=>a.toFixed(4))} )`;switch(Ft.getTransfer(t)){case Lc:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function G1(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let i=parseInt(s[1]);return a.toUpperCase()+`

`+r+`

`+aR(t.getShaderSource(e),i)}else return r}function oR(t,e){let a=nR(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function rR(t,e){let a;switch(e){case a1:a="Linear";break;case n1:a="Reinhard";break;case o1:a="Cineon";break;case r1:a="ACESFilmic";break;case i1:a="AgX";break;case Kd:a="Neutral";break;case s1:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var Bh=new H;function sR(){Ft.getLuminanceCoefficients(Bh);let t=Bh.x.toFixed(4),e=Bh.y.toFixed(4),a=Bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iR(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lu).join(`
`)}function lR(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function cR(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){let r=t.getActiveAttrib(e,o),s=r.name,i=1;r.type===t.FLOAT_MAT2&&(i=2),r.type===t.FLOAT_MAT3&&(i=3),r.type===t.FLOAT_MAT4&&(i=4),a[s]={type:r.type,location:t.getAttribLocation(e,s),locationSize:i}}return a}function lu(t){return t!==""}function W1(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function q1(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uR=/^[ \t]*#include +<([\w\d./]+)>/gm;function WI(t){return t.replace(uR,dR)}var fR=new Map;function dR(t,e){let a=ht[e];if(a===void 0){let n=fR.get(e);if(n!==void 0)a=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return WI(a)}var hR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X1(t){return t.replace(hR,pR)}function pR(t,e,a,n){let o="";for(let r=parseInt(e);r<parseInt(a);r++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function Y1(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mR(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===dI?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===BS?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===vo&&(e="SHADOWMAP_TYPE_VSM"),e}function IR(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Es:case Rs:e="ENVMAP_TYPE_CUBE";break;case au:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xR(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Rs:e="ENVMAP_MODE_REFRACTION";break}return e}function gR(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case II:e="ENVMAP_BLENDING_MULTIPLY";break;case e1:e="ENVMAP_BLENDING_MIX";break;case t1:e="ENVMAP_BLENDING_ADD";break}return e}function vR(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let a=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:n,maxMip:a}}function FR(t,e,a,n){let o=t.getContext(),r=a.defines,s=a.vertexShader,i=a.fragmentShader,l=mR(a),c=IR(a),u=xR(a),h=gR(a),d=vR(a),p=iR(a),x=lR(r),M=o.createProgram(),I,f,v=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(I=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(lu).join(`
`),I.length>0&&(I+=`
`),f=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(lu).join(`
`),f.length>0&&(f+=`
`)):(I=[Y1(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lu).join(`
`),f=[Y1(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+c:"",a.envMap?"#define "+u:"",a.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==jo?"#define TONE_MAPPING":"",a.toneMapping!==jo?ht.tonemapping_pars_fragment:"",a.toneMapping!==jo?rR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,oR("linearToOutputTexel",a.outputColorSpace),sR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(lu).join(`
`)),s=WI(s),s=W1(s,a),s=q1(s,a),i=WI(i),i=W1(i,a),i=q1(i,a),s=X1(s),i=X1(i),a.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,I=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,f=["#define varying in",a.glslVersion===AI?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===AI?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let g=v+I+s,F=v+f+i,C=H1(o,o.VERTEX_SHADER,g),w=H1(o,o.FRAGMENT_SHADER,F);o.attachShader(M,C),o.attachShader(M,w),a.index0AttributeName!==void 0?o.bindAttribLocation(M,0,a.index0AttributeName):a.morphTargets===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function R(E){if(t.debug.checkShaderErrors){let X=o.getProgramInfoLog(M)||"",Z=o.getShaderInfoLog(C)||"",oe=o.getShaderInfoLog(w)||"",$=X.trim(),W=Z.trim(),fe=oe.trim(),b=!0,Se=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(b=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(o,M,C,w);else{let Te=G1(o,C,"vertex"),De=G1(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+$+`
`+Te+`
`+De)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(W===""||fe==="")&&(Se=!1);Se&&(E.diagnostics={runnable:b,programLog:$,vertexShader:{log:W,prefix:I},fragmentShader:{log:fe,prefix:f}})}o.deleteShader(C),o.deleteShader(w),B=new dl(o,M),m=cR(o,M)}let B;this.getUniforms=function(){return B===void 0&&R(this),B};let m;this.getAttributes=function(){return m===void 0&&R(this),m};let _=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=o.getProgramParameter(M,eR)),_},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=tR++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=w,this}var yR=0,qI=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let a=e.vertexShader,n=e.fragmentShader,o=this._getShaderStage(a),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(o)===!1&&(s.add(o),o.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new XI(e),a.set(e,n)),n}},XI=class{constructor(e){this.id=yR++,this.code=e,this.usedTimes=0}};function SR(t,e,a,n,o,r,s){let i=new Yi,l=new qI,c=new Set,u=[],h=o.logarithmicDepthBuffer,d=o.vertexTextures,p=o.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(m){return c.add(m),m===0?"uv":`uv${m}`}function I(m,_,E,X,Z){let oe=X.fog,$=Z.geometry,W=m.isMeshStandardMaterial?X.environment:null,fe=(m.isMeshStandardMaterial?a:e).get(m.envMap||W),b=fe&&fe.mapping===au?fe.image.height:null,Se=x[m.type];m.precision!==null&&(p=o.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let Te=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,De=Te!==void 0?Te.length:0,Ne=0;$.morphAttributes.position!==void 0&&(Ne=1),$.morphAttributes.normal!==void 0&&(Ne=2),$.morphAttributes.color!==void 0&&(Ne=3);let Xe,Oe,G,ce;if(Se){let st=So[Se];Xe=st.vertexShader,Oe=st.fragmentShader}else Xe=m.vertexShader,Oe=m.fragmentShader,l.update(m),G=l.getVertexShaderID(m),ce=l.getFragmentShaderID(m);let se=t.getRenderTarget(),Ue=t.state.buffers.depth.getReversed(),Pe=Z.isInstancedMesh===!0,ze=Z.isBatchedMesh===!0,be=!!m.map,ge=!!m.matcap,A=!!fe,re=!!m.aoMap,Q=!!m.lightMap,z=!!m.bumpMap,J=!!m.normalMap,ie=!!m.displacementMap,Fe=!!m.emissiveMap,ye=!!m.metalnessMap,We=!!m.roughnessMap,we=m.anisotropy>0,T=m.clearcoat>0,S=m.dispersion>0,P=m.iridescence>0,q=m.sheen>0,ae=m.transmission>0,ne=we&&!!m.anisotropyMap,ke=T&&!!m.clearcoatMap,j=T&&!!m.clearcoatNormalMap,Re=T&&!!m.clearcoatRoughnessMap,Ve=P&&!!m.iridescenceMap,Me=P&&!!m.iridescenceThicknessMap,V=q&&!!m.sheenColorMap,le=q&&!!m.sheenRoughnessMap,ee=!!m.specularMap,Y=!!m.specularColorMap,Ae=!!m.specularIntensityMap,L=ae&&!!m.transmissionMap,he=ae&&!!m.thicknessMap,ve=!!m.gradientMap,Be=!!m.alphaMap,xe=m.alphaTest>0,te=!!m.alphaHash,He=!!m.extensions,Ke=jo;m.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ke=t.toneMapping);let tt={shaderID:Se,shaderType:m.type,shaderName:m.name,vertexShader:Xe,fragmentShader:Oe,defines:m.defines,customVertexShaderID:G,customFragmentShaderID:ce,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ze,batchingColor:ze&&Z._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&Z.instanceColor!==null,instancingMorph:Pe&&Z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?t.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:_s,alphaToCoverage:!!m.alphaToCoverage,map:be,matcap:ge,envMap:A,envMapMode:A&&fe.mapping,envMapCubeUVHeight:b,aoMap:re,lightMap:Q,bumpMap:z,normalMap:J,displacementMap:d&&ie,emissiveMap:Fe,normalMapObjectSpace:J&&m.normalMapType===f1,normalMapTangentSpace:J&&m.normalMapType===CI,metalnessMap:ye,roughnessMap:We,anisotropy:we,anisotropyMap:ne,clearcoat:T,clearcoatMap:ke,clearcoatNormalMap:j,clearcoatRoughnessMap:Re,dispersion:S,iridescence:P,iridescenceMap:Ve,iridescenceThicknessMap:Me,sheen:q,sheenColorMap:V,sheenRoughnessMap:le,specularMap:ee,specularColorMap:Y,specularIntensityMap:Ae,transmission:ae,transmissionMap:L,thicknessMap:he,gradientMap:ve,opaque:m.transparent===!1&&m.blending===ys&&m.alphaToCoverage===!1,alphaMap:Be,alphaTest:xe,alphaHash:te,combine:m.combine,mapUv:be&&M(m.map.channel),aoMapUv:re&&M(m.aoMap.channel),lightMapUv:Q&&M(m.lightMap.channel),bumpMapUv:z&&M(m.bumpMap.channel),normalMapUv:J&&M(m.normalMap.channel),displacementMapUv:ie&&M(m.displacementMap.channel),emissiveMapUv:Fe&&M(m.emissiveMap.channel),metalnessMapUv:ye&&M(m.metalnessMap.channel),roughnessMapUv:We&&M(m.roughnessMap.channel),anisotropyMapUv:ne&&M(m.anisotropyMap.channel),clearcoatMapUv:ke&&M(m.clearcoatMap.channel),clearcoatNormalMapUv:j&&M(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&M(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&M(m.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&M(m.iridescenceThicknessMap.channel),sheenColorMapUv:V&&M(m.sheenColorMap.channel),sheenRoughnessMapUv:le&&M(m.sheenRoughnessMap.channel),specularMapUv:ee&&M(m.specularMap.channel),specularColorMapUv:Y&&M(m.specularColorMap.channel),specularIntensityMapUv:Ae&&M(m.specularIntensityMap.channel),transmissionMapUv:L&&M(m.transmissionMap.channel),thicknessMapUv:he&&M(m.thicknessMap.channel),alphaMapUv:Be&&M(m.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(J||we),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!$.attributes.uv&&(be||Be),fog:!!oe,useFog:m.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ue,skinning:Z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&E.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ke,decodeVideoTexture:be&&m.map.isVideoTexture===!0&&Ft.getTransfer(m.map.colorSpace)===St,decodeVideoTextureEmissive:Fe&&m.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(m.emissiveMap.colorSpace)===St,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===In,flipSided:m.side===Xa,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:He&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&m.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function f(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let E in m.defines)_.push(E),_.push(m.defines[E]);return m.isRawShaderMaterial===!1&&(v(_,m),g(_,m),_.push(t.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()}function v(m,_){m.push(_.precision),m.push(_.outputColorSpace),m.push(_.envMapMode),m.push(_.envMapCubeUVHeight),m.push(_.mapUv),m.push(_.alphaMapUv),m.push(_.lightMapUv),m.push(_.aoMapUv),m.push(_.bumpMapUv),m.push(_.normalMapUv),m.push(_.displacementMapUv),m.push(_.emissiveMapUv),m.push(_.metalnessMapUv),m.push(_.roughnessMapUv),m.push(_.anisotropyMapUv),m.push(_.clearcoatMapUv),m.push(_.clearcoatNormalMapUv),m.push(_.clearcoatRoughnessMapUv),m.push(_.iridescenceMapUv),m.push(_.iridescenceThicknessMapUv),m.push(_.sheenColorMapUv),m.push(_.sheenRoughnessMapUv),m.push(_.specularMapUv),m.push(_.specularColorMapUv),m.push(_.specularIntensityMapUv),m.push(_.transmissionMapUv),m.push(_.thicknessMapUv),m.push(_.combine),m.push(_.fogExp2),m.push(_.sizeAttenuation),m.push(_.morphTargetsCount),m.push(_.morphAttributeCount),m.push(_.numDirLights),m.push(_.numPointLights),m.push(_.numSpotLights),m.push(_.numSpotLightMaps),m.push(_.numHemiLights),m.push(_.numRectAreaLights),m.push(_.numDirLightShadows),m.push(_.numPointLightShadows),m.push(_.numSpotLightShadows),m.push(_.numSpotLightShadowsWithMaps),m.push(_.numLightProbes),m.push(_.shadowMapType),m.push(_.toneMapping),m.push(_.numClippingPlanes),m.push(_.numClipIntersection),m.push(_.depthPacking)}function g(m,_){i.disableAll(),_.supportsVertexTextures&&i.enable(0),_.instancing&&i.enable(1),_.instancingColor&&i.enable(2),_.instancingMorph&&i.enable(3),_.matcap&&i.enable(4),_.envMap&&i.enable(5),_.normalMapObjectSpace&&i.enable(6),_.normalMapTangentSpace&&i.enable(7),_.clearcoat&&i.enable(8),_.iridescence&&i.enable(9),_.alphaTest&&i.enable(10),_.vertexColors&&i.enable(11),_.vertexAlphas&&i.enable(12),_.vertexUv1s&&i.enable(13),_.vertexUv2s&&i.enable(14),_.vertexUv3s&&i.enable(15),_.vertexTangents&&i.enable(16),_.anisotropy&&i.enable(17),_.alphaHash&&i.enable(18),_.batching&&i.enable(19),_.dispersion&&i.enable(20),_.batchingColor&&i.enable(21),_.gradientMap&&i.enable(22),m.push(i.mask),i.disableAll(),_.fog&&i.enable(0),_.useFog&&i.enable(1),_.flatShading&&i.enable(2),_.logarithmicDepthBuffer&&i.enable(3),_.reversedDepthBuffer&&i.enable(4),_.skinning&&i.enable(5),_.morphTargets&&i.enable(6),_.morphNormals&&i.enable(7),_.morphColors&&i.enable(8),_.premultipliedAlpha&&i.enable(9),_.shadowMapEnabled&&i.enable(10),_.doubleSided&&i.enable(11),_.flipSided&&i.enable(12),_.useDepthPacking&&i.enable(13),_.dithering&&i.enable(14),_.transmission&&i.enable(15),_.sheen&&i.enable(16),_.opaque&&i.enable(17),_.pointsUvs&&i.enable(18),_.decodeVideoTexture&&i.enable(19),_.decodeVideoTextureEmissive&&i.enable(20),_.alphaToCoverage&&i.enable(21),m.push(i.mask)}function F(m){let _=x[m.type],E;if(_){let X=So[_];E=S1.clone(X.uniforms)}else E=m.uniforms;return E}function C(m,_){let E;for(let X=0,Z=u.length;X<Z;X++){let oe=u[X];if(oe.cacheKey===_){E=oe,++E.usedTimes;break}}return E===void 0&&(E=new FR(t,_,m,r),u.push(E)),E}function w(m){if(--m.usedTimes===0){let _=u.indexOf(m);u[_]=u[u.length-1],u.pop(),m.destroy()}}function R(m){l.remove(m)}function B(){l.dispose()}return{getParameters:I,getProgramCacheKey:f,getUniforms:F,acquireProgram:C,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:B}}function _R(){let t=new WeakMap;function e(s){return t.has(s)}function a(s){let i=t.get(s);return i===void 0&&(i={},t.set(s,i)),i}function n(s){t.delete(s)}function o(s,i,l){t.get(s)[i]=l}function r(){t=new WeakMap}return{has:e,get:a,remove:n,update:o,dispose:r}}function MR(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Z1(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function K1(){let t=[],e=0,a=[],n=[],o=[];function r(){e=0,a.length=0,n.length=0,o.length=0}function s(h,d,p,x,M,I){let f=t[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:M,group:I},t[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=h.renderOrder,f.z=M,f.group=I),e++,f}function i(h,d,p,x,M,I){let f=s(h,d,p,x,M,I);p.transmission>0?n.push(f):p.transparent===!0?o.push(f):a.push(f)}function l(h,d,p,x,M,I){let f=s(h,d,p,x,M,I);p.transmission>0?n.unshift(f):p.transparent===!0?o.unshift(f):a.unshift(f)}function c(h,d){a.length>1&&a.sort(h||MR),n.length>1&&n.sort(d||Z1),o.length>1&&o.sort(d||Z1)}function u(){for(let h=e,d=t.length;h<d;h++){let p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:a,transmissive:n,transparent:o,init:r,push:i,unshift:l,finish:u,sort:c}}function bR(){let t=new WeakMap;function e(n,o){let r=t.get(n),s;return r===void 0?(s=new K1,t.set(n,[s])):o>=r.length?(s=new K1,r.push(s)):s=r[o],s}function a(){t=new WeakMap}return{get:e,dispose:a}}function CR(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new H,color:new ut};break;case"SpotLight":a={position:new H,direction:new H,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new H,color:new ut,distance:0,decay:0};break;case"HemisphereLight":a={direction:new H,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":a={color:new ut,position:new H,halfWidth:new H,halfHeight:new H};break}return t[e.id]=a,a}}}function TR(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var AR=0;function wR(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ER(t){let e=new CR,a=TR(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let o=new H,r=new Nt,s=new Nt;function i(c){let u=0,h=0,d=0;for(let m=0;m<9;m++)n.probe[m].set(0,0,0);let p=0,x=0,M=0,I=0,f=0,v=0,g=0,F=0,C=0,w=0,R=0;c.sort(wR);for(let m=0,_=c.length;m<_;m++){let E=c[m],X=E.color,Z=E.intensity,oe=E.distance,$=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=X.r*Z,h+=X.g*Z,d+=X.b*Z;else if(E.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(E.sh.coefficients[W],Z);R++}else if(E.isDirectionalLight){let W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let fe=E.shadow,b=a.get(E);b.shadowIntensity=fe.intensity,b.shadowBias=fe.bias,b.shadowNormalBias=fe.normalBias,b.shadowRadius=fe.radius,b.shadowMapSize=fe.mapSize,n.directionalShadow[p]=b,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=E.shadow.matrix,v++}n.directional[p]=W,p++}else if(E.isSpotLight){let W=e.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(X).multiplyScalar(Z),W.distance=oe,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,n.spot[M]=W;let fe=E.shadow;if(E.map&&(n.spotLightMap[C]=E.map,C++,fe.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[M]=fe.matrix,E.castShadow){let b=a.get(E);b.shadowIntensity=fe.intensity,b.shadowBias=fe.bias,b.shadowNormalBias=fe.normalBias,b.shadowRadius=fe.radius,b.shadowMapSize=fe.mapSize,n.spotShadow[M]=b,n.spotShadowMap[M]=$,F++}M++}else if(E.isRectAreaLight){let W=e.get(E);W.color.copy(X).multiplyScalar(Z),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),n.rectArea[I]=W,I++}else if(E.isPointLight){let W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){let fe=E.shadow,b=a.get(E);b.shadowIntensity=fe.intensity,b.shadowBias=fe.bias,b.shadowNormalBias=fe.normalBias,b.shadowRadius=fe.radius,b.shadowMapSize=fe.mapSize,b.shadowCameraNear=fe.camera.near,b.shadowCameraFar=fe.camera.far,n.pointShadow[x]=b,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=E.shadow.matrix,g++}n.point[x]=W,x++}else if(E.isHemisphereLight){let W=e.get(E);W.skyColor.copy(E.color).multiplyScalar(Z),W.groundColor.copy(E.groundColor).multiplyScalar(Z),n.hemi[f]=W,f++}}I>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let B=n.hash;(B.directionalLength!==p||B.pointLength!==x||B.spotLength!==M||B.rectAreaLength!==I||B.hemiLength!==f||B.numDirectionalShadows!==v||B.numPointShadows!==g||B.numSpotShadows!==F||B.numSpotMaps!==C||B.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=I,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=F,n.spotShadowMap.length=F,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=F+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,B.directionalLength=p,B.pointLength=x,B.spotLength=M,B.rectAreaLength=I,B.hemiLength=f,B.numDirectionalShadows=v,B.numPointShadows=g,B.numSpotShadows=F,B.numSpotMaps=C,B.numLightProbes=R,n.version=AR++)}function l(c,u){let h=0,d=0,p=0,x=0,M=0,I=u.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){let g=c[f];if(g.isDirectionalLight){let F=n.directional[h];F.direction.setFromMatrixPosition(g.matrixWorld),o.setFromMatrixPosition(g.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(I),h++}else if(g.isSpotLight){let F=n.spot[p];F.position.setFromMatrixPosition(g.matrixWorld),F.position.applyMatrix4(I),F.direction.setFromMatrixPosition(g.matrixWorld),o.setFromMatrixPosition(g.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(I),p++}else if(g.isRectAreaLight){let F=n.rectArea[x];F.position.setFromMatrixPosition(g.matrixWorld),F.position.applyMatrix4(I),s.identity(),r.copy(g.matrixWorld),r.premultiply(I),s.extractRotation(r),F.halfWidth.set(g.width*.5,0,0),F.halfHeight.set(0,g.height*.5,0),F.halfWidth.applyMatrix4(s),F.halfHeight.applyMatrix4(s),x++}else if(g.isPointLight){let F=n.point[d];F.position.setFromMatrixPosition(g.matrixWorld),F.position.applyMatrix4(I),d++}else if(g.isHemisphereLight){let F=n.hemi[M];F.direction.setFromMatrixPosition(g.matrixWorld),F.direction.transformDirection(I),M++}}}return{setup:i,setupView:l,state:n}}function Q1(t){let e=new ER(t),a=[],n=[];function o(u){c.camera=u,a.length=0,n.length=0}function r(u){a.push(u)}function s(u){n.push(u)}function i(){e.setup(a)}function l(u){e.setupView(a,u)}let c={lightsArray:a,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:i,setupLightsView:l,pushLight:r,pushShadow:s}}function RR(t){let e=new WeakMap;function a(o,r=0){let s=e.get(o),i;return s===void 0?(i=new Q1(t),e.set(o,[i])):r>=s.length?(i=new Q1(t),s.push(i)):i=s[r],i}function n(){e=new WeakMap}return{get:a,dispose:n}}var DR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LR=`uniform sampler2D shadow_pass;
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
}`;function PR(t,e,a){let n=new Ji,o=new Ge,r=new Ge,s=new Xt,i=new wd({depthPacking:u1}),l=new Ed,c={},u=a.maxTextureSize,h={[Ko]:Xa,[Xa]:Ko,[In]:In},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:DR,fragmentShader:LR}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new hn;x.setAttribute("position",new Ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new $t(x,d),I=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dI;let f=this.type;this.render=function(w,R,B){if(I.enabled===!1||I.autoUpdate===!1&&I.needsUpdate===!1||w.length===0)return;let m=t.getRenderTarget(),_=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),X=t.state;X.setBlending(Jo),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let Z=f!==vo&&this.type===vo,oe=f===vo&&this.type!==vo;for(let $=0,W=w.length;$<W;$++){let fe=w[$],b=fe.shadow;if(b===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;o.copy(b.mapSize);let Se=b.getFrameExtents();if(o.multiply(Se),r.copy(b.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(r.x=Math.floor(u/Se.x),o.x=r.x*Se.x,b.mapSize.x=r.x),o.y>u&&(r.y=Math.floor(u/Se.y),o.y=r.y*Se.y,b.mapSize.y=r.y)),b.map===null||Z===!0||oe===!0){let De=this.type!==vo?{minFilter:en,magFilter:en}:{};b.map!==null&&b.map.dispose(),b.map=new go(o.x,o.y,De),b.map.texture.name=fe.name+".shadowMap",b.camera.updateProjectionMatrix()}t.setRenderTarget(b.map),t.clear();let Te=b.getViewportCount();for(let De=0;De<Te;De++){let Ne=b.getViewport(De);s.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),X.viewport(s),b.updateMatrices(fe,De),n=b.getFrustum(),F(R,B,b.camera,fe,this.type)}b.isPointLightShadow!==!0&&this.type===vo&&v(b,B),b.needsUpdate=!1}f=this.type,I.needsUpdate=!1,t.setRenderTarget(m,_,E)};function v(w,R){let B=e.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new go(o.x,o.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(R,null,B,d,M,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(R,null,B,p,M,null)}function g(w,R,B,m){let _=null,E=B.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)_=E;else if(_=B.isPointLight===!0?l:i,t.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let X=_.uuid,Z=R.uuid,oe=c[X];oe===void 0&&(oe={},c[X]=oe);let $=oe[Z];$===void 0&&($=_.clone(),oe[Z]=$,R.addEventListener("dispose",C)),_=$}if(_.visible=R.visible,_.wireframe=R.wireframe,m===vo?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:h[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,B.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let X=t.properties.get(_);X.light=B}return _}function F(w,R,B,m,_){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===vo)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld);let Z=e.update(w),oe=w.material;if(Array.isArray(oe)){let $=Z.groups;for(let W=0,fe=$.length;W<fe;W++){let b=$[W],Se=oe[b.materialIndex];if(Se&&Se.visible){let Te=g(w,Se,m,_);w.onBeforeShadow(t,w,R,B,Z,Te,b),t.renderBufferDirect(B,null,Z,Te,w,b),w.onAfterShadow(t,w,R,B,Z,Te,b)}}}else if(oe.visible){let $=g(w,oe,m,_);w.onBeforeShadow(t,w,R,B,Z,$,null),t.renderBufferDirect(B,null,Z,$,w,null),w.onAfterShadow(t,w,R,B,Z,$,null)}}let X=w.children;for(let Z=0,oe=X.length;Z<oe;Z++)F(X[Z],R,B,m,_)}function C(w){w.target.removeEventListener("dispose",C);for(let B in c){let m=c[B],_=w.target.uuid;_ in m&&(m[_].dispose(),delete m[_])}}}var BR={[Vd]:Gd,[Wd]:Yd,[qd]:Zd,[Ss]:Xd,[Gd]:Vd,[Yd]:Wd,[Zd]:qd,[Xd]:Ss};function UR(t,e){function a(){let L=!1,he=new Xt,ve=null,Be=new Xt(0,0,0,0);return{setMask:function(xe){ve!==xe&&!L&&(t.colorMask(xe,xe,xe,xe),ve=xe)},setLocked:function(xe){L=xe},setClear:function(xe,te,He,Ke,tt){tt===!0&&(xe*=Ke,te*=Ke,He*=Ke),he.set(xe,te,He,Ke),Be.equals(he)===!1&&(t.clearColor(xe,te,He,Ke),Be.copy(he))},reset:function(){L=!1,ve=null,Be.set(-1,0,0,0)}}}function n(){let L=!1,he=!1,ve=null,Be=null,xe=null;return{setReversed:function(te){if(he!==te){let He=e.get("EXT_clip_control");te?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),he=te;let Ke=xe;xe=null,this.setClear(Ke)}},getReversed:function(){return he},setTest:function(te){te?se(t.DEPTH_TEST):Ue(t.DEPTH_TEST)},setMask:function(te){ve!==te&&!L&&(t.depthMask(te),ve=te)},setFunc:function(te){if(he&&(te=BR[te]),Be!==te){switch(te){case Vd:t.depthFunc(t.NEVER);break;case Gd:t.depthFunc(t.ALWAYS);break;case Wd:t.depthFunc(t.LESS);break;case Ss:t.depthFunc(t.LEQUAL);break;case qd:t.depthFunc(t.EQUAL);break;case Xd:t.depthFunc(t.GEQUAL);break;case Yd:t.depthFunc(t.GREATER);break;case Zd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Be=te}},setLocked:function(te){L=te},setClear:function(te){xe!==te&&(he&&(te=1-te),t.clearDepth(te),xe=te)},reset:function(){L=!1,ve=null,Be=null,xe=null,he=!1}}}function o(){let L=!1,he=null,ve=null,Be=null,xe=null,te=null,He=null,Ke=null,tt=null;return{setTest:function(st){L||(st?se(t.STENCIL_TEST):Ue(t.STENCIL_TEST))},setMask:function(st){he!==st&&!L&&(t.stencilMask(st),he=st)},setFunc:function(st,Ot,Yt){(ve!==st||Be!==Ot||xe!==Yt)&&(t.stencilFunc(st,Ot,Yt),ve=st,Be=Ot,xe=Yt)},setOp:function(st,Ot,Yt){(te!==st||He!==Ot||Ke!==Yt)&&(t.stencilOp(st,Ot,Yt),te=st,He=Ot,Ke=Yt)},setLocked:function(st){L=st},setClear:function(st){tt!==st&&(t.clearStencil(st),tt=st)},reset:function(){L=!1,he=null,ve=null,Be=null,xe=null,te=null,He=null,Ke=null,tt=null}}}let r=new a,s=new n,i=new o,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],x=null,M=!1,I=null,f=null,v=null,g=null,F=null,C=null,w=null,R=new ut(0,0,0),B=0,m=!1,_=null,E=null,X=null,Z=null,oe=null,$=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,fe=0,b=t.getParameter(t.VERSION);b.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(b)[1]),W=fe>=1):b.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(b)[1]),W=fe>=2);let Se=null,Te={},De=t.getParameter(t.SCISSOR_BOX),Ne=t.getParameter(t.VIEWPORT),Xe=new Xt().fromArray(De),Oe=new Xt().fromArray(Ne);function G(L,he,ve,Be){let xe=new Uint8Array(4),te=t.createTexture();t.bindTexture(L,te),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let He=0;He<ve;He++)L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY?t.texImage3D(he,0,t.RGBA,1,1,Be,0,t.RGBA,t.UNSIGNED_BYTE,xe):t.texImage2D(he+He,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,xe);return te}let ce={};ce[t.TEXTURE_2D]=G(t.TEXTURE_2D,t.TEXTURE_2D,1),ce[t.TEXTURE_CUBE_MAP]=G(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[t.TEXTURE_2D_ARRAY]=G(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ce[t.TEXTURE_3D]=G(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),i.setClear(0),se(t.DEPTH_TEST),s.setFunc(Ss),z(!1),J(fI),se(t.CULL_FACE),re(Jo);function se(L){u[L]!==!0&&(t.enable(L),u[L]=!0)}function Ue(L){u[L]!==!1&&(t.disable(L),u[L]=!1)}function Pe(L,he){return h[L]!==he?(t.bindFramebuffer(L,he),h[L]=he,L===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=he),L===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=he),!0):!1}function ze(L,he){let ve=p,Be=!1;if(L){ve=d.get(he),ve===void 0&&(ve=[],d.set(he,ve));let xe=L.textures;if(ve.length!==xe.length||ve[0]!==t.COLOR_ATTACHMENT0){for(let te=0,He=xe.length;te<He;te++)ve[te]=t.COLOR_ATTACHMENT0+te;ve.length=xe.length,Be=!0}}else ve[0]!==t.BACK&&(ve[0]=t.BACK,Be=!0);Be&&t.drawBuffers(ve)}function be(L){return x!==L?(t.useProgram(L),x=L,!0):!1}let ge={[Ur]:t.FUNC_ADD,[kS]:t.FUNC_SUBTRACT,[NS]:t.FUNC_REVERSE_SUBTRACT};ge[OS]=t.MIN,ge[zS]=t.MAX;let A={[HS]:t.ZERO,[VS]:t.ONE,[GS]:t.SRC_COLOR,[pd]:t.SRC_ALPHA,[KS]:t.SRC_ALPHA_SATURATE,[YS]:t.DST_COLOR,[qS]:t.DST_ALPHA,[WS]:t.ONE_MINUS_SRC_COLOR,[md]:t.ONE_MINUS_SRC_ALPHA,[ZS]:t.ONE_MINUS_DST_COLOR,[XS]:t.ONE_MINUS_DST_ALPHA,[QS]:t.CONSTANT_COLOR,[JS]:t.ONE_MINUS_CONSTANT_COLOR,[jS]:t.CONSTANT_ALPHA,[$S]:t.ONE_MINUS_CONSTANT_ALPHA};function re(L,he,ve,Be,xe,te,He,Ke,tt,st){if(L===Jo){M===!0&&(Ue(t.BLEND),M=!1);return}if(M===!1&&(se(t.BLEND),M=!0),L!==US){if(L!==I||st!==m){if((f!==Ur||F!==Ur)&&(t.blendEquation(t.FUNC_ADD),f=Ur,F=Ur),st)switch(L){case ys:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case hI:t.blendFunc(t.ONE,t.ONE);break;case pI:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case mI:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ys:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case hI:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case pI:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mI:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}v=null,g=null,C=null,w=null,R.set(0,0,0),B=0,I=L,m=st}return}xe=xe||he,te=te||ve,He=He||Be,(he!==f||xe!==F)&&(t.blendEquationSeparate(ge[he],ge[xe]),f=he,F=xe),(ve!==v||Be!==g||te!==C||He!==w)&&(t.blendFuncSeparate(A[ve],A[Be],A[te],A[He]),v=ve,g=Be,C=te,w=He),(Ke.equals(R)===!1||tt!==B)&&(t.blendColor(Ke.r,Ke.g,Ke.b,tt),R.copy(Ke),B=tt),I=L,m=!1}function Q(L,he){L.side===In?Ue(t.CULL_FACE):se(t.CULL_FACE);let ve=L.side===Xa;he&&(ve=!ve),z(ve),L.blending===ys&&L.transparent===!1?re(Jo):re(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),r.setMask(L.colorWrite);let Be=L.stencilWrite;i.setTest(Be),Be&&(i.setMask(L.stencilWriteMask),i.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),i.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Fe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?se(t.SAMPLE_ALPHA_TO_COVERAGE):Ue(t.SAMPLE_ALPHA_TO_COVERAGE)}function z(L){_!==L&&(L?t.frontFace(t.CW):t.frontFace(t.CCW),_=L)}function J(L){L!==LS?(se(t.CULL_FACE),L!==E&&(L===fI?t.cullFace(t.BACK):L===PS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ue(t.CULL_FACE),E=L}function ie(L){L!==X&&(W&&t.lineWidth(L),X=L)}function Fe(L,he,ve){L?(se(t.POLYGON_OFFSET_FILL),(Z!==he||oe!==ve)&&(t.polygonOffset(he,ve),Z=he,oe=ve)):Ue(t.POLYGON_OFFSET_FILL)}function ye(L){L?se(t.SCISSOR_TEST):Ue(t.SCISSOR_TEST)}function We(L){L===void 0&&(L=t.TEXTURE0+$-1),Se!==L&&(t.activeTexture(L),Se=L)}function we(L,he,ve){ve===void 0&&(Se===null?ve=t.TEXTURE0+$-1:ve=Se);let Be=Te[ve];Be===void 0&&(Be={type:void 0,texture:void 0},Te[ve]=Be),(Be.type!==L||Be.texture!==he)&&(Se!==ve&&(t.activeTexture(ve),Se=ve),t.bindTexture(L,he||ce[L]),Be.type=L,Be.texture=he)}function T(){let L=Te[Se];L!==void 0&&L.type!==void 0&&(t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function S(){try{t.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function P(){try{t.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{t.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{t.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{t.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ke(){try{t.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{t.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{t.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ve(){try{t.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{t.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(L){Xe.equals(L)===!1&&(t.scissor(L.x,L.y,L.z,L.w),Xe.copy(L))}function le(L){Oe.equals(L)===!1&&(t.viewport(L.x,L.y,L.z,L.w),Oe.copy(L))}function ee(L,he){let ve=c.get(he);ve===void 0&&(ve=new WeakMap,c.set(he,ve));let Be=ve.get(L);Be===void 0&&(Be=t.getUniformBlockIndex(he,L.name),ve.set(L,Be))}function Y(L,he){let Be=c.get(he).get(L);l.get(he)!==Be&&(t.uniformBlockBinding(he,Be,L.__bindingPointIndex),l.set(he,Be))}function Ae(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},Se=null,Te={},h={},d=new WeakMap,p=[],x=null,M=!1,I=null,f=null,v=null,g=null,F=null,C=null,w=null,R=new ut(0,0,0),B=0,m=!1,_=null,E=null,X=null,Z=null,oe=null,Xe.set(0,0,t.canvas.width,t.canvas.height),Oe.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),i.reset()}return{buffers:{color:r,depth:s,stencil:i},enable:se,disable:Ue,bindFramebuffer:Pe,drawBuffers:ze,useProgram:be,setBlending:re,setMaterial:Q,setFlipSided:z,setCullFace:J,setLineWidth:ie,setPolygonOffset:Fe,setScissorTest:ye,activeTexture:We,bindTexture:we,unbindTexture:T,compressedTexImage2D:S,compressedTexImage3D:P,texImage2D:Ve,texImage3D:Me,updateUBOMapping:ee,uniformBlockBinding:Y,texStorage2D:j,texStorage3D:Re,texSubImage2D:q,texSubImage3D:ae,compressedTexSubImage2D:ne,compressedTexSubImage3D:ke,scissor:V,viewport:le,reset:Ae}}function kR(t,e,a,n,o,r,s){let i=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,S){return p?new OffscreenCanvas(T,S):Bc("canvas")}function M(T,S,P){let q=1,ae=we(T);if((ae.width>P||ae.height>P)&&(q=P/Math.max(ae.width,ae.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ne=Math.floor(q*ae.width),ke=Math.floor(q*ae.height);h===void 0&&(h=x(ne,ke));let j=S?x(ne,ke):h;return j.width=ne,j.height=ke,j.getContext("2d").drawImage(T,0,0,ne,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ne+"x"+ke+")."),j}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),T;return T}function I(T){return T.generateMipmaps}function f(T){t.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?t.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function g(T,S,P,q,ae=!1){if(T!==null){if(t[T]!==void 0)return t[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ne=S;if(S===t.RED&&(P===t.FLOAT&&(ne=t.R32F),P===t.HALF_FLOAT&&(ne=t.R16F),P===t.UNSIGNED_BYTE&&(ne=t.R8)),S===t.RED_INTEGER&&(P===t.UNSIGNED_BYTE&&(ne=t.R8UI),P===t.UNSIGNED_SHORT&&(ne=t.R16UI),P===t.UNSIGNED_INT&&(ne=t.R32UI),P===t.BYTE&&(ne=t.R8I),P===t.SHORT&&(ne=t.R16I),P===t.INT&&(ne=t.R32I)),S===t.RG&&(P===t.FLOAT&&(ne=t.RG32F),P===t.HALF_FLOAT&&(ne=t.RG16F),P===t.UNSIGNED_BYTE&&(ne=t.RG8)),S===t.RG_INTEGER&&(P===t.UNSIGNED_BYTE&&(ne=t.RG8UI),P===t.UNSIGNED_SHORT&&(ne=t.RG16UI),P===t.UNSIGNED_INT&&(ne=t.RG32UI),P===t.BYTE&&(ne=t.RG8I),P===t.SHORT&&(ne=t.RG16I),P===t.INT&&(ne=t.RG32I)),S===t.RGB_INTEGER&&(P===t.UNSIGNED_BYTE&&(ne=t.RGB8UI),P===t.UNSIGNED_SHORT&&(ne=t.RGB16UI),P===t.UNSIGNED_INT&&(ne=t.RGB32UI),P===t.BYTE&&(ne=t.RGB8I),P===t.SHORT&&(ne=t.RGB16I),P===t.INT&&(ne=t.RGB32I)),S===t.RGBA_INTEGER&&(P===t.UNSIGNED_BYTE&&(ne=t.RGBA8UI),P===t.UNSIGNED_SHORT&&(ne=t.RGBA16UI),P===t.UNSIGNED_INT&&(ne=t.RGBA32UI),P===t.BYTE&&(ne=t.RGBA8I),P===t.SHORT&&(ne=t.RGBA16I),P===t.INT&&(ne=t.RGBA32I)),S===t.RGB&&(P===t.UNSIGNED_INT_5_9_9_9_REV&&(ne=t.RGB9_E5),P===t.UNSIGNED_INT_10F_11F_11F_REV&&(ne=t.R11F_G11F_B10F)),S===t.RGBA){let ke=ae?Lc:Ft.getTransfer(q);P===t.FLOAT&&(ne=t.RGBA32F),P===t.HALF_FLOAT&&(ne=t.RGBA16F),P===t.UNSIGNED_BYTE&&(ne=ke===St?t.SRGB8_ALPHA8:t.RGBA8),P===t.UNSIGNED_SHORT_4_4_4_4&&(ne=t.RGBA4),P===t.UNSIGNED_SHORT_5_5_5_1&&(ne=t.RGB5_A1)}return(ne===t.R16F||ne===t.R32F||ne===t.RG16F||ne===t.RG32F||ne===t.RGBA16F||ne===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function F(T,S){let P;return T?S===null||S===Gr||S===il?P=t.DEPTH24_STENCIL8:S===yo?P=t.DEPTH32F_STENCIL8:S===rl&&(P=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gr||S===il?P=t.DEPTH_COMPONENT24:S===yo?P=t.DEPTH_COMPONENT32F:S===rl&&(P=t.DEPTH_COMPONENT16),P}function C(T,S){return I(T)===!0||T.isFramebufferTexture&&T.minFilter!==en&&T.minFilter!==dn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function w(T){let S=T.target;S.removeEventListener("dispose",w),B(S),S.isVideoTexture&&u.delete(S)}function R(T){let S=T.target;S.removeEventListener("dispose",R),_(S)}function B(T){let S=n.get(T);if(S.__webglInit===void 0)return;let P=T.source,q=d.get(P);if(q){let ae=q[S.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&m(T),Object.keys(q).length===0&&d.delete(P)}n.remove(T)}function m(T){let S=n.get(T);t.deleteTexture(S.__webglTexture);let P=T.source,q=d.get(P);delete q[S.__cacheKey],s.memory.textures--}function _(T){let S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let ae=0;ae<S.__webglFramebuffer[q].length;ae++)t.deleteFramebuffer(S.__webglFramebuffer[q][ae]);else t.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)t.deleteFramebuffer(S.__webglFramebuffer[q]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let P=T.textures;for(let q=0,ae=P.length;q<ae;q++){let ne=n.get(P[q]);ne.__webglTexture&&(t.deleteTexture(ne.__webglTexture),s.memory.textures--),n.remove(P[q])}n.remove(T)}let E=0;function X(){E=0}function Z(){let T=E;return T>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+o.maxTextures),E+=1,T}function oe(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function $(T,S){let P=n.get(T);if(T.isVideoTexture&&ye(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&P.__version!==T.version){let q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(P,T,S);return}}else T.isExternalTexture&&(P.__webglTexture=T.sourceTexture?T.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,P.__webglTexture,t.TEXTURE0+S)}function W(T,S){let P=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&P.__version!==T.version){ce(P,T,S);return}a.bindTexture(t.TEXTURE_2D_ARRAY,P.__webglTexture,t.TEXTURE0+S)}function fe(T,S){let P=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&P.__version!==T.version){ce(P,T,S);return}a.bindTexture(t.TEXTURE_3D,P.__webglTexture,t.TEXTURE0+S)}function b(T,S){let P=n.get(T);if(T.version>0&&P.__version!==T.version){se(P,T,S);return}a.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+S)}let Se={[xo]:t.REPEAT,[po]:t.CLAMP_TO_EDGE,[Id]:t.MIRRORED_REPEAT},Te={[en]:t.NEAREST,[l1]:t.NEAREST_MIPMAP_NEAREST,[nu]:t.NEAREST_MIPMAP_LINEAR,[dn]:t.LINEAR,[jd]:t.LINEAR_MIPMAP_NEAREST,[Fo]:t.LINEAR_MIPMAP_LINEAR},De={[d1]:t.NEVER,[g1]:t.ALWAYS,[h1]:t.LESS,[TI]:t.LEQUAL,[p1]:t.EQUAL,[x1]:t.GEQUAL,[m1]:t.GREATER,[I1]:t.NOTEQUAL};function Ne(T,S){if(S.type===yo&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===dn||S.magFilter===jd||S.magFilter===nu||S.magFilter===Fo||S.minFilter===dn||S.minFilter===jd||S.minFilter===nu||S.minFilter===Fo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(T,t.TEXTURE_WRAP_S,Se[S.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,Se[S.wrapT]),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,Se[S.wrapR]),t.texParameteri(T,t.TEXTURE_MAG_FILTER,Te[S.magFilter]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,Te[S.minFilter]),S.compareFunction&&(t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,De[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==nu&&S.minFilter!==Fo||S.type===yo&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,o.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Xe(T,S){let P=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",w));let q=S.source,ae=d.get(q);ae===void 0&&(ae={},d.set(q,ae));let ne=oe(S);if(ne!==T.__cacheKey){ae[ne]===void 0&&(ae[ne]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,P=!0),ae[ne].usedTimes++;let ke=ae[T.__cacheKey];ke!==void 0&&(ae[T.__cacheKey].usedTimes--,ke.usedTimes===0&&m(S)),T.__cacheKey=ne,T.__webglTexture=ae[ne].texture}return P}function Oe(T,S,P){return Math.floor(Math.floor(T/P)/S)}function G(T,S,P,q){let ne=T.updateRanges;if(ne.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,P,q,S.data);else{ne.sort((Me,V)=>Me.start-V.start);let ke=0;for(let Me=1;Me<ne.length;Me++){let V=ne[ke],le=ne[Me],ee=V.start+V.count,Y=Oe(le.start,S.width,4),Ae=Oe(V.start,S.width,4);le.start<=ee+1&&Y===Ae&&Oe(le.start+le.count-1,S.width,4)===Y?V.count=Math.max(V.count,le.start+le.count-V.start):(++ke,ne[ke]=le)}ne.length=ke+1;let j=t.getParameter(t.UNPACK_ROW_LENGTH),Re=t.getParameter(t.UNPACK_SKIP_PIXELS),Ve=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let Me=0,V=ne.length;Me<V;Me++){let le=ne[Me],ee=Math.floor(le.start/4),Y=Math.ceil(le.count/4),Ae=ee%S.width,L=Math.floor(ee/S.width),he=Y,ve=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(t.UNPACK_SKIP_ROWS,L),a.texSubImage2D(t.TEXTURE_2D,0,Ae,L,he,ve,P,q,S.data)}T.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,j),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ve)}}function ce(T,S,P){let q=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=t.TEXTURE_3D);let ae=Xe(T,S),ne=S.source;a.bindTexture(q,T.__webglTexture,t.TEXTURE0+P);let ke=n.get(ne);if(ne.version!==ke.__version||ae===!0){a.activeTexture(t.TEXTURE0+P);let j=Ft.getPrimaries(Ft.workingColorSpace),Re=S.colorSpace===$o?null:Ft.getPrimaries(S.colorSpace),Ve=S.colorSpace===$o||j===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Me=M(S.image,!1,o.maxTextureSize);Me=We(S,Me);let V=r.convert(S.format,S.colorSpace),le=r.convert(S.type),ee=g(S.internalFormat,V,le,S.colorSpace,S.isVideoTexture);Ne(q,S);let Y,Ae=S.mipmaps,L=S.isVideoTexture!==!0,he=ke.__version===void 0||ae===!0,ve=ne.dataReady,Be=C(S,Me);if(S.isDepthTexture)ee=F(S.format===ll,S.type),he&&(L?a.texStorage2D(t.TEXTURE_2D,1,ee,Me.width,Me.height):a.texImage2D(t.TEXTURE_2D,0,ee,Me.width,Me.height,0,V,le,null));else if(S.isDataTexture)if(Ae.length>0){L&&he&&a.texStorage2D(t.TEXTURE_2D,Be,ee,Ae[0].width,Ae[0].height);for(let xe=0,te=Ae.length;xe<te;xe++)Y=Ae[xe],L?ve&&a.texSubImage2D(t.TEXTURE_2D,xe,0,0,Y.width,Y.height,V,le,Y.data):a.texImage2D(t.TEXTURE_2D,xe,ee,Y.width,Y.height,0,V,le,Y.data);S.generateMipmaps=!1}else L?(he&&a.texStorage2D(t.TEXTURE_2D,Be,ee,Me.width,Me.height),ve&&G(S,Me,V,le)):a.texImage2D(t.TEXTURE_2D,0,ee,Me.width,Me.height,0,V,le,Me.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){L&&he&&a.texStorage3D(t.TEXTURE_2D_ARRAY,Be,ee,Ae[0].width,Ae[0].height,Me.depth);for(let xe=0,te=Ae.length;xe<te;xe++)if(Y=Ae[xe],S.format!==Bn)if(V!==null)if(L){if(ve)if(S.layerUpdates.size>0){let He=PI(Y.width,Y.height,S.format,S.type);for(let Ke of S.layerUpdates){let tt=Y.data.subarray(Ke*He/Y.data.BYTES_PER_ELEMENT,(Ke+1)*He/Y.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,Ke,Y.width,Y.height,1,V,tt)}S.clearLayerUpdates()}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,Y.width,Y.height,Me.depth,V,Y.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,xe,ee,Y.width,Y.height,Me.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ve&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,Y.width,Y.height,Me.depth,V,le,Y.data):a.texImage3D(t.TEXTURE_2D_ARRAY,xe,ee,Y.width,Y.height,Me.depth,0,V,le,Y.data)}else{L&&he&&a.texStorage2D(t.TEXTURE_2D,Be,ee,Ae[0].width,Ae[0].height);for(let xe=0,te=Ae.length;xe<te;xe++)Y=Ae[xe],S.format!==Bn?V!==null?L?ve&&a.compressedTexSubImage2D(t.TEXTURE_2D,xe,0,0,Y.width,Y.height,V,Y.data):a.compressedTexImage2D(t.TEXTURE_2D,xe,ee,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ve&&a.texSubImage2D(t.TEXTURE_2D,xe,0,0,Y.width,Y.height,V,le,Y.data):a.texImage2D(t.TEXTURE_2D,xe,ee,Y.width,Y.height,0,V,le,Y.data)}else if(S.isDataArrayTexture)if(L){if(he&&a.texStorage3D(t.TEXTURE_2D_ARRAY,Be,ee,Me.width,Me.height,Me.depth),ve)if(S.layerUpdates.size>0){let xe=PI(Me.width,Me.height,S.format,S.type);for(let te of S.layerUpdates){let He=Me.data.subarray(te*xe/Me.data.BYTES_PER_ELEMENT,(te+1)*xe/Me.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,te,Me.width,Me.height,1,V,le,He)}S.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,V,le,Me.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,ee,Me.width,Me.height,Me.depth,0,V,le,Me.data);else if(S.isData3DTexture)L?(he&&a.texStorage3D(t.TEXTURE_3D,Be,ee,Me.width,Me.height,Me.depth),ve&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,V,le,Me.data)):a.texImage3D(t.TEXTURE_3D,0,ee,Me.width,Me.height,Me.depth,0,V,le,Me.data);else if(S.isFramebufferTexture){if(he)if(L)a.texStorage2D(t.TEXTURE_2D,Be,ee,Me.width,Me.height);else{let xe=Me.width,te=Me.height;for(let He=0;He<Be;He++)a.texImage2D(t.TEXTURE_2D,He,ee,xe,te,0,V,le,null),xe>>=1,te>>=1}}else if(Ae.length>0){if(L&&he){let xe=we(Ae[0]);a.texStorage2D(t.TEXTURE_2D,Be,ee,xe.width,xe.height)}for(let xe=0,te=Ae.length;xe<te;xe++)Y=Ae[xe],L?ve&&a.texSubImage2D(t.TEXTURE_2D,xe,0,0,V,le,Y):a.texImage2D(t.TEXTURE_2D,xe,ee,V,le,Y);S.generateMipmaps=!1}else if(L){if(he){let xe=we(Me);a.texStorage2D(t.TEXTURE_2D,Be,ee,xe.width,xe.height)}ve&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,V,le,Me)}else a.texImage2D(t.TEXTURE_2D,0,ee,V,le,Me);I(S)&&f(q),ke.__version=ne.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function se(T,S,P){if(S.image.length!==6)return;let q=Xe(T,S),ae=S.source;a.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+P);let ne=n.get(ae);if(ae.version!==ne.__version||q===!0){a.activeTexture(t.TEXTURE0+P);let ke=Ft.getPrimaries(Ft.workingColorSpace),j=S.colorSpace===$o?null:Ft.getPrimaries(S.colorSpace),Re=S.colorSpace===$o||ke===j?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ve=S.isCompressedTexture||S.image[0].isCompressedTexture,Me=S.image[0]&&S.image[0].isDataTexture,V=[];for(let te=0;te<6;te++)!Ve&&!Me?V[te]=M(S.image[te],!0,o.maxCubemapSize):V[te]=Me?S.image[te].image:S.image[te],V[te]=We(S,V[te]);let le=V[0],ee=r.convert(S.format,S.colorSpace),Y=r.convert(S.type),Ae=g(S.internalFormat,ee,Y,S.colorSpace),L=S.isVideoTexture!==!0,he=ne.__version===void 0||q===!0,ve=ae.dataReady,Be=C(S,le);Ne(t.TEXTURE_CUBE_MAP,S);let xe;if(Ve){L&&he&&a.texStorage2D(t.TEXTURE_CUBE_MAP,Be,Ae,le.width,le.height);for(let te=0;te<6;te++){xe=V[te].mipmaps;for(let He=0;He<xe.length;He++){let Ke=xe[He];S.format!==Bn?ee!==null?L?ve&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,He,0,0,Ke.width,Ke.height,ee,Ke.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,He,Ae,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ve&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,He,0,0,Ke.width,Ke.height,ee,Y,Ke.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,He,Ae,Ke.width,Ke.height,0,ee,Y,Ke.data)}}}else{if(xe=S.mipmaps,L&&he){xe.length>0&&Be++;let te=we(V[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,Be,Ae,te.width,te.height)}for(let te=0;te<6;te++)if(Me){L?ve&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,V[te].width,V[te].height,ee,Y,V[te].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ae,V[te].width,V[te].height,0,ee,Y,V[te].data);for(let He=0;He<xe.length;He++){let tt=xe[He].image[te].image;L?ve&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,He+1,0,0,tt.width,tt.height,ee,Y,tt.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,He+1,Ae,tt.width,tt.height,0,ee,Y,tt.data)}}else{L?ve&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ee,Y,V[te]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ae,ee,Y,V[te]);for(let He=0;He<xe.length;He++){let Ke=xe[He];L?ve&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,He+1,0,0,ee,Y,Ke.image[te]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,He+1,Ae,ee,Y,Ke.image[te])}}}I(S)&&f(t.TEXTURE_CUBE_MAP),ne.__version=ae.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Ue(T,S,P,q,ae,ne){let ke=r.convert(P.format,P.colorSpace),j=r.convert(P.type),Re=g(P.internalFormat,ke,j,P.colorSpace),Ve=n.get(S),Me=n.get(P);if(Me.__renderTarget=S,!Ve.__hasExternalTextures){let V=Math.max(1,S.width>>ne),le=Math.max(1,S.height>>ne);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?a.texImage3D(ae,ne,Re,V,le,S.depth,0,ke,j,null):a.texImage2D(ae,ne,Re,V,le,0,ke,j,null)}a.bindFramebuffer(t.FRAMEBUFFER,T),Fe(S)?i.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,q,ae,Me.__webglTexture,0,ie(S)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,q,ae,Me.__webglTexture,ne),a.bindFramebuffer(t.FRAMEBUFFER,null)}function Pe(T,S,P){if(t.bindRenderbuffer(t.RENDERBUFFER,T),S.depthBuffer){let q=S.depthTexture,ae=q&&q.isDepthTexture?q.type:null,ne=F(S.stencilBuffer,ae),ke=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,j=ie(S);Fe(S)?i.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,j,ne,S.width,S.height):P?t.renderbufferStorageMultisample(t.RENDERBUFFER,j,ne,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,ne,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ke,t.RENDERBUFFER,T)}else{let q=S.textures;for(let ae=0;ae<q.length;ae++){let ne=q[ae],ke=r.convert(ne.format,ne.colorSpace),j=r.convert(ne.type),Re=g(ne.internalFormat,ke,j,ne.colorSpace),Ve=ie(S);P&&Fe(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ve,Re,S.width,S.height):Fe(S)?i.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ve,Re,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,Re,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ze(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(t.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let ae=q.__webglTexture,ne=ie(S);if(S.depthTexture.format===Gi)Fe(S)?i.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0);else if(S.depthTexture.format===ll)Fe(S)?i.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function be(T){let S=n.get(T),P=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){let ae=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",ae)};q.addEventListener("dispose",ae),S.__depthDisposeCallback=ae}S.__boundDepthTexture=q}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");let q=T.texture.mipmaps;q&&q.length>0?ze(S.__webglFramebuffer[0],T):ze(S.__webglFramebuffer,T)}else if(P){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=t.createRenderbuffer(),Pe(S.__webglDepthbuffer[q],T,!1);else{let ae=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer[q];t.bindRenderbuffer(t.RENDERBUFFER,ne),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,ne)}}else{let q=T.texture.mipmaps;if(q&&q.length>0?a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),Pe(S.__webglDepthbuffer,T,!1);else{let ae=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ne),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,ne)}}a.bindFramebuffer(t.FRAMEBUFFER,null)}function ge(T,S,P){let q=n.get(T);S!==void 0&&Ue(q.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),P!==void 0&&be(T)}function A(T){let S=T.texture,P=n.get(T),q=n.get(S);T.addEventListener("dispose",R);let ae=T.textures,ne=T.isWebGLCubeRenderTarget===!0,ke=ae.length>1;if(ke||(q.__webglTexture===void 0&&(q.__webglTexture=t.createTexture()),q.__version=S.version,s.memory.textures++),ne){P.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps&&S.mipmaps.length>0){P.__webglFramebuffer[j]=[];for(let Re=0;Re<S.mipmaps.length;Re++)P.__webglFramebuffer[j][Re]=t.createFramebuffer()}else P.__webglFramebuffer[j]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){P.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)P.__webglFramebuffer[j]=t.createFramebuffer()}else P.__webglFramebuffer=t.createFramebuffer();if(ke)for(let j=0,Re=ae.length;j<Re;j++){let Ve=n.get(ae[j]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=t.createTexture(),s.memory.textures++)}if(T.samples>0&&Fe(T)===!1){P.__webglMultisampledFramebuffer=t.createFramebuffer(),P.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let j=0;j<ae.length;j++){let Re=ae[j];P.__webglColorRenderbuffer[j]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,P.__webglColorRenderbuffer[j]);let Ve=r.convert(Re.format,Re.colorSpace),Me=r.convert(Re.type),V=g(Re.internalFormat,Ve,Me,Re.colorSpace,T.isXRRenderTarget===!0),le=ie(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,le,V,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+j,t.RENDERBUFFER,P.__webglColorRenderbuffer[j])}t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer&&(P.__webglDepthRenderbuffer=t.createRenderbuffer(),Pe(P.__webglDepthRenderbuffer,T,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ne){a.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture),Ne(t.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)Ue(P.__webglFramebuffer[j][Re],T,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re);else Ue(P.__webglFramebuffer[j],T,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);I(S)&&f(t.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(ke){for(let j=0,Re=ae.length;j<Re;j++){let Ve=ae[j],Me=n.get(Ve),V=t.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(V=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(V,Me.__webglTexture),Ne(V,Ve),Ue(P.__webglFramebuffer,T,Ve,t.COLOR_ATTACHMENT0+j,V,0),I(Ve)&&f(V)}a.unbindTexture()}else{let j=t.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(j=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(j,q.__webglTexture),Ne(j,S),S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)Ue(P.__webglFramebuffer[Re],T,S,t.COLOR_ATTACHMENT0,j,Re);else Ue(P.__webglFramebuffer,T,S,t.COLOR_ATTACHMENT0,j,0);I(S)&&f(j),a.unbindTexture()}T.depthBuffer&&be(T)}function re(T){let S=T.textures;for(let P=0,q=S.length;P<q;P++){let ae=S[P];if(I(ae)){let ne=v(T),ke=n.get(ae).__webglTexture;a.bindTexture(ne,ke),f(ne),a.unbindTexture()}}}let Q=[],z=[];function J(T){if(T.samples>0){if(Fe(T)===!1){let S=T.textures,P=T.width,q=T.height,ae=t.COLOR_BUFFER_BIT,ne=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ke=n.get(T),j=S.length>1;if(j)for(let Ve=0;Ve<S.length;Ve++)a.bindFramebuffer(t.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ve,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,ke.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ve,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let Re=T.texture.mipmaps;Re&&Re.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ve=0;Ve<S.length;Ve++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),j){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ke.__webglColorRenderbuffer[Ve]);let Me=n.get(S[Ve]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Me,0)}t.blitFramebuffer(0,0,P,q,0,0,P,q,ae,t.NEAREST),l===!0&&(Q.length=0,z.length=0,Q.push(t.COLOR_ATTACHMENT0+Ve),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Q.push(ne),z.push(ne),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,z)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Q))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),j)for(let Ve=0;Ve<S.length;Ve++){a.bindFramebuffer(t.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ve,t.RENDERBUFFER,ke.__webglColorRenderbuffer[Ve]);let Me=n.get(S[Ve]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,ke.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ve,t.TEXTURE_2D,Me,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let S=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function ie(T){return Math.min(o.maxSamples,T.samples)}function Fe(T){let S=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ye(T){let S=s.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function We(T,S){let P=T.colorSpace,q=T.format,ae=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||P!==_s&&P!==$o&&(Ft.getTransfer(P)===St?(q!==Bn||ae!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),S}function we(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=X,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=fe,this.setTextureCube=b,this.rebindTextures=ge,this.setupRenderTarget=A,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Fe}function NR(t,e){function a(n,o=$o){let r,s=Ft.getTransfer(o);if(n===jn)return t.UNSIGNED_BYTE;if(n===eh)return t.UNSIGNED_SHORT_4_4_4_4;if(n===th)return t.UNSIGNED_SHORT_5_5_5_1;if(n===FI)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===yI)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===gI)return t.BYTE;if(n===vI)return t.SHORT;if(n===rl)return t.UNSIGNED_SHORT;if(n===$d)return t.INT;if(n===Gr)return t.UNSIGNED_INT;if(n===yo)return t.FLOAT;if(n===sl)return t.HALF_FLOAT;if(n===SI)return t.ALPHA;if(n===_I)return t.RGB;if(n===Bn)return t.RGBA;if(n===Gi)return t.DEPTH_COMPONENT;if(n===ll)return t.DEPTH_STENCIL;if(n===MI)return t.RED;if(n===ah)return t.RED_INTEGER;if(n===bI)return t.RG;if(n===nh)return t.RG_INTEGER;if(n===oh)return t.RGBA_INTEGER;if(n===ou||n===ru||n===su||n===iu)if(s===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ou)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ru)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===su)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===iu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ou)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ru)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===su)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===iu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rh||n===sh||n===ih||n===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===uh||n===fh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ch||n===uh)return s===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dh||n===hh||n===ph||n===mh||n===Ih||n===xh||n===gh||n===vh||n===Fh||n===yh||n===Sh||n===_h||n===Mh||n===bh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ph)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ih)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bh)return s===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ch||n===Th||n===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ch)return s===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Eh||n===Rh||n===Dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===il?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var OR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zR=`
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

}`,YI=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new Wc(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new Jn({vertexShader:OR,fragmentShader:zR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new $t(new As(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ZI=class extends Qo{constructor(e,a){super();let n=this,o=null,r=1,s=null,i="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,x=null,M=typeof XRWebGLBinding<"u",I=new YI,f={},v=a.getContextAttributes(),g=null,F=null,C=[],w=[],R=new Ge,B=null,m=new Na;m.viewport=new Xt;let _=new Na;_.viewport=new Xt;let E=[m,_],X=new Hd,Z=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let se=C[ce];return se===void 0&&(se=new Ki,C[ce]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ce){let se=C[ce];return se===void 0&&(se=new Ki,C[ce]=se),se.getGripSpace()},this.getHand=function(ce){let se=C[ce];return se===void 0&&(se=new Ki,C[ce]=se),se.getHandSpace()};function $(ce){let se=w.indexOf(ce.inputSource);if(se===-1)return;let Ue=C[se];Ue!==void 0&&(Ue.update(ce.inputSource,ce.frame,c||s),Ue.dispatchEvent({type:ce.type,data:ce.inputSource}))}function W(){o.removeEventListener("select",$),o.removeEventListener("selectstart",$),o.removeEventListener("selectend",$),o.removeEventListener("squeeze",$),o.removeEventListener("squeezestart",$),o.removeEventListener("squeezeend",$),o.removeEventListener("end",W),o.removeEventListener("inputsourceschange",fe);for(let ce=0;ce<C.length;ce++){let se=w[ce];se!==null&&(w[ce]=null,C[ce].disconnect(se))}Z=null,oe=null,I.reset();for(let ce in f)delete f[ce];e.setRenderTarget(g),p=null,d=null,h=null,o=null,F=null,G.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){i=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(o,a)),h},this.getFrame=function(){return x},this.getSession=function(){return o},this.setSession=async function(ce){if(o=ce,o!==null){if(g=e.getRenderTarget(),o.addEventListener("select",$),o.addEventListener("selectstart",$),o.addEventListener("selectend",$),o.addEventListener("squeeze",$),o.addEventListener("squeezestart",$),o.addEventListener("squeezeend",$),o.addEventListener("end",W),o.addEventListener("inputsourceschange",fe),v.xrCompatible!==!0&&await a.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(R),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Pe=null,ze=null;v.depth&&(ze=v.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Ue=v.stencil?ll:Gi,Pe=v.stencil?il:Gr);let be={colorFormat:a.RGBA8,depthFormat:ze,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(be),o.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),F=new go(d.textureWidth,d.textureHeight,{format:Bn,type:jn,depthTexture:new Gc(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(o,a,Ue),o.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),F=new go(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await o.requestReferenceSpace(i),G.setContext(o),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return I.getDepthTexture()};function fe(ce){for(let se=0;se<ce.removed.length;se++){let Ue=ce.removed[se],Pe=w.indexOf(Ue);Pe>=0&&(w[Pe]=null,C[Pe].disconnect(Ue))}for(let se=0;se<ce.added.length;se++){let Ue=ce.added[se],Pe=w.indexOf(Ue);if(Pe===-1){for(let be=0;be<C.length;be++)if(be>=w.length){w.push(Ue),Pe=be;break}else if(w[be]===null){w[be]=Ue,Pe=be;break}if(Pe===-1)break}let ze=C[Pe];ze&&ze.connect(Ue)}}let b=new H,Se=new H;function Te(ce,se,Ue){b.setFromMatrixPosition(se.matrixWorld),Se.setFromMatrixPosition(Ue.matrixWorld);let Pe=b.distanceTo(Se),ze=se.projectionMatrix.elements,be=Ue.projectionMatrix.elements,ge=ze[14]/(ze[10]-1),A=ze[14]/(ze[10]+1),re=(ze[9]+1)/ze[5],Q=(ze[9]-1)/ze[5],z=(ze[8]-1)/ze[0],J=(be[8]+1)/be[0],ie=ge*z,Fe=ge*J,ye=Pe/(-z+J),We=ye*-z;if(se.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(We),ce.translateZ(ye),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),ze[10]===-1)ce.projectionMatrix.copy(se.projectionMatrix),ce.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let we=ge+ye,T=A+ye,S=ie-We,P=Fe+(Pe-We),q=re*A/T*we,ae=Q*A/T*we;ce.projectionMatrix.makePerspective(S,P,q,ae,we,T),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function De(ce,se){se===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(se.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(o===null)return;let se=ce.near,Ue=ce.far;I.texture!==null&&(I.depthNear>0&&(se=I.depthNear),I.depthFar>0&&(Ue=I.depthFar)),X.near=_.near=m.near=se,X.far=_.far=m.far=Ue,(Z!==X.near||oe!==X.far)&&(o.updateRenderState({depthNear:X.near,depthFar:X.far}),Z=X.near,oe=X.far),X.layers.mask=ce.layers.mask|6,m.layers.mask=X.layers.mask&3,_.layers.mask=X.layers.mask&5;let Pe=ce.parent,ze=X.cameras;De(X,Pe);for(let be=0;be<ze.length;be++)De(ze[be],Pe);ze.length===2?Te(X,m,_):X.projectionMatrix.copy(m.projectionMatrix),Ne(ce,X,Pe)};function Ne(ce,se,Ue){Ue===null?ce.matrix.copy(se.matrixWorld):(ce.matrix.copy(Ue.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(se.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(se.projectionMatrix),ce.projectionMatrixInverse.copy(se.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=gd*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ce){l=ce,d!==null&&(d.fixedFoveation=ce),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ce)},this.hasDepthSensing=function(){return I.texture!==null},this.getDepthSensingMesh=function(){return I.getMesh(X)},this.getCameraTexture=function(ce){return f[ce]};let Xe=null;function Oe(ce,se){if(u=se.getViewerPose(c||s),x=se,u!==null){let Ue=u.views;p!==null&&(e.setRenderTargetFramebuffer(F,p.framebuffer),e.setRenderTarget(F));let Pe=!1;Ue.length!==X.cameras.length&&(X.cameras.length=0,Pe=!0);for(let A=0;A<Ue.length;A++){let re=Ue[A],Q=null;if(p!==null)Q=p.getViewport(re);else{let J=h.getViewSubImage(d,re);Q=J.viewport,A===0&&(e.setRenderTargetTextures(F,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(F))}let z=E[A];z===void 0&&(z=new Na,z.layers.enable(A),z.viewport=new Xt,E[A]=z),z.matrix.fromArray(re.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(re.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Q.x,Q.y,Q.width,Q.height),A===0&&(X.matrix.copy(z.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Pe===!0&&X.cameras.push(z)}let ze=o.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&M){h=n.getBinding();let A=h.getDepthInformation(Ue[0]);A&&A.isValid&&A.texture&&I.init(A,o.renderState)}if(ze&&ze.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let A=0;A<Ue.length;A++){let re=Ue[A].camera;if(re){let Q=f[re];Q||(Q=new Wc,f[re]=Q);let z=h.getCameraImage(re);Q.sourceTexture=z}}}}for(let Ue=0;Ue<C.length;Ue++){let Pe=w[Ue],ze=C[Ue];Pe!==null&&ze!==void 0&&ze.update(Pe,se,c||s)}Xe&&Xe(ce,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),x=null}let G=new J1;G.setAnimationLoop(Oe),this.setAnimationLoop=function(ce){Xe=ce},this.dispose=function(){}}},Ps=new Qn,HR=new Nt;function VR(t,e){function a(I,f){I.matrixAutoUpdate===!0&&I.updateMatrix(),f.value.copy(I.matrix)}function n(I,f){f.color.getRGB(I.fogColor.value,EI(t)),f.isFog?(I.fogNear.value=f.near,I.fogFar.value=f.far):f.isFogExp2&&(I.fogDensity.value=f.density)}function o(I,f,v,g,F){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(I,f):f.isMeshToonMaterial?(r(I,f),h(I,f)):f.isMeshPhongMaterial?(r(I,f),u(I,f)):f.isMeshStandardMaterial?(r(I,f),d(I,f),f.isMeshPhysicalMaterial&&p(I,f,F)):f.isMeshMatcapMaterial?(r(I,f),x(I,f)):f.isMeshDepthMaterial?r(I,f):f.isMeshDistanceMaterial?(r(I,f),M(I,f)):f.isMeshNormalMaterial?r(I,f):f.isLineBasicMaterial?(s(I,f),f.isLineDashedMaterial&&i(I,f)):f.isPointsMaterial?l(I,f,v,g):f.isSpriteMaterial?c(I,f):f.isShadowMaterial?(I.color.value.copy(f.color),I.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(I,f){I.opacity.value=f.opacity,f.color&&I.diffuse.value.copy(f.color),f.emissive&&I.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(I.map.value=f.map,a(f.map,I.mapTransform)),f.alphaMap&&(I.alphaMap.value=f.alphaMap,a(f.alphaMap,I.alphaMapTransform)),f.bumpMap&&(I.bumpMap.value=f.bumpMap,a(f.bumpMap,I.bumpMapTransform),I.bumpScale.value=f.bumpScale,f.side===Xa&&(I.bumpScale.value*=-1)),f.normalMap&&(I.normalMap.value=f.normalMap,a(f.normalMap,I.normalMapTransform),I.normalScale.value.copy(f.normalScale),f.side===Xa&&I.normalScale.value.negate()),f.displacementMap&&(I.displacementMap.value=f.displacementMap,a(f.displacementMap,I.displacementMapTransform),I.displacementScale.value=f.displacementScale,I.displacementBias.value=f.displacementBias),f.emissiveMap&&(I.emissiveMap.value=f.emissiveMap,a(f.emissiveMap,I.emissiveMapTransform)),f.specularMap&&(I.specularMap.value=f.specularMap,a(f.specularMap,I.specularMapTransform)),f.alphaTest>0&&(I.alphaTest.value=f.alphaTest);let v=e.get(f),g=v.envMap,F=v.envMapRotation;g&&(I.envMap.value=g,Ps.copy(F),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),I.envMapRotation.value.setFromMatrix4(HR.makeRotationFromEuler(Ps)),I.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,I.reflectivity.value=f.reflectivity,I.ior.value=f.ior,I.refractionRatio.value=f.refractionRatio),f.lightMap&&(I.lightMap.value=f.lightMap,I.lightMapIntensity.value=f.lightMapIntensity,a(f.lightMap,I.lightMapTransform)),f.aoMap&&(I.aoMap.value=f.aoMap,I.aoMapIntensity.value=f.aoMapIntensity,a(f.aoMap,I.aoMapTransform))}function s(I,f){I.diffuse.value.copy(f.color),I.opacity.value=f.opacity,f.map&&(I.map.value=f.map,a(f.map,I.mapTransform))}function i(I,f){I.dashSize.value=f.dashSize,I.totalSize.value=f.dashSize+f.gapSize,I.scale.value=f.scale}function l(I,f,v,g){I.diffuse.value.copy(f.color),I.opacity.value=f.opacity,I.size.value=f.size*v,I.scale.value=g*.5,f.map&&(I.map.value=f.map,a(f.map,I.uvTransform)),f.alphaMap&&(I.alphaMap.value=f.alphaMap,a(f.alphaMap,I.alphaMapTransform)),f.alphaTest>0&&(I.alphaTest.value=f.alphaTest)}function c(I,f){I.diffuse.value.copy(f.color),I.opacity.value=f.opacity,I.rotation.value=f.rotation,f.map&&(I.map.value=f.map,a(f.map,I.mapTransform)),f.alphaMap&&(I.alphaMap.value=f.alphaMap,a(f.alphaMap,I.alphaMapTransform)),f.alphaTest>0&&(I.alphaTest.value=f.alphaTest)}function u(I,f){I.specular.value.copy(f.specular),I.shininess.value=Math.max(f.shininess,1e-4)}function h(I,f){f.gradientMap&&(I.gradientMap.value=f.gradientMap)}function d(I,f){I.metalness.value=f.metalness,f.metalnessMap&&(I.metalnessMap.value=f.metalnessMap,a(f.metalnessMap,I.metalnessMapTransform)),I.roughness.value=f.roughness,f.roughnessMap&&(I.roughnessMap.value=f.roughnessMap,a(f.roughnessMap,I.roughnessMapTransform)),f.envMap&&(I.envMapIntensity.value=f.envMapIntensity)}function p(I,f,v){I.ior.value=f.ior,f.sheen>0&&(I.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),I.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(I.sheenColorMap.value=f.sheenColorMap,a(f.sheenColorMap,I.sheenColorMapTransform)),f.sheenRoughnessMap&&(I.sheenRoughnessMap.value=f.sheenRoughnessMap,a(f.sheenRoughnessMap,I.sheenRoughnessMapTransform))),f.clearcoat>0&&(I.clearcoat.value=f.clearcoat,I.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(I.clearcoatMap.value=f.clearcoatMap,a(f.clearcoatMap,I.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(I.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,a(f.clearcoatRoughnessMap,I.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(I.clearcoatNormalMap.value=f.clearcoatNormalMap,a(f.clearcoatNormalMap,I.clearcoatNormalMapTransform),I.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xa&&I.clearcoatNormalScale.value.negate())),f.dispersion>0&&(I.dispersion.value=f.dispersion),f.iridescence>0&&(I.iridescence.value=f.iridescence,I.iridescenceIOR.value=f.iridescenceIOR,I.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],I.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(I.iridescenceMap.value=f.iridescenceMap,a(f.iridescenceMap,I.iridescenceMapTransform)),f.iridescenceThicknessMap&&(I.iridescenceThicknessMap.value=f.iridescenceThicknessMap,a(f.iridescenceThicknessMap,I.iridescenceThicknessMapTransform))),f.transmission>0&&(I.transmission.value=f.transmission,I.transmissionSamplerMap.value=v.texture,I.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(I.transmissionMap.value=f.transmissionMap,a(f.transmissionMap,I.transmissionMapTransform)),I.thickness.value=f.thickness,f.thicknessMap&&(I.thicknessMap.value=f.thicknessMap,a(f.thicknessMap,I.thicknessMapTransform)),I.attenuationDistance.value=f.attenuationDistance,I.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(I.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(I.anisotropyMap.value=f.anisotropyMap,a(f.anisotropyMap,I.anisotropyMapTransform))),I.specularIntensity.value=f.specularIntensity,I.specularColor.value.copy(f.specularColor),f.specularColorMap&&(I.specularColorMap.value=f.specularColorMap,a(f.specularColorMap,I.specularColorMapTransform)),f.specularIntensityMap&&(I.specularIntensityMap.value=f.specularIntensityMap,a(f.specularIntensityMap,I.specularIntensityMapTransform))}function x(I,f){f.matcap&&(I.matcap.value=f.matcap)}function M(I,f){let v=e.get(f).light;I.referencePosition.value.setFromMatrixPosition(v.matrixWorld),I.nearDistance.value=v.shadow.camera.near,I.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function GR(t,e,a,n){let o={},r={},s=[],i=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,g){let F=g.program;n.uniformBlockBinding(v,F)}function c(v,g){let F=o[v.id];F===void 0&&(x(v),F=u(v),o[v.id]=F,v.addEventListener("dispose",I));let C=g.program;n.updateUBOMapping(v,C);let w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function u(v){let g=h();v.__bindingPointIndex=g;let F=t.createBuffer(),C=v.__size,w=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,F),t.bufferData(t.UNIFORM_BUFFER,C,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,g,F),F}function h(){for(let v=0;v<i;v++)if(s.indexOf(v)===-1)return s.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let g=o[v.id],F=v.uniforms,C=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,g);for(let w=0,R=F.length;w<R;w++){let B=Array.isArray(F[w])?F[w]:[F[w]];for(let m=0,_=B.length;m<_;m++){let E=B[m];if(p(E,w,m,C)===!0){let X=E.__offset,Z=Array.isArray(E.value)?E.value:[E.value],oe=0;for(let $=0;$<Z.length;$++){let W=Z[$],fe=M(W);typeof W=="number"||typeof W=="boolean"?(E.__data[0]=W,t.bufferSubData(t.UNIFORM_BUFFER,X+oe,E.__data)):W.isMatrix3?(E.__data[0]=W.elements[0],E.__data[1]=W.elements[1],E.__data[2]=W.elements[2],E.__data[3]=0,E.__data[4]=W.elements[3],E.__data[5]=W.elements[4],E.__data[6]=W.elements[5],E.__data[7]=0,E.__data[8]=W.elements[6],E.__data[9]=W.elements[7],E.__data[10]=W.elements[8],E.__data[11]=0):(W.toArray(E.__data,oe),oe+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,X,E.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(v,g,F,C){let w=v.value,R=g+"_"+F;if(C[R]===void 0)return typeof w=="number"||typeof w=="boolean"?C[R]=w:C[R]=w.clone(),!0;{let B=C[R];if(typeof w=="number"||typeof w=="boolean"){if(B!==w)return C[R]=w,!0}else if(B.equals(w)===!1)return B.copy(w),!0}return!1}function x(v){let g=v.uniforms,F=0,C=16;for(let R=0,B=g.length;R<B;R++){let m=Array.isArray(g[R])?g[R]:[g[R]];for(let _=0,E=m.length;_<E;_++){let X=m[_],Z=Array.isArray(X.value)?X.value:[X.value];for(let oe=0,$=Z.length;oe<$;oe++){let W=Z[oe],fe=M(W),b=F%C,Se=b%fe.boundary,Te=b+Se;F+=Se,Te!==0&&C-Te<fe.storage&&(F+=C-Te),X.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=F,F+=fe.storage}}}let w=F%C;return w>0&&(F+=C-w),v.__size=F,v.__cache={},this}function M(v){let g={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(g.boundary=4,g.storage=4):v.isVector2?(g.boundary=8,g.storage=8):v.isVector3||v.isColor?(g.boundary=16,g.storage=12):v.isVector4?(g.boundary=16,g.storage=16):v.isMatrix3?(g.boundary=48,g.storage=48):v.isMatrix4?(g.boundary=64,g.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),g}function I(v){let g=v.target;g.removeEventListener("dispose",I);let F=s.indexOf(g.__bindingPointIndex);s.splice(F,1),t.deleteBuffer(o[g.id]),delete o[g.id],delete r[g.id]}function f(){for(let v in o)t.deleteBuffer(o[v]);s=[],o={},r={}}return{bind:l,update:c,dispose:f}}var Uh=class{constructor(e={}){let{canvas:a=v1(),context:n=null,depth:o=!0,stencil:r=!1,alpha:s=!1,antialias:i=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let x=new Uint32Array(4),M=new Int32Array(4),I=null,f=null,v=[],g=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,C=!1;this._outputColorSpace=wa;let w=0,R=0,B=null,m=-1,_=null,E=new Xt,X=new Xt,Z=null,oe=new ut(0),$=0,W=a.width,fe=a.height,b=1,Se=null,Te=null,De=new Xt(0,0,W,fe),Ne=new Xt(0,0,W,fe),Xe=!1,Oe=new Ji,G=!1,ce=!1,se=new Nt,Ue=new H,Pe=new Xt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function ge(){return B===null?b:1}let A=n;function re(y,D){return a.getContext(y,D)}try{let y={alpha:!0,depth:o,stencil:r,antialias:i,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"180"}`),a.addEventListener("webglcontextlost",ve,!1),a.addEventListener("webglcontextrestored",Be,!1),a.addEventListener("webglcontextcreationerror",xe,!1),A===null){let D="webgl2";if(A=re(D,y),A===null)throw re(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Q,z,J,ie,Fe,ye,We,we,T,S,P,q,ae,ne,ke,j,Re,Ve,Me,V,le,ee,Y,Ae;function L(){Q=new iE(A),Q.init(),ee=new NR(A,Q),z=new eE(A,Q,e,ee),J=new UR(A,Q),z.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),ie=new uE(A),Fe=new _R,ye=new kR(A,Q,J,Fe,z,ee,ie),We=new aE(F),we=new sE(F),T=new I2(A),Y=new jw(A,T),S=new lE(A,T,ie,Y),P=new dE(A,S,T,ie),Me=new fE(A,z,ye),j=new tE(Fe),q=new SR(F,We,we,Q,z,Y,j),ae=new VR(F,Fe),ne=new bR,ke=new RR(Q),Ve=new Jw(F,We,we,J,P,p,l),Re=new PR(F,P,z),Ae=new GR(A,ie,z,J),V=new $w(A,Q,ie),le=new cE(A,Q,ie),ie.programs=q.programs,F.capabilities=z,F.extensions=Q,F.properties=Fe,F.renderLists=ne,F.shadowMap=Re,F.state=J,F.info=ie}L();let he=new ZI(F,A);this.xr=he,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let y=Q.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Q.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return b},this.setPixelRatio=function(y){y!==void 0&&(b=y,this.setSize(W,fe,!1))},this.getSize=function(y){return y.set(W,fe)},this.setSize=function(y,D,O=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=y,fe=D,a.width=Math.floor(y*b),a.height=Math.floor(D*b),O===!0&&(a.style.width=y+"px",a.style.height=D+"px"),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(W*b,fe*b).floor()},this.setDrawingBufferSize=function(y,D,O){W=y,fe=D,b=O,a.width=Math.floor(y*O),a.height=Math.floor(D*O),this.setViewport(0,0,y,D)},this.getCurrentViewport=function(y){return y.copy(E)},this.getViewport=function(y){return y.copy(De)},this.setViewport=function(y,D,O,k){y.isVector4?De.set(y.x,y.y,y.z,y.w):De.set(y,D,O,k),J.viewport(E.copy(De).multiplyScalar(b).round())},this.getScissor=function(y){return y.copy(Ne)},this.setScissor=function(y,D,O,k){y.isVector4?Ne.set(y.x,y.y,y.z,y.w):Ne.set(y,D,O,k),J.scissor(X.copy(Ne).multiplyScalar(b).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(y){J.setScissorTest(Xe=y)},this.setOpaqueSort=function(y){Se=y},this.setTransparentSort=function(y){Te=y},this.getClearColor=function(y){return y.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,O=!0){let k=0;if(y){let N=!1;if(B!==null){let U=B.texture.format;N=U===oh||U===nh||U===ah}if(N){let U=B.texture.type,K=U===jn||U===Gr||U===rl||U===il||U===eh||U===th,pe=Ve.getClearColor(),ue=Ve.getClearAlpha(),_e=pe.r,Le=pe.g,Ee=pe.b;K?(x[0]=_e,x[1]=Le,x[2]=Ee,x[3]=ue,A.clearBufferuiv(A.COLOR,0,x)):(M[0]=_e,M[1]=Le,M[2]=Ee,M[3]=ue,A.clearBufferiv(A.COLOR,0,M))}else k|=A.COLOR_BUFFER_BIT}D&&(k|=A.DEPTH_BUFFER_BIT),O&&(k|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",ve,!1),a.removeEventListener("webglcontextrestored",Be,!1),a.removeEventListener("webglcontextcreationerror",xe,!1),Ve.dispose(),ne.dispose(),ke.dispose(),Fe.dispose(),We.dispose(),we.dispose(),P.dispose(),Y.dispose(),Ae.dispose(),q.dispose(),he.dispose(),he.removeEventListener("sessionstart",Yt),he.removeEventListener("sessionend",gn),Ht.stop()};function ve(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let y=ie.autoReset,D=Re.enabled,O=Re.autoUpdate,k=Re.needsUpdate,N=Re.type;L(),ie.autoReset=y,Re.enabled=D,Re.autoUpdate=O,Re.needsUpdate=k,Re.type=N}function xe(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function te(y){let D=y.target;D.removeEventListener("dispose",te),He(D)}function He(y){Ke(y),Fe.remove(y)}function Ke(y){let D=Fe.get(y).programs;D!==void 0&&(D.forEach(function(O){q.releaseProgram(O)}),y.isShaderMaterial&&q.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,O,k,N,U){D===null&&(D=ze);let K=N.isMesh&&N.matrixWorld.determinant()<0,pe=Nn(y,D,O,k,N);J.setMaterial(k,K);let ue=O.index,_e=1;if(k.wireframe===!0){if(ue=S.getWireframeAttribute(O),ue===void 0)return;_e=2}let Le=O.drawRange,Ee=O.attributes.position,Je=Le.start*_e,Ye=(Le.start+Le.count)*_e;U!==null&&(Je=Math.max(Je,U.start*_e),Ye=Math.min(Ye,(U.start+U.count)*_e)),ue!==null?(Je=Math.max(Je,0),Ye=Math.min(Ye,ue.count)):Ee!=null&&(Je=Math.max(Je,0),Ye=Math.min(Ye,Ee.count));let et=Ye-Je;if(et<0||et===1/0)return;Y.setup(N,k,pe,O,ue);let nt,ot=V;if(ue!==null&&(nt=T.get(ue),ot=le,ot.setIndex(nt)),N.isMesh)k.wireframe===!0?(J.setLineWidth(k.wireframeLinewidth*ge()),ot.setMode(A.LINES)):ot.setMode(A.TRIANGLES);else if(N.isLine){let me=k.linewidth;me===void 0&&(me=1),J.setLineWidth(me*ge()),N.isLineSegments?ot.setMode(A.LINES):N.isLineLoop?ot.setMode(A.LINE_LOOP):ot.setMode(A.LINE_STRIP)}else N.isPoints?ot.setMode(A.POINTS):N.isSprite&&ot.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Wi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ot.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let me=N._multiDrawStarts,Ze=N._multiDrawCounts,je=N._multiDrawCount,at=ue?T.get(ue).bytesPerElement:1,wt=Fe.get(k).currentProgram.getUniforms();for(let rt=0;rt<je;rt++)wt.setValue(A,"_gl_DrawID",rt),ot.render(me[rt]/at,Ze[rt])}else if(N.isInstancedMesh)ot.renderInstances(Je,et,N.count);else if(O.isInstancedBufferGeometry){let me=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ze=Math.min(O.instanceCount,me);ot.renderInstances(Je,et,Ze)}else ot.render(Je,et)};function tt(y,D,O){y.transparent===!0&&y.side===In&&y.forceSinglePass===!1?(y.side=Xa,y.needsUpdate=!0,Ct(y,D,O),y.side=Ko,y.needsUpdate=!0,Ct(y,D,O),y.side=In):Ct(y,D,O)}this.compile=function(y,D,O=null){O===null&&(O=y),f=ke.get(O),f.init(D),g.push(f),O.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),y!==O&&y.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let k=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let U=N.material;if(U)if(Array.isArray(U))for(let K=0;K<U.length;K++){let pe=U[K];tt(pe,O,N),k.add(pe)}else tt(U,O,N),k.add(U)}),f=g.pop(),k},this.compileAsync=function(y,D,O=null){let k=this.compile(y,D,O);return new Promise(N=>{function U(){if(k.forEach(function(K){Fe.get(K).currentProgram.isReady()&&k.delete(K)}),k.size===0){N(y);return}setTimeout(U,10)}Q.get("KHR_parallel_shader_compile")!==null?U():setTimeout(U,10)})};let st=null;function Ot(y){st&&st(y)}function Yt(){Ht.stop()}function gn(){Ht.start()}let Ht=new J1;Ht.setAnimationLoop(Ot),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(y){st=y,he.setAnimationLoop(y),y===null?Ht.stop():Ht.start()},he.addEventListener("sessionstart",Yt),he.addEventListener("sessionend",gn),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(D),D=he.getCamera()),y.isScene===!0&&y.onBeforeRender(F,y,D,B),f=ke.get(y,g.length),f.init(D),g.push(f),se.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Oe.setFromProjectionMatrix(se,Kn,D.reversedDepth),ce=this.localClippingEnabled,G=j.init(this.clippingPlanes,ce),I=ne.get(y,v.length),I.init(),v.push(I),he.enabled===!0&&he.isPresenting===!0){let U=F.xr.getDepthSensingMesh();U!==null&&kn(U,D,-1/0,F.sortObjects)}kn(y,D,0,F.sortObjects),I.finish(),F.sortObjects===!0&&I.sort(Se,Te),be=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,be&&Ve.addToRenderList(I,y),this.info.render.frame++,G===!0&&j.beginShadows();let O=f.state.shadowsArray;Re.render(O,y,D),G===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=I.opaque,N=I.transmissive;if(f.setupLights(),D.isArrayCamera){let U=D.cameras;if(N.length>0)for(let K=0,pe=U.length;K<pe;K++){let ue=U[K];Qe(k,N,y,ue)}be&&Ve.render(y);for(let K=0,pe=U.length;K<pe;K++){let ue=U[K];sa(I,y,ue,ue.viewport)}}else N.length>0&&Qe(k,N,y,D),be&&Ve.render(y),sa(I,y,D);B!==null&&R===0&&(ye.updateMultisampleRenderTarget(B),ye.updateRenderTargetMipmap(B)),y.isScene===!0&&y.onAfterRender(F,y,D),Y.resetDefaultState(),m=-1,_=null,g.pop(),g.length>0?(f=g[g.length-1],G===!0&&j.setGlobalState(F.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?I=v[v.length-1]:I=null};function kn(y,D,O,k){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)O=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Oe.intersectsSprite(y)){k&&Pe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(se);let K=P.update(y),pe=y.material;pe.visible&&I.push(y,K,pe,O,Pe.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Oe.intersectsObject(y))){let K=P.update(y),pe=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pe.copy(y.boundingSphere.center)):(K.boundingSphere===null&&K.computeBoundingSphere(),Pe.copy(K.boundingSphere.center)),Pe.applyMatrix4(y.matrixWorld).applyMatrix4(se)),Array.isArray(pe)){let ue=K.groups;for(let _e=0,Le=ue.length;_e<Le;_e++){let Ee=ue[_e],Je=pe[Ee.materialIndex];Je&&Je.visible&&I.push(y,K,Je,O,Pe.z,Ee)}}else pe.visible&&I.push(y,K,pe,O,Pe.z,null)}}let U=y.children;for(let K=0,pe=U.length;K<pe;K++)kn(U[K],D,O,k)}function sa(y,D,O,k){let N=y.opaque,U=y.transmissive,K=y.transparent;f.setupLightsView(O),G===!0&&j.setGlobalState(F.clippingPlanes,O),k&&J.viewport(E.copy(k)),N.length>0&&$e(N,D,O),U.length>0&&$e(U,D,O),K.length>0&&$e(K,D,O),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Qe(y,D,O,k){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[k.id]===void 0&&(f.state.transmissionRenderTarget[k.id]=new go(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?sl:jn,minFilter:Fo,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let U=f.state.transmissionRenderTarget[k.id],K=k.viewport||E;U.setSize(K.z*F.transmissionResolutionScale,K.w*F.transmissionResolutionScale);let pe=F.getRenderTarget(),ue=F.getActiveCubeFace(),_e=F.getActiveMipmapLevel();F.setRenderTarget(U),F.getClearColor(oe),$=F.getClearAlpha(),$<1&&F.setClearColor(16777215,.5),F.clear(),be&&Ve.render(O);let Le=F.toneMapping;F.toneMapping=jo;let Ee=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),f.setupLightsView(k),G===!0&&j.setGlobalState(F.clippingPlanes,k),$e(y,O,k),ye.updateMultisampleRenderTarget(U),ye.updateRenderTargetMipmap(U),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ye=0,et=D.length;Ye<et;Ye++){let nt=D[Ye],ot=nt.object,me=nt.geometry,Ze=nt.material,je=nt.group;if(Ze.side===In&&ot.layers.test(k.layers)){let at=Ze.side;Ze.side=Xa,Ze.needsUpdate=!0,it(ot,O,k,me,Ze,je),Ze.side=at,Ze.needsUpdate=!0,Je=!0}}Je===!0&&(ye.updateMultisampleRenderTarget(U),ye.updateRenderTargetMipmap(U))}F.setRenderTarget(pe,ue,_e),F.setClearColor(oe,$),Ee!==void 0&&(k.viewport=Ee),F.toneMapping=Le}function $e(y,D,O){let k=D.isScene===!0?D.overrideMaterial:null;for(let N=0,U=y.length;N<U;N++){let K=y[N],pe=K.object,ue=K.geometry,_e=K.group,Le=K.material;Le.allowOverride===!0&&k!==null&&(Le=k),pe.layers.test(O.layers)&&it(pe,D,O,ue,Le,_e)}}function it(y,D,O,k,N,U){y.onBeforeRender(F,D,O,k,N,U),y.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(F,D,O,k,y,U),N.transparent===!0&&N.side===In&&N.forceSinglePass===!1?(N.side=Xa,N.needsUpdate=!0,F.renderBufferDirect(O,D,k,N,y,U),N.side=Ko,N.needsUpdate=!0,F.renderBufferDirect(O,D,k,N,y,U),N.side=In):F.renderBufferDirect(O,D,k,N,y,U),y.onAfterRender(F,D,O,k,N,U)}function Ct(y,D,O){D.isScene!==!0&&(D=ze);let k=Fe.get(y),N=f.state.lights,U=f.state.shadowsArray,K=N.state.version,pe=q.getParameters(y,N.state,U,D,O),ue=q.getProgramCacheKey(pe),_e=k.programs;k.environment=y.isMeshStandardMaterial?D.environment:null,k.fog=D.fog,k.envMap=(y.isMeshStandardMaterial?we:We).get(y.envMap||k.environment),k.envMapRotation=k.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,_e===void 0&&(y.addEventListener("dispose",te),_e=new Map,k.programs=_e);let Le=_e.get(ue);if(Le!==void 0){if(k.currentProgram===Le&&k.lightsStateVersion===K)return Za(y,pe),Le}else pe.uniforms=q.getUniforms(y),y.onBeforeCompile(pe,F),Le=q.acquireProgram(pe,ue),_e.set(ue,Le),k.uniforms=pe.uniforms;let Ee=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ee.clippingPlanes=j.uniform),Za(y,pe),k.needsLights=_o(y),k.lightsStateVersion=K,k.needsLights&&(Ee.ambientLightColor.value=N.state.ambient,Ee.lightProbe.value=N.state.probe,Ee.directionalLights.value=N.state.directional,Ee.directionalLightShadows.value=N.state.directionalShadow,Ee.spotLights.value=N.state.spot,Ee.spotLightShadows.value=N.state.spotShadow,Ee.rectAreaLights.value=N.state.rectArea,Ee.ltc_1.value=N.state.rectAreaLTC1,Ee.ltc_2.value=N.state.rectAreaLTC2,Ee.pointLights.value=N.state.point,Ee.pointLightShadows.value=N.state.pointShadow,Ee.hemisphereLights.value=N.state.hemi,Ee.directionalShadowMap.value=N.state.directionalShadowMap,Ee.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ee.spotShadowMap.value=N.state.spotShadowMap,Ee.spotLightMatrix.value=N.state.spotLightMatrix,Ee.spotLightMap.value=N.state.spotLightMap,Ee.pointShadowMap.value=N.state.pointShadowMap,Ee.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Le,k.uniformsList=null,Le}function Ra(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=dl.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function Za(y,D){let O=Fe.get(y);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function Nn(y,D,O,k,N){D.isScene!==!0&&(D=ze),ye.resetTextureUnits();let U=D.fog,K=k.isMeshStandardMaterial?D.environment:null,pe=B===null?F.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:_s,ue=(k.isMeshStandardMaterial?we:We).get(k.envMap||K),_e=k.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Le=!!O.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ee=!!O.morphAttributes.position,Je=!!O.morphAttributes.normal,Ye=!!O.morphAttributes.color,et=jo;k.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(et=F.toneMapping);let nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ot=nt!==void 0?nt.length:0,me=Fe.get(k),Ze=f.state.lights;if(G===!0&&(ce===!0||y!==_)){let Et=y===_&&k.id===m;j.setState(k,y,Et)}let je=!1;k.version===me.__version?(me.needsLights&&me.lightsStateVersion!==Ze.state.version||me.outputColorSpace!==pe||N.isBatchedMesh&&me.batching===!1||!N.isBatchedMesh&&me.batching===!0||N.isBatchedMesh&&me.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&me.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&me.instancing===!1||!N.isInstancedMesh&&me.instancing===!0||N.isSkinnedMesh&&me.skinning===!1||!N.isSkinnedMesh&&me.skinning===!0||N.isInstancedMesh&&me.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&me.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&me.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&me.instancingMorph===!1&&N.morphTexture!==null||me.envMap!==ue||k.fog===!0&&me.fog!==U||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==j.numPlanes||me.numIntersection!==j.numIntersection)||me.vertexAlphas!==_e||me.vertexTangents!==Le||me.morphTargets!==Ee||me.morphNormals!==Je||me.morphColors!==Ye||me.toneMapping!==et||me.morphTargetsCount!==ot)&&(je=!0):(je=!0,me.__version=k.version);let at=me.currentProgram;je===!0&&(at=Ct(k,D,N));let wt=!1,rt=!1,pa=!1,mt=at.getUniforms(),Zt=me.uniforms;if(J.useProgram(at.program)&&(wt=!0,rt=!0,pa=!0),k.id!==m&&(m=k.id,rt=!0),wt||_!==y){J.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),mt.setValue(A,"projectionMatrix",y.projectionMatrix),mt.setValue(A,"viewMatrix",y.matrixWorldInverse);let Kt=mt.map.cameraPosition;Kt!==void 0&&Kt.setValue(A,Ue.setFromMatrixPosition(y.matrixWorld)),z.logarithmicDepthBuffer&&mt.setValue(A,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&mt.setValue(A,"isOrthographic",y.isOrthographicCamera===!0),_!==y&&(_=y,rt=!0,pa=!0)}if(N.isSkinnedMesh){mt.setOptional(A,N,"bindMatrix"),mt.setOptional(A,N,"bindMatrixInverse");let Et=N.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),mt.setValue(A,"boneTexture",Et.boneTexture,ye))}N.isBatchedMesh&&(mt.setOptional(A,N,"batchingTexture"),mt.setValue(A,"batchingTexture",N._matricesTexture,ye),mt.setOptional(A,N,"batchingIdTexture"),mt.setValue(A,"batchingIdTexture",N._indirectTexture,ye),mt.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null&&mt.setValue(A,"batchingColorTexture",N._colorsTexture,ye));let ea=O.morphAttributes;if((ea.position!==void 0||ea.normal!==void 0||ea.color!==void 0)&&Me.update(N,O,at),(rt||me.receiveShadow!==N.receiveShadow)&&(me.receiveShadow=N.receiveShadow,mt.setValue(A,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Zt.envMap.value=ue,Zt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&D.environment!==null&&(Zt.envMapIntensity.value=D.environmentIntensity),rt&&(mt.setValue(A,"toneMappingExposure",F.toneMappingExposure),me.needsLights&&$n(Zt,pa),U&&k.fog===!0&&ae.refreshFogUniforms(Zt,U),ae.refreshMaterialUniforms(Zt,k,b,fe,f.state.transmissionRenderTarget[y.id]),dl.upload(A,Ra(me),Zt,ye)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(dl.upload(A,Ra(me),Zt,ye),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&mt.setValue(A,"center",N.center),mt.setValue(A,"modelViewMatrix",N.modelViewMatrix),mt.setValue(A,"normalMatrix",N.normalMatrix),mt.setValue(A,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Et=k.uniformsGroups;for(let Kt=0,Ka=Et.length;Kt<Ka;Kt++){let Da=Et[Kt];Ae.update(Da,at),Ae.bind(Da,at)}}return at}function $n(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function _o(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(y,D,O){let k=Fe.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Fe.get(y.texture).__webglTexture=D,Fe.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:O,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let O=Fe.get(y);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0};let On=A.createFramebuffer();this.setRenderTarget=function(y,D=0,O=0){B=y,w=D,R=O;let k=!0,N=null,U=!1,K=!1;if(y){let ue=Fe.get(y);if(ue.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(A.FRAMEBUFFER,null),k=!1;else if(ue.__webglFramebuffer===void 0)ye.setupRenderTarget(y);else if(ue.__hasExternalTextures)ye.rebindTextures(y,Fe.get(y.texture).__webglTexture,Fe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ee=y.depthTexture;if(ue.__boundDepthTexture!==Ee){if(Ee!==null&&Fe.has(Ee)&&(y.width!==Ee.image.width||y.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(y)}}let _e=y.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(K=!0);let Le=Fe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Le[D])?N=Le[D][O]:N=Le[D],U=!0):y.samples>0&&ye.useMultisampledRTT(y)===!1?N=Fe.get(y).__webglMultisampledFramebuffer:Array.isArray(Le)?N=Le[O]:N=Le,E.copy(y.viewport),X.copy(y.scissor),Z=y.scissorTest}else E.copy(De).multiplyScalar(b).floor(),X.copy(Ne).multiplyScalar(b).floor(),Z=Xe;if(O!==0&&(N=On),J.bindFramebuffer(A.FRAMEBUFFER,N)&&k&&J.drawBuffers(y,N),J.viewport(E),J.scissor(X),J.setScissorTest(Z),U){let ue=Fe.get(y.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+D,ue.__webglTexture,O)}else if(K){let ue=D;for(let _e=0;_e<y.textures.length;_e++){let Le=Fe.get(y.textures[_e]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+_e,Le.__webglTexture,O,ue)}}else if(y!==null&&O!==0){let ue=Fe.get(y.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ue.__webglTexture,O)}m=-1},this.readRenderTargetPixels=function(y,D,O,k,N,U,K,pe=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&K!==void 0&&(ue=ue[K]),ue){J.bindFramebuffer(A.FRAMEBUFFER,ue);try{let _e=y.textures[pe],Le=_e.format,Ee=_e.type;if(!z.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-k&&O>=0&&O<=y.height-N&&(y.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+pe),A.readPixels(D,O,k,N,ee.convert(Le),ee.convert(Ee),U))}finally{let _e=B!==null?Fe.get(B).__webglFramebuffer:null;J.bindFramebuffer(A.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(y,D,O,k,N,U,K,pe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&K!==void 0&&(ue=ue[K]),ue)if(D>=0&&D<=y.width-k&&O>=0&&O<=y.height-N){J.bindFramebuffer(A.FRAMEBUFFER,ue);let _e=y.textures[pe],Le=_e.format,Ee=_e.type;if(!z.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Je),A.bufferData(A.PIXEL_PACK_BUFFER,U.byteLength,A.STREAM_READ),y.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+pe),A.readPixels(D,O,k,N,ee.convert(Le),ee.convert(Ee),0);let Ye=B!==null?Fe.get(B).__webglFramebuffer:null;J.bindFramebuffer(A.FRAMEBUFFER,Ye);let et=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await F1(A,et,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Je),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,U),A.deleteBuffer(Je),A.deleteSync(et),U}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,O=0){let k=Math.pow(2,-O),N=Math.floor(y.image.width*k),U=Math.floor(y.image.height*k),K=D!==null?D.x:0,pe=D!==null?D.y:0;ye.setTexture2D(y,0),A.copyTexSubImage2D(A.TEXTURE_2D,O,0,0,K,pe,N,U),J.unbindTexture()};let de=A.createFramebuffer(),Ie=A.createFramebuffer();this.copyTextureToTexture=function(y,D,O=null,k=null,N=0,U=null){U===null&&(N!==0?(Wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),U=N,N=0):U=0);let K,pe,ue,_e,Le,Ee,Je,Ye,et,nt=y.isCompressedTexture?y.mipmaps[U]:y.image;if(O!==null)K=O.max.x-O.min.x,pe=O.max.y-O.min.y,ue=O.isBox3?O.max.z-O.min.z:1,_e=O.min.x,Le=O.min.y,Ee=O.isBox3?O.min.z:0;else{let ea=Math.pow(2,-N);K=Math.floor(nt.width*ea),pe=Math.floor(nt.height*ea),y.isDataArrayTexture?ue=nt.depth:y.isData3DTexture?ue=Math.floor(nt.depth*ea):ue=1,_e=0,Le=0,Ee=0}k!==null?(Je=k.x,Ye=k.y,et=k.z):(Je=0,Ye=0,et=0);let ot=ee.convert(D.format),me=ee.convert(D.type),Ze;D.isData3DTexture?(ye.setTexture3D(D,0),Ze=A.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ye.setTexture2DArray(D,0),Ze=A.TEXTURE_2D_ARRAY):(ye.setTexture2D(D,0),Ze=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,D.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,D.unpackAlignment);let je=A.getParameter(A.UNPACK_ROW_LENGTH),at=A.getParameter(A.UNPACK_IMAGE_HEIGHT),wt=A.getParameter(A.UNPACK_SKIP_PIXELS),rt=A.getParameter(A.UNPACK_SKIP_ROWS),pa=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,nt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,nt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,_e),A.pixelStorei(A.UNPACK_SKIP_ROWS,Le),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ee);let mt=y.isDataArrayTexture||y.isData3DTexture,Zt=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let ea=Fe.get(y),Et=Fe.get(D),Kt=Fe.get(ea.__renderTarget),Ka=Fe.get(Et.__renderTarget);J.bindFramebuffer(A.READ_FRAMEBUFFER,Kt.__webglFramebuffer),J.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let Da=0;Da<ue;Da++)mt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Fe.get(y).__webglTexture,N,Ee+Da),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Fe.get(D).__webglTexture,U,et+Da)),A.blitFramebuffer(_e,Le,K,pe,Je,Ye,K,pe,A.DEPTH_BUFFER_BIT,A.NEAREST);J.bindFramebuffer(A.READ_FRAMEBUFFER,null),J.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||Fe.has(y)){let ea=Fe.get(y),Et=Fe.get(D);J.bindFramebuffer(A.READ_FRAMEBUFFER,de),J.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ie);for(let Kt=0;Kt<ue;Kt++)mt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ea.__webglTexture,N,Ee+Kt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ea.__webglTexture,N),Zt?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Et.__webglTexture,U,et+Kt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Et.__webglTexture,U),N!==0?A.blitFramebuffer(_e,Le,K,pe,Je,Ye,K,pe,A.COLOR_BUFFER_BIT,A.NEAREST):Zt?A.copyTexSubImage3D(Ze,U,Je,Ye,et+Kt,_e,Le,K,pe):A.copyTexSubImage2D(Ze,U,Je,Ye,_e,Le,K,pe);J.bindFramebuffer(A.READ_FRAMEBUFFER,null),J.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Zt?y.isDataTexture||y.isData3DTexture?A.texSubImage3D(Ze,U,Je,Ye,et,K,pe,ue,ot,me,nt.data):D.isCompressedArrayTexture?A.compressedTexSubImage3D(Ze,U,Je,Ye,et,K,pe,ue,ot,nt.data):A.texSubImage3D(Ze,U,Je,Ye,et,K,pe,ue,ot,me,nt):y.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,U,Je,Ye,K,pe,ot,me,nt.data):y.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,U,Je,Ye,nt.width,nt.height,ot,nt.data):A.texSubImage2D(A.TEXTURE_2D,U,Je,Ye,K,pe,ot,me,nt);A.pixelStorei(A.UNPACK_ROW_LENGTH,je),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,at),A.pixelStorei(A.UNPACK_SKIP_PIXELS,wt),A.pixelStorei(A.UNPACK_SKIP_ROWS,rt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,pa),U===0&&D.generateMipmaps&&A.generateMipmap(Ze),J.unbindTexture()},this.initRenderTarget=function(y){Fe.get(y).__webglFramebuffer===void 0&&ye.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ye.setTextureCube(y,0):y.isData3DTexture?ye.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ye.setTexture2DArray(y,0):ye.setTexture2D(y,0),J.unbindTexture()},this.resetState=function(){w=0,R=0,B=null,J.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),a.unpackColorSpace=Ft._getUnpackColorSpace()}};var x_=Rt(Ma()),a_={portrait:[1.6,2.25],landscape:[2.25,1.6]},qR={left:.27,center:.5,right:.73},fu=.018,Ya=.007,ra=4,n_=1/.05,XR=1/960,YR=2,er=72,o_=24,QI=.36,f_=.095,ZR=.0135,Nh=.036,uu=.15,r_=1024,s_={glossy:{roughness:.42,metalness:0,clearcoat:1,clearcoatRoughness:.06,foil:0,anisotropy:0},matte:{roughness:.85,metalness:0,clearcoat:0,clearcoatRoughness:.6,foil:0,anisotropy:0},holographic:{roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.04,foil:1,anisotropy:0},metallic:{roughness:.36,metalness:.75,clearcoat:.5,clearcoatRoughness:.18,foil:0,anisotropy:.7}},Oh=[0,.07,.93,1],KR=[-.95,-.28,.28,.95],QR=9,JR=`
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;
`,jR=`
vFoilUv = uv;
vFoilX = normalize((modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
vFoilY = normalize((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
`,$R=`
uniform float foilStrength;
uniform float foilAspect;
uniform vec3 foilKey;
uniform vec3 foilFill;
uniform vec3 foilTop;
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;

float foilHash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float foilBump(float t, float center, float width) {
  float x = (t - center) / width;
  return max(0.0, 1.0 - x * x);
}

vec3 foilSpectrum(float t) {
  return vec3(
    foilBump(t, 0.82, 0.32) + 0.4 * foilBump(t, 0.02, 0.12),
    foilBump(t, 0.5, 0.26),
    foilBump(t, 0.18, 0.24)
  );
}

vec3 foilGrating(float u, float spacing) {
  vec3 color = vec3(0.0);
  for (int m = 1; m <= 2; m++) {
    float order = float(m);
    float t = (spacing * abs(u) / order - 0.38) / 0.32;
    color += foilSpectrum(t) / order;
  }
  return color;
}

vec3 foilShard(vec2 p) {
  vec2 base = floor(p);
  float best = 9.0;
  float edge = 9.0;
  vec2 id = base;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = base + vec2(float(i), float(j));
      vec2 site = cell + vec2(foilHash(cell), foilHash(cell + 7.31)) * 0.9 + 0.05;
      float d = length(site - p);
      if (d < best) {
        edge = best;
        best = d;
        id = cell;
      } else if (d < edge) {
        edge = d;
      }
    }
  }
  return vec3(foilHash(id + 3.17), foilHash(id + 11.73), edge - best);
}
`,eD=`
if (foilStrength > 0.0) {
  vec3 foilView = normalize(vViewPosition);
  vec3 foilNormal = normalize(normal);
  vec2 foilP = vec2(vFoilUv.x, vFoilUv.y * foilAspect);
  vec3 shard = foilShard(foilP * 26.0);
  vec2 ray = foilP - vec2(-1.6, 2.6 * foilAspect);
  float angle = atan(ray.y, ray.x) + (shard.x - 0.5) * 0.16;
  vec3 grating = normalize(vFoilX * cos(angle) + vFoilY * sin(angle));
  float spacing = 1.7 * (0.95 + shard.y * 0.1);
  vec3 rainbow = foilGrating(dot(foilKey + foilView, grating), spacing);
  rainbow += 0.6 * foilGrating(dot(foilTop + foilView, grating), spacing);
  rainbow *= 0.8 + 0.2 * smoothstep(0.0, 0.04, shard.z);
  rainbow = max(rainbow - 0.35 * min(rainbow.r, min(rainbow.g, rainbow.b)), 0.0);
  vec2 grid = foilP * 64.0;
  vec2 cell = floor(grid);
  vec2 jitter = vec2(foilHash(cell + 1.7), foilHash(cell + 9.2));
  float flake = smoothstep(0.32, 0.06, length(fract(grid) - jitter * 0.6 - 0.2)) * step(0.45, foilHash(cell + 4.4));
  vec3 facet = normalize(foilNormal + (vFoilX * (jitter.x - 0.5) + vFoilY * (jitter.y - 0.5)) * 0.8);
  float glint = pow(max(dot(reflect(-foilKey, facet), foilView), 0.0), 28.0);
  glint += 0.7 * pow(max(dot(reflect(-foilTop, facet), foilView), 0.0), 28.0);
  float fine = 1.0 - smoothstep(0.35, 0.9, max(fwidth(grid.x), fwidth(grid.y)));
  vec3 sparkle = flake * glint * fine * (vec3(0.7) + foilGrating(dot(foilKey + foilView, grating) + jitter.x * 0.4, spacing));
  float ink = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  float foil = foilStrength * (0.08 + 0.92 * smoothstep(0.04, 0.7, ink));
  float facing = clamp(dot(foilNormal, foilView), 0.0, 1.0);
  float tint = clamp(dot(rainbow, vec3(0.4)), 0.0, 1.0);
  outgoingLight = outgoingLight * (1.0 - foil * (0.3 + 0.32 * tint)) + (rainbow * 0.62 * (0.4 + 0.6 * facing) + sparkle * 1.6) * foil;
}
`,i_={silver:{color:"#d9dce2",roughness:.16},gold:{color:"#e4b965",roughness:.2},graphite:{color:"#4d4f55",roughness:.28}},Wr=(t,e,a)=>Math.min(a,Math.max(e,t)),cu=(t,e,a)=>t+(e-t)*a,JI=(t,e)=>{try{let a=document.createElement("canvas").getContext("2d");if(!a)return e;a.fillStyle="#000000",a.fillStyle=t;let n=a.fillStyle;if(n.startsWith("#")){let r=parseInt(n.slice(1),16);return[(r>>16&255)/255,(r>>8&255)/255,(r&255)/255]}let o=n.match(/[\d.]+/g);return!o||o.length<3?e:[Number(o[0])/255,Number(o[1])/255,Number(o[2])/255]}catch{return e}},tD=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],zh=(t,e=1)=>`rgba(${Math.round(t[0]*255)}, ${Math.round(t[1]*255)}, ${Math.round(t[2]*255)}, ${e})`,d_=t=>{let e=t>>>0;return()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}},tx=(t,e,a,n,o,r)=>{let s=Math.max(0,Math.min(r,n/2,o/2)),i=s*.4477;t.moveTo(e+s,a),t.lineTo(e+n-s,a),t.bezierCurveTo(e+n-i,a,e+n,a+i,e+n,a+s),t.lineTo(e+n,a+o-s),t.bezierCurveTo(e+n,a+o-i,e+n-i,a+o,e+n-s,a+o),t.lineTo(e+s,a+o),t.bezierCurveTo(e+i,a+o,e,a+o-i,e,a+o-s),t.lineTo(e,a+s),t.bezierCurveTo(e,a+i,e+i,a,e+s,a)},jI=(t,e)=>{if(!e)return Promise.resolve(null);let a=t.get(e);if(a)return a;let n=new Promise(o=>{let r=new Image;r.crossOrigin="anonymous",r.decoding="async",r.onload=()=>o(r),r.onerror=()=>o(null),r.src=e});return t.set(e,n),n},l_=(t,e)=>{let[a,n]=a_[t]||a_.portrait,o=cu(.03,Math.min(a,n)*.2,Wr(e,0,1)),r={width:.34,height:.07,y:n/2-.13},s=n/2-.055;return{width:a,height:n,radius:o,slot:r,ringY:s,hangY:s+f_}},aD=t=>{let{width:e,height:a,radius:n,slot:o}=t,r=new Or;tx(r,-e/2+Ya,-a/2+Ya,e-Ya*2,a-Ya*2,Math.max(n-Ya,.005));let s=new Cs;tx(s,-o.width/2-Ya,o.y-o.height/2-Ya,o.width+Ya*2,o.height+Ya*2,o.height/2+Ya),r.holes.push(s);let i=new tl(r,{depth:fu,bevelEnabled:!0,bevelThickness:Ya,bevelSize:Ya,bevelSegments:5,curveSegments:24});i.translate(0,0,-fu/2);let l=new jc(r,24),c=l.getAttribute("position"),u=l.getAttribute("uv");for(let h=0;h<c.count;h++)u.setXY(h,(c.getX(h)+e/2)/e,(c.getY(h)+a/2)/a);return u.needsUpdate=!0,{body:i,face:l}},c_=t=>{let e=new Or,a=t*1.16;tx(e,-a/2+.014,-uu/2+.014,a-.028,uu-.028,.024);let n=new tl(e,{depth:.02,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:6,curveSegments:10});return n.translate(0,0,-.01),n},nD=t=>{let e=Oh.length,a=new hn;a.setAttribute("position",new Ea(new Float32Array(t*e*3),3)),a.setAttribute("normal",new Ea(new Float32Array(t*e*3),3)),a.setAttribute("uv",new Ea(new Float32Array(t*e*2),2));let n=[];for(let o=0;o<t-1;o++)for(let r=0;r<e-1;r++){let s=o*e+r;n.push(s,s+e,s+1,s+1,s+e,s+e+1)}return a.setIndex(n),a},oD=t=>{let e=new Qi;e.background=new ut(.035,.035,.04);let a=new As(1,1),n=[],o=(i,l,c,u=0)=>{let h=new Ms({color:new ut(i,i,i),side:In});n.push(h);let d=new $t(a,h);d.position.set(...l),d.scale.set(c[0],c[1],1),d.lookAt(0,0,0),d.rotateZ(u),e.add(d)};o(2.6,[0,4.5,8],[9,4]),o(6,[-5.5,.5,7],[.9,14]),o(4,[5,-.5,8],[.6,14]),o(3.5,[0,-1,9],[24,.35],Math.PI/3),o(2.5,[1,2.5,9],[24,.2],Math.PI/3),o(1.4,[0,6,-6],[12,4]),o(.5,[0,-7,1],[16,6]),o(.9,[8,0,-2],[4,10]);let r=new hl(t),s=r.fromScene(e,.035);return r.dispose(),a.dispose(),n.forEach(i=>i.dispose()),s},$I=(t,e)=>{let a=new bs(t);return a.colorSpace=wa,a.anisotropy=e,a},rD=()=>{let e=document.createElement("canvas");e.width=128,e.height=128;let a=e.getContext("2d");if(!a)return new bs(e);let n=d_(7),o=Float32Array.from({length:16384},()=>n()),r=(l,c)=>{let u=0;for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++)u+=o[(c+h+128)%128*128+(l+d+128)%128];return u/9*1.6},s=a.createImageData(128,128);for(let l=0;l<128;l++)for(let c=0;c<128;c++){let u=r((c-1+128)%128,l)-r((c+1)%128,l),h=r(c,(l-1+128)%128)-r(c,(l+1)%128),d=Math.hypot(u,h,1),p=(l*128+c)*4;s.data[p]=(u/d*.5+.5)*255,s.data[p+1]=(h/d*.5+.5)*255,s.data[p+2]=(1/d*.5+.5)*255,s.data[p+3]=255}a.putImageData(s,0,0);let i=new bs(e);return i.wrapS=xo,i.wrapT=xo,i.repeat.set(5,7),i},sD=()=>{let a=d_(19),n=Float32Array.from({length:16384},()=>a()),o=l=>Math.sqrt(Math.max(0,1-4*l*l)),r=(l,c)=>{let u=(l%128+128)%128,h=(c%128+128)%128,d=u/128*8,p=h/128*8,x=Math.floor(d),M=Math.floor(p),I=d-x-.5,f=p-M-.5,v=(x+M)%2===0,g=o(I)*(.55+.45*Math.cos(f*Math.PI*(v?1:.6))),F=o(f)*(.55+.45*Math.cos(I*Math.PI*(v?.6:1)));return(v?Math.max(g,F*.7):Math.max(F,g*.7))+n[h*128+u]*.08},s=new Uint8Array(16384*4);for(let l=0;l<128;l++)for(let c=0;c<128;c++){let u=(r(c-1,l)-r(c+1,l))*1.6,h=(r(c,l-1)-r(c,l+1))*1.6,d=Math.hypot(u,h,1),p=(l*128+c)*4;s[p]=(u/d*.5+.5)*255,s[p+1]=(h/d*.5+.5)*255,s[p+2]=(1/d*.5+.5)*255,s[p+3]=255}let i=new Vc(s,128,128);return i.wrapS=xo,i.wrapT=xo,i.magFilter=dn,i.minFilter=Fo,i.generateMipmaps=!0,i.needsUpdate=!0,i},iD=(t,e,a,n,o)=>{let r=(o==="contain"?Math.min:Math.max)(a/e.width,n/e.height),s=e.width*r,i=e.height*r;t.drawImage(e,(a-s)/2,(n-i)/2,s,i)},u_=(t,e,a,n)=>{let o=t.getContext("2d");o&&(o.fillStyle=zh(a),o.fillRect(0,0,t.width,t.height),e&&iD(o,e,t.width,t.height,n))},lD=(t,e,a)=>{let o=e?Math.max(64,Math.round(e.width/e.height*192)):384;t.width=192,t.height=o;let r=t.getContext("2d");if(!r)return o/192;if(r.fillStyle=zh(a),r.fillRect(0,0,192,o),e)return r.save(),r.translate(192,0),r.rotate(Math.PI/2),r.drawImage(e,0,0,o,192),r.restore(),o/192;let s=tD(a)>.5?[0,0,0]:[1,1,1];r.fillStyle=zh(s,.05);for(let i=0;i<o;i+=4)r.fillRect(0,i,192,1);r.fillStyle=zh(s,.2);for(let i=0;i<o;i+=14)r.fillRect(192*.075,i,2,8),r.fillRect(192*.925-2,i,2,8);return o/192},cD=()=>{let t=()=>Array.from({length:ra+1},()=>new H);return{nodes:t(),previous:t(),velocities:t(),lengths:new Float64Array(ra),impulses:new Float64Array(ra),rest:1,anchor:new H,body:{position:new H,previous:new H,velocity:new H,quaternion:new tn,previousQuaternion:new tn,angular:new H,mass:1,inverseInertia:new H(1,1,1),hang:new H},grab:null,turn:0,twist:0,twistRaw:0,calm:0}},_t={a:new H,b:new H,c:new H,d:new H,e:new H,f:new H,g:new H,pin:new H,q:new tn,r:new tn},ax=(t,e,a)=>(_t.r.copy(t.quaternion).invert(),a.copy(e).applyQuaternion(_t.r),a.set(a.x*t.inverseInertia.x,a.y*t.inverseInertia.y,a.z*t.inverseInertia.z),a.applyQuaternion(t.quaternion)),h_=(t,e)=>{let{x:a,y:n,z:o,w:r}=t;t.x+=.5*(e.x*r+e.y*o-e.z*n),t.y+=.5*(e.y*r+e.z*a-e.x*o),t.z+=.5*(e.z*r+e.x*n-e.y*a),t.w+=.5*(-e.x*a-e.y*n-e.z*o),t.normalize()},p_=(t,e,a)=>{let n=_t.c.crossVectors(e,a);return 1/t.mass+n.dot(ax(t,n,_t.d))},m_=(t,e,a)=>{t.position.addScaledVector(a,1/t.mass),h_(t.quaternion,ax(t,_t.e.crossVectors(e,a),_t.f))},uD=(t,e,a,n)=>{let{nodes:o,body:r}=t,s=o[e],i=e===0?0:n_,l=e===ra-1,c=_t.g,u=o[e+1];l&&(c.copy(r.hang).applyQuaternion(r.quaternion),u=_t.b.copy(r.position).add(c));let h=_t.a.subVectors(u,s),d=h.length(),p=d-t.rest;if(p<=0||d<1e-9)return;let x=h.divideScalar(d),M=l?p_(r,c,x):n_,I=(d-t.lengths[e])/a,v=(n.hold*Math.tanh(n.stiffness*p/n.hold)+n.spring*p+n.bandDamping*Math.max(0,I))*a*a-t.impulses[e];if(v<=0)return;let g=Math.min(p/(i+M),v);t.impulses[e]+=g,i&&s.addScaledVector(x,g*i),l?m_(r,c,x.multiplyScalar(-g)):u.addScaledVector(x,-g*M)},fD=(t,e,a)=>{let n=_t.g.copy(e.local).applyQuaternion(t.quaternion),o=_t.a.copy(a).sub(t.position).sub(n),r=o.length();if(r<1e-9)return;let s=o.divideScalar(r),i=r/p_(t,n,s);m_(t,n,s.multiplyScalar(i))},ex=(t,e,a)=>{let{nodes:n,previous:o,velocities:r,body:s,anchor:i}=t;n[0].copy(i);for(let c=1;c<=ra;c++)n[c].copy(n[c-1]),a?n[c].x+=t.rest:n[c].y-=t.rest;s.quaternion.identity(),a&&s.quaternion.setFromAxisAngle(new H(0,0,1),Math.PI/2),s.hang.set(0,e.hangY,0);let l=_t.a.copy(s.hang).applyQuaternion(s.quaternion);s.position.copy(n[ra]).sub(l),s.previous.copy(s.position),s.previousQuaternion.copy(s.quaternion),s.velocity.set(0,0,0),s.angular.set(0,0,0);for(let c=0;c<=ra;c++)o[c].copy(n[c]),r[c].set(0,0,0);t.lengths.fill(t.rest),t.turn=0,t.twist=0,t.twistRaw=0,t.calm=0},dD=(t,e,a)=>{t.rest=a/ra;let{width:n,height:o}=e,r=t.body,s=fu+Ya*2;r.mass=1,r.inverseInertia.set(12/(o*o+s*s),12/(n*n+s*s),12/(n*n+o*o)),r.hang.set(0,e.hangY,0)},hD=(t,e,a,n)=>{let o=Math.max(1,Math.ceil(e/XR-1e-6)),r=e/o,{nodes:s,previous:i,velocities:l,body:c}=t,u=a.breeze*(Math.sin(n*.53)*.7+Math.sin(n*1.31+1.7)*.3)*3,h=a.breeze*Math.sin(n*.37+.6)*2,d=t.grab,p=_t.pin,x=Math.exp(-a.nodeDrag*r),M=Math.exp(-a.linearDrag*r),I=Math.exp(-a.angularDrag*r);for(let v=0;v<o;v++){for(let _=1;_<ra;_++){let E=l[_];E.y-=a.gravity*r,E.x+=u*r,E.z+=h*r,i[_].copy(s[_]),s[_].addScaledVector(E,r)}c.previous.copy(c.position),c.previousQuaternion.copy(c.quaternion);let g=c.quaternion;if(d){let _=_t.q.copy(d.rotation).multiply(_t.r.copy(g).invert());_.w<0&&_.set(-_.x,-_.y,-_.z,-_.w);let E=_t.a.set(_.x,_.y,_.z).multiplyScalar(2*a.grip);E.addScaledVector(c.angular,-a.gripDamping),c.angular.addScaledVector(ax(c,E,_t.b),r)}let F=_t.a.set(0,1,0).applyQuaternion(g),C=_t.b.set(-F.x*F.z,-F.y*F.z,1-F.z*F.z);if(C.lengthSq()>.001){let _=_t.d.set(0,0,1).applyQuaternion(g),E=Math.atan2(_t.e.crossVectors(C,_).dot(F),C.dot(_)),X=E-t.twistRaw;X>Math.PI?X-=Math.PI*2:X<-Math.PI&&(X+=Math.PI*2),t.twist+=X,t.twistRaw=E}if(!d){let _=c.angular.dot(F);c.angular.addScaledVector(F,(a.twist*(t.turn-t.twist)-a.twistDamping*_)*r)}c.velocity.y-=a.gravity*r,c.velocity.x+=u*.35*r,c.velocity.z+=h*.35*r,c.position.addScaledVector(c.velocity,r),h_(c.quaternion,_t.f.copy(c.angular).multiplyScalar(r)),t.impulses.fill(0),d&&p.lerpVectors(d.from,d.target,(v+1)/o);for(let _=0;_<YR;_++){for(let E=0;E<ra;E++)uD(t,E,r,a);d&&fD(c,d,p)}for(let _=1;_<ra;_++){let E=l[_].subVectors(s[_],i[_]).divideScalar(r).multiplyScalar(x);E.multiplyScalar(1/(1+a.nodeAir*E.length()*r))}c.velocity.subVectors(c.position,c.previous).divideScalar(r);let w=_t.q.copy(c.previousQuaternion).invert().premultiply(c.quaternion);c.angular.set(w.x,w.y,w.z).multiplyScalar(2/r*(w.w<0?-1:1));let R=_t.a.set(0,0,1).applyQuaternion(c.quaternion),B=c.velocity.dot(R),m=_t.b.copy(c.velocity).addScaledVector(R,-B);m.multiplyScalar(1/(1+a.air*m.length()*r)),c.velocity.copy(m).addScaledVector(R,B/(1+a.broadside*Math.abs(B)*r)).multiplyScalar(M),c.angular.multiplyScalar(I/(1+a.spinAir*c.angular.length()*r)),c.velocity.lengthSq()>3600&&c.velocity.setLength(60),c.angular.lengthSq()>1600&&c.angular.setLength(40),s[ra].copy(c.hang).applyQuaternion(c.quaternion).add(c.position);for(let _=0;_<ra;_++)t.lengths[_]=s[_].distanceTo(s[_+1])}d&&d.from.copy(d.target);let f=c.velocity.lengthSq()+c.angular.lengthSq()*.3;for(let v=1;v<ra;v++)f+=l[v].lengthSq()*.05;t.calm=f<2e-4?t.calm+e:0},pD=({frontImage:t,backImage:e,imageFit:a="cover",cardColor:n="#ffffff",orientation:o="portrait",finish:r="glossy",cornerRadius:s=.3,size:i=.6,anchor:l="center",strapLength:c=.5,strapImage:u,strapColor:h="#111111",strapWidth:d=.65,metal:p="silver",gravity:x=1,damping:M=.5,elasticity:I=.5,breeze:f=.5,interactive:v=!0,intro:g=!0,className:F="",style:C})=>{let w=(0,ks.useRef)(null),R=(0,ks.useRef)(null),B=(0,ks.useRef)(null);return R.current={frontImage:t,backImage:e,imageFit:a==="contain"?"contain":"cover",cardColor:n,orientation:o==="landscape"?"landscape":"portrait",finish:r,cornerRadius:s,size:i,anchor:l,strapLength:c,strapImage:u,strapColor:h,strapWidth:d,metal:p,gravity:x,damping:M,elasticity:I,breeze:f,interactive:v,intro:g},(0,ks.useEffect)(()=>{B.current?.()}),(0,ks.useEffect)(()=>{let m=w.current;if(!m)return;let _;try{_=new Uh({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}_.setClearColor(0,0),_.outputColorSpace=wa,_.toneMapping=Kd,_.toneMappingExposure=1;let E=_.domElement;E.className="lanyard-canvas",E.setAttribute("aria-hidden","true"),m.appendChild(E);let X=Math.min(8,_.capabilities.getMaxAnisotropy()),Z=new Qi,oe=oD(_);Z.environment=oe.texture;let $=new Na(o_,1,.1,200),W=new ol(16777215,1.6);W.position.set(-2.5,4,6);let fe=new ol(16777215,.35);fe.position.set(3,-1,4),Z.add(W,fe);let b=new Map,Se={front:null,back:null,strap:null},Te=document.createElement("canvas"),De=document.createElement("canvas"),Ne=document.createElement("canvas"),Xe=$I(Te,X),Oe=$I(De,X),G=$I(Ne,X);G.wrapS=po,G.wrapT=xo;let ce=rD(),se=sD(),Ue={foilStrength:{value:0},foilAspect:{value:1.4},foilKey:{value:new H},foilFill:{value:new H},foilTop:{value:new H}},Pe=U=>{Object.assign(U.uniforms,Ue),U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
${JR}`).replace("#include <project_vertex>",`#include <project_vertex>
${jR}`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
${$R}`).replace("#include <opaque_fragment>",`${eD}
#include <opaque_fragment>`)},ze=new zr({map:Xe,normalMap:ce,normalScale:new Ge(.06,.06)}),be=new zr({map:Oe,normalMap:ce,normalScale:new Ge(.06,.06)});ze.onBeforeCompile=Pe,be.onBeforeCompile=Pe;let ge=new zr,A=new nl({metalness:1}),re=new zr({map:G,normalMap:se,normalScale:new Ge(.7,.7),roughness:.68,sheen:1,sheenRoughness:.42,sheenColor:new ut(.32,.32,.34),side:In}),Q=new mo,z=new $t(void 0,ge),J=new $t(void 0,ze),ie=new $t(void 0,be),Fe=new $t(new al(f_,ZR,18,72),A);Fe.rotation.y=Math.PI/2-.7,Q.add(z,J,ie,Fe),Z.add(Q);let ye=nD(er),We=new $t(ye,re);We.frustumCulled=!1,Z.add(We);let we=new mo,T=new $t(c_(QI),A);T.position.y=Nh+uu/2-.004;let S=new $t(new al(Nh,.0105,14,40),A);we.add(T,S),Z.add(we);let P=cD(),q=[],ae=new H,ne=new H,ke=new $i(q,!1,"centripetal"),j={width:1,height:1},Re=l_("portrait",.3),Ve={},Me=QI,V=2,le=0,ee=performance.now(),Y=0,Ae=!0,L=!0,he=!1,ve=!1,Be=null,xe=0,te=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,He=()=>{let U=R.current,K=JI(U.cardColor,[1,1,1]),pe=r_,ue=Math.round(r_*Re.height/Re.width);(Te.width!==pe||Te.height!==ue)&&(Te.width=pe,Te.height=ue,De.width=pe,De.height=ue,Xe.dispose(),Oe.dispose()),u_(Te,Se.front,K,U.imageFit),u_(De,Se.back||Se.front,K,U.imageFit),Xe.needsUpdate=!0,Oe.needsUpdate=!0,it()},Ke=()=>{let U=R.current;V=lD(Ne,Se.strap,JI(U.strapColor,[.07,.07,.07])),se.repeat.set(2,2*V),G.dispose(),G.needsUpdate=!0,it()},tt=()=>{let U=R.current,K=j.width/j.height,pe=Re.height/Wr(U.size,.15,.9),ue=Re.width/.72;pe*K<ue&&(pe=ue/K);let _e=pe*K;$.aspect=K,$.position.set(0,0,pe/2/Math.tan(o_*Math.PI/360)),$.lookAt(0,0,0),$.updateProjectionMatrix(),$.updateMatrixWorld(),Ue.foilKey.value.set(-2.5,4,6).normalize().transformDirection($.matrixWorldInverse),Ue.foilFill.value.set(3,-1,4).normalize().transformDirection($.matrixWorldInverse),Ue.foilTop.value.set(.5,4.5,8).normalize().transformDirection($.matrixWorldInverse);let Le=((qR[U.anchor]??.5)-.5)*_e,Ee=pe/2+.2,Ye=pe/2-pe*cu(.12,.42,Wr(U.strapLength,0,1))+(Re.hangY-Re.height/2);P.anchor.set(Le,Ee,0),dD(P,Re,Ee-Ye),P.nodes[0].copy(P.anchor),P.previous[0].copy(P.anchor)},st=()=>{let U=R.current,K=`${U.orientation}|${U.cornerRadius}`;if(K!==Ve.layoutKey){Re=l_(U.orientation,U.cornerRadius);let Ye=aD(Re);z.geometry.dispose(),J.geometry.dispose(),ie.geometry.dispose(),z.geometry=Ye.body,J.geometry=Ye.face,ie.geometry=Ye.face.clone(),J.position.z=fu/2+Ya+6e-4,ie.rotation.y=Math.PI,ie.position.z=-(fu/2+Ya+6e-4),Fe.position.set(0,Re.ringY,0),Ve.framingKey=""}let pe=`${K}|${U.size}|${U.anchor}|${U.strapLength}|${j.width}|${j.height}`;pe!==Ve.framingKey&&(tt(),he?K!==Ve.layoutKey&&ex(P,Re,!1):(ex(P,Re,U.intro&&!te),he=!0));let ue=`${U.frontImage}|${U.backImage}|${U.strapImage}`;if(ue!==Ve.imageKey){let Ye=++xe;Promise.all([jI(b,U.frontImage),jI(b,U.backImage),jI(b,U.strapImage)]).then(([et,nt,ot])=>{!L||Ye!==xe||(Se.front=et,Se.back=nt,Se.strap=ot,He(),Ke())})}let _e=`${K}|${U.cardColor}|${U.imageFit}`;_e!==Ve.faceKey&&He(),U.strapColor!==Ve.strapColor&&Ke();let Le=s_[U.finish]||s_.glossy,Ee=JI(U.cardColor,[1,1,1]);[ze,be].forEach(Ye=>{Ye.roughness=Le.roughness,Ye.metalness=Le.metalness,Ye.clearcoat=Le.clearcoat,Ye.clearcoatRoughness=Le.clearcoatRoughness,Ye.anisotropy=Le.anisotropy}),Ue.foilStrength.value=Le.foil,Ue.foilAspect.value=Re.height/Re.width,ge.color.setRGB(Ee[0]*.92,Ee[1]*.92,Ee[2]*.92,wa),ge.roughness=Math.min(Le.roughness,.35),ge.metalness=Le.metalness,ge.clearcoat=1,ge.clearcoatRoughness=.08;let Je=i_[U.metal]||i_.silver;A.color.set(Je.color),A.roughness=Je.roughness,Me=QI*Wr(U.strapWidth,.4,2),Me!==Ve.strapScale&&(T.geometry.dispose(),T.geometry=c_(Me)),E.style.touchAction=U.interactive?"pan-y":"auto",Ve={layoutKey:K,framingKey:pe,imageKey:ue,faceKey:_e,strapColor:U.strapColor,strapScale:Me},it()},Ot=Array.from({length:er},()=>new H),Yt=Array.from({length:er},()=>new H),gn=KR.map(U=>[Math.cos(U),Math.sin(U)]),Ht={tangent:new H,toCamera:new H,basis:new Nt,up:new H,across:new H,facing:new H,end:new H},kn=()=>{let U=P.nodes[ra],K=Nh+uu+.05,pe=ra-1;for(;pe>0&&P.nodes[pe].distanceTo(U)<K*1.1;)pe--;let ue=Ht.up.subVectors(P.nodes[pe],U);ue.lengthSq()<1e-8&&ue.set(0,1,0).applyQuaternion(P.body.quaternion),ue.normalize(),ae.copy(U).addScaledVector(ue,K),ne.copy(U).addScaledVector(ue,Nh+uu*.35),q.length=0;for(let rt=0;rt<=pe;rt++)q.push(P.nodes[rt]);q.push(ae,ne),ke.updateArcLengths();for(let rt=0;rt<er;rt++)ke.getPointAt(rt/(er-1),Ot[rt]);let _e=ke.getLength(),Le=1-ae.distanceTo(ne)/Math.max(_e,.001),Ee=ye.getAttribute("position"),Je=ye.getAttribute("normal"),Ye=ye.getAttribute("uv"),et=Oh.length,nt=P.rest*ra,ot=nt/(Me*V),me=Me/Math.pow(Math.max(1,_e/Math.max(nt,.001)),.35),{tangent:Ze,toCamera:je,across:at,facing:wt}=Ht;for(let rt=0;rt<er;rt++){Ze.subVectors(Ot[Math.min(er-1,rt+1)],Ot[Math.max(0,rt-1)]),Ze.lengthSq()<1e-12&&Ze.set(0,-1,0),Ze.normalize(),je.subVectors($.position,Ot[rt]).normalize();let pa=Yt[rt].crossVectors(je,Ze);pa.lengthSq()<1e-10&&pa.copy(rt>0?Yt[rt-1]:_t.a.set(1,0,0)),pa.normalize(),rt>0&&pa.dot(Yt[rt-1])<0&&pa.negate();let mt=-P.twist*Math.pow(Math.min(1,rt/(er-1)/Le),1.3);wt.crossVectors(Ze,pa),at.copy(pa).multiplyScalar(Math.cos(mt)).addScaledVector(wt,Math.sin(mt)),wt.crossVectors(Ze,at);let Zt=Ot[rt],ea=(1-rt/(er-1))*ot;for(let Et=0;Et<et;Et++){let Kt=rt*et+Et,Ka=(Oh[Et]-.5)*me,[Da,Gh]=gn[Et];Ee.setXYZ(Kt,Zt.x+at.x*Ka,Zt.y+at.y*Ka,Zt.z+at.z*Ka),Je.setXYZ(Kt,wt.x*Da+at.x*Gh,wt.y*Da+at.y*Gh,wt.z*Da+at.z*Gh),Ye.setXY(Kt,Oh[Et],ea)}}Ht.end.copy(at),Ee.needsUpdate=!0,Je.needsUpdate=!0,Ye.needsUpdate=!0,at.copy(Ht.end).addScaledVector(ue,-Ht.end.dot(ue)).normalize(),wt.crossVectors(at,ue).normalize(),Ht.basis.makeBasis(at,ue,wt),we.quaternion.setFromRotationMatrix(Ht.basis),we.position.copy(U)},sa=()=>{Q.position.copy(P.body.position),Q.quaternion.copy(P.body.quaternion),kn(),_.render(Z,$)},Qe=()=>{let U=R.current,K=40*Wr(U.gravity,0,3),pe=Math.max(K,20),ue=Wr(U.elasticity,0,1),_e=Wr(U.damping,0,1);return{gravity:K,hold:pe*cu(2.2,5.5,ue),stiffness:pe*10*ra,spring:pe*cu(.1,.4,ue)*ra,bandDamping:pe*cu(.3,.08,ue)*ra,linearDrag:.25*Math.pow(16,_e),angularDrag:.5*Math.pow(12,_e),air:.15,broadside:.5,spinAir:.03,nodeDrag:2,nodeAir:.2,twist:30,twistDamping:3,grip:40,gripDamping:6,breeze:te?0:Wr(U.breeze,0,1)}},$e=U=>{if(le=0,!L)return;let K=Math.min(1/30,Math.max(1/240,(U-ee)/1e3));ee=U,Y+=K;let pe=Qe();hD(P,K,pe,Y);let ue=P.body;Number.isFinite(ue.position.x+ue.position.y+ue.position.z+ue.quaternion.w)||(P.grab=null,ex(P,Re,!1)),sa();let _e=P.calm>1.2&&!P.grab&&pe.breeze===0;Ae&&!_e&&(le=requestAnimationFrame($e))},it=()=>{le||!Ae||!L||(P.calm=0,ee=performance.now(),le=requestAnimationFrame($e))},Ct=new tu,Ra=new Ge,Za=U=>{let K=E.getBoundingClientRect();Ra.set((U.clientX-K.left)/K.width*2-1,-((U.clientY-K.top)/K.height)*2+1),Ct.setFromCamera(Ra,$)},Nn=()=>(Q.updateMatrixWorld(),Ct.intersectObjects([z,J,ie],!1)[0]||null),$n=U=>{E.style.cursor!==U&&(E.style.cursor=U)},_o=U=>{let K=P.body,pe=_t.a.set(0,1,0).applyQuaternion(K.quaternion),ue=P.turn>0?-1:1;if(P.turn===0){let _e=_t.c.subVectors(U,$.position).normalize();ue=_t.b.subVectors(U,K.position).cross(_e).dot(pe)<0?-1:1}P.turn=P.turn===0?Math.PI*ue:0,K.angular.addScaledVector(pe,QR*ue)},On=U=>{if(!R.current.interactive||U.button>0)return;Za(U);let K=Nn();K&&(P.grab={local:K.point.clone().sub(P.body.position).applyQuaternion(P.body.quaternion.clone().invert()),rotation:P.body.quaternion.clone(),reach:K.distance,from:K.point.clone(),target:K.point.clone()},Be={x:U.clientX,y:U.clientY,time:performance.now(),point:K.point.clone()},E.setPointerCapture?.(U.pointerId),$n("grabbing"),U.preventDefault(),it())},de=U=>{if(R.current.interactive){if(Za(U),P.grab){Be&&Math.hypot(U.clientX-Be.x,U.clientY-Be.y)>6&&(Be=null),Ct.ray.at(P.grab.reach,P.grab.target),it();return}U.pointerType!=="touch"&&(ve=!!Nn(),$n(ve?"grab":""))}},Ie=U=>{P.grab&&(P.grab=null,Be&&U.type==="pointerup"&&performance.now()-Be.time<450&&_o(Be.point),Be=null,E.releasePointerCapture?.(U.pointerId),$n(ve&&U.pointerType!=="touch"?"grab":""),it())},y=U=>{!R.current.interactive||U.touches.length!==1||(Za(U.touches[0]),Nn()&&U.preventDefault())};E.addEventListener("pointerdown",On),E.addEventListener("pointermove",de),E.addEventListener("pointerup",Ie),E.addEventListener("pointercancel",Ie),E.addEventListener("lostpointercapture",Ie),E.addEventListener("touchstart",y,{passive:!1});let D=()=>{j.width=Math.max(1,m.clientWidth),j.height=Math.max(1,m.clientHeight),_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.setSize(j.width,j.height,!1),st(),sa()},O=new ResizeObserver(D);O.observe(m);let k=new IntersectionObserver(([U])=>{Ae=U.isIntersecting,Ae&&it()});k.observe(m);let N=()=>{document.hidden||it()};return document.addEventListener("visibilitychange",N),B.current=st,D(),()=>{L=!1,cancelAnimationFrame(le),B.current=null,O.disconnect(),k.disconnect(),document.removeEventListener("visibilitychange",N),E.removeEventListener("pointerdown",On),E.removeEventListener("pointermove",de),E.removeEventListener("pointerup",Ie),E.removeEventListener("pointercancel",Ie),E.removeEventListener("lostpointercapture",Ie),E.removeEventListener("touchstart",y),[z,J,ie,Fe,T,S,We].forEach(U=>U.geometry?.dispose()),[ze,be,ge,A,re].forEach(U=>U.dispose()),[Xe,Oe,G,ce,se].forEach(U=>U.dispose()),oe.dispose(),_.dispose(),E.parentNode&&E.parentNode.removeChild(E)}},[]),(0,x_.jsx)("div",{ref:w,className:`lanyard ${F}`.trim(),style:C})},I_=pD;var _a=Rt(vn());var Sa=Rt(Ma()),mD=250,Hh=10,ID=t=>t,g_=t=>1-Math.pow(1-t,3);function nx({children:t="Hold to delete",doneLabel:e="Deleted",icon:a=null,doneIcon:n=null,backgroundColor:o="#27272a",fillColor:r="#5227FF",textColor:s="#f5f5f5",fillTextColor:i="#ffffff",size:l="md",radius:c=14,fillDirection:u="right",holdTime:h=2e3,releaseTime:d=200,pressScale:p=.97,wave:x=!0,waveAmplitude:M=6,glow:I=!0,resetAfter:f=1200,disabled:v=!1,onHold:g,onTap:F,className:C=""}){let[w,R]=(0,_a.useState)("idle"),[B,m]=(0,_a.useState)(null),_=(0,_a.useRef)("idle"),E=(0,_a.useRef)(null),X=(0,_a.useRef)(null),Z=(0,_a.useRef)({pointerId:null,start:0,rect:null}),oe=(0,_a.useRef)({complete:0,reset:0}),$=(0,_a.useId)(),W=(ge,A=null)=>{_.current=ge,E.current=A,R(ge),m(A)},fe=()=>{clearTimeout(oe.current.complete),clearTimeout(oe.current.reset)},b=(0,_a.useRef)({raf:0,p:0,from:0,to:0,start:0}),Se=(ge,A,re)=>{let Q=b.current;cancelAnimationFrame(Q.raf),Q.from=Q.p,Q.to=ge,Q.start=performance.now();let z=J=>{let ie=A>0?Math.min(1,(J-Q.start)/A):1;if(Q.p=Q.from+(Q.to-Q.from)*re(ie),X.current?.style.setProperty("--hb-p",Q.p.toFixed(4)),ie<1){Q.raf=requestAnimationFrame(z);return}Q.raf=0,Q.to===1&&Te()};Q.raf=requestAnimationFrame(z)},Te=()=>{_.current==="holding"&&(performance.now()-Z.current.start<h-50||(fe(),W("done",E.current),g?.(),f>0&&(oe.current.reset=setTimeout(()=>{W("idle"),Se(0,d,g_)},f))))},De=ge=>{if(v||_.current!=="idle")return!1;let A=X.current;return A?(Z.current.start=performance.now(),Z.current.rect=A.getBoundingClientRect(),W("holding",ge),Se(1,h,ID),oe.current.complete=setTimeout(Te,h+100),!0):!1},Ne=({drifted:ge=!1}={})=>{if(_.current!=="holding")return;fe();let A=performance.now()-Z.current.start;W("idle"),Se(0,d,g_),!ge&&A<mD&&F?.()},Xe=(0,_a.useRef)(Ne);Xe.current=Ne;let Oe=ge=>{if(!(ge.button!==0||!ge.isPrimary||Z.current.pointerId!==null)&&De("pointer")){Z.current.pointerId=ge.pointerId;try{ge.currentTarget.setPointerCapture(ge.pointerId)}catch{}}},G=(ge,A)=>{if(ge.pointerId===Z.current.pointerId){Z.current.pointerId=null;try{ge.currentTarget.hasPointerCapture(ge.pointerId)&&ge.currentTarget.releasePointerCapture(ge.pointerId)}catch{}Ne(A)}},ce=ge=>{if(ge.pointerId!==Z.current.pointerId)return;let A=Z.current.rect;if(!A)return;(ge.clientX<A.left-Hh||ge.clientX>A.right+Hh||ge.clientY<A.top-Hh||ge.clientY>A.bottom+Hh)&&G(ge,{drifted:!0})},se=ge=>{ge.pointerType!=="touch"&&G(ge,{drifted:!0})},Ue=ge=>{if(ge.key==="Escape"){E.current==="key"&&Ne({drifted:!0});return}(ge.key===" "||ge.key==="Enter")&&(ge.preventDefault(),ge.repeat||De("key"))},Pe=ge=>{(ge.key===" "||ge.key==="Enter")&&(ge.preventDefault(),E.current==="key"&&Ne())};(0,_a.useLayoutEffect)(()=>{let ge=X.current;if(!ge)return;let A=()=>{ge.style.setProperty("--hb-w",`${ge.offsetWidth}px`),ge.style.setProperty("--hb-h",`${ge.offsetHeight}px`)};A();let re=new ResizeObserver(A);return re.observe(ge),()=>re.disconnect()},[]),(0,_a.useEffect)(()=>{if(w!=="holding")return;let ge=()=>Xe.current({drifted:!0}),A=()=>{document.hidden&&ge()};return window.addEventListener("blur",ge),document.addEventListener("visibilitychange",A),()=>{window.removeEventListener("blur",ge),document.removeEventListener("visibilitychange",A)}},[w]),(0,_a.useEffect)(()=>{let ge=oe.current,A=b.current;return()=>{clearTimeout(ge.complete),clearTimeout(ge.reset),cancelAnimationFrame(A.raf)}},[]);let ze=u==="up"?"up":"right",be=(0,Sa.jsxs)(Sa.Fragment,{children:[(0,Sa.jsxs)("span",{className:"hold-button__idle","aria-hidden":w==="done",children:[a?(0,Sa.jsx)("span",{className:"hold-button__icon",children:a}):null,t]}),(0,Sa.jsxs)("span",{className:"hold-button__done","aria-hidden":w!=="done",children:[n?(0,Sa.jsx)("span",{className:"hold-button__icon",children:n}):null,e]})]});return(0,Sa.jsxs)("button",{ref:X,type:"button",disabled:v,className:`hold-button hold-button--${l}${C?` ${C}`:""}`,"data-phase":w,"data-input":B??void 0,"data-direction":ze,"data-glow":I?"true":void 0,"aria-describedby":$,style:{"--hb-radius":`${c}px`,"--hb-bg":o,"--hb-fill":r,"--hb-text":s,"--hb-fill-text":i,"--hb-hold":`${h}ms`,"--hb-cycles":h/1100,"--hb-release":`${d}ms`,"--hb-press":p,"--hb-wave":`${x?M:0}px`},onPointerDown:Oe,onPointerMove:ce,onPointerUp:ge=>G(ge),onPointerCancel:ge=>G(ge,{drifted:!0}),onLostPointerCapture:ge=>G(ge,{drifted:!0}),onPointerLeave:se,onKeyDown:Ue,onKeyUp:Pe,onContextMenu:ge=>ge.preventDefault(),children:[(0,Sa.jsx)("span",{className:"hold-button__pulse","aria-hidden":"true"}),(0,Sa.jsx)("span",{className:"hold-button__label",children:be}),(0,Sa.jsxs)("span",{className:"hold-button__clip","aria-hidden":"true",children:[(0,Sa.jsx)("span",{className:"hold-button__fill",children:(0,Sa.jsx)("span",{className:"hold-button__label hold-button__label--fill",children:be})}),(0,Sa.jsx)("span",{className:"hold-button__crest","aria-hidden":"true",children:(0,Sa.jsx)("span",{className:"hold-button__label hold-button__label--fill",children:be})})]}),(0,Sa.jsxs)("span",{id:$,className:"hold-button__sr",children:["Press and hold for ",Math.round(h/100)/10," seconds to confirm"]})]})}var ft=Rt(Ma()),xn=matchMedia("(prefers-reduced-motion: reduce)"),Un=(t,e=document)=>e.querySelector(t),pu=t=>(0,y_.createRoot)(t),sx=()=>getComputedStyle(document.body).getPropertyValue("--rgb-accent").trim()&&document.body.classList.contains("rgb-mode")?getComputedStyle(document.body).getPropertyValue("--rgb-accent").trim():getComputedStyle(document.body).getPropertyValue("--accent").trim()||"#00a878",qr=(t,e)=>{let a=document.createElement("div");return a.className=e,t.append(a),a};function xD({el:t,text:e}){let[a,n]=(0,ha.useState)(()=>getComputedStyle(t)),[o,r]=(0,ha.useState)(sx),[s,i]=(0,ha.useState)(parseFloat(getComputedStyle(t).fontSize));return(0,ha.useEffect)(()=>{let l=setInterval(()=>{let c=getComputedStyle(t);r(sx()),i(parseFloat(c.fontSize)),n(u=>u.fontFamily===c.fontFamily&&u.fontWeight===c.fontWeight?u:c)},180);return()=>clearInterval(l)},[t]),(0,ft.jsx)(iS,{text:e,fontFamily:a.fontFamily,fontWeight:a.fontWeight,fontSize:s,color:o,accentColor:o,align:"left",draggable:!xn.matches,labels:!xn.matches,guides:!1,reach:160,intro:"none"})}var du=new Map;function S_(){for(let t of document.querySelectorAll(".hero h1,.hero .cyrillic,.section-head h2,.kx-v2-preview")){let e=t.dataset.kxEffect==="tech"&&!xn.matches,a=du.get(t);if(e&&!a){let n=t.innerText.trim().replace(/\s+/g," ");if(!n)continue;let o=qr(t,"kx-tech-host");o.setAttribute("aria-hidden","true");let r=pu(o);r.render((0,ft.jsx)(xD,{el:t,text:n})),du.set(t,{rt:r,host:o}),requestAnimationFrame(()=>{o.isConnected&&o.querySelector("canvas")?.getContext("2d")&&t.classList.add("kx-tech-mounted")})}else!e&&a?(a.rt.unmount(),a.host.remove(),t.classList.remove("kx-tech-mounted"),du.delete(t)):e&&a&&a.host.querySelector("canvas")&&t.classList.add("kx-tech-mounted")}for(let[t,e]of du)t.isConnected||(e.rt.unmount(),du.delete(t))}setInterval(S_,240);S_();async function gD(){let t=document.createElement("canvas");t.width=800,t.height=1125;let e=t.getContext("2d"),a=e.createLinearGradient(0,0,800,1125);a.addColorStop(0,"#123c30"),a.addColorStop(1,"#36765a"),e.fillStyle=a,e.fillRect(0,0,800,1125);let n=new Image;n.src=window.KX_HD_CHARACTER||"assets/card-art-preview.svg";try{await n.decode(),e.save(),e.beginPath(),e.roundRect(64,135,672,672,32),e.clip(),e.drawImage(n,64,135,672,672),e.restore()}catch{}return e.fillStyle="#e8fff1",e.font="bold 25px system-ui",e.fillText("KSYUSHA / DIGITAL ID",64,99),e.font="bold 84px system-ui",e.fillText("\u041A\u0441\u044E\u0448\u0430",64,920),e.font="28px system-ui",e.fillText("DEVELOPER \xB7 DIGITAL CREATOR",64,981),e.font="25px system-ui",e.fillText("guns.lol/life999",64,1040),t.toDataURL("image/png")}function vD({front:t}){let[e,a]=(0,ha.useState)("lanyard"),[n,o]=(0,ha.useState)("bursts"),[r,s]=(0,ha.useState)(!1),[i,l]=(0,ha.useState)("holographic"),[c,u]=(0,ha.useState)(1),[h,d]=(0,ha.useState)(.6),[p,x]=(0,ha.useState)(.5),[M,I]=(0,ha.useState)(.5);return(0,ft.jsxs)(ft.Fragment,{children:[(0,ft.jsxs)("div",{className:"kx3-controls",children:[(0,ft.jsxs)("label",{children:["Card style ",(0,ft.jsxs)("select",{value:e,onChange:f=>{a(f.target.value),s(!1)},children:[(0,ft.jsx)("option",{children:"lanyard"}),(0,ft.jsx)("option",{children:"holographic"}),(0,ft.jsx)("option",{children:"reflective"})]})]}),(0,ft.jsxs)("label",{children:["Foil ",(0,ft.jsx)("select",{value:n,onChange:f=>o(f.target.value),children:["bursts","stars","shards","cosmos","rainbow","swirl","glitter","gold"].map(f=>(0,ft.jsx)("option",{children:f},f))})]}),(0,ft.jsxs)("label",{children:["Finish ",(0,ft.jsx)("select",{value:i,onChange:f=>l(f.target.value),children:["holographic","glossy","matte","metallic"].map(f=>(0,ft.jsx)("option",{children:f},f))})]}),(0,ft.jsxs)("label",{children:["Gravity ",(0,ft.jsx)("input",{type:"range",min:".2",max:"2",step:".1",value:c,onChange:f=>u(+f.target.value)})]}),(0,ft.jsxs)("label",{children:["Swing ",(0,ft.jsx)("input",{type:"range",min:"0",max:"1",step:".05",value:h,onChange:f=>d(+f.target.value)})]}),(0,ft.jsxs)("label",{children:["Strap length ",(0,ft.jsx)("input",{type:"range",min:".2",max:".85",step:".05",value:p,onChange:f=>x(+f.target.value)})]}),(0,ft.jsxs)("label",{children:["Damping ",(0,ft.jsx)("input",{type:"range",min:"0",max:"1",step:".05",value:M,onChange:f=>I(+f.target.value)})]})]}),(0,ft.jsx)("button",{type:"button","aria-pressed":r,onClick:()=>s(f=>!f),children:r?"Show front":"Flip card \u2014 show back"}),(0,ft.jsx)("div",{className:"kx3-stage",children:e==="holographic"?(0,ft.jsx)(Jh,{image:r?"assets/profile-qr.svg":t,backImage:r?t:"assets/profile-qr.svg",preset:n,idle:!xn.matches,width:280}):e==="reflective"?(0,ft.jsx)(Vx,{name:"Ksyusha",role:"Digital creator",idLabel:"Profile",idValue:"guns.lol/life999",intro:!xn.matches,enableTilt:!xn.matches,width:280,children:r?(0,ft.jsx)("img",{src:"assets/profile-qr.svg",alt:"Profile QR code",style:{width:"70%",margin:"auto"}}):null}):(0,ft.jsx)(I_,{frontImage:r?"assets/profile-qr.svg":t,backImage:r?t:"assets/profile-qr.svg",finish:i,cardColor:"#195b43",strapColor:"#2f9c72",gravity:c,breeze:xn.matches?0:h,damping:M,strapLength:p,interactive:!xn.matches,intro:!xn.matches})}),(0,ft.jsx)("p",{children:"Use Flip card to switch faces, or tap the holographic card. Drag the lanyard to swing it."})]})}var Vh=Un(".kx-card-dialog");if(Vh){let t=qr(Vh,"kx3-menu"),e=document.createElement("button");e.type="button",e.textContent="Open 3D physics lanyard",t.append(e);let a=qr(t,"kx3-host");a.hidden=!0;let n=null,o=0,r=()=>{o++,n?.unmount(),n=null,a.hidden=!0,e.textContent="Open 3D physics lanyard"};e.onclick=async()=>{if(!a.hidden){r();return}let s=++o;a.hidden=!1,e.textContent="Close 3D physics lanyard",a.textContent="Loading 3D card\u2026";let i=await gD();s!==o||!Vh.open||(a.textContent="",n=pu(a),n.render((0,ft.jsx)(vD,{front:i})))},Vh.addEventListener("close",r)}var ox=Un('.kx-page[aria-label="Performance & reset"]');if(ox){let t=Un("[data-reset]",ox);if(t){let e=qr(ox,"kx3-hold");pu(e).render((0,ft.jsx)(nx,{holdTime:2e3,fillColor:"#00a878",backgroundColor:"#174735",doneLabel:"Reset complete",onHold:()=>t.click(),children:"Hold 2 seconds to reset appearance"}))}}var v_=Un('.kx-page[aria-label="Appearance"]');if(v_){let t=qr(v_,"kx3-glass");t.innerHTML='<h3>Liquid Glass finishes</h3><label>Reflection <input type="range" min="0" max="100" value="30" data-glass="reflection"></label><label>Saturation <input type="range" min="80" max="220" value="155" data-glass="saturation"></label><label>Edge highlight <input type="range" min="0" max="100" value="45" data-glass="edge"></label>';for(let a of t.querySelectorAll("input")){let n="kx-glass-"+a.dataset.glass;try{a.value=localStorage.getItem(n)||a.value}catch{}let o=()=>{document.body.style.setProperty("--"+n,a.value+"%");try{localStorage.setItem(n,a.value)}catch{}};a.oninput=o,o()}Un("[data-reset]")?.addEventListener("click",()=>{for(let[a,n]of[...t.querySelectorAll("input")].entries())n.value=[30,155,45][a],n.oninput()})}var __=qr(document.body,"kx-glow-pro");__.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:3";var rx="low";function FD(){let[t,e]=(0,ha.useState)({enabled:!1,quality:rx});return(0,ha.useEffect)(()=>{let a=matchMedia("(pointer:fine)"),n=()=>e(o=>{let r=!document.hidden&&!xn.matches&&a.matches&&!!Un("#kxTrail")?.checked;return o.enabled===r&&o.quality===rx?o:{enabled:r,quality:rx}});return n(),document.addEventListener("input",n),document.addEventListener("change",n),document.addEventListener("visibilitychange",n),window.addEventListener("kx-glow-change",n),xn.addEventListener("change",n),a.addEventListener("change",n),()=>{document.removeEventListener("input",n),document.removeEventListener("change",n),document.removeEventListener("visibilitychange",n),window.removeEventListener("kx-glow-change",n),xn.removeEventListener("change",n),a.removeEventListener("change",n)}},[]),(0,ha.useEffect)(()=>(document.documentElement.classList.toggle("kx-react-glow-active",t.enabled),()=>document.documentElement.classList.remove("kx-react-glow-active")),[t.enabled]),t.enabled?(0,ft.jsx)(Bx,{color:sx(),quality:t.quality,maxDevicePixelRatio:.75,linger:.7,glow:1.05,followSpeed:.9,style:{width:"100%",height:"100%"}}):null}pu(__).render((0,ft.jsx)(FD,{}));var hu=new Map;function yD({el:t,text:e}){let[a,n]=(0,ha.useState)({speed:.5,intensity:.5,offset:10,mode:"slices",trigger:"hover"});return(0,ha.useEffect)(()=>{let o=()=>{let s=getComputedStyle(t),i=(l,c)=>Number(Un(l)?.value??c);n({speed:i("#kxV2Speed",5)/10,intensity:i("#kxV2Intensity",1)/2,offset:i("#kxGlitchOffset",10),mode:Un("#kxGlitchMode")?.value||"slices",trigger:Un("#kxGlitchTrigger")?.value||(matchMedia("(hover: hover)").matches?"hover":"click"),color:t.dataset.kxGlitchColor||s.color,fontSize:s.fontSize,fontWeight:s.fontWeight})};o();let r=setInterval(o,300);return()=>clearInterval(r)},[t]),(0,ft.jsx)("span",{className:"kx-glitch-tilt",onPointerMove:o=>{let r=o.currentTarget,s=r.getBoundingClientRect();!Un("#kxGlitchTilt")?.checked||!matchMedia("(hover: hover)").matches||(r.style.setProperty("--g-x",((o.clientX-s.left)/Math.max(s.width,1)-.5)*18+"deg"),r.style.setProperty("--g-y",-((o.clientY-s.top)/Math.max(s.height,1)-.5)*14+"deg"))},onPointerLeave:o=>{o.currentTarget.style.removeProperty("--g-x"),o.currentTarget.style.removeProperty("--g-y")},children:(0,ft.jsx)(Ex,{...a,shadowColors:["#ff0000","#00ffff"],enableShadows:!0,children:e})})}function M_(){for(let t of document.querySelectorAll(".hero h1,.hero .cyrillic,.section-head h2,.kx-v2-preview")){let e=t.dataset.kxEffect==="glitch"&&!xn.matches,a=hu.get(t);if(e&&!a){let n=t.textContent.trim();if(!n)continue;t.dataset.kxGlitchColor=getComputedStyle(t).color;let o=qr(t,"kx-glitch-react-host");o.setAttribute("aria-hidden","true");let r=pu(o);r.render((0,ft.jsx)(yD,{el:t,text:n})),hu.set(t,{rt:r,h:o})}else e&&a&&a.h.querySelector(".glitch")?t.classList.add("kx-glitch-react-mounted"):!e&&a&&(a.rt.unmount(),a.h.remove(),t.classList.remove("kx-glitch-react-mounted"),delete t.dataset.kxGlitchColor,hu.delete(t))}for(let[t,e]of hu)t.isConnected||(e.rt.unmount(),hu.delete(t))}var F_=Un(".kx-v2-controls");if(F_){let t=qr(F_,"kx-glitch-options");t.innerHTML='<label>React Bits glitch mode <select id="kxGlitchMode"><option>slices</option><option>rgb</option><option>scan</option><option>noise</option></select></label><label>Glitch trigger <select id="kxGlitchTrigger"><option value="hover" selected>hover</option><option>always</option><option>click</option></select></label><label>Slice offset <input id="kxGlitchOffset" type="range" min="0" max="25" value="10"></label><label>3D pointer tilt <input id="kxGlitchTilt" type="checkbox" checked></label>',matchMedia("(hover: hover)").matches||(Un("#kxGlitchTrigger").value="click")}M_();setInterval(M_,240);})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
