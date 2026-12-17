(()=>{var vT=Object.create;var ly=Object.defineProperty;var yT=Object.getOwnPropertyDescriptor;var _T=Object.getOwnPropertyNames;var xT=Object.getPrototypeOf,ST=Object.prototype.hasOwnProperty;var hr=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var MT=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of _T(t))!ST.call(e,a)&&a!==n&&ly(e,a,{get:()=>t[a],enumerable:!(i=yT(t,a))||i.enumerable});return e};var ku=(e,t,n)=>(n=e!=null?vT(xT(e)):{},MT(t||!e||!e.__esModule?ly(n,"default",{value:e,enumerable:!0}):n,e));var _y=hr(Vt=>{"use strict";var xp=Symbol.for("react.transitional.element"),bT=Symbol.for("react.portal"),TT=Symbol.for("react.fragment"),ET=Symbol.for("react.strict_mode"),AT=Symbol.for("react.profiler"),wT=Symbol.for("react.consumer"),RT=Symbol.for("react.context"),CT=Symbol.for("react.forward_ref"),LT=Symbol.for("react.suspense"),UT=Symbol.for("react.memo"),fy=Symbol.for("react.lazy"),DT=Symbol.for("react.activity"),cy=Symbol.iterator;function NT(e){return e===null||typeof e!="object"?null:(e=cy&&e[cy]||e["@@iterator"],typeof e=="function"?e:null)}var py={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},my=Object.assign,gy={};function ro(e,t,n){this.props=e,this.context=t,this.refs=gy,this.updater=n||py}ro.prototype.isReactComponent={};ro.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ro.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function vy(){}vy.prototype=ro.prototype;function Sp(e,t,n){this.props=e,this.context=t,this.refs=gy,this.updater=n||py}var Mp=Sp.prototype=new vy;Mp.constructor=Sp;my(Mp,ro.prototype);Mp.isPureReactComponent=!0;var uy=Array.isArray;function _p(){}var Be={H:null,A:null,T:null,S:null},yy=Object.prototype.hasOwnProperty;function bp(e,t,n){var i=n.ref;return{$$typeof:xp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function OT(e,t){return bp(e.type,t,e.props)}function Tp(e){return typeof e=="object"&&e!==null&&e.$$typeof===xp}function IT(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var hy=/\/+/g;function yp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?IT(""+e.key):t.toString(36)}function BT(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(_p,_p):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function ao(e,t,n,i,a){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(r){case"bigint":case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case xp:case bT:s=!0;break;case fy:return s=e._init,ao(s(e._payload),t,n,i,a)}}if(s)return a=a(e),s=i===""?"."+yp(e,0):i,uy(a)?(n="",s!=null&&(n=s.replace(hy,"$&/")+"/"),ao(a,t,n,"",function(c){return c})):a!=null&&(Tp(a)&&(a=OT(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(hy,"$&/")+"/")+s)),t.push(a)),1;s=0;var o=i===""?".":i+":";if(uy(e))for(var l=0;l<e.length;l++)i=e[l],r=o+yp(i,l),s+=ao(i,t,n,r,a);else if(l=NT(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,r=o+yp(i,l++),s+=ao(i,t,n,r,a);else if(r==="object"){if(typeof e.then=="function")return ao(BT(e),t,n,i,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return s}function Xu(e,t,n){if(e==null)return e;var i=[],a=0;return ao(e,i,"","",function(r){return t.call(n,r,a++)}),i}function PT(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var dy=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},zT={map:Xu,forEach:function(e,t,n){Xu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Xu(e,function(){t++}),t},toArray:function(e){return Xu(e,function(t){return t})||[]},only:function(e){if(!Tp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Vt.Activity=DT;Vt.Children=zT;Vt.Component=ro;Vt.Fragment=TT;Vt.Profiler=AT;Vt.PureComponent=Sp;Vt.StrictMode=ET;Vt.Suspense=LT;Vt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Be;Vt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Be.H.useMemoCache(e)}};Vt.cache=function(e){return function(){return e.apply(null,arguments)}};Vt.cacheSignal=function(){return null};Vt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=my({},e.props),a=e.key;if(t!=null)for(r in t.key!==void 0&&(a=""+t.key),t)!yy.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var s=Array(r),o=0;o<r;o++)s[o]=arguments[o+2];i.children=s}return bp(e.type,a,i)};Vt.createContext=function(e){return e={$$typeof:RT,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:wT,_context:e},e};Vt.createElement=function(e,t,n){var i,a={},r=null;if(t!=null)for(i in t.key!==void 0&&(r=""+t.key),t)yy.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=t[i]);var s=arguments.length-2;if(s===1)a.children=n;else if(1<s){for(var o=Array(s),l=0;l<s;l++)o[l]=arguments[l+2];a.children=o}if(e&&e.defaultProps)for(i in s=e.defaultProps,s)a[i]===void 0&&(a[i]=s[i]);return bp(e,r,a)};Vt.createRef=function(){return{current:null}};Vt.forwardRef=function(e){return{$$typeof:CT,render:e}};Vt.isValidElement=Tp;Vt.lazy=function(e){return{$$typeof:fy,_payload:{_status:-1,_result:e},_init:PT}};Vt.memo=function(e,t){return{$$typeof:UT,type:e,compare:t===void 0?null:t}};Vt.startTransition=function(e){var t=Be.T,n={};Be.T=n;try{var i=e(),a=Be.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(_p,dy)}catch(r){dy(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),Be.T=t}};Vt.unstable_useCacheRefresh=function(){return Be.H.useCacheRefresh()};Vt.use=function(e){return Be.H.use(e)};Vt.useActionState=function(e,t,n){return Be.H.useActionState(e,t,n)};Vt.useCallback=function(e,t){return Be.H.useCallback(e,t)};Vt.useContext=function(e){return Be.H.useContext(e)};Vt.useDebugValue=function(){};Vt.useDeferredValue=function(e,t){return Be.H.useDeferredValue(e,t)};Vt.useEffect=function(e,t){return Be.H.useEffect(e,t)};Vt.useEffectEvent=function(e){return Be.H.useEffectEvent(e)};Vt.useId=function(){return Be.H.useId()};Vt.useImperativeHandle=function(e,t,n){return Be.H.useImperativeHandle(e,t,n)};Vt.useInsertionEffect=function(e,t){return Be.H.useInsertionEffect(e,t)};Vt.useLayoutEffect=function(e,t){return Be.H.useLayoutEffect(e,t)};Vt.useMemo=function(e,t){return Be.H.useMemo(e,t)};Vt.useOptimistic=function(e,t){return Be.H.useOptimistic(e,t)};Vt.useReducer=function(e,t,n){return Be.H.useReducer(e,t,n)};Vt.useRef=function(e){return Be.H.useRef(e)};Vt.useState=function(e){return Be.H.useState(e)};Vt.useSyncExternalStore=function(e,t,n){return Be.H.useSyncExternalStore(e,t,n)};Vt.useTransition=function(){return Be.H.useTransition()};Vt.version="19.2.3"});var so=hr((U3,xy)=>{"use strict";xy.exports=_y()});var Ly=hr(Ve=>{"use strict";function Rp(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,a=e[i];if(0<ju(a,t))e[i]=t,e[n]=a,n=i;else break t}}function Ki(e){return e.length===0?null:e[0]}function qu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,a=e.length,r=a>>>1;i<r;){var s=2*(i+1)-1,o=e[s],l=s+1,c=e[l];if(0>ju(o,n))l<a&&0>ju(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[s]=n,i=s);else if(l<a&&0>ju(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function ju(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ve.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Sy=performance,Ve.unstable_now=function(){return Sy.now()}):(Ep=Date,My=Ep.now(),Ve.unstable_now=function(){return Ep.now()-My});var Sy,Ep,My,Ea=[],dr=[],FT=1,_i=null,En=3,Cp=!1,Gl=!1,Vl=!1,Lp=!1,Ey=typeof setTimeout=="function"?setTimeout:null,Ay=typeof clearTimeout=="function"?clearTimeout:null,by=typeof setImmediate<"u"?setImmediate:null;function Wu(e){for(var t=Ki(dr);t!==null;){if(t.callback===null)qu(dr);else if(t.startTime<=e)qu(dr),t.sortIndex=t.expirationTime,Rp(Ea,t);else break;t=Ki(dr)}}function Up(e){if(Vl=!1,Wu(e),!Gl)if(Ki(Ea)!==null)Gl=!0,lo||(lo=!0,oo());else{var t=Ki(dr);t!==null&&Dp(Up,t.startTime-e)}}var lo=!1,kl=-1,wy=5,Ry=-1;function Cy(){return Lp?!0:!(Ve.unstable_now()-Ry<wy)}function Ap(){if(Lp=!1,lo){var e=Ve.unstable_now();Ry=e;var t=!0;try{t:{Gl=!1,Vl&&(Vl=!1,Ay(kl),kl=-1),Cp=!0;var n=En;try{e:{for(Wu(e),_i=Ki(Ea);_i!==null&&!(_i.expirationTime>e&&Cy());){var i=_i.callback;if(typeof i=="function"){_i.callback=null,En=_i.priorityLevel;var a=i(_i.expirationTime<=e);if(e=Ve.unstable_now(),typeof a=="function"){_i.callback=a,Wu(e),t=!0;break e}_i===Ki(Ea)&&qu(Ea),Wu(e)}else qu(Ea);_i=Ki(Ea)}if(_i!==null)t=!0;else{var r=Ki(dr);r!==null&&Dp(Up,r.startTime-e),t=!1}}break t}finally{_i=null,En=n,Cp=!1}t=void 0}}finally{t?oo():lo=!1}}}var oo;typeof by=="function"?oo=function(){by(Ap)}:typeof MessageChannel<"u"?(wp=new MessageChannel,Ty=wp.port2,wp.port1.onmessage=Ap,oo=function(){Ty.postMessage(null)}):oo=function(){Ey(Ap,0)};var wp,Ty;function Dp(e,t){kl=Ey(function(){e(Ve.unstable_now())},t)}Ve.unstable_IdlePriority=5;Ve.unstable_ImmediatePriority=1;Ve.unstable_LowPriority=4;Ve.unstable_NormalPriority=3;Ve.unstable_Profiling=null;Ve.unstable_UserBlockingPriority=2;Ve.unstable_cancelCallback=function(e){e.callback=null};Ve.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):wy=0<e?Math.floor(1e3/e):5};Ve.unstable_getCurrentPriorityLevel=function(){return En};Ve.unstable_next=function(e){switch(En){case 1:case 2:case 3:var t=3;break;default:t=En}var n=En;En=t;try{return e()}finally{En=n}};Ve.unstable_requestPaint=function(){Lp=!0};Ve.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=En;En=e;try{return t()}finally{En=n}};Ve.unstable_scheduleCallback=function(e,t,n){var i=Ve.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,e={id:FT++,callback:t,priorityLevel:e,startTime:n,expirationTime:a,sortIndex:-1},n>i?(e.sortIndex=n,Rp(dr,e),Ki(Ea)===null&&e===Ki(dr)&&(Vl?(Ay(kl),kl=-1):Vl=!0,Dp(Up,n-i))):(e.sortIndex=a,Rp(Ea,e),Gl||Cp||(Gl=!0,lo||(lo=!0,oo()))),e};Ve.unstable_shouldYield=Cy;Ve.unstable_wrapCallback=function(e){var t=En;return function(){var n=En;En=t;try{return e.apply(this,arguments)}finally{En=n}}}});var Dy=hr((N3,Uy)=>{"use strict";Uy.exports=Ly()});var Oy=hr(On=>{"use strict";var HT=so();function Ny(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function fr(){}var Nn={d:{f:fr,r:function(){throw Error(Ny(522))},D:fr,C:fr,L:fr,m:fr,X:fr,S:fr,M:fr},p:0,findDOMNode:null},GT=Symbol.for("react.portal");function VT(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:GT,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var Xl=HT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Yu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Nn;On.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Ny(299));return VT(e,t,null,n)};On.flushSync=function(e){var t=Xl.T,n=Nn.p;try{if(Xl.T=null,Nn.p=2,e)return e()}finally{Xl.T=t,Nn.p=n,Nn.d.f()}};On.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Nn.d.C(e,t))};On.prefetchDNS=function(e){typeof e=="string"&&Nn.d.D(e)};On.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Yu(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Nn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:r}):n==="script"&&Nn.d.X(e,{crossOrigin:i,integrity:a,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};On.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Yu(t.as,t.crossOrigin);Nn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&Nn.d.M(e)};On.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Yu(n,t.crossOrigin);Nn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};On.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Yu(t.as,t.crossOrigin);Nn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else Nn.d.m(e)};On.requestFormReset=function(e){Nn.d.r(e)};On.unstable_batchedUpdates=function(e,t){return e(t)};On.useFormState=function(e,t,n){return Xl.H.useFormState(e,t,n)};On.useFormStatus=function(){return Xl.H.useHostTransitionStatus()};On.version="19.2.3"});var Py=hr((I3,By)=>{"use strict";function Iy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Iy)}catch(e){console.error(e)}}Iy(),By.exports=Oy()});var JS=hr(_d=>{"use strict";var on=Dy(),c1=so(),kT=Py();function nt(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u1(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Lc(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function h1(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d1(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function zy(e){if(Lc(e)!==e)throw Error(nt(188))}function XT(e){var t=e.alternate;if(!t){if(t=Lc(e),t===null)throw Error(nt(188));return t!==e?null:e}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var r=a.alternate;if(r===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===r.child){for(r=a.child;r;){if(r===n)return zy(a),e;if(r===i)return zy(a),t;r=r.sibling}throw Error(nt(188))}if(n.return!==i.return)n=a,i=r;else{for(var s=!1,o=a.child;o;){if(o===n){s=!0,n=a,i=r;break}if(o===i){s=!0,i=a,n=r;break}o=o.sibling}if(!s){for(o=r.child;o;){if(o===n){s=!0,n=r,i=a;break}if(o===i){s=!0,i=r,n=a;break}o=o.sibling}if(!s)throw Error(nt(189))}}if(n.alternate!==i)throw Error(nt(190))}if(n.tag!==3)throw Error(nt(188));return n.stateNode.current===n?e:t}function f1(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f1(e),t!==null)return t;e=e.sibling}return null}var Fe=Object.assign,jT=Symbol.for("react.element"),Ju=Symbol.for("react.transitional.element"),Ql=Symbol.for("react.portal"),mo=Symbol.for("react.fragment"),p1=Symbol.for("react.strict_mode"),dm=Symbol.for("react.profiler"),m1=Symbol.for("react.consumer"),Na=Symbol.for("react.context"),og=Symbol.for("react.forward_ref"),fm=Symbol.for("react.suspense"),pm=Symbol.for("react.suspense_list"),lg=Symbol.for("react.memo"),pr=Symbol.for("react.lazy");Symbol.for("react.scope");var mm=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var WT=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var Fy=Symbol.iterator;function jl(e){return e===null||typeof e!="object"?null:(e=Fy&&e[Fy]||e["@@iterator"],typeof e=="function"?e:null)}var qT=Symbol.for("react.client.reference");function gm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===qT?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case mo:return"Fragment";case dm:return"Profiler";case p1:return"StrictMode";case fm:return"Suspense";case pm:return"SuspenseList";case mm:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Ql:return"Portal";case Na:return e.displayName||"Context";case m1:return(e._context.displayName||"Context")+".Consumer";case og:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case lg:return t=e.displayName||null,t!==null?t:gm(e.type)||"Memo";case pr:t=e._payload,e=e._init;try{return gm(e(t))}catch{}}return null}var $l=Array.isArray,Ot=c1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ge=kT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,hs={pending:!1,data:null,method:null,action:null},vm=[],go=-1;function na(e){return{current:e}}function pn(e){0>go||(e.current=vm[go],vm[go]=null,go--)}function De(e,t){go++,vm[go]=e.current,e.current=t}var ea=na(null),gc=na(null),Er=na(null),Rh=na(null);function Ch(e,t){switch(De(Er,t),De(gc,e),De(ea,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?W_(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=W_(t),e=IS(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}pn(ea),De(ea,e)}function Oo(){pn(ea),pn(gc),pn(Er)}function ym(e){e.memoizedState!==null&&De(Rh,e);var t=ea.current,n=IS(t,e.type);t!==n&&(De(gc,e),De(ea,n))}function Lh(e){gc.current===e&&(pn(ea),pn(gc)),Rh.current===e&&(pn(Rh),wc._currentValue=hs)}var Np,Hy;function os(e){if(Np===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Np=t&&t[1]||"",Hy=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Np+e+Hy}var Op=!1;function Ip(e,t){if(!e||Op)return"";Op=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(f){var h=f}Reflect.construct(e,[],d)}else{try{d.call()}catch(f){h=f}e.call(d.prototype)}}else{try{throw Error()}catch(f){h=f}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(f){if(f&&h&&typeof f.stack=="string")return[f.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=i.DetermineComponentFrameRoot(),s=r[0],o=r[1];if(s&&o){var l=s.split(`
`),c=o.split(`
`);for(a=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(i===l.length||a===c.length)for(i=l.length-1,a=c.length-1;1<=i&&0<=a&&l[i]!==c[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==c[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==c[a]){var u=`
`+l[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=a);break}}}finally{Op=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?os(n):""}function YT(e,t){switch(e.tag){case 26:case 27:case 5:return os(e.type);case 16:return os("Lazy");case 13:return e.child!==t&&t!==null?os("Suspense Fallback"):os("Suspense");case 19:return os("SuspenseList");case 0:case 15:return Ip(e.type,!1);case 11:return Ip(e.type.render,!1);case 1:return Ip(e.type,!0);case 31:return os("Activity");default:return""}}function Gy(e){try{var t="",n=null;do t+=YT(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var _m=Object.prototype.hasOwnProperty,cg=on.unstable_scheduleCallback,Bp=on.unstable_cancelCallback,JT=on.unstable_shouldYield,ZT=on.unstable_requestPaint,li=on.unstable_now,KT=on.unstable_getCurrentPriorityLevel,g1=on.unstable_ImmediatePriority,v1=on.unstable_UserBlockingPriority,Uh=on.unstable_NormalPriority,QT=on.unstable_LowPriority,y1=on.unstable_IdlePriority,$T=on.log,tE=on.unstable_setDisableYieldValue,Uc=null,ci=null;function xr(e){if(typeof $T=="function"&&tE(e),ci&&typeof ci.setStrictMode=="function")try{ci.setStrictMode(Uc,e)}catch{}}var ui=Math.clz32?Math.clz32:iE,eE=Math.log,nE=Math.LN2;function iE(e){return e>>>=0,e===0?32:31-(eE(e)/nE|0)|0}var Zu=256,Ku=262144,Qu=4194304;function ls(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function id(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var a=0,r=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~r,i!==0?a=ls(i):(s&=o,s!==0?a=ls(s):n||(n=o&~e,n!==0&&(a=ls(n))))):(o=i&~r,o!==0?a=ls(o):s!==0?a=ls(s):n||(n=i&~e,n!==0&&(a=ls(n)))),a===0?0:t!==0&&t!==a&&(t&r)===0&&(r=a&-a,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:a}function Dc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function aE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _1(){var e=Qu;return Qu<<=1,(Qu&62914560)===0&&(Qu=4194304),e}function Pp(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Nc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function rE(e,t,n,i,a,r){var s=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=s&~n;0<n;){var u=31-ui(n),d=1<<u;o[u]=0,l[u]=-1;var h=c[u];if(h!==null)for(c[u]=null,u=0;u<h.length;u++){var f=h[u];f!==null&&(f.lane&=-536870913)}n&=~d}i!==0&&x1(e,i,0),r!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=r&~(s&~t))}function x1(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ui(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function S1(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-ui(n),a=1<<i;a&t|e[i]&t&&(e[i]|=t),n&=~a}}function M1(e,t){var n=t&-t;return n=(n&42)!==0?1:ug(n),(n&(e.suspendedLanes|t))!==0?0:n}function ug(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function hg(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function b1(){var e=ge.p;return e!==0?e:(e=window.event,e===void 0?32:WS(e.type))}function Vy(e,t){var n=ge.p;try{return ge.p=e,t()}finally{ge.p=n}}var zr=Math.random().toString(36).slice(2),yn="__reactFiber$"+zr,Jn="__reactProps$"+zr,jo="__reactContainer$"+zr,xm="__reactEvents$"+zr,sE="__reactListeners$"+zr,oE="__reactHandles$"+zr,ky="__reactResources$"+zr,Oc="__reactMarker$"+zr;function dg(e){delete e[yn],delete e[Jn],delete e[xm],delete e[sE],delete e[oE]}function vo(e){var t=e[yn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[jo]||n[yn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=K_(e);e!==null;){if(n=e[yn])return n;e=K_(e)}return t}e=n,n=e.parentNode}return null}function Wo(e){if(e=e[yn]||e[jo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function tc(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(nt(33))}function wo(e){var t=e[ky];return t||(t=e[ky]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function fn(e){e[Oc]=!0}var T1=new Set,E1={};function Ss(e,t){Io(e,t),Io(e+"Capture",t)}function Io(e,t){for(E1[e]=t,e=0;e<t.length;e++)T1.add(t[e])}var lE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Xy={},jy={};function cE(e){return _m.call(jy,e)?!0:_m.call(Xy,e)?!1:lE.test(e)?jy[e]=!0:(Xy[e]=!0,!1)}function fh(e,t,n){if(cE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function $u(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function Aa(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}function Si(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function A1(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function uE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,r=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(s){n=""+s,r.call(this,s)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Sm(e){if(!e._valueTracker){var t=A1(e)?"checked":"value";e._valueTracker=uE(e,t,""+e[t])}}function w1(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=A1(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function Dh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var hE=/[\n"\\]/g;function Ti(e){return e.replace(hE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Mm(e,t,n,i,a,r,s,o){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Si(t)):e.value!==""+Si(t)&&(e.value=""+Si(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?bm(e,s,Si(t)):n!=null?bm(e,s,Si(n)):i!=null&&e.removeAttribute("value"),a==null&&r!=null&&(e.defaultChecked=!!r),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+Si(o):e.removeAttribute("name")}function R1(e,t,n,i,a,r,s,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Sm(e);return}n=n!=null?""+Si(n):"",t=t!=null?""+Si(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Sm(e)}function bm(e,t,n){t==="number"&&Dh(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Ro(e,t,n,i){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&i&&(e[n].defaultSelected=!0)}else{for(n=""+Si(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,i&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function C1(e,t,n){if(t!=null&&(t=""+Si(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Si(n):""}function L1(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(nt(92));if($l(i)){if(1<i.length)throw Error(nt(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=Si(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Sm(e)}function Bo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var dE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Wy(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||dE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function U1(e,t,n){if(t!=null&&typeof t!="object")throw Error(nt(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var a in t)i=t[a],t.hasOwnProperty(a)&&n[a]!==i&&Wy(e,a,i)}else for(var r in t)t.hasOwnProperty(r)&&Wy(e,r,t[r])}function fg(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),pE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ph(e){return pE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Oa(){}var Tm=null;function pg(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var yo=null,Co=null;function qy(e){var t=Wo(e);if(t&&(e=t.stateNode)){var n=e[Jn]||null;t:switch(e=t.stateNode,t.type){case"input":if(Mm(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ti(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=i[Jn]||null;if(!a)throw Error(nt(90));Mm(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&w1(i)}break t;case"textarea":C1(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Ro(e,!!n.multiple,t,!1)}}}var zp=!1;function D1(e,t,n){if(zp)return e(t,n);zp=!0;try{var i=e(t);return i}finally{if(zp=!1,(yo!==null||Co!==null)&&(md(),yo&&(t=yo,e=Co,Co=yo=null,qy(t),e)))for(t=0;t<e.length;t++)qy(e[t])}}function vc(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Jn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(nt(231,t,typeof n));return n}var Fa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Em=!1;if(Fa)try{co={},Object.defineProperty(co,"passive",{get:function(){Em=!0}}),window.addEventListener("test",co,co),window.removeEventListener("test",co,co)}catch{Em=!1}var co,Sr=null,mg=null,mh=null;function N1(){if(mh)return mh;var e,t=mg,n=t.length,i,a="value"in Sr?Sr.value:Sr.textContent,r=a.length;for(e=0;e<n&&t[e]===a[e];e++);var s=n-e;for(i=1;i<=s&&t[n-i]===a[r-i];i++);return mh=a.slice(e,1<i?1-i:void 0)}function gh(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function th(){return!0}function Yy(){return!1}function Zn(e){function t(n,i,a,r,s){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?th:Yy,this.isPropagationStopped=Yy,this}return Fe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=th)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=th)},persist:function(){},isPersistent:th}),t}var Ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ad=Zn(Ms),Ic=Fe({},Ms,{view:0,detail:0}),mE=Zn(Ic),Fp,Hp,Wl,rd=Fe({},Ic,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gg,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Wl&&(Wl&&e.type==="mousemove"?(Fp=e.screenX-Wl.screenX,Hp=e.screenY-Wl.screenY):Hp=Fp=0,Wl=e),Fp)},movementY:function(e){return"movementY"in e?e.movementY:Hp}}),Jy=Zn(rd),gE=Fe({},rd,{dataTransfer:0}),vE=Zn(gE),yE=Fe({},Ic,{relatedTarget:0}),Gp=Zn(yE),_E=Fe({},Ms,{animationName:0,elapsedTime:0,pseudoElement:0}),xE=Zn(_E),SE=Fe({},Ms,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ME=Zn(SE),bE=Fe({},Ms,{data:0}),Zy=Zn(bE),TE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},EE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},AE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wE(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=AE[e])?!!t[e]:!1}function gg(){return wE}var RE=Fe({},Ic,{key:function(e){if(e.key){var t=TE[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=gh(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?EE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gg,charCode:function(e){return e.type==="keypress"?gh(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?gh(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),CE=Zn(RE),LE=Fe({},rd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ky=Zn(LE),UE=Fe({},Ic,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gg}),DE=Zn(UE),NE=Fe({},Ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),OE=Zn(NE),IE=Fe({},rd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),BE=Zn(IE),PE=Fe({},Ms,{newState:0,oldState:0}),zE=Zn(PE),FE=[9,13,27,32],vg=Fa&&"CompositionEvent"in window,ic=null;Fa&&"documentMode"in document&&(ic=document.documentMode);var HE=Fa&&"TextEvent"in window&&!ic,O1=Fa&&(!vg||ic&&8<ic&&11>=ic),Qy=" ",$y=!1;function I1(e,t){switch(e){case"keyup":return FE.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function B1(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var _o=!1;function GE(e,t){switch(e){case"compositionend":return B1(t);case"keypress":return t.which!==32?null:($y=!0,Qy);case"textInput":return e=t.data,e===Qy&&$y?null:e;default:return null}}function VE(e,t){if(_o)return e==="compositionend"||!vg&&I1(e,t)?(e=N1(),mh=mg=Sr=null,_o=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return O1&&t.locale!=="ko"?null:t.data;default:return null}}var kE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function t_(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!kE[e.type]:t==="textarea"}function P1(e,t,n,i){yo?Co?Co.push(i):Co=[i]:yo=i,t=Zh(t,"onChange"),0<t.length&&(n=new ad("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var ac=null,yc=null;function XE(e){DS(e,0)}function sd(e){var t=tc(e);if(w1(t))return e}function e_(e,t){if(e==="change")return t}var z1=!1;Fa&&(Fa?(nh="oninput"in document,nh||(Vp=document.createElement("div"),Vp.setAttribute("oninput","return;"),nh=typeof Vp.oninput=="function"),eh=nh):eh=!1,z1=eh&&(!document.documentMode||9<document.documentMode));var eh,nh,Vp;function n_(){ac&&(ac.detachEvent("onpropertychange",F1),yc=ac=null)}function F1(e){if(e.propertyName==="value"&&sd(yc)){var t=[];P1(t,yc,e,pg(e)),D1(XE,t)}}function jE(e,t,n){e==="focusin"?(n_(),ac=t,yc=n,ac.attachEvent("onpropertychange",F1)):e==="focusout"&&n_()}function WE(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return sd(yc)}function qE(e,t){if(e==="click")return sd(t)}function YE(e,t){if(e==="input"||e==="change")return sd(t)}function JE(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var di=typeof Object.is=="function"?Object.is:JE;function _c(e,t){if(di(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!_m.call(t,a)||!di(e[a],t[a]))return!1}return!0}function i_(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function a_(e,t){var n=i_(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=i_(n)}}function H1(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?H1(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function G1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Dh(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Dh(e.document)}return t}function yg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var ZE=Fa&&"documentMode"in document&&11>=document.documentMode,xo=null,Am=null,rc=null,wm=!1;function r_(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;wm||xo==null||xo!==Dh(i)||(i=xo,"selectionStart"in i&&yg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),rc&&_c(rc,i)||(rc=i,i=Zh(Am,"onSelect"),0<i.length&&(t=new ad("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=xo)))}function ss(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var So={animationend:ss("Animation","AnimationEnd"),animationiteration:ss("Animation","AnimationIteration"),animationstart:ss("Animation","AnimationStart"),transitionrun:ss("Transition","TransitionRun"),transitionstart:ss("Transition","TransitionStart"),transitioncancel:ss("Transition","TransitionCancel"),transitionend:ss("Transition","TransitionEnd")},kp={},V1={};Fa&&(V1=document.createElement("div").style,"AnimationEvent"in window||(delete So.animationend.animation,delete So.animationiteration.animation,delete So.animationstart.animation),"TransitionEvent"in window||delete So.transitionend.transition);function bs(e){if(kp[e])return kp[e];if(!So[e])return e;var t=So[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in V1)return kp[e]=t[n];return e}var k1=bs("animationend"),X1=bs("animationiteration"),j1=bs("animationstart"),KE=bs("transitionrun"),QE=bs("transitionstart"),$E=bs("transitioncancel"),W1=bs("transitionend"),q1=new Map,Rm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Rm.push("scrollEnd");function Bi(e,t){q1.set(e,t),Ss(t,[e])}var Nh=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},xi=[],Mo=0,_g=0;function od(){for(var e=Mo,t=_g=Mo=0;t<e;){var n=xi[t];xi[t++]=null;var i=xi[t];xi[t++]=null;var a=xi[t];xi[t++]=null;var r=xi[t];if(xi[t++]=null,i!==null&&a!==null){var s=i.pending;s===null?a.next=a:(a.next=s.next,s.next=a),i.pending=a}r!==0&&Y1(n,a,r)}}function ld(e,t,n,i){xi[Mo++]=e,xi[Mo++]=t,xi[Mo++]=n,xi[Mo++]=i,_g|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function xg(e,t,n,i){return ld(e,t,n,i),Oh(e)}function Ts(e,t){return ld(e,null,null,t),Oh(e)}function Y1(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var a=!1,r=e.return;r!==null;)r.childLanes|=n,i=r.alternate,i!==null&&(i.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(a=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,a&&t!==null&&(a=31-ui(n),e=r.hiddenUpdates,i=e[a],i===null?e[a]=[t]:i.push(t),t.lane=n|536870912),r):null}function Oh(e){if(50<pc)throw pc=0,Jm=null,Error(nt(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var bo={};function tA(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(e,t,n,i){return new tA(e,t,n,i)}function Sg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ba(e,t){var n=e.alternate;return n===null?(n=si(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function J1(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function vh(e,t,n,i,a,r){var s=0;if(i=e,typeof e=="function")Sg(e)&&(s=1);else if(typeof e=="string")s=i2(e,n,ea.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case mm:return e=si(31,n,t,a),e.elementType=mm,e.lanes=r,e;case mo:return ds(n.children,a,r,t);case p1:s=8,a|=24;break;case dm:return e=si(12,n,t,a|2),e.elementType=dm,e.lanes=r,e;case fm:return e=si(13,n,t,a),e.elementType=fm,e.lanes=r,e;case pm:return e=si(19,n,t,a),e.elementType=pm,e.lanes=r,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Na:s=10;break t;case m1:s=9;break t;case og:s=11;break t;case lg:s=14;break t;case pr:s=16,i=null;break t}s=29,n=Error(nt(130,e===null?"null":typeof e,"")),i=null}return t=si(s,n,t,a),t.elementType=e,t.type=i,t.lanes=r,t}function ds(e,t,n,i){return e=si(7,e,i,t),e.lanes=n,e}function Xp(e,t,n){return e=si(6,e,null,t),e.lanes=n,e}function Z1(e){var t=si(18,null,null,0);return t.stateNode=e,t}function jp(e,t,n){return t=si(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var s_=new WeakMap;function Ei(e,t){if(typeof e=="object"&&e!==null){var n=s_.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Gy(t)},s_.set(e,t),t)}return{value:e,source:t,stack:Gy(t)}}var To=[],Eo=0,Ih=null,xc=0,Mi=[],bi=0,Or=null,Qi=1,$i="";function Ua(e,t){To[Eo++]=xc,To[Eo++]=Ih,Ih=e,xc=t}function K1(e,t,n){Mi[bi++]=Qi,Mi[bi++]=$i,Mi[bi++]=Or,Or=e;var i=Qi;e=$i;var a=32-ui(i)-1;i&=~(1<<a),n+=1;var r=32-ui(t)+a;if(30<r){var s=a-a%5;r=(i&(1<<s)-1).toString(32),i>>=s,a-=s,Qi=1<<32-ui(t)+a|n<<a|i,$i=r+e}else Qi=1<<r|n<<a|i,$i=e}function Mg(e){e.return!==null&&(Ua(e,1),K1(e,1,0))}function bg(e){for(;e===Ih;)Ih=To[--Eo],To[Eo]=null,xc=To[--Eo],To[Eo]=null;for(;e===Or;)Or=Mi[--bi],Mi[bi]=null,$i=Mi[--bi],Mi[bi]=null,Qi=Mi[--bi],Mi[bi]=null}function Q1(e,t){Mi[bi++]=Qi,Mi[bi++]=$i,Mi[bi++]=Or,Qi=t.id,$i=t.overflow,Or=e}var _n=null,ze=null,de=!1,Ar=null,Ai=!1,Cm=Error(nt(519));function Ir(e){var t=Error(nt(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Sc(Ei(t,e)),Cm}function o_(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[yn]=e,t[Jn]=i,n){case"dialog":le("cancel",t),le("close",t);break;case"iframe":case"object":case"embed":le("load",t);break;case"video":case"audio":for(n=0;n<Ec.length;n++)le(Ec[n],t);break;case"source":le("error",t);break;case"img":case"image":case"link":le("error",t),le("load",t);break;case"details":le("toggle",t);break;case"input":le("invalid",t),R1(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":le("invalid",t);break;case"textarea":le("invalid",t),L1(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||OS(t.textContent,n)?(i.popover!=null&&(le("beforetoggle",t),le("toggle",t)),i.onScroll!=null&&le("scroll",t),i.onScrollEnd!=null&&le("scrollend",t),i.onClick!=null&&(t.onclick=Oa),t=!0):t=!1,t||Ir(e,!0)}function l_(e){for(_n=e.return;_n;)switch(_n.tag){case 5:case 31:case 13:Ai=!1;return;case 27:case 3:Ai=!0;return;default:_n=_n.return}}function uo(e){if(e!==_n)return!1;if(!de)return l_(e),de=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||tg(e.type,e.memoizedProps)),n=!n),n&&ze&&Ir(e),l_(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(317));ze=Z_(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(317));ze=Z_(e)}else t===27?(t=ze,Fr(e.type)?(e=ag,ag=null,ze=e):ze=t):ze=_n?Ri(e.stateNode.nextSibling):null;return!0}function gs(){ze=_n=null,de=!1}function Wp(){var e=Ar;return e!==null&&(qn===null?qn=e:qn.push.apply(qn,e),Ar=null),e}function Sc(e){Ar===null?Ar=[e]:Ar.push(e)}var Lm=na(null),Es=null,Ia=null;function gr(e,t,n){De(Lm,t._currentValue),t._currentValue=n}function Pa(e){e._currentValue=Lm.current,pn(Lm)}function Um(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Dm(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var r=a.dependencies;if(r!==null){var s=a.child;r=r.firstContext;t:for(;r!==null;){var o=r;r=a;for(var l=0;l<t.length;l++)if(o.context===t[l]){r.lanes|=n,o=r.alternate,o!==null&&(o.lanes|=n),Um(r.return,n,e),i||(s=null);break t}r=o.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(nt(341));s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),Um(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function qo(e,t,n,i){e=null;for(var a=t,r=!1;a!==null;){if(!r){if((a.flags&524288)!==0)r=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(nt(387));if(s=s.memoizedProps,s!==null){var o=a.type;di(a.pendingProps.value,s.value)||(e!==null?e.push(o):e=[o])}}else if(a===Rh.current){if(s=a.alternate,s===null)throw Error(nt(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(wc):e=[wc])}a=a.return}e!==null&&Dm(t,e,n,i),t.flags|=262144}function Bh(e){for(e=e.firstContext;e!==null;){if(!di(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function vs(e){Es=e,Ia=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xn(e){return $1(Es,e)}function ih(e,t){return Es===null&&vs(e),$1(e,t)}function $1(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ia===null){if(e===null)throw Error(nt(308));Ia=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ia=Ia.next=t;return n}var eA=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},nA=on.unstable_scheduleCallback,iA=on.unstable_NormalPriority,tn={$$typeof:Na,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Tg(){return{controller:new eA,data:new Map,refCount:0}}function Bc(e){e.refCount--,e.refCount===0&&nA(iA,function(){e.controller.abort()})}var sc=null,Nm=0,Po=0,Lo=null;function aA(e,t){if(sc===null){var n=sc=[];Nm=0,Po=Jg(),Lo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Nm++,t.then(c_,c_),t}function c_(){if(--Nm===0&&sc!==null){Lo!==null&&(Lo.status="fulfilled");var e=sc;sc=null,Po=0,Lo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function rA(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var u_=Ot.S;Ot.S=function(e,t){fS=li(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&aA(e,t),u_!==null&&u_(e,t)};var fs=na(null);function Eg(){var e=fs.current;return e!==null?e:Re.pooledCache}function yh(e,t){t===null?De(fs,fs.current):De(fs,t.pool)}function tx(){var e=Eg();return e===null?null:{parent:tn._currentValue,pool:e}}var Yo=Error(nt(460)),Ag=Error(nt(474)),cd=Error(nt(542)),Ph={then:function(){}};function h_(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ex(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Oa,Oa),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,f_(e),e;default:if(typeof t.status=="string")t.then(Oa,Oa);else{if(e=Re,e!==null&&100<e.shellSuspendCounter)throw Error(nt(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=i}},function(i){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,f_(e),e}throw ps=t,Yo}}function cs(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ps=n,Yo):n}}var ps=null;function d_(){if(ps===null)throw Error(nt(459));var e=ps;return ps=null,e}function f_(e){if(e===Yo||e===cd)throw Error(nt(483))}var Uo=null,Mc=0;function ah(e){var t=Mc;return Mc+=1,Uo===null&&(Uo=[]),ex(Uo,e,t)}function ql(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function rh(e,t){throw t.$$typeof===jT?Error(nt(525)):(e=Object.prototype.toString.call(t),Error(nt(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function nx(e){function t(p,m){if(e){var g=p.deletions;g===null?(p.deletions=[m],p.flags|=16):g.push(m)}}function n(p,m){if(!e)return null;for(;m!==null;)t(p,m),m=m.sibling;return null}function i(p){for(var m=new Map;p!==null;)p.key!==null?m.set(p.key,p):m.set(p.index,p),p=p.sibling;return m}function a(p,m){return p=Ba(p,m),p.index=0,p.sibling=null,p}function r(p,m,g){return p.index=g,e?(g=p.alternate,g!==null?(g=g.index,g<m?(p.flags|=67108866,m):g):(p.flags|=67108866,m)):(p.flags|=1048576,m)}function s(p){return e&&p.alternate===null&&(p.flags|=67108866),p}function o(p,m,g,x){return m===null||m.tag!==6?(m=Xp(g,p.mode,x),m.return=p,m):(m=a(m,g),m.return=p,m)}function l(p,m,g,x){var b=g.type;return b===mo?u(p,m,g.props.children,x,g.key):m!==null&&(m.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===pr&&cs(b)===m.type)?(m=a(m,g.props),ql(m,g),m.return=p,m):(m=vh(g.type,g.key,g.props,null,p.mode,x),ql(m,g),m.return=p,m)}function c(p,m,g,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==g.containerInfo||m.stateNode.implementation!==g.implementation?(m=jp(g,p.mode,x),m.return=p,m):(m=a(m,g.children||[]),m.return=p,m)}function u(p,m,g,x,b){return m===null||m.tag!==7?(m=ds(g,p.mode,x,b),m.return=p,m):(m=a(m,g),m.return=p,m)}function d(p,m,g){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Xp(""+m,p.mode,g),m.return=p,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ju:return g=vh(m.type,m.key,m.props,null,p.mode,g),ql(g,m),g.return=p,g;case Ql:return m=jp(m,p.mode,g),m.return=p,m;case pr:return m=cs(m),d(p,m,g)}if($l(m)||jl(m))return m=ds(m,p.mode,g,null),m.return=p,m;if(typeof m.then=="function")return d(p,ah(m),g);if(m.$$typeof===Na)return d(p,ih(p,m),g);rh(p,m)}return null}function h(p,m,g,x){var b=m!==null?m.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return b!==null?null:o(p,m,""+g,x);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ju:return g.key===b?l(p,m,g,x):null;case Ql:return g.key===b?c(p,m,g,x):null;case pr:return g=cs(g),h(p,m,g,x)}if($l(g)||jl(g))return b!==null?null:u(p,m,g,x,null);if(typeof g.then=="function")return h(p,m,ah(g),x);if(g.$$typeof===Na)return h(p,m,ih(p,g),x);rh(p,g)}return null}function f(p,m,g,x,b){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return p=p.get(g)||null,o(m,p,""+x,b);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ju:return p=p.get(x.key===null?g:x.key)||null,l(m,p,x,b);case Ql:return p=p.get(x.key===null?g:x.key)||null,c(m,p,x,b);case pr:return x=cs(x),f(p,m,g,x,b)}if($l(x)||jl(x))return p=p.get(g)||null,u(m,p,x,b,null);if(typeof x.then=="function")return f(p,m,g,ah(x),b);if(x.$$typeof===Na)return f(p,m,g,ih(m,x),b);rh(m,x)}return null}function y(p,m,g,x){for(var b=null,A=null,C=m,N=m=0,U=null;C!==null&&N<g.length;N++){C.index>N?(U=C,C=null):U=C.sibling;var P=h(p,C,g[N],x);if(P===null){C===null&&(C=U);break}e&&C&&P.alternate===null&&t(p,C),m=r(P,m,N),A===null?b=P:A.sibling=P,A=P,C=U}if(N===g.length)return n(p,C),de&&Ua(p,N),b;if(C===null){for(;N<g.length;N++)C=d(p,g[N],x),C!==null&&(m=r(C,m,N),A===null?b=C:A.sibling=C,A=C);return de&&Ua(p,N),b}for(C=i(C);N<g.length;N++)U=f(C,p,N,g[N],x),U!==null&&(e&&U.alternate!==null&&C.delete(U.key===null?N:U.key),m=r(U,m,N),A===null?b=U:A.sibling=U,A=U);return e&&C.forEach(function(F){return t(p,F)}),de&&Ua(p,N),b}function _(p,m,g,x){if(g==null)throw Error(nt(151));for(var b=null,A=null,C=m,N=m=0,U=null,P=g.next();C!==null&&!P.done;N++,P=g.next()){C.index>N?(U=C,C=null):U=C.sibling;var F=h(p,C,P.value,x);if(F===null){C===null&&(C=U);break}e&&C&&F.alternate===null&&t(p,C),m=r(F,m,N),A===null?b=F:A.sibling=F,A=F,C=U}if(P.done)return n(p,C),de&&Ua(p,N),b;if(C===null){for(;!P.done;N++,P=g.next())P=d(p,P.value,x),P!==null&&(m=r(P,m,N),A===null?b=P:A.sibling=P,A=P);return de&&Ua(p,N),b}for(C=i(C);!P.done;N++,P=g.next())P=f(C,p,N,P.value,x),P!==null&&(e&&P.alternate!==null&&C.delete(P.key===null?N:P.key),m=r(P,m,N),A===null?b=P:A.sibling=P,A=P);return e&&C.forEach(function(G){return t(p,G)}),de&&Ua(p,N),b}function v(p,m,g,x){if(typeof g=="object"&&g!==null&&g.type===mo&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Ju:t:{for(var b=g.key;m!==null;){if(m.key===b){if(b=g.type,b===mo){if(m.tag===7){n(p,m.sibling),x=a(m,g.props.children),x.return=p,p=x;break t}}else if(m.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===pr&&cs(b)===m.type){n(p,m.sibling),x=a(m,g.props),ql(x,g),x.return=p,p=x;break t}n(p,m);break}else t(p,m);m=m.sibling}g.type===mo?(x=ds(g.props.children,p.mode,x,g.key),x.return=p,p=x):(x=vh(g.type,g.key,g.props,null,p.mode,x),ql(x,g),x.return=p,p=x)}return s(p);case Ql:t:{for(b=g.key;m!==null;){if(m.key===b)if(m.tag===4&&m.stateNode.containerInfo===g.containerInfo&&m.stateNode.implementation===g.implementation){n(p,m.sibling),x=a(m,g.children||[]),x.return=p,p=x;break t}else{n(p,m);break}else t(p,m);m=m.sibling}x=jp(g,p.mode,x),x.return=p,p=x}return s(p);case pr:return g=cs(g),v(p,m,g,x)}if($l(g))return y(p,m,g,x);if(jl(g)){if(b=jl(g),typeof b!="function")throw Error(nt(150));return g=b.call(g),_(p,m,g,x)}if(typeof g.then=="function")return v(p,m,ah(g),x);if(g.$$typeof===Na)return v(p,m,ih(p,g),x);rh(p,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,m!==null&&m.tag===6?(n(p,m.sibling),x=a(m,g),x.return=p,p=x):(n(p,m),x=Xp(g,p.mode,x),x.return=p,p=x),s(p)):n(p,m)}return function(p,m,g,x){try{Mc=0;var b=v(p,m,g,x);return Uo=null,b}catch(C){if(C===Yo||C===cd)throw C;var A=si(29,C,null,p.mode);return A.lanes=x,A.return=p,A}finally{}}}var ys=nx(!0),ix=nx(!1),mr=!1;function wg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Om(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function wr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Rr(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(me&2)!==0){var a=i.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),i.pending=t,t=Oh(e),Y1(e,null,n),t}return ld(e,i,t,n),Oh(e)}function oc(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,S1(e,n)}}function qp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var s={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?a=r=s:r=r.next=s,n=n.next}while(n!==null);r===null?a=r=t:r=r.next=t}else a=r=t;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:r,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Im=!1;function lc(){if(Im){var e=Lo;if(e!==null)throw e}}function cc(e,t,n,i){Im=!1;var a=e.updateQueue;mr=!1;var r=a.firstBaseUpdate,s=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,c=l.next;l.next=null,s===null?r=c:s.next=c,s=l;var u=e.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==s&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(r!==null){var d=a.baseState;s=0,u=c=l=null,o=r;do{var h=o.lane&-536870913,f=h!==o.lane;if(f?(he&h)===h:(i&h)===h){h!==0&&h===Po&&(Im=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var y=e,_=o;h=t;var v=n;switch(_.tag){case 1:if(y=_.payload,typeof y=="function"){d=y.call(v,d,h);break t}d=y;break t;case 3:y.flags=y.flags&-65537|128;case 0:if(y=_.payload,h=typeof y=="function"?y.call(v,d,h):y,h==null)break t;d=Fe({},d,h);break t;case 2:mr=!0}}h=o.callback,h!==null&&(e.flags|=64,f&&(e.flags|=8192),f=a.callbacks,f===null?a.callbacks=[h]:f.push(h))}else f={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,l=d):u=u.next=f,s|=h;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;f=o,o=f.next,f.next=null,a.lastBaseUpdate=f,a.shared.pending=null}}while(!0);u===null&&(l=d),a.baseState=l,a.firstBaseUpdate=c,a.lastBaseUpdate=u,r===null&&(a.shared.lanes=0),Pr|=s,e.lanes=s,e.memoizedState=d}}function ax(e,t){if(typeof e!="function")throw Error(nt(191,e));e.call(t)}function rx(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ax(n[e],t)}var zo=na(null),zh=na(0);function p_(e,t){e=ka,De(zh,e),De(zo,t),ka=e|t.baseLanes}function Bm(){De(zh,ka),De(zo,zo.current)}function Rg(){ka=zh.current,pn(zo),pn(zh)}var fi=na(null),wi=null;function vr(e){var t=e.alternate;De(Je,Je.current&1),De(fi,e),wi===null&&(t===null||zo.current!==null||t.memoizedState!==null)&&(wi=e)}function Pm(e){De(Je,Je.current),De(fi,e),wi===null&&(wi=e)}function sx(e){e.tag===22?(De(Je,Je.current),De(fi,e),wi===null&&(wi=e)):yr(e)}function yr(){De(Je,Je.current),De(fi,fi.current)}function ri(e){pn(fi),wi===e&&(wi=null),pn(Je)}var Je=na(0);function Fh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||ng(n)||ig(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ha=0,jt=null,Ae=null,Qe=null,Hh=!1,Do=!1,_s=!1,Gh=0,bc=0,No=null,sA=0;function We(){throw Error(nt(321))}function Cg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!di(e[n],t[n]))return!1;return!0}function Lg(e,t,n,i,a,r){return Ha=r,jt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ot.H=e===null||e.memoizedState===null?Px:Gg,_s=!1,r=n(i,a),_s=!1,Do&&(r=lx(t,n,i,a)),ox(e),r}function ox(e){Ot.H=Tc;var t=Ae!==null&&Ae.next!==null;if(Ha=0,Qe=Ae=jt=null,Hh=!1,bc=0,No=null,t)throw Error(nt(300));e===null||en||(e=e.dependencies,e!==null&&Bh(e)&&(en=!0))}function lx(e,t,n,i){jt=e;var a=0;do{if(Do&&(No=null),bc=0,Do=!1,25<=a)throw Error(nt(301));if(a+=1,Qe=Ae=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}Ot.H=zx,r=t(n,i)}while(Do);return r}function oA(){var e=Ot.H,t=e.useState()[0];return t=typeof t.then=="function"?Pc(t):t,e=e.useState()[0],(Ae!==null?Ae.memoizedState:null)!==e&&(jt.flags|=1024),t}function Ug(){var e=Gh!==0;return Gh=0,e}function Dg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Ng(e){if(Hh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Hh=!1}Ha=0,Qe=Ae=jt=null,Do=!1,bc=Gh=0,No=null}function In(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qe===null?jt.memoizedState=Qe=e:Qe=Qe.next=e,Qe}function Ze(){if(Ae===null){var e=jt.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var t=Qe===null?jt.memoizedState:Qe.next;if(t!==null)Qe=t,Ae=e;else{if(e===null)throw jt.alternate===null?Error(nt(467)):Error(nt(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},Qe===null?jt.memoizedState=Qe=e:Qe=Qe.next=e}return Qe}function ud(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Pc(e){var t=bc;return bc+=1,No===null&&(No=[]),e=ex(No,e,t),t=jt,(Qe===null?t.memoizedState:Qe.next)===null&&(t=t.alternate,Ot.H=t===null||t.memoizedState===null?Px:Gg),e}function hd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Pc(e);if(e.$$typeof===Na)return xn(e)}throw Error(nt(438,String(e)))}function Og(e){var t=null,n=jt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=jt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=ud(),jt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=WT;return t.index++,n}function Ga(e,t){return typeof t=="function"?t(e):t}function _h(e){var t=Ze();return Ig(t,Ae,e)}function Ig(e,t,n){var i=e.queue;if(i===null)throw Error(nt(311));i.lastRenderedReducer=n;var a=e.baseQueue,r=i.pending;if(r!==null){if(a!==null){var s=a.next;a.next=r.next,r.next=s}t.baseQueue=a=r,i.pending=null}if(r=e.baseState,a===null)e.memoizedState=r;else{t=a.next;var o=s=null,l=null,c=t,u=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(he&d)===d:(Ha&d)===d){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Po&&(u=!0);else if((Ha&h)===h){c=c.next,h===Po&&(u=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,s=r):l=l.next=d,jt.lanes|=h,Pr|=h;d=c.action,_s&&n(r,d),r=c.hasEagerState?c.eagerState:n(r,d)}else h={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,s=r):l=l.next=h,jt.lanes|=d,Pr|=d;c=c.next}while(c!==null&&c!==t);if(l===null?s=r:l.next=o,!di(r,e.memoizedState)&&(en=!0,u&&(n=Lo,n!==null)))throw n;e.memoizedState=r,e.baseState=s,e.baseQueue=l,i.lastRenderedState=r}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Yp(e){var t=Ze(),n=t.queue;if(n===null)throw Error(nt(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,r=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do r=e(r,s.action),s=s.next;while(s!==a);di(r,t.memoizedState)||(en=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,i]}function cx(e,t,n){var i=jt,a=Ze(),r=de;if(r){if(n===void 0)throw Error(nt(407));n=n()}else n=t();var s=!di((Ae||a).memoizedState,n);if(s&&(a.memoizedState=n,en=!0),a=a.queue,Bg(dx.bind(null,i,a,e),[e]),a.getSnapshot!==t||s||Qe!==null&&Qe.memoizedState.tag&1){if(i.flags|=2048,Fo(9,{destroy:void 0},hx.bind(null,i,a,n,t),null),Re===null)throw Error(nt(349));r||(Ha&127)!==0||ux(i,t,n)}return n}function ux(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=jt.updateQueue,t===null?(t=ud(),jt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function hx(e,t,n,i){t.value=n,t.getSnapshot=i,fx(t)&&px(e)}function dx(e,t,n){return n(function(){fx(t)&&px(e)})}function fx(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!di(e,n)}catch{return!0}}function px(e){var t=Ts(e,2);t!==null&&Yn(t,e,2)}function zm(e){var t=In();if(typeof e=="function"){var n=e;if(e=n(),_s){xr(!0);try{n()}finally{xr(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:e},t}function mx(e,t,n,i){return e.baseState=n,Ig(e,Ae,typeof i=="function"?i:Ga)}function lA(e,t,n,i,a){if(fd(e))throw Error(nt(485));if(e=t.action,e!==null){var r={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){r.listeners.push(s)}};Ot.T!==null?n(!0):r.isTransition=!1,i(r),n=t.pending,n===null?(r.next=t.pending=r,gx(t,r)):(r.next=n.next,t.pending=n.next=r)}}function gx(e,t){var n=t.action,i=t.payload,a=e.state;if(t.isTransition){var r=Ot.T,s={};Ot.T=s;try{var o=n(a,i),l=Ot.S;l!==null&&l(s,o),m_(e,t,o)}catch(c){Fm(e,t,c)}finally{r!==null&&s.types!==null&&(r.types=s.types),Ot.T=r}}else try{r=n(a,i),m_(e,t,r)}catch(c){Fm(e,t,c)}}function m_(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){g_(e,t,i)},function(i){return Fm(e,t,i)}):g_(e,t,n)}function g_(e,t,n){t.status="fulfilled",t.value=n,vx(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,gx(e,n)))}function Fm(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,vx(t),t=t.next;while(t!==i)}e.action=null}function vx(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function yx(e,t){return t}function v_(e,t){if(de){var n=Re.formState;if(n!==null){t:{var i=jt;if(de){if(ze){e:{for(var a=ze,r=Ai;a.nodeType!==8;){if(!r){a=null;break e}if(a=Ri(a.nextSibling),a===null){a=null;break e}}r=a.data,a=r==="F!"||r==="F"?a:null}if(a){ze=Ri(a.nextSibling),i=a.data==="F!";break t}}Ir(i)}i=!1}i&&(t=n[0])}}return n=In(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yx,lastRenderedState:t},n.queue=i,n=Ox.bind(null,jt,i),i.dispatch=n,i=zm(!1),r=Hg.bind(null,jt,!1,i.queue),i=In(),a={state:t,dispatch:null,action:e,pending:null},i.queue=a,n=lA.bind(null,jt,a,r,n),a.dispatch=n,i.memoizedState=e,[t,n,!1]}function y_(e){var t=Ze();return _x(t,Ae,e)}function _x(e,t,n){if(t=Ig(e,t,yx)[0],e=_h(Ga)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Pc(t)}catch(s){throw s===Yo?cd:s}else i=t;t=Ze();var a=t.queue,r=a.dispatch;return n!==t.memoizedState&&(jt.flags|=2048,Fo(9,{destroy:void 0},cA.bind(null,a,n),null)),[i,r,e]}function cA(e,t){e.action=t}function __(e){var t=Ze(),n=Ae;if(n!==null)return _x(t,n,e);Ze(),t=t.memoizedState,n=Ze();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Fo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=jt.updateQueue,t===null&&(t=ud(),jt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function xx(){return Ze().memoizedState}function xh(e,t,n,i){var a=In();jt.flags|=e,a.memoizedState=Fo(1|t,{destroy:void 0},n,i===void 0?null:i)}function dd(e,t,n,i){var a=Ze();i=i===void 0?null:i;var r=a.memoizedState.inst;Ae!==null&&i!==null&&Cg(i,Ae.memoizedState.deps)?a.memoizedState=Fo(t,r,n,i):(jt.flags|=e,a.memoizedState=Fo(1|t,r,n,i))}function x_(e,t){xh(8390656,8,e,t)}function Bg(e,t){dd(2048,8,e,t)}function uA(e){jt.flags|=4;var t=jt.updateQueue;if(t===null)t=ud(),jt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Sx(e){var t=Ze().memoizedState;return uA({ref:t,nextImpl:e}),function(){if((me&2)!==0)throw Error(nt(440));return t.impl.apply(void 0,arguments)}}function Mx(e,t){return dd(4,2,e,t)}function bx(e,t){return dd(4,4,e,t)}function Tx(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ex(e,t,n){n=n!=null?n.concat([e]):null,dd(4,4,Tx.bind(null,t,e),n)}function Pg(){}function Ax(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Cg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function wx(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Cg(t,i[1]))return i[0];if(i=e(),_s){xr(!0);try{e()}finally{xr(!1)}}return n.memoizedState=[i,t],i}function zg(e,t,n){return n===void 0||(Ha&1073741824)!==0&&(he&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=mS(),jt.lanes|=e,Pr|=e,n)}function Rx(e,t,n,i){return di(n,t)?n:zo.current!==null?(e=zg(e,n,i),di(e,t)||(en=!0),e):(Ha&42)===0||(Ha&1073741824)!==0&&(he&261930)===0?(en=!0,e.memoizedState=n):(e=mS(),jt.lanes|=e,Pr|=e,t)}function Cx(e,t,n,i,a){var r=ge.p;ge.p=r!==0&&8>r?r:8;var s=Ot.T,o={};Ot.T=o,Hg(e,!1,t,n);try{var l=a(),c=Ot.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=rA(l,i);uc(e,t,u,hi(e))}else uc(e,t,i,hi(e))}catch(d){uc(e,t,{then:function(){},status:"rejected",reason:d},hi())}finally{ge.p=r,s!==null&&o.types!==null&&(s.types=o.types),Ot.T=s}}function hA(){}function Hm(e,t,n,i){if(e.tag!==5)throw Error(nt(476));var a=Lx(e).queue;Cx(e,a,t,hs,n===null?hA:function(){return Ux(e),n(i)})}function Lx(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:hs,baseState:hs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:hs},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ux(e){var t=Lx(e);t.next===null&&(t=e.alternate.memoizedState),uc(e,t.next.queue,{},hi())}function Fg(){return xn(wc)}function Dx(){return Ze().memoizedState}function Nx(){return Ze().memoizedState}function dA(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=hi();e=wr(n);var i=Rr(t,e,n);i!==null&&(Yn(i,t,n),oc(i,t,n)),t={cache:Tg()},e.payload=t;return}t=t.return}}function fA(e,t,n){var i=hi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},fd(e)?Ix(t,n):(n=xg(e,t,n,i),n!==null&&(Yn(n,e,i),Bx(n,t,i)))}function Ox(e,t,n){var i=hi();uc(e,t,n,i)}function uc(e,t,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(fd(e))Ix(t,a);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var s=t.lastRenderedState,o=r(s,n);if(a.hasEagerState=!0,a.eagerState=o,di(o,s))return ld(e,t,a,0),Re===null&&od(),!1}catch{}finally{}if(n=xg(e,t,a,i),n!==null)return Yn(n,e,i),Bx(n,t,i),!0}return!1}function Hg(e,t,n,i){if(i={lane:2,revertLane:Jg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},fd(e)){if(t)throw Error(nt(479))}else t=xg(e,n,i,2),t!==null&&Yn(t,e,2)}function fd(e){var t=e.alternate;return e===jt||t!==null&&t===jt}function Ix(e,t){Do=Hh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Bx(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,S1(e,n)}}var Tc={readContext:xn,use:hd,useCallback:We,useContext:We,useEffect:We,useImperativeHandle:We,useLayoutEffect:We,useInsertionEffect:We,useMemo:We,useReducer:We,useRef:We,useState:We,useDebugValue:We,useDeferredValue:We,useTransition:We,useSyncExternalStore:We,useId:We,useHostTransitionStatus:We,useFormState:We,useActionState:We,useOptimistic:We,useMemoCache:We,useCacheRefresh:We};Tc.useEffectEvent=We;var Px={readContext:xn,use:hd,useCallback:function(e,t){return In().memoizedState=[e,t===void 0?null:t],e},useContext:xn,useEffect:x_,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,xh(4194308,4,Tx.bind(null,t,e),n)},useLayoutEffect:function(e,t){return xh(4194308,4,e,t)},useInsertionEffect:function(e,t){xh(4,2,e,t)},useMemo:function(e,t){var n=In();t=t===void 0?null:t;var i=e();if(_s){xr(!0);try{e()}finally{xr(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=In();if(n!==void 0){var a=n(t);if(_s){xr(!0);try{n(t)}finally{xr(!1)}}}else a=t;return i.memoizedState=i.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},i.queue=e,e=e.dispatch=fA.bind(null,jt,e),[i.memoizedState,e]},useRef:function(e){var t=In();return e={current:e},t.memoizedState=e},useState:function(e){e=zm(e);var t=e.queue,n=Ox.bind(null,jt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Pg,useDeferredValue:function(e,t){var n=In();return zg(n,e,t)},useTransition:function(){var e=zm(!1);return e=Cx.bind(null,jt,e.queue,!0,!1),In().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=jt,a=In();if(de){if(n===void 0)throw Error(nt(407));n=n()}else{if(n=t(),Re===null)throw Error(nt(349));(he&127)!==0||ux(i,t,n)}a.memoizedState=n;var r={value:n,getSnapshot:t};return a.queue=r,x_(dx.bind(null,i,r,e),[e]),i.flags|=2048,Fo(9,{destroy:void 0},hx.bind(null,i,r,n,t),null),n},useId:function(){var e=In(),t=Re.identifierPrefix;if(de){var n=$i,i=Qi;n=(i&~(1<<32-ui(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Gh++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=sA++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Fg,useFormState:v_,useActionState:v_,useOptimistic:function(e){var t=In();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Hg.bind(null,jt,!0,n),n.dispatch=t,[e,t]},useMemoCache:Og,useCacheRefresh:function(){return In().memoizedState=dA.bind(null,jt)},useEffectEvent:function(e){var t=In(),n={impl:e};return t.memoizedState=n,function(){if((me&2)!==0)throw Error(nt(440));return n.impl.apply(void 0,arguments)}}},Gg={readContext:xn,use:hd,useCallback:Ax,useContext:xn,useEffect:Bg,useImperativeHandle:Ex,useInsertionEffect:Mx,useLayoutEffect:bx,useMemo:wx,useReducer:_h,useRef:xx,useState:function(){return _h(Ga)},useDebugValue:Pg,useDeferredValue:function(e,t){var n=Ze();return Rx(n,Ae.memoizedState,e,t)},useTransition:function(){var e=_h(Ga)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:Pc(e),t]},useSyncExternalStore:cx,useId:Dx,useHostTransitionStatus:Fg,useFormState:y_,useActionState:y_,useOptimistic:function(e,t){var n=Ze();return mx(n,Ae,e,t)},useMemoCache:Og,useCacheRefresh:Nx};Gg.useEffectEvent=Sx;var zx={readContext:xn,use:hd,useCallback:Ax,useContext:xn,useEffect:Bg,useImperativeHandle:Ex,useInsertionEffect:Mx,useLayoutEffect:bx,useMemo:wx,useReducer:Yp,useRef:xx,useState:function(){return Yp(Ga)},useDebugValue:Pg,useDeferredValue:function(e,t){var n=Ze();return Ae===null?zg(n,e,t):Rx(n,Ae.memoizedState,e,t)},useTransition:function(){var e=Yp(Ga)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:Pc(e),t]},useSyncExternalStore:cx,useId:Dx,useHostTransitionStatus:Fg,useFormState:__,useActionState:__,useOptimistic:function(e,t){var n=Ze();return Ae!==null?mx(n,Ae,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Og,useCacheRefresh:Nx};zx.useEffectEvent=Sx;function Jp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Fe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Gm={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=hi(),a=wr(i);a.payload=t,n!=null&&(a.callback=n),t=Rr(e,a,i),t!==null&&(Yn(t,e,i),oc(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=hi(),a=wr(i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Rr(e,a,i),t!==null&&(Yn(t,e,i),oc(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=hi(),i=wr(n);i.tag=2,t!=null&&(i.callback=t),t=Rr(e,i,n),t!==null&&(Yn(t,e,n),oc(t,e,n))}};function S_(e,t,n,i,a,r,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,r,s):t.prototype&&t.prototype.isPureReactComponent?!_c(n,i)||!_c(a,r):!0}function M_(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Gm.enqueueReplaceState(t,t.state,null)}function xs(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Fe({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function Fx(e){Nh(e)}function Hx(e){console.error(e)}function Gx(e){Nh(e)}function Vh(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function b_(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Vm(e,t,n){return n=wr(n),n.tag=3,n.payload={element:null},n.callback=function(){Vh(e,t)},n}function Vx(e){return e=wr(e),e.tag=3,e}function kx(e,t,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var r=i.value;e.payload=function(){return a(r)},e.callback=function(){b_(t,n,i)}}var s=n.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){b_(t,n,i),typeof a!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function pA(e,t,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&qo(t,n,a,!0),n=fi.current,n!==null){switch(n.tag){case 31:case 13:return wi===null?qh():n.alternate===null&&qe===0&&(qe=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===Ph?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),sm(e,i,a)),!1;case 22:return n.flags|=65536,i===Ph?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),sm(e,i,a)),!1}throw Error(nt(435,n.tag))}return sm(e,i,a),qh(),!1}if(de)return t=fi.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==Cm&&(e=Error(nt(422),{cause:i}),Sc(Ei(e,n)))):(i!==Cm&&(t=Error(nt(423),{cause:i}),Sc(Ei(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=Ei(i,n),a=Vm(e.stateNode,i,a),qp(e,a),qe!==4&&(qe=2)),!1;var r=Error(nt(520),{cause:i});if(r=Ei(r,n),fc===null?fc=[r]:fc.push(r),qe!==4&&(qe=2),t===null)return!0;i=Ei(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Vm(n.stateNode,i,e),qp(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Cr===null||!Cr.has(r))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Vx(a),kx(a,e,n,i),qp(n,a),!1}n=n.return}while(n!==null);return!1}var Vg=Error(nt(461)),en=!1;function vn(e,t,n,i){t.child=e===null?ix(t,null,n,i):ys(t,e.child,n,i)}function T_(e,t,n,i,a){n=n.render;var r=t.ref;if("ref"in i){var s={};for(var o in i)o!=="ref"&&(s[o]=i[o])}else s=i;return vs(t),i=Lg(e,t,n,s,r,a),o=Ug(),e!==null&&!en?(Dg(e,t,a),Va(e,t,a)):(de&&o&&Mg(t),t.flags|=1,vn(e,t,i,a),t.child)}function E_(e,t,n,i,a){if(e===null){var r=n.type;return typeof r=="function"&&!Sg(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,Xx(e,t,r,i,a)):(e=vh(n.type,null,i,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!kg(e,a)){var s=r.memoizedProps;if(n=n.compare,n=n!==null?n:_c,n(s,i)&&e.ref===t.ref)return Va(e,t,a)}return t.flags|=1,e=Ba(r,i),e.ref=t.ref,e.return=t,t.child=e}function Xx(e,t,n,i,a){if(e!==null){var r=e.memoizedProps;if(_c(r,i)&&e.ref===t.ref)if(en=!1,t.pendingProps=i=r,kg(e,a))(e.flags&131072)!==0&&(en=!0);else return t.lanes=e.lanes,Va(e,t,a)}return km(e,t,n,i,a)}function jx(e,t,n,i){var a=i.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(i=t.child=e.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~r}else i=0,t.child=null;return A_(e,t,r,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&yh(t,r!==null?r.cachePool:null),r!==null?p_(t,r):Bm(),sx(t);else return i=t.lanes=536870912,A_(e,t,r!==null?r.baseLanes|n:n,n,i)}else r!==null?(yh(t,r.cachePool),p_(t,r),yr(t),t.memoizedState=null):(e!==null&&yh(t,null),Bm(),yr(t));return vn(e,t,a,n),t.child}function ec(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function A_(e,t,n,i,a){var r=Eg();return r=r===null?null:{parent:tn._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&yh(t,null),Bm(),sx(t),e!==null&&qo(e,t,i,!0),t.childLanes=a,null}function Sh(e,t){return t=kh({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function w_(e,t,n){return ys(t,e.child,null,n),e=Sh(t,t.pendingProps),e.flags|=2,ri(t),t.memoizedState=null,e}function mA(e,t,n){var i=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(de){if(i.mode==="hidden")return e=Sh(t,i),t.lanes=536870912,ec(null,e);if(Pm(t),(e=ze)?(e=PS(e,Ai),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Or!==null?{id:Qi,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},n=Z1(e),n.return=t,t.child=n,_n=t,ze=null)):e=null,e===null)throw Ir(t);return t.lanes=536870912,null}return Sh(t,i)}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(Pm(t),a)if(t.flags&256)t.flags&=-257,t=w_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(nt(558));else if(en||qo(e,t,n,!1),a=(n&e.childLanes)!==0,en||a){if(i=Re,i!==null&&(s=M1(i,n),s!==0&&s!==r.retryLane))throw r.retryLane=s,Ts(e,s),Yn(i,e,s),Vg;qh(),t=w_(e,t,n)}else e=r.treeContext,ze=Ri(s.nextSibling),_n=t,de=!0,Ar=null,Ai=!1,e!==null&&Q1(t,e),t=Sh(t,i),t.flags|=4096;return t}return e=Ba(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Mh(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(nt(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function km(e,t,n,i,a){return vs(t),n=Lg(e,t,n,i,void 0,a),i=Ug(),e!==null&&!en?(Dg(e,t,a),Va(e,t,a)):(de&&i&&Mg(t),t.flags|=1,vn(e,t,n,a),t.child)}function R_(e,t,n,i,a,r){return vs(t),t.updateQueue=null,n=lx(t,i,n,a),ox(e),i=Ug(),e!==null&&!en?(Dg(e,t,r),Va(e,t,r)):(de&&i&&Mg(t),t.flags|=1,vn(e,t,n,r),t.child)}function C_(e,t,n,i,a){if(vs(t),t.stateNode===null){var r=bo,s=n.contextType;typeof s=="object"&&s!==null&&(r=xn(s)),r=new n(i,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Gm,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=i,r.state=t.memoizedState,r.refs={},wg(t),s=n.contextType,r.context=typeof s=="object"&&s!==null?xn(s):bo,r.state=t.memoizedState,s=n.getDerivedStateFromProps,typeof s=="function"&&(Jp(t,n,s,i),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(s=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),s!==r.state&&Gm.enqueueReplaceState(r,r.state,null),cc(t,i,r,a),lc(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){r=t.stateNode;var o=t.memoizedProps,l=xs(n,o);r.props=l;var c=r.context,u=n.contextType;s=bo,typeof u=="object"&&u!==null&&(s=xn(u));var d=n.getDerivedStateFromProps;u=typeof d=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,u||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||c!==s)&&M_(t,r,i,s),mr=!1;var h=t.memoizedState;r.state=h,cc(t,i,r,a),lc(),c=t.memoizedState,o||h!==c||mr?(typeof d=="function"&&(Jp(t,n,d,i),c=t.memoizedState),(l=mr||S_(t,n,l,i,h,c,s))?(u||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),r.props=i,r.state=c,r.context=s,i=l):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{r=t.stateNode,Om(e,t),s=t.memoizedProps,u=xs(n,s),r.props=u,d=t.pendingProps,h=r.context,c=n.contextType,l=bo,typeof c=="object"&&c!==null&&(l=xn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s!==d||h!==l)&&M_(t,r,i,l),mr=!1,h=t.memoizedState,r.state=h,cc(t,i,r,a),lc();var f=t.memoizedState;s!==d||h!==f||mr||e!==null&&e.dependencies!==null&&Bh(e.dependencies)?(typeof o=="function"&&(Jp(t,n,o,i),f=t.memoizedState),(u=mr||S_(t,n,u,i,h,f,l)||e!==null&&e.dependencies!==null&&Bh(e.dependencies))?(c||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(i,f,l),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(i,f,l)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=f),r.props=i,r.state=f,r.context=l,i=u):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return r=i,Mh(e,t),i=(t.flags&128)!==0,r||i?(r=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&i?(t.child=ys(t,e.child,null,a),t.child=ys(t,null,n,a)):vn(e,t,n,a),t.memoizedState=r.state,e=t.child):e=Va(e,t,a),e}function L_(e,t,n,i){return gs(),t.flags|=256,vn(e,t,n,i),t.child}var Zp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Kp(e){return{baseLanes:e,cachePool:tx()}}function Qp(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=oi),e}function Wx(e,t,n){var i=t.pendingProps,a=!1,r=(t.flags&128)!==0,s;if((s=r)||(s=e!==null&&e.memoizedState===null?!1:(Je.current&2)!==0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(de){if(a?vr(t):yr(t),(e=ze)?(e=PS(e,Ai),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Or!==null?{id:Qi,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},n=Z1(e),n.return=t,t.child=n,_n=t,ze=null)):e=null,e===null)throw Ir(t);return ig(e)?t.lanes=32:t.lanes=536870912,null}var o=i.children;return i=i.fallback,a?(yr(t),a=t.mode,o=kh({mode:"hidden",children:o},a),i=ds(i,a,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,i=t.child,i.memoizedState=Kp(n),i.childLanes=Qp(e,s,n),t.memoizedState=Zp,ec(null,i)):(vr(t),Xm(t,o))}var l=e.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(r)t.flags&256?(vr(t),t.flags&=-257,t=$p(e,t,n)):t.memoizedState!==null?(yr(t),t.child=e.child,t.flags|=128,t=null):(yr(t),o=i.fallback,a=t.mode,i=kh({mode:"visible",children:i.children},a),o=ds(o,a,n,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,ys(t,e.child,null,n),i=t.child,i.memoizedState=Kp(n),i.childLanes=Qp(e,s,n),t.memoizedState=Zp,t=ec(null,i));else if(vr(t),ig(o)){if(s=o.nextSibling&&o.nextSibling.dataset,s)var c=s.dgst;s=c,i=Error(nt(419)),i.stack="",i.digest=s,Sc({value:i,source:null,stack:null}),t=$p(e,t,n)}else if(en||qo(e,t,n,!1),s=(n&e.childLanes)!==0,en||s){if(s=Re,s!==null&&(i=M1(s,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,Ts(e,i),Yn(s,e,i),Vg;ng(o)||qh(),t=$p(e,t,n)}else ng(o)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,ze=Ri(o.nextSibling),_n=t,de=!0,Ar=null,Ai=!1,e!==null&&Q1(t,e),t=Xm(t,i.children),t.flags|=4096);return t}return a?(yr(t),o=i.fallback,a=t.mode,l=e.child,c=l.sibling,i=Ba(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=Ba(c,o):(o=ds(o,a,n,null),o.flags|=2),o.return=t,i.return=t,i.sibling=o,t.child=i,ec(null,i),i=t.child,o=e.child.memoizedState,o===null?o=Kp(n):(a=o.cachePool,a!==null?(l=tn._currentValue,a=a.parent!==l?{parent:l,pool:l}:a):a=tx(),o={baseLanes:o.baseLanes|n,cachePool:a}),i.memoizedState=o,i.childLanes=Qp(e,s,n),t.memoizedState=Zp,ec(e.child,i)):(vr(t),n=e.child,e=n.sibling,n=Ba(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Xm(e,t){return t=kh({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function kh(e,t){return e=si(22,e,null,t),e.lanes=0,e}function $p(e,t,n){return ys(t,e.child,null,n),e=Xm(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function U_(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Um(e.return,t,n)}function tm(e,t,n,i,a,r){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:r}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=a,s.treeForkCount=r)}function qx(e,t,n){var i=t.pendingProps,a=i.revealOrder,r=i.tail;i=i.children;var s=Je.current,o=(s&2)!==0;if(o?(s=s&1|2,t.flags|=128):s&=1,De(Je,s),vn(e,t,i,n),i=de?xc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&U_(e,n,t);else if(e.tag===19)U_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&Fh(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),tm(t,!1,a,n,r,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Fh(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}tm(t,!0,n,null,r,i);break;case"together":tm(t,!1,null,null,void 0,i);break;default:t.memoizedState=null}return t.child}function Va(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Pr|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(qo(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(nt(153));if(t.child!==null){for(e=t.child,n=Ba(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ba(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function kg(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Bh(e)))}function gA(e,t,n){switch(t.tag){case 3:Ch(t,t.stateNode.containerInfo),gr(t,tn,e.memoizedState.cache),gs();break;case 27:case 5:ym(t);break;case 4:Ch(t,t.stateNode.containerInfo);break;case 10:gr(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Pm(t),null;break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(vr(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Wx(e,t,n):(vr(t),e=Va(e,t,n),e!==null?e.sibling:null);vr(t);break;case 19:var a=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(qo(e,t,n,!1),i=(n&t.childLanes)!==0),a){if(i)return qx(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),De(Je,Je.current),i)break;return null;case 22:return t.lanes=0,jx(e,t,n,t.pendingProps);case 24:gr(t,tn,e.memoizedState.cache)}return Va(e,t,n)}function Yx(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)en=!0;else{if(!kg(e,n)&&(t.flags&128)===0)return en=!1,gA(e,t,n);en=(e.flags&131072)!==0}else en=!1,de&&(t.flags&1048576)!==0&&K1(t,xc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=cs(t.elementType),t.type=e,typeof e=="function")Sg(e)?(i=xs(e,i),t.tag=1,t=C_(null,t,e,i,n)):(t.tag=0,t=km(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===og){t.tag=11,t=T_(null,t,e,i,n);break t}else if(a===lg){t.tag=14,t=E_(null,t,e,i,n);break t}}throw t=gm(e)||e,Error(nt(306,t,""))}}return t;case 0:return km(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=xs(i,t.pendingProps),C_(e,t,i,a,n);case 3:t:{if(Ch(t,t.stateNode.containerInfo),e===null)throw Error(nt(387));i=t.pendingProps;var r=t.memoizedState;a=r.element,Om(e,t),cc(t,i,null,n);var s=t.memoizedState;if(i=s.cache,gr(t,tn,i),i!==r.cache&&Dm(t,[tn],n,!0),lc(),i=s.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=L_(e,t,i,n);break t}else if(i!==a){a=Ei(Error(nt(424)),t),Sc(a),t=L_(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ze=Ri(e.firstChild),_n=t,de=!0,Ar=null,Ai=!0,n=ix(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(gs(),i===a){t=Va(e,t,n);break t}vn(e,t,i,n)}t=t.child}return t;case 26:return Mh(e,t),e===null?(n=$_(t.type,null,t.pendingProps,null))?t.memoizedState=n:de||(n=t.type,e=t.pendingProps,i=Kh(Er.current).createElement(n),i[yn]=t,i[Jn]=e,Sn(i,n,e),fn(i),t.stateNode=i):t.memoizedState=$_(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ym(t),e===null&&de&&(i=t.stateNode=zS(t.type,t.pendingProps,Er.current),_n=t,Ai=!0,a=ze,Fr(t.type)?(ag=a,ze=Ri(i.firstChild)):ze=a),vn(e,t,t.pendingProps.children,n),Mh(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&de&&((a=i=ze)&&(i=XA(i,t.type,t.pendingProps,Ai),i!==null?(t.stateNode=i,_n=t,ze=Ri(i.firstChild),Ai=!1,a=!0):a=!1),a||Ir(t)),ym(t),a=t.type,r=t.pendingProps,s=e!==null?e.memoizedProps:null,i=r.children,tg(a,r)?i=null:s!==null&&tg(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Lg(e,t,oA,null,null,n),wc._currentValue=a),Mh(e,t),vn(e,t,i,n),t.child;case 6:return e===null&&de&&((e=n=ze)&&(n=jA(n,t.pendingProps,Ai),n!==null?(t.stateNode=n,_n=t,ze=null,e=!0):e=!1),e||Ir(t)),null;case 13:return Wx(e,t,n);case 4:return Ch(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=ys(t,null,i,n):vn(e,t,i,n),t.child;case 11:return T_(e,t,t.type,t.pendingProps,n);case 7:return vn(e,t,t.pendingProps,n),t.child;case 8:return vn(e,t,t.pendingProps.children,n),t.child;case 12:return vn(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,gr(t,t.type,i.value),vn(e,t,i.children,n),t.child;case 9:return a=t.type._context,i=t.pendingProps.children,vs(t),a=xn(a),i=i(a),t.flags|=1,vn(e,t,i,n),t.child;case 14:return E_(e,t,t.type,t.pendingProps,n);case 15:return Xx(e,t,t.type,t.pendingProps,n);case 19:return qx(e,t,n);case 31:return mA(e,t,n);case 22:return jx(e,t,n,t.pendingProps);case 24:return vs(t),i=xn(tn),e===null?(a=Eg(),a===null&&(a=Re,r=Tg(),a.pooledCache=r,r.refCount++,r!==null&&(a.pooledCacheLanes|=n),a=r),t.memoizedState={parent:i,cache:a},wg(t),gr(t,tn,a)):((e.lanes&n)!==0&&(Om(e,t),cc(t,null,null,n),lc()),a=e.memoizedState,r=t.memoizedState,a.parent!==i?(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),gr(t,tn,i)):(i=r.cache,gr(t,tn,i),i!==a.cache&&Dm(t,[tn],n,!0))),vn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(nt(156,t.tag))}function wa(e){e.flags|=4}function em(e,t,n,i,a){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(yS())e.flags|=8192;else throw ps=Ph,Ag}else e.flags&=-16777217}function D_(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!GS(t))if(yS())e.flags|=8192;else throw ps=Ph,Ag}function sh(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?_1():536870912,e.lanes|=t,Ho|=t)}function Yl(e,t){if(!de)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Pe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&65011712,i|=a.flags&65011712,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function vA(e,t,n){var i=t.pendingProps;switch(bg(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pe(t),null;case 1:return Pe(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Pa(tn),Oo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(uo(t)?wa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Wp())),Pe(t),null;case 26:var a=t.type,r=t.memoizedState;return e===null?(wa(t),r!==null?(Pe(t),D_(t,r)):(Pe(t),em(t,a,null,i,n))):r?r!==e.memoizedState?(wa(t),Pe(t),D_(t,r)):(Pe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&wa(t),Pe(t),em(t,a,e,i,n)),null;case 27:if(Lh(t),n=Er.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&wa(t);else{if(!i){if(t.stateNode===null)throw Error(nt(166));return Pe(t),null}e=ea.current,uo(t)?o_(t,e):(e=zS(a,i,n),t.stateNode=e,wa(t))}return Pe(t),null;case 5:if(Lh(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&wa(t);else{if(!i){if(t.stateNode===null)throw Error(nt(166));return Pe(t),null}if(r=ea.current,uo(t))o_(t,r);else{var s=Kh(Er.current);switch(r){case 1:r=s.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:r=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":r=s.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":r=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":r=s.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof i.is=="string"?s.createElement("select",{is:i.is}):s.createElement("select"),i.multiple?r.multiple=!0:i.size&&(r.size=i.size);break;default:r=typeof i.is=="string"?s.createElement(a,{is:i.is}):s.createElement(a)}}r[yn]=t,r[Jn]=i;t:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)r.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break t;for(;s.sibling===null;){if(s.return===null||s.return===t)break t;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=r;t:switch(Sn(r,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&wa(t)}}return Pe(t),em(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&wa(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(nt(166));if(e=Er.current,uo(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,a=_n,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}e[yn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||OS(e.nodeValue,n)),e||Ir(t,!0)}else e=Kh(e).createTextNode(i),e[yn]=t,t.stateNode=e}return Pe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=uo(t),n!==null){if(e===null){if(!i)throw Error(nt(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(557));e[yn]=t}else gs(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),e=!1}else n=Wp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ri(t),t):(ri(t),null);if((t.flags&128)!==0)throw Error(nt(558))}return Pe(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=uo(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(nt(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(nt(317));a[yn]=t}else gs(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),a=!1}else a=Wp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(ri(t),t):(ri(t),null)}return ri(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),sh(t,t.updateQueue),Pe(t),null);case 4:return Oo(),e===null&&Zg(t.stateNode.containerInfo),Pe(t),null;case 10:return Pa(t.type),Pe(t),null;case 19:if(pn(Je),i=t.memoizedState,i===null)return Pe(t),null;if(a=(t.flags&128)!==0,r=i.rendering,r===null)if(a)Yl(i,!1);else{if(qe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Fh(e),r!==null){for(t.flags|=128,Yl(i,!1),e=r.updateQueue,t.updateQueue=e,sh(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)J1(n,e),n=n.sibling;return De(Je,Je.current&1|2),de&&Ua(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&li()>jh&&(t.flags|=128,a=!0,Yl(i,!1),t.lanes=4194304)}else{if(!a)if(e=Fh(r),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,sh(t,e),Yl(i,!0),i.tail===null&&i.tailMode==="hidden"&&!r.alternate&&!de)return Pe(t),null}else 2*li()-i.renderingStartTime>jh&&n!==536870912&&(t.flags|=128,a=!0,Yl(i,!1),t.lanes=4194304);i.isBackwards?(r.sibling=t.child,t.child=r):(e=i.last,e!==null?e.sibling=r:t.child=r,i.last=r)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=li(),e.sibling=null,n=Je.current,De(Je,a?n&1|2:n&1),de&&Ua(t,i.treeForkCount),e):(Pe(t),null);case 22:case 23:return ri(t),Rg(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Pe(t),t.subtreeFlags&6&&(t.flags|=8192)):Pe(t),n=t.updateQueue,n!==null&&sh(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&pn(fs),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Pa(tn),Pe(t),null;case 25:return null;case 30:return null}throw Error(nt(156,t.tag))}function yA(e,t){switch(bg(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Pa(tn),Oo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Lh(t),null;case 31:if(t.memoizedState!==null){if(ri(t),t.alternate===null)throw Error(nt(340));gs()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ri(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(nt(340));gs()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return pn(Je),null;case 4:return Oo(),null;case 10:return Pa(t.type),null;case 22:case 23:return ri(t),Rg(),e!==null&&pn(fs),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Pa(tn),null;case 25:return null;default:return null}}function Jx(e,t){switch(bg(t),t.tag){case 3:Pa(tn),Oo();break;case 26:case 27:case 5:Lh(t);break;case 4:Oo();break;case 31:t.memoizedState!==null&&ri(t);break;case 13:ri(t);break;case 19:pn(Je);break;case 10:Pa(t.type);break;case 22:case 23:ri(t),Rg(),e!==null&&pn(fs);break;case 24:Pa(tn)}}function zc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&e)===e){i=void 0;var r=n.create,s=n.inst;i=r(),s.destroy=i}n=n.next}while(n!==a)}}catch(o){Me(t,t.return,o)}}function Br(e,t,n){try{var i=t.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var r=a.next;i=r;do{if((i.tag&e)===e){var s=i.inst,o=s.destroy;if(o!==void 0){s.destroy=void 0,a=t;var l=n,c=o;try{c()}catch(u){Me(a,l,u)}}}i=i.next}while(i!==r)}}catch(u){Me(t,t.return,u)}}function Zx(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{rx(t,n)}catch(i){Me(e,e.return,i)}}}function Kx(e,t,n){n.props=xs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Me(e,t,i)}}function hc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(a){Me(e,t,a)}}function ta(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){Me(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Me(e,t,a)}else n.current=null}function Qx(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){Me(e,e.return,a)}}function nm(e,t,n){try{var i=e.stateNode;zA(i,e.type,n,t),i[Jn]=t}catch(a){Me(e,e.return,a)}}function $x(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Fr(e.type)||e.tag===4}function im(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||$x(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Fr(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function jm(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Oa));else if(i!==4&&(i===27&&Fr(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(jm(e,t,n),e=e.sibling;e!==null;)jm(e,t,n),e=e.sibling}function Xh(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Fr(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Xh(e,t,n),e=e.sibling;e!==null;)Xh(e,t,n),e=e.sibling}function tS(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Sn(t,i,n),t[yn]=e,t[Jn]=n}catch(r){Me(e,e.return,r)}}var Da=!1,$e=!1,am=!1,N_=typeof WeakSet=="function"?WeakSet:Set,dn=null;function _A(e,t){if(e=e.containerInfo,Qm=ed,e=G1(e),yg(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else t:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break t}var s=0,o=-1,l=-1,c=0,u=0,d=e,h=null;e:for(;;){for(var f;d!==n||a!==0&&d.nodeType!==3||(o=s+a),d!==r||i!==0&&d.nodeType!==3||(l=s+i),d.nodeType===3&&(s+=d.nodeValue.length),(f=d.firstChild)!==null;)h=d,d=f;for(;;){if(d===e)break e;if(h===n&&++c===a&&(o=s),h===r&&++u===i&&(l=s),(f=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=f}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for($m={focusedElem:e,selectionRange:n},ed=!1,dn=t;dn!==null;)if(t=dn,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,dn=e;else for(;dn!==null;){switch(t=dn,r=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&r!==null){e=void 0,n=t,a=r.memoizedProps,r=r.memoizedState,i=n.stateNode;try{var y=xs(n.type,a);e=i.getSnapshotBeforeUpdate(y,r),i.__reactInternalSnapshotBeforeUpdate=e}catch(_){Me(n,n.return,_)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)eg(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":eg(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(nt(163))}if(e=t.sibling,e!==null){e.return=t.return,dn=e;break}dn=t.return}}function eS(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ca(e,n),i&4&&zc(5,n);break;case 1:if(Ca(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(s){Me(n,n.return,s)}else{var a=xs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Me(n,n.return,s)}}i&64&&Zx(n),i&512&&hc(n,n.return);break;case 3:if(Ca(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{rx(e,t)}catch(s){Me(n,n.return,s)}}break;case 27:t===null&&i&4&&tS(n);case 26:case 5:Ca(e,n),t===null&&i&4&&Qx(n),i&512&&hc(n,n.return);break;case 12:Ca(e,n);break;case 31:Ca(e,n),i&4&&aS(e,n);break;case 13:Ca(e,n),i&4&&rS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=RA.bind(null,n),WA(e,n))));break;case 22:if(i=n.memoizedState!==null||Da,!i){t=t!==null&&t.memoizedState!==null||$e,a=Da;var r=$e;Da=i,($e=t)&&!r?La(e,n,(n.subtreeFlags&8772)!==0):Ca(e,n),Da=a,$e=r}break;case 30:break;default:Ca(e,n)}}function nS(e){var t=e.alternate;t!==null&&(e.alternate=null,nS(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&dg(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ke=null,Wn=!1;function Ra(e,t,n){for(n=n.child;n!==null;)iS(e,t,n),n=n.sibling}function iS(e,t,n){if(ci&&typeof ci.onCommitFiberUnmount=="function")try{ci.onCommitFiberUnmount(Uc,n)}catch{}switch(n.tag){case 26:$e||ta(n,t),Ra(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:$e||ta(n,t);var i=ke,a=Wn;Fr(n.type)&&(ke=n.stateNode,Wn=!1),Ra(e,t,n),mc(n.stateNode),ke=i,Wn=a;break;case 5:$e||ta(n,t);case 6:if(i=ke,a=Wn,ke=null,Ra(e,t,n),ke=i,Wn=a,ke!==null)if(Wn)try{(ke.nodeType===9?ke.body:ke.nodeName==="HTML"?ke.ownerDocument.body:ke).removeChild(n.stateNode)}catch(r){Me(n,t,r)}else try{ke.removeChild(n.stateNode)}catch(r){Me(n,t,r)}break;case 18:ke!==null&&(Wn?(e=ke,Y_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Xo(e)):Y_(ke,n.stateNode));break;case 4:i=ke,a=Wn,ke=n.stateNode.containerInfo,Wn=!0,Ra(e,t,n),ke=i,Wn=a;break;case 0:case 11:case 14:case 15:Br(2,n,t),$e||Br(4,n,t),Ra(e,t,n);break;case 1:$e||(ta(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Kx(n,t,i)),Ra(e,t,n);break;case 21:Ra(e,t,n);break;case 22:$e=(i=$e)||n.memoizedState!==null,Ra(e,t,n),$e=i;break;default:Ra(e,t,n)}}function aS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Xo(e)}catch(n){Me(t,t.return,n)}}}function rS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Xo(e)}catch(n){Me(t,t.return,n)}}function xA(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new N_),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new N_),t;default:throw Error(nt(435,e.tag))}}function oh(e,t){var n=xA(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var a=CA.bind(null,e,i);i.then(a,a)}})}function Xn(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i],r=e,s=t,o=s;t:for(;o!==null;){switch(o.tag){case 27:if(Fr(o.type)){ke=o.stateNode,Wn=!1;break t}break;case 5:ke=o.stateNode,Wn=!1;break t;case 3:case 4:ke=o.stateNode.containerInfo,Wn=!0;break t}o=o.return}if(ke===null)throw Error(nt(160));iS(r,s,a),ke=null,Wn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)sS(t,e),t=t.sibling}var Ii=null;function sS(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Xn(t,e),jn(e),i&4&&(Br(3,e,e.return),zc(3,e),Br(5,e,e.return));break;case 1:Xn(t,e),jn(e),i&512&&($e||n===null||ta(n,n.return)),i&64&&Da&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var a=Ii;if(Xn(t,e),jn(e),i&512&&($e||n===null||ta(n,n.return)),i&4){var r=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){t:{i=e.type,n=e.memoizedProps,a=a.ownerDocument||a;e:switch(i){case"title":r=a.getElementsByTagName("title")[0],(!r||r[Oc]||r[yn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=a.createElement(i),a.head.insertBefore(r,a.querySelector("head > title"))),Sn(r,i,n),r[yn]=e,fn(r),i=r;break t;case"link":var s=e1("link","href",a).get(i+(n.href||""));if(s){for(var o=0;o<s.length;o++)if(r=s[o],r.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&r.getAttribute("rel")===(n.rel==null?null:n.rel)&&r.getAttribute("title")===(n.title==null?null:n.title)&&r.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(o,1);break e}}r=a.createElement(i),Sn(r,i,n),a.head.appendChild(r);break;case"meta":if(s=e1("meta","content",a).get(i+(n.content||""))){for(o=0;o<s.length;o++)if(r=s[o],r.getAttribute("content")===(n.content==null?null:""+n.content)&&r.getAttribute("name")===(n.name==null?null:n.name)&&r.getAttribute("property")===(n.property==null?null:n.property)&&r.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(o,1);break e}}r=a.createElement(i),Sn(r,i,n),a.head.appendChild(r);break;default:throw Error(nt(468,i))}r[yn]=e,fn(r),i=r}e.stateNode=i}else n1(a,e.type,e.stateNode);else e.stateNode=t1(a,i,e.memoizedProps);else r!==i?(r===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):r.count--,i===null?n1(a,e.type,e.stateNode):t1(a,i,e.memoizedProps)):i===null&&e.stateNode!==null&&nm(e,e.memoizedProps,n.memoizedProps)}break;case 27:Xn(t,e),jn(e),i&512&&($e||n===null||ta(n,n.return)),n!==null&&i&4&&nm(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Xn(t,e),jn(e),i&512&&($e||n===null||ta(n,n.return)),e.flags&32){a=e.stateNode;try{Bo(a,"")}catch(y){Me(e,e.return,y)}}i&4&&e.stateNode!=null&&(a=e.memoizedProps,nm(e,a,n!==null?n.memoizedProps:a)),i&1024&&(am=!0);break;case 6:if(Xn(t,e),jn(e),i&4){if(e.stateNode===null)throw Error(nt(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(y){Me(e,e.return,y)}}break;case 3:if(Eh=null,a=Ii,Ii=Qh(t.containerInfo),Xn(t,e),Ii=a,jn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Xo(t.containerInfo)}catch(y){Me(e,e.return,y)}am&&(am=!1,oS(e));break;case 4:i=Ii,Ii=Qh(e.stateNode.containerInfo),Xn(t,e),jn(e),Ii=i;break;case 12:Xn(t,e),jn(e);break;case 31:Xn(t,e),jn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,oh(e,i)));break;case 13:Xn(t,e),jn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(pd=li()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,oh(e,i)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Da,u=$e;if(Da=c||a,$e=u||l,Xn(t,e),$e=u,Da=c,jn(e),i&8192)t:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||Da||$e||us(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(r=l.stateNode,a)s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,h=d!=null&&d.hasOwnProperty("display")?d.display:null;o.style.display=h==null||typeof h=="boolean"?"":(""+h).trim()}}catch(y){Me(l,l.return,y)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?"":l.memoizedProps}catch(y){Me(l,l.return,y)}}}else if(t.tag===18){if(n===null){l=t;try{var f=l.stateNode;a?J_(f,!0):J_(l.stateNode,!1)}catch(y){Me(l,l.return,y)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,oh(e,n))));break;case 19:Xn(t,e),jn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,oh(e,i)));break;case 30:break;case 21:break;default:Xn(t,e),jn(e)}}function jn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if($x(i)){n=i;break}i=i.return}if(n==null)throw Error(nt(160));switch(n.tag){case 27:var a=n.stateNode,r=im(e);Xh(e,r,a);break;case 5:var s=n.stateNode;n.flags&32&&(Bo(s,""),n.flags&=-33);var o=im(e);Xh(e,o,s);break;case 3:case 4:var l=n.stateNode.containerInfo,c=im(e);jm(e,c,l);break;default:throw Error(nt(161))}}catch(u){Me(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function oS(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;oS(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ca(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)eS(e,t.alternate,t),t=t.sibling}function us(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Br(4,t,t.return),us(t);break;case 1:ta(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Kx(t,t.return,n),us(t);break;case 27:mc(t.stateNode);case 26:case 5:ta(t,t.return),us(t);break;case 22:t.memoizedState===null&&us(t);break;case 30:us(t);break;default:us(t)}e=e.sibling}}function La(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,a=e,r=t,s=r.flags;switch(r.tag){case 0:case 11:case 15:La(a,r,n),zc(4,r);break;case 1:if(La(a,r,n),i=r,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(c){Me(i,i.return,c)}if(i=r,a=i.updateQueue,a!==null){var o=i.stateNode;try{var l=a.shared.hiddenCallbacks;if(l!==null)for(a.shared.hiddenCallbacks=null,a=0;a<l.length;a++)ax(l[a],o)}catch(c){Me(i,i.return,c)}}n&&s&64&&Zx(r),hc(r,r.return);break;case 27:tS(r);case 26:case 5:La(a,r,n),n&&i===null&&s&4&&Qx(r),hc(r,r.return);break;case 12:La(a,r,n);break;case 31:La(a,r,n),n&&s&4&&aS(a,r);break;case 13:La(a,r,n),n&&s&4&&rS(a,r);break;case 22:r.memoizedState===null&&La(a,r,n),hc(r,r.return);break;case 30:break;default:La(a,r,n)}t=t.sibling}}function Xg(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Bc(n))}function jg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bc(e))}function Oi(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)lS(e,t,n,i),t=t.sibling}function lS(e,t,n,i){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Oi(e,t,n,i),a&2048&&zc(9,t);break;case 1:Oi(e,t,n,i);break;case 3:Oi(e,t,n,i),a&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bc(e)));break;case 12:if(a&2048){Oi(e,t,n,i),e=t.stateNode;try{var r=t.memoizedProps,s=r.id,o=r.onPostCommit;typeof o=="function"&&o(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){Me(t,t.return,l)}}else Oi(e,t,n,i);break;case 31:Oi(e,t,n,i);break;case 13:Oi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,s=t.alternate,t.memoizedState!==null?r._visibility&2?Oi(e,t,n,i):dc(e,t):r._visibility&2?Oi(e,t,n,i):(r._visibility|=2,fo(e,t,n,i,(t.subtreeFlags&10256)!==0||!1)),a&2048&&Xg(s,t);break;case 24:Oi(e,t,n,i),a&2048&&jg(t.alternate,t);break;default:Oi(e,t,n,i)}}function fo(e,t,n,i,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,s=t,o=n,l=i,c=s.flags;switch(s.tag){case 0:case 11:case 15:fo(r,s,o,l,a),zc(8,s);break;case 23:break;case 22:var u=s.stateNode;s.memoizedState!==null?u._visibility&2?fo(r,s,o,l,a):dc(r,s):(u._visibility|=2,fo(r,s,o,l,a)),a&&c&2048&&Xg(s.alternate,s);break;case 24:fo(r,s,o,l,a),a&&c&2048&&jg(s.alternate,s);break;default:fo(r,s,o,l,a)}t=t.sibling}}function dc(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,a=i.flags;switch(i.tag){case 22:dc(n,i),a&2048&&Xg(i.alternate,i);break;case 24:dc(n,i),a&2048&&jg(i.alternate,i);break;default:dc(n,i)}t=t.sibling}}var nc=8192;function ho(e,t,n){if(e.subtreeFlags&nc)for(e=e.child;e!==null;)cS(e,t,n),e=e.sibling}function cS(e,t,n){switch(e.tag){case 26:ho(e,t,n),e.flags&nc&&e.memoizedState!==null&&a2(n,Ii,e.memoizedState,e.memoizedProps);break;case 5:ho(e,t,n);break;case 3:case 4:var i=Ii;Ii=Qh(e.stateNode.containerInfo),ho(e,t,n),Ii=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=nc,nc=16777216,ho(e,t,n),nc=i):ho(e,t,n));break;default:ho(e,t,n)}}function uS(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Jl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];dn=i,dS(i,e)}uS(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)hS(e),e=e.sibling}function hS(e){switch(e.tag){case 0:case 11:case 15:Jl(e),e.flags&2048&&Br(9,e,e.return);break;case 3:Jl(e);break;case 12:Jl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,bh(e)):Jl(e);break;default:Jl(e)}}function bh(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];dn=i,dS(i,e)}uS(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Br(8,t,t.return),bh(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,bh(t));break;default:bh(t)}e=e.sibling}}function dS(e,t){for(;dn!==null;){var n=dn;switch(n.tag){case 0:case 11:case 15:Br(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Bc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,dn=i;else t:for(n=e;dn!==null;){i=dn;var a=i.sibling,r=i.return;if(nS(i),i===n){dn=null;break t}if(a!==null){a.return=r,dn=a;break t}dn=r}}}var SA={getCacheForType:function(e){var t=xn(tn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return xn(tn).controller.signal}},MA=typeof WeakMap=="function"?WeakMap:Map,me=0,Re=null,ce=null,he=0,Se=0,ai=null,Mr=!1,Jo=!1,Wg=!1,ka=0,qe=0,Pr=0,ms=0,qg=0,oi=0,Ho=0,fc=null,qn=null,Wm=!1,pd=0,fS=0,jh=1/0,Wh=null,Cr=null,sn=0,Lr=null,Go=null,za=0,qm=0,Ym=null,pS=null,pc=0,Jm=null;function hi(){return(me&2)!==0&&he!==0?he&-he:Ot.T!==null?Jg():b1()}function mS(){if(oi===0)if((he&536870912)===0||de){var e=Ku;Ku<<=1,(Ku&3932160)===0&&(Ku=262144),oi=e}else oi=536870912;return e=fi.current,e!==null&&(e.flags|=32),oi}function Yn(e,t,n){(e===Re&&(Se===2||Se===9)||e.cancelPendingCommit!==null)&&(Vo(e,0),br(e,he,oi,!1)),Nc(e,n),((me&2)===0||e!==Re)&&(e===Re&&((me&2)===0&&(ms|=n),qe===4&&br(e,he,oi,!1)),ia(e))}function gS(e,t,n){if((me&6)!==0)throw Error(nt(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Dc(e,t),a=i?EA(e,t):rm(e,t,!0),r=i;do{if(a===0){Jo&&!i&&br(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!bA(n)){a=rm(e,t,!1),r=!1;continue}if(a===2){if(r=t,e.errorRecoveryDisabledLanes&r)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;t:{var o=e;a=fc;var l=o.current.memoizedState.isDehydrated;if(l&&(Vo(o,s).flags|=256),s=rm(o,s,!1),s!==2){if(Wg&&!l){o.errorRecoveryDisabledLanes|=r,ms|=r,a=4;break t}r=qn,qn=a,r!==null&&(qn===null?qn=r:qn.push.apply(qn,r))}a=s}if(r=!1,a!==2)continue}}if(a===1){Vo(e,0),br(e,t,0,!0);break}t:{switch(i=e,r=a,r){case 0:case 1:throw Error(nt(345));case 4:if((t&4194048)!==t)break;case 6:br(i,t,oi,!Mr);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(nt(329))}if((t&62914560)===t&&(a=pd+300-li(),10<a)){if(br(i,t,oi,!Mr),id(i,0,!0)!==0)break t;za=t,i.timeoutHandle=BS(O_.bind(null,i,n,qn,Wh,Wm,t,oi,ms,Ho,Mr,r,"Throttled",-0,0),a);break t}O_(i,n,qn,Wh,Wm,t,oi,ms,Ho,Mr,r,null,-0,0)}}break}while(!0);ia(e)}function O_(e,t,n,i,a,r,s,o,l,c,u,d,h,f){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)===16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Oa},cS(t,r,d);var y=(r&62914560)===r?pd-li():(r&4194048)===r?fS-li():0;if(y=r2(d,y),y!==null){za=r,e.cancelPendingCommit=y(B_.bind(null,e,t,r,n,i,a,s,o,l,u,d,null,h,f)),br(e,r,s,!c);return}}B_(e,t,r,n,i,a,s,o,l)}function bA(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],r=a.getSnapshot;a=a.value;try{if(!di(r(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function br(e,t,n,i){t&=~qg,t&=~ms,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var a=t;0<a;){var r=31-ui(a),s=1<<r;i[r]=-1,a&=~s}n!==0&&x1(e,n,t)}function md(){return(me&6)===0?(Fc(0,!1),!1):!0}function Yg(){if(ce!==null){if(Se===0)var e=ce.return;else e=ce,Ia=Es=null,Ng(e),Uo=null,Mc=0,e=ce;for(;e!==null;)Jx(e.alternate,e),e=e.return;ce=null}}function Vo(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,GA(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),za=0,Yg(),Re=e,ce=n=Ba(e.current,null),he=t,Se=0,ai=null,Mr=!1,Jo=Dc(e,t),Wg=!1,Ho=oi=qg=ms=Pr=qe=0,qn=fc=null,Wm=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var a=31-ui(i),r=1<<a;t|=e[a],i&=~r}return ka=t,od(),n}function vS(e,t){jt=null,Ot.H=Tc,t===Yo||t===cd?(t=d_(),Se=3):t===Ag?(t=d_(),Se=4):Se=t===Vg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ai=t,ce===null&&(qe=1,Vh(e,Ei(t,e.current)))}function yS(){var e=fi.current;return e===null?!0:(he&4194048)===he?wi===null:(he&62914560)===he||(he&536870912)!==0?e===wi:!1}function _S(){var e=Ot.H;return Ot.H=Tc,e===null?Tc:e}function xS(){var e=Ot.A;return Ot.A=SA,e}function qh(){qe=4,Mr||(he&4194048)!==he&&fi.current!==null||(Jo=!0),(Pr&134217727)===0&&(ms&134217727)===0||Re===null||br(Re,he,oi,!1)}function rm(e,t,n){var i=me;me|=2;var a=_S(),r=xS();(Re!==e||he!==t)&&(Wh=null,Vo(e,t)),t=!1;var s=qe;t:do try{if(Se!==0&&ce!==null){var o=ce,l=ai;switch(Se){case 8:Yg(),s=6;break t;case 3:case 2:case 9:case 6:fi.current===null&&(t=!0);var c=Se;if(Se=0,ai=null,Ao(e,o,l,c),n&&Jo){s=0;break t}break;default:c=Se,Se=0,ai=null,Ao(e,o,l,c)}}TA(),s=qe;break}catch(u){vS(e,u)}while(!0);return t&&e.shellSuspendCounter++,Ia=Es=null,me=i,Ot.H=a,Ot.A=r,ce===null&&(Re=null,he=0,od()),s}function TA(){for(;ce!==null;)SS(ce)}function EA(e,t){var n=me;me|=2;var i=_S(),a=xS();Re!==e||he!==t?(Wh=null,jh=li()+500,Vo(e,t)):Jo=Dc(e,t);t:do try{if(Se!==0&&ce!==null){t=ce;var r=ai;e:switch(Se){case 1:Se=0,ai=null,Ao(e,t,r,1);break;case 2:case 9:if(h_(r)){Se=0,ai=null,I_(t);break}t=function(){Se!==2&&Se!==9||Re!==e||(Se=7),ia(e)},r.then(t,t);break t;case 3:Se=7;break t;case 4:Se=5;break t;case 7:h_(r)?(Se=0,ai=null,I_(t)):(Se=0,ai=null,Ao(e,t,r,7));break;case 5:var s=null;switch(ce.tag){case 26:s=ce.memoizedState;case 5:case 27:var o=ce;if(s?GS(s):o.stateNode.complete){Se=0,ai=null;var l=o.sibling;if(l!==null)ce=l;else{var c=o.return;c!==null?(ce=c,gd(c)):ce=null}break e}}Se=0,ai=null,Ao(e,t,r,5);break;case 6:Se=0,ai=null,Ao(e,t,r,6);break;case 8:Yg(),qe=6;break t;default:throw Error(nt(462))}}AA();break}catch(u){vS(e,u)}while(!0);return Ia=Es=null,Ot.H=i,Ot.A=a,me=n,ce!==null?0:(Re=null,he=0,od(),qe)}function AA(){for(;ce!==null&&!JT();)SS(ce)}function SS(e){var t=Yx(e.alternate,e,ka);e.memoizedProps=e.pendingProps,t===null?gd(e):ce=t}function I_(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=R_(n,t,t.pendingProps,t.type,void 0,he);break;case 11:t=R_(n,t,t.pendingProps,t.type.render,t.ref,he);break;case 5:Ng(t);default:Jx(n,t),t=ce=J1(t,ka),t=Yx(n,t,ka)}e.memoizedProps=e.pendingProps,t===null?gd(e):ce=t}function Ao(e,t,n,i){Ia=Es=null,Ng(t),Uo=null,Mc=0;var a=t.return;try{if(pA(e,a,t,n,he)){qe=1,Vh(e,Ei(n,e.current)),ce=null;return}}catch(r){if(a!==null)throw ce=a,r;qe=1,Vh(e,Ei(n,e.current)),ce=null;return}t.flags&32768?(de||i===1?e=!0:Jo||(he&536870912)!==0?e=!1:(Mr=e=!0,(i===2||i===9||i===3||i===6)&&(i=fi.current,i!==null&&i.tag===13&&(i.flags|=16384))),MS(t,e)):gd(t)}function gd(e){var t=e;do{if((t.flags&32768)!==0){MS(t,Mr);return}e=t.return;var n=vA(t.alternate,t,ka);if(n!==null){ce=n;return}if(t=t.sibling,t!==null){ce=t;return}ce=t=e}while(t!==null);qe===0&&(qe=5)}function MS(e,t){do{var n=yA(e.alternate,e);if(n!==null){n.flags&=32767,ce=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ce=e;return}ce=e=n}while(e!==null);qe=6,ce=null}function B_(e,t,n,i,a,r,s,o,l){e.cancelPendingCommit=null;do vd();while(sn!==0);if((me&6)!==0)throw Error(nt(327));if(t!==null){if(t===e.current)throw Error(nt(177));if(r=t.lanes|t.childLanes,r|=_g,rE(e,n,r,s,o,l),e===Re&&(ce=Re=null,he=0),Go=t,Lr=e,za=n,qm=r,Ym=a,pS=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,LA(Uh,function(){return wS(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Ot.T,Ot.T=null,a=ge.p,ge.p=2,s=me,me|=4;try{_A(e,t,n)}finally{me=s,ge.p=a,Ot.T=i}}sn=1,bS(),TS(),ES()}}function bS(){if(sn===1){sn=0;var e=Lr,t=Go,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=Ot.T,Ot.T=null;var i=ge.p;ge.p=2;var a=me;me|=4;try{sS(t,e);var r=$m,s=G1(e.containerInfo),o=r.focusedElem,l=r.selectionRange;if(s!==o&&o&&o.ownerDocument&&H1(o.ownerDocument.documentElement,o)){if(l!==null&&yg(o)){var c=l.start,u=l.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var d=o.ownerDocument||document,h=d&&d.defaultView||window;if(h.getSelection){var f=h.getSelection(),y=o.textContent.length,_=Math.min(l.start,y),v=l.end===void 0?_:Math.min(l.end,y);!f.extend&&_>v&&(s=v,v=_,_=s);var p=a_(o,_),m=a_(o,v);if(p&&m&&(f.rangeCount!==1||f.anchorNode!==p.node||f.anchorOffset!==p.offset||f.focusNode!==m.node||f.focusOffset!==m.offset)){var g=d.createRange();g.setStart(p.node,p.offset),f.removeAllRanges(),_>v?(f.addRange(g),f.extend(m.node,m.offset)):(g.setEnd(m.node,m.offset),f.addRange(g))}}}}for(d=[],f=o;f=f.parentNode;)f.nodeType===1&&d.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var x=d[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}ed=!!Qm,$m=Qm=null}finally{me=a,ge.p=i,Ot.T=n}}e.current=t,sn=2}}function TS(){if(sn===2){sn=0;var e=Lr,t=Go,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Ot.T,Ot.T=null;var i=ge.p;ge.p=2;var a=me;me|=4;try{eS(e,t.alternate,t)}finally{me=a,ge.p=i,Ot.T=n}}sn=3}}function ES(){if(sn===4||sn===3){sn=0,ZT();var e=Lr,t=Go,n=za,i=pS;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?sn=5:(sn=0,Go=Lr=null,AS(e,e.pendingLanes));var a=e.pendingLanes;if(a===0&&(Cr=null),hg(n),t=t.stateNode,ci&&typeof ci.onCommitFiberRoot=="function")try{ci.onCommitFiberRoot(Uc,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=Ot.T,a=ge.p,ge.p=2,Ot.T=null;try{for(var r=e.onRecoverableError,s=0;s<i.length;s++){var o=i[s];r(o.value,{componentStack:o.stack})}}finally{Ot.T=t,ge.p=a}}(za&3)!==0&&vd(),ia(e),a=e.pendingLanes,(n&261930)!==0&&(a&42)!==0?e===Jm?pc++:(pc=0,Jm=e):pc=0,Fc(0,!1)}}function AS(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Bc(t)))}function vd(){return bS(),TS(),ES(),wS()}function wS(){if(sn!==5)return!1;var e=Lr,t=qm;qm=0;var n=hg(za),i=Ot.T,a=ge.p;try{ge.p=32>n?32:n,Ot.T=null,n=Ym,Ym=null;var r=Lr,s=za;if(sn=0,Go=Lr=null,za=0,(me&6)!==0)throw Error(nt(331));var o=me;if(me|=4,hS(r.current),lS(r,r.current,s,n),me=o,Fc(0,!1),ci&&typeof ci.onPostCommitFiberRoot=="function")try{ci.onPostCommitFiberRoot(Uc,r)}catch{}return!0}finally{ge.p=a,Ot.T=i,AS(e,t)}}function P_(e,t,n){t=Ei(n,t),t=Vm(e.stateNode,t,2),e=Rr(e,t,2),e!==null&&(Nc(e,2),ia(e))}function Me(e,t,n){if(e.tag===3)P_(e,e,n);else for(;t!==null;){if(t.tag===3){P_(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Cr===null||!Cr.has(i))){e=Ei(n,e),n=Vx(2),i=Rr(t,n,2),i!==null&&(kx(n,i,t,e),Nc(i,2),ia(i));break}}t=t.return}}function sm(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new MA;var a=new Set;i.set(t,a)}else a=i.get(t),a===void 0&&(a=new Set,i.set(t,a));a.has(n)||(Wg=!0,a.add(n),e=wA.bind(null,e,t,n),t.then(e,e))}function wA(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Re===e&&(he&n)===n&&(qe===4||qe===3&&(he&62914560)===he&&300>li()-pd?(me&2)===0&&Vo(e,0):qg|=n,Ho===he&&(Ho=0)),ia(e)}function RS(e,t){t===0&&(t=_1()),e=Ts(e,t),e!==null&&(Nc(e,t),ia(e))}function RA(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),RS(e,n)}function CA(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(nt(314))}i!==null&&i.delete(t),RS(e,n)}function LA(e,t){return cg(e,t)}var Yh=null,po=null,Zm=!1,Jh=!1,om=!1,Tr=0;function ia(e){e!==po&&e.next===null&&(po===null?Yh=po=e:po=po.next=e),Jh=!0,Zm||(Zm=!0,DA())}function Fc(e,t){if(!om&&Jh){om=!0;do for(var n=!1,i=Yh;i!==null;){if(!t)if(e!==0){var a=i.pendingLanes;if(a===0)var r=0;else{var s=i.suspendedLanes,o=i.pingedLanes;r=(1<<31-ui(42|e)+1)-1,r&=a&~(s&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,z_(i,r))}else r=he,r=id(i,i===Re?r:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(r&3)===0||Dc(i,r)||(n=!0,z_(i,r));i=i.next}while(n);om=!1}}function UA(){CS()}function CS(){Jh=Zm=!1;var e=0;Tr!==0&&HA()&&(e=Tr);for(var t=li(),n=null,i=Yh;i!==null;){var a=i.next,r=LS(i,t);r===0?(i.next=null,n===null?Yh=a:n.next=a,a===null&&(po=n)):(n=i,(e!==0||(r&3)!==0)&&(Jh=!0)),i=a}sn!==0&&sn!==5||Fc(e,!1),Tr!==0&&(Tr=0)}function LS(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,a=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var s=31-ui(r),o=1<<s,l=a[s];l===-1?((o&n)===0||(o&i)!==0)&&(a[s]=aE(o,t)):l<=t&&(e.expiredLanes|=o),r&=~o}if(t=Re,n=he,n=id(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Se===2||Se===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Bp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Dc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Bp(i),hg(n)){case 2:case 8:n=v1;break;case 32:n=Uh;break;case 268435456:n=y1;break;default:n=Uh}return i=US.bind(null,e),n=cg(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Bp(i),e.callbackPriority=2,e.callbackNode=null,2}function US(e,t){if(sn!==0&&sn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(vd()&&e.callbackNode!==n)return null;var i=he;return i=id(e,e===Re?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(gS(e,i,t),LS(e,li()),e.callbackNode!=null&&e.callbackNode===n?US.bind(null,e):null)}function z_(e,t){if(vd())return null;gS(e,t,!0)}function DA(){VA(function(){(me&6)!==0?cg(g1,UA):CS()})}function Jg(){if(Tr===0){var e=Po;e===0&&(e=Zu,Zu<<=1,(Zu&261888)===0&&(Zu=256)),Tr=e}return Tr}function F_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ph(""+e)}function H_(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function NA(e,t,n,i,a){if(t==="submit"&&n&&n.stateNode===a){var r=F_((a[Jn]||null).action),s=i.submitter;s&&(t=(t=s[Jn]||null)?F_(t.formAction):s.getAttribute("formAction"),t!==null&&(r=t,s=null));var o=new ad("action","action",null,i,a);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Tr!==0){var l=s?H_(a,s):new FormData(a);Hm(n,{pending:!0,data:l,method:a.method,action:r},null,l)}}else typeof r=="function"&&(o.preventDefault(),l=s?H_(a,s):new FormData(a),Hm(n,{pending:!0,data:l,method:a.method,action:r},r,l))},currentTarget:a}]})}}for(lh=0;lh<Rm.length;lh++)ch=Rm[lh],G_=ch.toLowerCase(),V_=ch[0].toUpperCase()+ch.slice(1),Bi(G_,"on"+V_);var ch,G_,V_,lh;Bi(k1,"onAnimationEnd");Bi(X1,"onAnimationIteration");Bi(j1,"onAnimationStart");Bi("dblclick","onDoubleClick");Bi("focusin","onFocus");Bi("focusout","onBlur");Bi(KE,"onTransitionRun");Bi(QE,"onTransitionStart");Bi($E,"onTransitionCancel");Bi(W1,"onTransitionEnd");Io("onMouseEnter",["mouseout","mouseover"]);Io("onMouseLeave",["mouseout","mouseover"]);Io("onPointerEnter",["pointerout","pointerover"]);Io("onPointerLeave",["pointerout","pointerover"]);Ss("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ss("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ss("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ss("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ec="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),OA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ec));function DS(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],a=i.event;i=i.listeners;t:{var r=void 0;if(t)for(var s=i.length-1;0<=s;s--){var o=i[s],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==r&&a.isPropagationStopped())break t;r=o,a.currentTarget=c;try{r(a)}catch(u){Nh(u)}a.currentTarget=null,r=l}else for(s=0;s<i.length;s++){if(o=i[s],l=o.instance,c=o.currentTarget,o=o.listener,l!==r&&a.isPropagationStopped())break t;r=o,a.currentTarget=c;try{r(a)}catch(u){Nh(u)}a.currentTarget=null,r=l}}}}function le(e,t){var n=t[xm];n===void 0&&(n=t[xm]=new Set);var i=e+"__bubble";n.has(i)||(NS(t,e,2,!1),n.add(i))}function lm(e,t,n){var i=0;t&&(i|=4),NS(n,e,i,t)}var uh="_reactListening"+Math.random().toString(36).slice(2);function Zg(e){if(!e[uh]){e[uh]=!0,T1.forEach(function(n){n!=="selectionchange"&&(OA.has(n)||lm(n,!1,e),lm(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[uh]||(t[uh]=!0,lm("selectionchange",!1,t))}}function NS(e,t,n,i){switch(WS(t)){case 2:var a=l2;break;case 8:a=c2;break;default:a=t0}n=a.bind(null,t,n,e),a=void 0,!Em||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),i?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function cm(e,t,n,i,a){var r=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var o=i.stateNode.containerInfo;if(o===a)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===a)return;s=s.return}for(;o!==null;){if(s=vo(o),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){i=r=s;continue t}o=o.parentNode}}i=i.return}D1(function(){var c=r,u=pg(n),d=[];t:{var h=q1.get(e);if(h!==void 0){var f=ad,y=e;switch(e){case"keypress":if(gh(n)===0)break t;case"keydown":case"keyup":f=CE;break;case"focusin":y="focus",f=Gp;break;case"focusout":y="blur",f=Gp;break;case"beforeblur":case"afterblur":f=Gp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Jy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=vE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=DE;break;case k1:case X1:case j1:f=xE;break;case W1:f=OE;break;case"scroll":case"scrollend":f=mE;break;case"wheel":f=BE;break;case"copy":case"cut":case"paste":f=ME;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Ky;break;case"toggle":case"beforetoggle":f=zE}var _=(t&4)!==0,v=!_&&(e==="scroll"||e==="scrollend"),p=_?h!==null?h+"Capture":null:h;_=[];for(var m=c,g;m!==null;){var x=m;if(g=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||g===null||p===null||(x=vc(m,p),x!=null&&_.push(Ac(m,x,g))),v)break;m=m.return}0<_.length&&(h=new f(h,y,null,n,u),d.push({event:h,listeners:_}))}}if((t&7)===0){t:{if(h=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",h&&n!==Tm&&(y=n.relatedTarget||n.fromElement)&&(vo(y)||y[jo]))break t;if((f||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,f?(y=n.relatedTarget||n.toElement,f=c,y=y?vo(y):null,y!==null&&(v=Lc(y),_=y.tag,y!==v||_!==5&&_!==27&&_!==6)&&(y=null)):(f=null,y=c),f!==y)){if(_=Jy,x="onMouseLeave",p="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(_=Ky,x="onPointerLeave",p="onPointerEnter",m="pointer"),v=f==null?h:tc(f),g=y==null?h:tc(y),h=new _(x,m+"leave",f,n,u),h.target=v,h.relatedTarget=g,x=null,vo(u)===c&&(_=new _(p,m+"enter",y,n,u),_.target=g,_.relatedTarget=v,x=_),v=x,f&&y)e:{for(_=IA,p=f,m=y,g=0,x=p;x;x=_(x))g++;x=0;for(var b=m;b;b=_(b))x++;for(;0<g-x;)p=_(p),g--;for(;0<x-g;)m=_(m),x--;for(;g--;){if(p===m||m!==null&&p===m.alternate){_=p;break e}p=_(p),m=_(m)}_=null}else _=null;f!==null&&k_(d,h,f,_,!1),y!==null&&v!==null&&k_(d,v,y,_,!0)}}t:{if(h=c?tc(c):window,f=h.nodeName&&h.nodeName.toLowerCase(),f==="select"||f==="input"&&h.type==="file")var A=e_;else if(t_(h))if(z1)A=YE;else{A=WE;var C=jE}else f=h.nodeName,!f||f.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&fg(c.elementType)&&(A=e_):A=qE;if(A&&(A=A(e,c))){P1(d,A,n,u);break t}C&&C(e,h,c),e==="focusout"&&c&&h.type==="number"&&c.memoizedProps.value!=null&&bm(h,"number",h.value)}switch(C=c?tc(c):window,e){case"focusin":(t_(C)||C.contentEditable==="true")&&(xo=C,Am=c,rc=null);break;case"focusout":rc=Am=xo=null;break;case"mousedown":wm=!0;break;case"contextmenu":case"mouseup":case"dragend":wm=!1,r_(d,n,u);break;case"selectionchange":if(ZE)break;case"keydown":case"keyup":r_(d,n,u)}var N;if(vg)t:{switch(e){case"compositionstart":var U="onCompositionStart";break t;case"compositionend":U="onCompositionEnd";break t;case"compositionupdate":U="onCompositionUpdate";break t}U=void 0}else _o?I1(e,n)&&(U="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(U="onCompositionStart");U&&(O1&&n.locale!=="ko"&&(_o||U!=="onCompositionStart"?U==="onCompositionEnd"&&_o&&(N=N1()):(Sr=u,mg="value"in Sr?Sr.value:Sr.textContent,_o=!0)),C=Zh(c,U),0<C.length&&(U=new Zy(U,e,null,n,u),d.push({event:U,listeners:C}),N?U.data=N:(N=B1(n),N!==null&&(U.data=N)))),(N=HE?GE(e,n):VE(e,n))&&(U=Zh(c,"onBeforeInput"),0<U.length&&(C=new Zy("onBeforeInput","beforeinput",null,n,u),d.push({event:C,listeners:U}),C.data=N)),NA(d,e,c,n,u)}DS(d,t)})}function Ac(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Zh(e,t){for(var n=t+"Capture",i=[];e!==null;){var a=e,r=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||r===null||(a=vc(e,n),a!=null&&i.unshift(Ac(e,a,r)),a=vc(e,t),a!=null&&i.push(Ac(e,a,r))),e.tag===3)return i;e=e.return}return[]}function IA(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function k_(e,t,n,i,a){for(var r=t._reactName,s=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,a?(c=vc(n,r),c!=null&&s.unshift(Ac(n,c,l))):a||(c=vc(n,r),c!=null&&s.push(Ac(n,c,l)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var BA=/\r\n?/g,PA=/\u0000|\uFFFD/g;function X_(e){return(typeof e=="string"?e:""+e).replace(BA,`
`).replace(PA,"")}function OS(e,t){return t=X_(t),X_(e)===t}function Ee(e,t,n,i,a,r){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Bo(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Bo(e,""+i);break;case"className":$u(e,"class",i);break;case"tabIndex":$u(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":$u(e,n,i);break;case"style":U1(e,i,r);break;case"data":if(t!=="object"){$u(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ph(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&Ee(e,t,"name",a.name,a,null),Ee(e,t,"formEncType",a.formEncType,a,null),Ee(e,t,"formMethod",a.formMethod,a,null),Ee(e,t,"formTarget",a.formTarget,a,null)):(Ee(e,t,"encType",a.encType,a,null),Ee(e,t,"method",a.method,a,null),Ee(e,t,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ph(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Oa);break;case"onScroll":i!=null&&le("scroll",e);break;case"onScrollEnd":i!=null&&le("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(nt(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(nt(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=ph(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":le("beforetoggle",e),le("toggle",e),fh(e,"popover",i);break;case"xlinkActuate":Aa(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Aa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Aa(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Aa(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Aa(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Aa(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Aa(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Aa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Aa(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":fh(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=fE.get(n)||n,fh(e,n,i))}}function Km(e,t,n,i,a,r){switch(n){case"style":U1(e,i,r);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(nt(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(nt(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Bo(e,i):(typeof i=="number"||typeof i=="bigint")&&Bo(e,""+i);break;case"onScroll":i!=null&&le("scroll",e);break;case"onScrollEnd":i!=null&&le("scrollend",e);break;case"onClick":i!=null&&(e.onclick=Oa);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!E1.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),t=n.slice(2,a?n.length-7:void 0),r=e[Jn]||null,r=r!=null?r[n]:null,typeof r=="function"&&e.removeEventListener(t,r,a),typeof i=="function")){typeof r!="function"&&r!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,a);break t}n in e?e[n]=i:i===!0?e.setAttribute(n,""):fh(e,n,i)}}}function Sn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":le("error",e),le("load",e);var i=!1,a=!1,r;for(r in n)if(n.hasOwnProperty(r)){var s=n[r];if(s!=null)switch(r){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(nt(137,t));default:Ee(e,t,r,s,n,null)}}a&&Ee(e,t,"srcSet",n.srcSet,n,null),i&&Ee(e,t,"src",n.src,n,null);return;case"input":le("invalid",e);var o=r=s=a=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"name":a=u;break;case"type":s=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":r=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(nt(137,t));break;default:Ee(e,t,i,u,n,null)}}R1(e,r,o,l,c,s,a,!1);return;case"select":le("invalid",e),i=s=r=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":r=o;break;case"defaultValue":s=o;break;case"multiple":i=o;default:Ee(e,t,a,o,n,null)}t=r,n=s,e.multiple=!!i,t!=null?Ro(e,!!i,t,!1):n!=null&&Ro(e,!!i,n,!0);return;case"textarea":le("invalid",e),r=a=i=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":i=o;break;case"defaultValue":a=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(nt(91));break;default:Ee(e,t,s,o,n,null)}L1(e,i,a,r);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:Ee(e,t,l,i,n,null)}return;case"dialog":le("beforetoggle",e),le("toggle",e),le("cancel",e),le("close",e);break;case"iframe":case"object":le("load",e);break;case"video":case"audio":for(i=0;i<Ec.length;i++)le(Ec[i],e);break;case"image":le("error",e),le("load",e);break;case"details":le("toggle",e);break;case"embed":case"source":case"link":le("error",e),le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(nt(137,t));default:Ee(e,t,c,i,n,null)}return;default:if(fg(t)){for(u in n)n.hasOwnProperty(u)&&(i=n[u],i!==void 0&&Km(e,t,u,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Ee(e,t,o,i,n,null))}function zA(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,r=null,s=null,o=null,l=null,c=null,u=null;for(f in n){var d=n[f];if(n.hasOwnProperty(f)&&d!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(f)||Ee(e,t,f,null,i,d)}}for(var h in i){var f=i[h];if(d=n[h],i.hasOwnProperty(h)&&(f!=null||d!=null))switch(h){case"type":r=f;break;case"name":a=f;break;case"checked":c=f;break;case"defaultChecked":u=f;break;case"value":s=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(nt(137,t));break;default:f!==d&&Ee(e,t,h,f,i,d)}}Mm(e,s,o,l,c,u,r,a);return;case"select":f=s=o=h=null;for(r in n)if(l=n[r],n.hasOwnProperty(r)&&l!=null)switch(r){case"value":break;case"multiple":f=l;default:i.hasOwnProperty(r)||Ee(e,t,r,null,i,l)}for(a in i)if(r=i[a],l=n[a],i.hasOwnProperty(a)&&(r!=null||l!=null))switch(a){case"value":h=r;break;case"defaultValue":o=r;break;case"multiple":s=r;default:r!==l&&Ee(e,t,a,r,i,l)}t=o,n=s,i=f,h!=null?Ro(e,!!n,h,!1):!!i!=!!n&&(t!=null?Ro(e,!!n,t,!0):Ro(e,!!n,n?[]:"",!1));return;case"textarea":f=h=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ee(e,t,o,null,i,a)}for(s in i)if(a=i[s],r=n[s],i.hasOwnProperty(s)&&(a!=null||r!=null))switch(s){case"value":h=a;break;case"defaultValue":f=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(nt(91));break;default:a!==r&&Ee(e,t,s,a,i,r)}C1(e,h,f);return;case"option":for(var y in n)if(h=n[y],n.hasOwnProperty(y)&&h!=null&&!i.hasOwnProperty(y))switch(y){case"selected":e.selected=!1;break;default:Ee(e,t,y,null,i,h)}for(l in i)if(h=i[l],f=n[l],i.hasOwnProperty(l)&&h!==f&&(h!=null||f!=null))switch(l){case"selected":e.selected=h&&typeof h!="function"&&typeof h!="symbol";break;default:Ee(e,t,l,h,i,f)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in n)h=n[_],n.hasOwnProperty(_)&&h!=null&&!i.hasOwnProperty(_)&&Ee(e,t,_,null,i,h);for(c in i)if(h=i[c],f=n[c],i.hasOwnProperty(c)&&h!==f&&(h!=null||f!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(nt(137,t));break;default:Ee(e,t,c,h,i,f)}return;default:if(fg(t)){for(var v in n)h=n[v],n.hasOwnProperty(v)&&h!==void 0&&!i.hasOwnProperty(v)&&Km(e,t,v,void 0,i,h);for(u in i)h=i[u],f=n[u],!i.hasOwnProperty(u)||h===f||h===void 0&&f===void 0||Km(e,t,u,h,i,f);return}}for(var p in n)h=n[p],n.hasOwnProperty(p)&&h!=null&&!i.hasOwnProperty(p)&&Ee(e,t,p,null,i,h);for(d in i)h=i[d],f=n[d],!i.hasOwnProperty(d)||h===f||h==null&&f==null||Ee(e,t,d,h,i,f)}function j_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function FA(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],r=a.transferSize,s=a.initiatorType,o=a.duration;if(r&&o&&j_(s)){for(s=0,o=a.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var u=l.transferSize,d=l.initiatorType;u&&j_(d)&&(l=l.responseEnd,s+=u*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(r+s)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Qm=null,$m=null;function Kh(e){return e.nodeType===9?e:e.ownerDocument}function W_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function IS(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function tg(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var um=null;function HA(){var e=window.event;return e&&e.type==="popstate"?e===um?!1:(um=e,!0):(um=null,!1)}var BS=typeof setTimeout=="function"?setTimeout:void 0,GA=typeof clearTimeout=="function"?clearTimeout:void 0,q_=typeof Promise=="function"?Promise:void 0,VA=typeof queueMicrotask=="function"?queueMicrotask:typeof q_<"u"?function(e){return q_.resolve(null).then(e).catch(kA)}:BS;function kA(e){setTimeout(function(){throw e})}function Fr(e){return e==="head"}function Y_(e,t){var n=t,i=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(a),Xo(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")mc(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,mc(n);for(var r=n.firstChild;r;){var s=r.nextSibling,o=r.nodeName;r[Oc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=s}}else n==="body"&&mc(e.ownerDocument.body);n=a}while(n);Xo(t)}function J_(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function eg(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":eg(n),dg(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function XA(e,t,n,i){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Oc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Ri(e.nextSibling),e===null)break}return null}function jA(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ri(e.nextSibling),e===null))return null;return e}function PS(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ri(e.nextSibling),e===null))return null;return e}function ng(e){return e.data==="$?"||e.data==="$~"}function ig(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function WA(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ri(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var ag=null;function Z_(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ri(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function K_(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function zS(e,t,n){switch(t=Kh(n),e){case"html":if(e=t.documentElement,!e)throw Error(nt(452));return e;case"head":if(e=t.head,!e)throw Error(nt(453));return e;case"body":if(e=t.body,!e)throw Error(nt(454));return e;default:throw Error(nt(451))}}function mc(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);dg(e)}var Ci=new Map,Q_=new Set;function Qh(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Xa=ge.d;ge.d={f:qA,r:YA,D:JA,C:ZA,L:KA,m:QA,X:t2,S:$A,M:e2};function qA(){var e=Xa.f(),t=md();return e||t}function YA(e){var t=Wo(e);t!==null&&t.tag===5&&t.type==="form"?Ux(t):Xa.r(e)}var Zo=typeof document>"u"?null:document;function FS(e,t,n){var i=Zo;if(i&&typeof t=="string"&&t){var a=Ti(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Q_.has(a)||(Q_.add(a),e={rel:e,crossOrigin:n,href:t},i.querySelector(a)===null&&(t=i.createElement("link"),Sn(t,"link",e),fn(t),i.head.appendChild(t)))}}function JA(e){Xa.D(e),FS("dns-prefetch",e,null)}function ZA(e,t){Xa.C(e,t),FS("preconnect",e,t)}function KA(e,t,n){Xa.L(e,t,n);var i=Zo;if(i&&e&&t){var a='link[rel="preload"][as="'+Ti(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Ti(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Ti(n.imageSizes)+'"]')):a+='[href="'+Ti(e)+'"]';var r=a;switch(t){case"style":r=ko(e);break;case"script":r=Ko(e)}Ci.has(r)||(e=Fe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ci.set(r,e),i.querySelector(a)!==null||t==="style"&&i.querySelector(Hc(r))||t==="script"&&i.querySelector(Gc(r))||(t=i.createElement("link"),Sn(t,"link",e),fn(t),i.head.appendChild(t)))}}function QA(e,t){Xa.m(e,t);var n=Zo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Ti(i)+'"][href="'+Ti(e)+'"]',r=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Ko(e)}if(!Ci.has(r)&&(e=Fe({rel:"modulepreload",href:e},t),Ci.set(r,e),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Gc(r)))return}i=n.createElement("link"),Sn(i,"link",e),fn(i),n.head.appendChild(i)}}}function $A(e,t,n){Xa.S(e,t,n);var i=Zo;if(i&&e){var a=wo(i).hoistableStyles,r=ko(e);t=t||"default";var s=a.get(r);if(!s){var o={loading:0,preload:null};if(s=i.querySelector(Hc(r)))o.loading=5;else{e=Fe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ci.get(r))&&Kg(e,n);var l=s=i.createElement("link");fn(l),Sn(l,"link",e),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Th(s,t,i)}s={type:"stylesheet",instance:s,count:1,state:o},a.set(r,s)}}}function t2(e,t){Xa.X(e,t);var n=Zo;if(n&&e){var i=wo(n).hoistableScripts,a=Ko(e),r=i.get(a);r||(r=n.querySelector(Gc(a)),r||(e=Fe({src:e,async:!0},t),(t=Ci.get(a))&&Qg(e,t),r=n.createElement("script"),fn(r),Sn(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(a,r))}}function e2(e,t){Xa.M(e,t);var n=Zo;if(n&&e){var i=wo(n).hoistableScripts,a=Ko(e),r=i.get(a);r||(r=n.querySelector(Gc(a)),r||(e=Fe({src:e,async:!0,type:"module"},t),(t=Ci.get(a))&&Qg(e,t),r=n.createElement("script"),fn(r),Sn(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(a,r))}}function $_(e,t,n,i){var a=(a=Er.current)?Qh(a):null;if(!a)throw Error(nt(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=ko(n.href),n=wo(a).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=ko(n.href);var r=wo(a).hoistableStyles,s=r.get(e);if(s||(a=a.ownerDocument||a,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,s),(r=a.querySelector(Hc(e)))&&!r._p&&(s.instance=r,s.state.loading=5),Ci.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ci.set(e,n),r||n2(a,e,n,s.state))),t&&i===null)throw Error(nt(528,""));return s}if(t&&i!==null)throw Error(nt(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ko(n),n=wo(a).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(nt(444,e))}}function ko(e){return'href="'+Ti(e)+'"'}function Hc(e){return'link[rel="stylesheet"]['+e+"]"}function HS(e){return Fe({},e,{"data-precedence":e.precedence,precedence:null})}function n2(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),Sn(t,"link",n),fn(t),e.head.appendChild(t))}function Ko(e){return'[src="'+Ti(e)+'"]'}function Gc(e){return"script[async]"+e}function t1(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Ti(n.href)+'"]');if(i)return t.instance=i,fn(i),i;var a=Fe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),fn(i),Sn(i,"style",a),Th(i,n.precedence,e),t.instance=i;case"stylesheet":a=ko(n.href);var r=e.querySelector(Hc(a));if(r)return t.state.loading|=4,t.instance=r,fn(r),r;i=HS(n),(a=Ci.get(a))&&Kg(i,a),r=(e.ownerDocument||e).createElement("link"),fn(r);var s=r;return s._p=new Promise(function(o,l){s.onload=o,s.onerror=l}),Sn(r,"link",i),t.state.loading|=4,Th(r,n.precedence,e),t.instance=r;case"script":return r=Ko(n.src),(a=e.querySelector(Gc(r)))?(t.instance=a,fn(a),a):(i=n,(a=Ci.get(r))&&(i=Fe({},n),Qg(i,a)),e=e.ownerDocument||e,a=e.createElement("script"),fn(a),Sn(a,"link",i),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(nt(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Th(i,n.precedence,e));return t.instance}function Th(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,r=a,s=0;s<i.length;s++){var o=i[s];if(o.dataset.precedence===t)r=o;else if(r!==a)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Kg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Qg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Eh=null;function e1(e,t,n){if(Eh===null){var i=new Map,a=Eh=new Map;a.set(n,i)}else a=Eh,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var r=n[a];if(!(r[Oc]||r[yn]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var s=r.getAttribute(t)||"";s=e+s;var o=i.get(s);o?o.push(r):i.set(s,[r])}}return i}function n1(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function i2(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function GS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function a2(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=ko(i.href),r=t.querySelector(Hc(a));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=$h.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,fn(r);return}r=t.ownerDocument||t,i=HS(i),(a=Ci.get(a))&&Kg(i,a),r=r.createElement("link"),fn(r);var s=r;s._p=new Promise(function(o,l){s.onload=o,s.onerror=l}),Sn(r,"link",i),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=$h.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var hm=0;function r2(e,t){return e.stylesheets&&e.count===0&&Ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Ah(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&hm===0&&(hm=62500*FA());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ah(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>hm?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function $h(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ah(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var td=null;function Ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,td=new Map,t.forEach(s2,e),td=null,$h.call(e))}function s2(e,t){if(!(t.state.loading&4)){var n=td.get(e);if(n)var i=n.get(null);else{n=new Map,td.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<a.length;r++){var s=a[r];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(n.set(s.dataset.precedence,s),i=s)}i&&n.set(null,i)}a=t.instance,s=a.getAttribute("data-precedence"),r=n.get(s)||i,r===i&&n.set(null,a),n.set(s,a),this.count++,i=$h.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),r?r.parentNode.insertBefore(a,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var wc={$$typeof:Na,Provider:null,Consumer:null,_currentValue:hs,_currentValue2:hs,_threadCount:0};function o2(e,t,n,i,a,r,s,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Pp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pp(0),this.hiddenUpdates=Pp(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=r,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function VS(e,t,n,i,a,r,s,o,l,c,u,d){return e=new o2(e,t,n,s,l,c,u,d,o),t=1,r===!0&&(t|=24),r=si(3,null,null,t),e.current=r,r.stateNode=e,t=Tg(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:i,isDehydrated:n,cache:t},wg(r),e}function kS(e){return e?(e=bo,e):bo}function XS(e,t,n,i,a,r){a=kS(a),i.context===null?i.context=a:i.pendingContext=a,i=wr(t),i.payload={element:n},r=r===void 0?null:r,r!==null&&(i.callback=r),n=Rr(e,i,t),n!==null&&(Yn(n,e,t),oc(n,e,t))}function i1(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function $g(e,t){i1(e,t),(e=e.alternate)&&i1(e,t)}function jS(e){if(e.tag===13||e.tag===31){var t=Ts(e,67108864);t!==null&&Yn(t,e,67108864),$g(e,67108864)}}function a1(e){if(e.tag===13||e.tag===31){var t=hi();t=ug(t);var n=Ts(e,t);n!==null&&Yn(n,e,t),$g(e,t)}}var ed=!0;function l2(e,t,n,i){var a=Ot.T;Ot.T=null;var r=ge.p;try{ge.p=2,t0(e,t,n,i)}finally{ge.p=r,Ot.T=a}}function c2(e,t,n,i){var a=Ot.T;Ot.T=null;var r=ge.p;try{ge.p=8,t0(e,t,n,i)}finally{ge.p=r,Ot.T=a}}function t0(e,t,n,i){if(ed){var a=rg(i);if(a===null)cm(e,t,i,nd,n),r1(e,i);else if(h2(a,e,t,n,i))i.stopPropagation();else if(r1(e,i),t&4&&-1<u2.indexOf(e)){for(;a!==null;){var r=Wo(a);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var s=ls(r.pendingLanes);if(s!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;s;){var l=1<<31-ui(s);o.entanglements[1]|=l,s&=~l}ia(r),(me&6)===0&&(jh=li()+500,Fc(0,!1))}}break;case 31:case 13:o=Ts(r,2),o!==null&&Yn(o,r,2),md(),$g(r,2)}if(r=rg(i),r===null&&cm(e,t,i,nd,n),r===a)break;a=r}a!==null&&i.stopPropagation()}else cm(e,t,i,null,n)}}function rg(e){return e=pg(e),e0(e)}var nd=null;function e0(e){if(nd=null,e=vo(e),e!==null){var t=Lc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=h1(t),e!==null)return e;e=null}else if(n===31){if(e=d1(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return nd=e,null}function WS(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(KT()){case g1:return 2;case v1:return 8;case Uh:case QT:return 32;case y1:return 268435456;default:return 32}default:return 32}}var sg=!1,Ur=null,Dr=null,Nr=null,Rc=new Map,Cc=new Map,_r=[],u2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function r1(e,t){switch(e){case"focusin":case"focusout":Ur=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Nr=null;break;case"pointerover":case"pointerout":Rc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Cc.delete(t.pointerId)}}function Zl(e,t,n,i,a,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:r,targetContainers:[a]},t!==null&&(t=Wo(t),t!==null&&jS(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function h2(e,t,n,i,a){switch(t){case"focusin":return Ur=Zl(Ur,e,t,n,i,a),!0;case"dragenter":return Dr=Zl(Dr,e,t,n,i,a),!0;case"mouseover":return Nr=Zl(Nr,e,t,n,i,a),!0;case"pointerover":var r=a.pointerId;return Rc.set(r,Zl(Rc.get(r)||null,e,t,n,i,a)),!0;case"gotpointercapture":return r=a.pointerId,Cc.set(r,Zl(Cc.get(r)||null,e,t,n,i,a)),!0}return!1}function qS(e){var t=vo(e.target);if(t!==null){var n=Lc(t);if(n!==null){if(t=n.tag,t===13){if(t=h1(n),t!==null){e.blockedOn=t,Vy(e.priority,function(){a1(n)});return}}else if(t===31){if(t=d1(n),t!==null){e.blockedOn=t,Vy(e.priority,function(){a1(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=rg(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Tm=i,n.target.dispatchEvent(i),Tm=null}else return t=Wo(n),t!==null&&jS(t),e.blockedOn=n,!1;t.shift()}return!0}function s1(e,t,n){wh(e)&&n.delete(t)}function d2(){sg=!1,Ur!==null&&wh(Ur)&&(Ur=null),Dr!==null&&wh(Dr)&&(Dr=null),Nr!==null&&wh(Nr)&&(Nr=null),Rc.forEach(s1),Cc.forEach(s1)}function hh(e,t){e.blockedOn===t&&(e.blockedOn=null,sg||(sg=!0,on.unstable_scheduleCallback(on.unstable_NormalPriority,d2)))}var dh=null;function o1(e){dh!==e&&(dh=e,on.unstable_scheduleCallback(on.unstable_NormalPriority,function(){dh===e&&(dh=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],a=e[t+2];if(typeof i!="function"){if(e0(i||n)===null)continue;break}var r=Wo(n);r!==null&&(e.splice(t,3),t-=3,Hm(r,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function Xo(e){function t(l){return hh(l,e)}Ur!==null&&hh(Ur,e),Dr!==null&&hh(Dr,e),Nr!==null&&hh(Nr,e),Rc.forEach(t),Cc.forEach(t);for(var n=0;n<_r.length;n++){var i=_r[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<_r.length&&(n=_r[0],n.blockedOn===null);)qS(n),n.blockedOn===null&&_r.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],r=n[i+1],s=a[Jn]||null;if(typeof r=="function")s||o1(n);else if(s){var o=null;if(r&&r.hasAttribute("formAction")){if(a=r,s=r[Jn]||null)o=s.formAction;else if(e0(a)!==null)continue}else o=s.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),o1(n)}}}function YS(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(s){return a=s})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function n0(e){this._internalRoot=e}yd.prototype.render=n0.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(nt(409));var n=t.current,i=hi();XS(n,i,e,t,null,null)};yd.prototype.unmount=n0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;XS(e.current,2,null,e,null,null),md(),t[jo]=null}};function yd(e){this._internalRoot=e}yd.prototype.unstable_scheduleHydration=function(e){if(e){var t=b1();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_r.length&&t!==0&&t<_r[n].priority;n++);_r.splice(n,0,e),n===0&&qS(e)}};var l1=c1.version;if(l1!=="19.2.3")throw Error(nt(527,l1,"19.2.3"));ge.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(nt(188)):(e=Object.keys(e).join(","),Error(nt(268,e)));return e=XT(t),e=e!==null?f1(e):null,e=e===null?null:e.stateNode,e};var f2={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:Ot,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Kl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Kl.isDisabled&&Kl.supportsFiber))try{Uc=Kl.inject(f2),ci=Kl}catch{}var Kl;_d.createRoot=function(e,t){if(!u1(e))throw Error(nt(299));var n=!1,i="",a=Fx,r=Hx,s=Gx;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=VS(e,1,!1,null,null,n,i,null,a,r,s,YS),e[jo]=t.current,Zg(e),new n0(t)};_d.hydrateRoot=function(e,t,n){if(!u1(e))throw Error(nt(299));var i=!1,a="",r=Fx,s=Hx,o=Gx,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(s=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=VS(e,1,!0,t,n??null,i,a,l,r,s,o,YS),t.context=kS(null),n=t.current,i=hi(),i=ug(i),a=wr(i),a.callback=null,Rr(n,a,i),n=i,t.current.lanes=n,Nc(t,n),ia(t),e[jo]=t.current,Zg(e),new yd(t)};_d.version="19.2.3"});var QS=hr((P3,KS)=>{"use strict";function ZS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ZS)}catch(e){console.error(e)}}ZS(),KS.exports=JS()});var hT=ku(so()),dT=ku(QS());var mt=ku(so());var As=ku(so());function $S({lang:e,children:t}){return As.default.createElement("main",{lang:e,className:"file-card"},t)}function tM({title:e,fact:t,intro:n}){return As.default.createElement("header",{className:"file-header"},As.default.createElement("p",{className:"file-fact"},t),As.default.createElement("h1",null,e),As.default.createElement("p",{className:"file-intro"},n))}function eM({children:e}){return As.default.createElement("footer",{className:"file-closing"},e)}var p2=/[\u0000-\u001f\u007f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,xd=e=>Array.from(e.normalize("NFC").replace(p2,"").trim()).slice(0,20).join(""),Sd=e=>xd(new URLSearchParams(e.replace(/^#/,"")).get("n")||""),Vc=e=>`${e||"\uB545\uCF69\uB9C8\uB140"}\uC758 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uC120\uBB3C`,nM=e=>e?`\uC0AC\uB791\uC744 \uB2F4\uC544, ${e}`:"당신을 응원합니다!";function iM(e,t){let n=new URL(e);return n.search="",n.hash=new URLSearchParams({n:xd(t)}).toString(),n.href}var aM="./witch-3d-opening-smile-v1.jpg";var NM=0,V0=1,OM=2;var k0=1,zf=2,ma=3,El=0,Pn=1,$n=2,$r=0,wu=1,Vs=2,X0=3,j0=4,IM=5,Al=100,BM=101,PM=102,zM=103,FM=104,HM=200,GM=201,VM=202,kM=203,XM=204,jM=205,WM=206,qM=207,YM=208,JM=209,ZM=210,KM=211,QM=212,$M=213,tb=214,Ff=0,Hf=1,Gf=2,Ru=3,Vf=4,kf=5,Xf=6,jf=7,eb=0,nb=1,ib=2,ir=0,ab=1,rb=2,sb=3,Wf=4,ob=5,lb=6,cb=7;var W0=300,wl=301,ks=302,qf=303,Yf=304,Cu=306,Kd=1e3,pl=1001,Qd=1002,ha=1003,ub=1004;var Lu=1005;var da=1006,Jf=1007;var Xs=1008;var ga=1009,q0=1010,Y0=1011,Rl=1012,Zf=1013,js=1014,va=1015,Cl=1016,Kf=1017,Qf=1018,Ll=1020,J0=35902,hb=1021,db=1022,ji=1023,Uu=1026,Du=1027,Z0=1028,$f=1029,fb=1030,K0=1031;var Q0=1033,tp=33776,ep=33777,np=33778,ip=33779,$0=35840,tv=35841,ev=35842,nv=35843,iv=36196,av=37492,rv=37496,sv=37808,ov=37809,lv=37810,cv=37811,uv=37812,hv=37813,dv=37814,fv=37815,pv=37816,mv=37817,gv=37818,vv=37819,yv=37820,_v=37821,ap=36492,xv=36494,Sv=36495,pb=36283,Mv=36284,bv=36285,Tv=36286;var tu=2300,$d=2301,Jd=2302,N0=2400,O0=2401,I0=2402;var mb=3201;var gb=0,vb=1,Ws="",an="srgb",Ds="srgb-linear",eu="linear",be="srgb";var Us=7680;var yb=512,_b=513,xb=514,Ev=515,Sb=516,Mb=517,bb=518,Tb=519,tf=35044,Av=35048;var wv="300 es",Qa=2e3,nu=2001;var $a=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i!==void 0&&i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let a=i[t];if(a!==void 0){let r=a.indexOf(n);r!==-1&&a.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let a=i.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zd=Math.PI/180,ef=180/Math.PI;function Za(){let e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(An[255&e]+An[e>>8&255]+An[e>>16&255]+An[e>>24&255]+"-"+An[255&t]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[63&n|128]+An[n>>8&255]+"-"+An[n>>16&255]+An[n>>24&255]+An[255&i]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function se(e,t,n){return Math.max(t,Math.min(n,e))}function g2(e,t){return(e%t+t)%t}function i0(e,t,n){return(1-n)*e+n*t}function oa(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function we(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(4294967295*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(2147483647*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw new Error("Invalid component type.")}}var lt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),a=Math.sin(n),r=this.x-t.x,s=this.y-t.y;return this.x=r*i-s*a+t.x,this.y=r*a+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hi=class{constructor(t=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=a}static slerpFlat(t,n,i,a,r,s,o){let l=i[a+0],c=i[a+1],u=i[a+2],d=i[a+3],h=r[s+0],f=r[s+1],y=r[s+2],_=r[s+3];if(o===0)return t[n+0]=l,t[n+1]=c,t[n+2]=u,void(t[n+3]=d);if(o===1)return t[n+0]=h,t[n+1]=f,t[n+2]=y,void(t[n+3]=_);if(d!==_||l!==h||c!==f||u!==y){let v=1-o,p=l*h+c*f+u*y+d*_,m=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){let b=Math.sqrt(g),A=Math.atan2(b,p*m);v=Math.sin(v*A)/b,o=Math.sin(o*A)/b}let x=o*m;if(l=l*v+h*x,c=c*v+f*x,u=u*v+y*x,d=d*v+_*x,v===1-o){let b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,a,r,s){let o=i[a],l=i[a+1],c=i[a+2],u=i[a+3],d=r[s],h=r[s+1],f=r[s+2],y=r[s+3];return t[n]=o*y+u*d+l*f-c*h,t[n+1]=l*y+u*h+c*d-o*f,t[n+2]=c*y+u*f+o*h-l*d,t[n+3]=u*y-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,a){return this._x=t,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,a=t._y,r=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(a/2),d=o(r/2),h=l(i/2),f=l(a/2),y=l(r/2);switch(s){case"XYZ":this._x=h*u*d+c*f*y,this._y=c*f*d-h*u*y,this._z=c*u*y+h*f*d,this._w=c*u*d-h*f*y;break;case"YXZ":this._x=h*u*d+c*f*y,this._y=c*f*d-h*u*y,this._z=c*u*y-h*f*d,this._w=c*u*d+h*f*y;break;case"ZXY":this._x=h*u*d-c*f*y,this._y=c*f*d+h*u*y,this._z=c*u*y+h*f*d,this._w=c*u*d-h*f*y;break;case"ZYX":this._x=h*u*d-c*f*y,this._y=c*f*d+h*u*y,this._z=c*u*y-h*f*d,this._w=c*u*d+h*f*y;break;case"YZX":this._x=h*u*d+c*f*y,this._y=c*f*d+h*u*y,this._z=c*u*y-h*f*d,this._w=c*u*d-h*f*y;break;case"XZY":this._x=h*u*d-c*f*y,this._y=c*f*d-h*u*y,this._z=c*u*y+h*f*d,this._w=c*u*d+h*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],a=n[4],r=n[8],s=n[1],o=n[5],l=n[9],c=n[2],u=n[6],d=n[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(s-a)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(a+s)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(a+s)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(s-a)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let a=Math.min(1,n/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,a=t._y,r=t._z,s=t._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+s*o+a*c-r*l,this._y=a*u+s*l+r*o-i*c,this._z=r*u+s*c+i*l-a*o,this._w=s*u-i*o-a*l-r*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,a=this._y,r=this._z,s=this._w,o=s*t._w+i*t._x+a*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=s,this._x=i,this._y=a,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-n;return this._w=f*s+n*this._w,this._x=f*i+n*this._x,this._y=f*a+n*this._y,this._z=f*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-n)*u)/c,h=Math.sin(n*u)/c;return this._w=s*d+this._w*h,this._x=i*d+this._x*h,this._y=a*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(rM.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(rM.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,a=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*a,this.y=r[1]*n+r[4]*i+r[7]*a,this.z=r[2]*n+r[5]*i+r[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,a=this.z,r=t.elements,s=1/(r[3]*n+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*a+r[12])*s,this.y=(r[1]*n+r[5]*i+r[9]*a+r[13])*s,this.z=(r[2]*n+r[6]*i+r[10]*a+r[14])*s,this}applyQuaternion(t){let n=this.x,i=this.y,a=this.z,r=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*a-o*i),u=2*(o*n-r*a),d=2*(r*i-s*n);return this.x=n+l*c+s*d-o*u,this.y=i+l*u+o*c-r*d,this.z=a+l*d+r*u-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,a=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*a,this.y=r[1]*n+r[5]*i+r[9]*a,this.z=r[2]*n+r[6]*i+r[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this.z=se(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this.z=se(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,a=t.y,r=t.z,s=n.x,o=n.y,l=n.z;return this.x=a*l-r*o,this.y=r*s-i*l,this.z=i*o-a*s,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return a0.copy(this).projectOnVector(t),this.sub(a0)}reflect(t){return this.sub(a0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return n*n+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let a=Math.sin(n)*t;return this.x=a*Math.sin(i),this.y=Math.cos(n)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,4*n)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,3*n)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=2*Math.random()-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},a0=new R,rM=new Hi,Wt=class e{constructor(t,n,i,a,r,s,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,a,r,s,o,l,c)}set(t,n,i,a,r,s,o,l,c){let u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,a=n.elements,r=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],y=i[8],_=a[0],v=a[3],p=a[6],m=a[1],g=a[4],x=a[7],b=a[2],A=a[5],C=a[8];return r[0]=s*_+o*m+l*b,r[3]=s*v+o*g+l*A,r[6]=s*p+o*x+l*C,r[1]=c*_+u*m+d*b,r[4]=c*v+u*g+d*A,r[7]=c*p+u*x+d*C,r[2]=h*_+f*m+y*b,r[5]=h*v+f*g+y*A,r[8]=h*p+f*x+y*C,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return n*s*u-n*o*c-i*r*u+i*o*l+a*r*c-a*s*l}invert(){let t=this.elements,n=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*s-o*c,h=o*l-u*r,f=c*r-s*l,y=n*d+i*h+a*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return t[0]=d*_,t[1]=(a*c-u*i)*_,t[2]=(o*i-a*s)*_,t[3]=h*_,t[4]=(u*n-a*l)*_,t[5]=(a*r-o*n)*_,t[6]=f*_,t[7]=(i*l-c*n)*_,t[8]=(s*n-i*r)*_,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,a,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*s+c*o)+s+t,-a*c,a*l,-a*(-c*s+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(r0.makeScale(t,n)),this}rotate(t){return this.premultiply(r0.makeRotation(-t)),this}translate(t,n){return this.premultiply(r0.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},r0=new Wt;function Rv(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function iu(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Eb(){let e=iu("canvas");return e.style.display="block",e}var sM={};function Ns(e){e in sM||(sM[e]=!0,console.warn(e))}function Ab(e,t,n){return new Promise(function(i,a){setTimeout(function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}},n)})}var oM=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lM=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v2(){let e={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(a,r,s){return this.enabled!==!1&&r!==s&&r&&s&&(this.spaces[r].transfer===be&&(a.r=Ka(a.r),a.g=Ka(a.g),a.b=Ka(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===be&&(a.r=fl(a.r),a.g=fl(a.g),a.b=fl(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===""?eu:this.spaces[a].transfer},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,r)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Ds]:{primaries:t,whitePoint:i,transfer:eu,toXYZ:oM,fromXYZ:lM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:be,toXYZ:oM,fromXYZ:lM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),e}var fe=v2();function Ka(e){return e<.04045?.0773993808*e:Math.pow(.9478672986*e+.0521327014,2.4)}function fl(e){return e<.0031308?12.92*e:1.055*Math.pow(e,.41666)-.055}var Qo,nf=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Qo===void 0&&(Qo=iu("canvas")),Qo.width=t.width,Qo.height=t.height;let a=Qo.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),i=Qo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=iu("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let a=i.getImageData(0,0,t.width,t.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=255*Ka(r[s]/255);return i.putImageData(a,0,0),n}if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(255*Ka(n[i]/255)):n[i]=Ka(n[i]);return{data:n,width:t.width,height:t.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},y2=0,ml=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:y2++}),this.uuid=Za(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(s0(a[s].image)):r.push(s0(a[s]))}else r=s0(a);i.url=r}return n||(t.images[this.uuid]=i),i}};function s0(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?nf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _2=0,o0=new R,Kn=class e extends $a{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=1001,a=1001,r=1006,s=1008,o=1023,l=1009,c=e.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_2++}),this.uuid=Za(),this.name="",this.source=new ml(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(o0).x}get height(){return this.source.getSize(o0).y}get depth(){return this.source.getSize(o0).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let a=this[n];a!==void 0?a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i:console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`)}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==W0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kd:t.x=t.x-Math.floor(t.x);break;case pl:t.x=t.x<0?0:1;break;case Qd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case Kd:t.y=t.y-Math.floor(t.y);break;case pl:t.y=t.y<0?0:1;break;case Qd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null,Kn.DEFAULT_MAPPING=W0,Kn.DEFAULT_ANISOTROPY=1;var ve=class e{constructor(t=0,n=0,i=0,a=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,a){return this.x=t,this.y=n,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,a=this.z,r=this.w,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*a+s[12]*r,this.y=s[1]*n+s[5]*i+s[9]*a+s[13]*r,this.z=s[2]*n+s[6]*i+s[10]*a+s[14]*r,this.w=s[3]*n+s[7]*i+s[11]*a+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,a,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],y=l[9],_=l[2],v=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(y-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(y+v)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let g=(c+1)/2,x=(f+1)/2,b=(p+1)/2,A=(u+h)/4,C=(d+_)/4,N=(y+v)/4;return g>x&&g>b?g<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(g),a=A/i,r=C/i):x>b?x<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(x),i=A/a,r=N/a):b<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(b),i=C/r,a=N/r),this.set(i,a,r,n),this}let m=Math.sqrt((v-y)*(v-y)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(m)<.001&&(m=1),this.x=(v-y)/m,this.y=(d-_)/m,this.z=(h-u)/m,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this.z=se(this.z,t.z,n.z),this.w=se(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this.z=se(this.z,t,n),this.w=se(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},af=class extends $a{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:da,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ve(0,0,t,n),this.scissorTest=!1,this.viewport=new ve(0,0,t,n);let a={width:t,height:n,depth:i.depth},r=new Kn(a);this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:da,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=t,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let a=Object.assign({},t.textures[n].image);this.textures[n].source=new ml(a)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fa=class extends af{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},au=class extends Kn{constructor(t=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=ha,this.minFilter=ha,this.wrapR=pl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rf=class extends Kn{constructor(t=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=ha,this.minFilter=ha,this.wrapR=pl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=class{constructor(t=new R(1/0,1/0,1/0),n=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Pi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Pi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Pi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,Pi):Pi.fromBufferAttribute(r,s),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Md.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Md.copy(i.boundingBox)),Md.applyMatrix4(t.matrixWorld),this.union(Md)}let a=t.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kc),bd.subVectors(this.max,kc),$o.subVectors(t.a,kc),tl.subVectors(t.b,kc),el.subVectors(t.c,kc),Hr.subVectors(tl,$o),Gr.subVectors(el,tl),ws.subVectors($o,el);let n=[0,-Hr.z,Hr.y,0,-Gr.z,Gr.y,0,-ws.z,ws.y,Hr.z,0,-Hr.x,Gr.z,0,-Gr.x,ws.z,0,-ws.x,-Hr.y,Hr.x,0,-Gr.y,Gr.x,0,-ws.y,ws.x,0];return!!l0(n,$o,tl,el,bd)&&(n=[1,0,0,0,1,0,0,0,1],!!l0(n,$o,tl,el,bd)&&(Td.crossVectors(Hr,Gr),n=[Td.x,Td.y,Td.z],l0(n,$o,tl,el,bd)))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Pi).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(ja[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ja[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ja[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ja[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ja[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ja[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ja[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ja[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ja)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ja=[new R,new R,new R,new R,new R,new R,new R,new R],Pi=new R,Md=new Gi,$o=new R,tl=new R,el=new R,Hr=new R,Gr=new R,ws=new R,kc=new R,bd=new R,Td=new R,Rs=new R;function l0(e,t,n,i,a){for(let r=0,s=e.length-3;r<=s;r+=3){Rs.fromArray(e,r);let o=a.x*Math.abs(Rs.x)+a.y*Math.abs(Rs.y)+a.z*Math.abs(Rs.z),l=t.dot(Rs),c=n.dot(Rs),u=i.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var x2=new Gi,Xc=new R,c0=new R,Vi=class{constructor(t=new R,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):x2.setFromPoints(t).getCenter(i);let a=0;for(let r=0,s=t.length;r<s;r++)a=Math.max(a,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xc.subVectors(t,this.center);let n=Xc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),a=.5*(i-this.radius);this.center.addScaledVector(Xc,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(c0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xc.copy(t.center).add(c0)),this.expandByPoint(Xc.copy(t.center).sub(c0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wa=new R,u0=new R,Ed=new R,Vr=new R,h0=new R,Ad=new R,d0=new R,Os=class{constructor(t=new R,n=new R(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wa)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Wa.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Wa.copy(this.origin).addScaledVector(this.direction,n),Wa.distanceToSquared(t))}distanceSqToSegment(t,n,i,a){u0.copy(t).add(n).multiplyScalar(.5),Ed.copy(n).sub(t).normalize(),Vr.copy(this.origin).sub(u0);let r=.5*t.distanceTo(n),s=-this.direction.dot(Ed),o=Vr.dot(this.direction),l=-Vr.dot(Ed),c=Vr.lengthSq(),u=Math.abs(1-s*s),d,h,f,y;if(u>0)if(d=s*l-o,h=s*o-l,y=r*u,d>=0)if(h>=-y)if(h<=y){let _=1/u;d*=_,h*=_,f=d*(d+s*h+2*o)+h*(s*d+h+2*l)+c}else h=r,d=Math.max(0,-(s*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(s*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-y?(d=Math.max(0,-(-s*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=y?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(s*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=s>0?-r:r,d=Math.max(0,-(s*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(u0).addScaledVector(Ed,h),f}intersectSphere(t,n){Wa.subVectors(t.center,this.origin);let i=Wa.dot(this.direction),a=Wa.dot(Wa)-i*i,r=t.radius*t.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0?!0:t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,a,r,s,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,a=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,a=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,s=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,s=(t.min.y-h.y)*u),i>s||r>a?null:((r>i||isNaN(i))&&(i=r),(s<a||isNaN(a))&&(a=s),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>a?null:((o>i||i!=i)&&(i=o),(l<a||a!=a)&&(a=l),a<0?null:this.at(i>=0?i:a,n)))}intersectsBox(t){return this.intersectBox(t,Wa)!==null}intersectTriangle(t,n,i,a,r){h0.subVectors(n,t),Ad.subVectors(i,t),d0.crossVectors(h0,Ad);let s,o=this.direction.dot(d0);if(o>0){if(a)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Vr.subVectors(this.origin,t);let l=s*this.direction.dot(Ad.crossVectors(Vr,Ad));if(l<0)return null;let c=s*this.direction.dot(h0.cross(Vr));if(c<0||l+c>o)return null;let u=-s*Vr.dot(d0);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class e{constructor(t,n,i,a,r,s,o,l,c,u,d,h,f,y,_,v){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,a,r,s,o,l,c,u,d,h,f,y,_,v)}set(t,n,i,a,r,s,o,l,c,u,d,h,f,y,_,v){let p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=a,p[1]=r,p[5]=s,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=y,p[11]=_,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,a=1/nl.setFromMatrixColumn(t,0).length(),r=1/nl.setFromMatrixColumn(t,1).length(),s=1/nl.setFromMatrixColumn(t,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,a=t.y,r=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=s*u,f=s*d,y=o*u,_=o*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=f+y*c,n[5]=h-_*c,n[9]=-o*l,n[2]=_-h*c,n[6]=y+f*c,n[10]=s*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,y=c*u,_=c*d;n[0]=h+_*o,n[4]=y*o-f,n[8]=s*c,n[1]=s*d,n[5]=s*u,n[9]=-o,n[2]=f*o-y,n[6]=_+h*o,n[10]=s*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,y=c*u,_=c*d;n[0]=h-_*o,n[4]=-s*d,n[8]=y+f*o,n[1]=f+y*o,n[5]=s*u,n[9]=_-h*o,n[2]=-s*c,n[6]=o,n[10]=s*l}else if(t.order==="ZYX"){let h=s*u,f=s*d,y=o*u,_=o*d;n[0]=l*u,n[4]=y*c-f,n[8]=h*c+_,n[1]=l*d,n[5]=_*c+h,n[9]=f*c-y,n[2]=-c,n[6]=o*l,n[10]=s*l}else if(t.order==="YZX"){let h=s*l,f=s*c,y=o*l,_=o*c;n[0]=l*u,n[4]=_-h*d,n[8]=y*d+f,n[1]=d,n[5]=s*u,n[9]=-o*u,n[2]=-c*u,n[6]=f*d+y,n[10]=h-_*d}else if(t.order==="XZY"){let h=s*l,f=s*c,y=o*l,_=o*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=h*d+_,n[5]=s*u,n[9]=f*d-y,n[2]=y*d-f,n[6]=o*u,n[10]=_*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S2,t,M2)}lookAt(t,n,i){let a=this.elements;return pi.subVectors(t,n),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),kr.crossVectors(i,pi),kr.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),kr.crossVectors(i,pi)),kr.normalize(),wd.crossVectors(pi,kr),a[0]=kr.x,a[4]=wd.x,a[8]=pi.x,a[1]=kr.y,a[5]=wd.y,a[9]=pi.y,a[2]=kr.z,a[6]=wd.z,a[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,a=n.elements,r=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],y=i[2],_=i[6],v=i[10],p=i[14],m=i[3],g=i[7],x=i[11],b=i[15],A=a[0],C=a[4],N=a[8],U=a[12],P=a[1],F=a[5],G=a[9],Q=a[13],V=a[2],$=a[6],K=a[10],ot=a[14],Z=a[3],gt=a[7],tt=a[11],pt=a[15];return r[0]=s*A+o*P+l*V+c*Z,r[4]=s*C+o*F+l*$+c*gt,r[8]=s*N+o*G+l*K+c*tt,r[12]=s*U+o*Q+l*ot+c*pt,r[1]=u*A+d*P+h*V+f*Z,r[5]=u*C+d*F+h*$+f*gt,r[9]=u*N+d*G+h*K+f*tt,r[13]=u*U+d*Q+h*ot+f*pt,r[2]=y*A+_*P+v*V+p*Z,r[6]=y*C+_*F+v*$+p*gt,r[10]=y*N+_*G+v*K+p*tt,r[14]=y*U+_*Q+v*ot+p*pt,r[3]=m*A+g*P+x*V+b*Z,r[7]=m*C+g*F+x*$+b*gt,r[11]=m*N+g*G+x*K+b*tt,r[15]=m*U+g*Q+x*ot+b*pt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],a=t[8],r=t[12],s=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14];return t[3]*(+r*l*d-a*c*d-r*o*h+i*c*h+a*o*f-i*l*f)+t[7]*(+n*l*f-n*c*h+r*s*h-a*s*f+a*c*u-r*l*u)+t[11]*(+n*c*d-n*o*f-r*s*d+i*s*f+r*o*u-i*c*u)+t[15]*(-a*o*u-n*l*d+n*o*h+a*s*d-i*s*h+i*l*u)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=n,a[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],y=t[12],_=t[13],v=t[14],p=t[15],m=d*v*c-_*h*c+_*l*f-o*v*f-d*l*p+o*h*p,g=y*h*c-u*v*c-y*l*f+s*v*f+u*l*p-s*h*p,x=u*_*c-y*d*c+y*o*f-s*_*f-u*o*p+s*d*p,b=y*d*l-u*_*l-y*o*h+s*_*h+u*o*v-s*d*v,A=n*m+i*g+a*x+r*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=m*C,t[1]=(_*h*r-d*v*r-_*a*f+i*v*f+d*a*p-i*h*p)*C,t[2]=(o*v*r-_*l*r+_*a*c-i*v*c-o*a*p+i*l*p)*C,t[3]=(d*l*r-o*h*r-d*a*c+i*h*c+o*a*f-i*l*f)*C,t[4]=g*C,t[5]=(u*v*r-y*h*r+y*a*f-n*v*f-u*a*p+n*h*p)*C,t[6]=(y*l*r-s*v*r-y*a*c+n*v*c+s*a*p-n*l*p)*C,t[7]=(s*h*r-u*l*r+u*a*c-n*h*c-s*a*f+n*l*f)*C,t[8]=x*C,t[9]=(y*d*r-u*_*r-y*i*f+n*_*f+u*i*p-n*d*p)*C,t[10]=(s*_*r-y*o*r+y*i*c-n*_*c-s*i*p+n*o*p)*C,t[11]=(u*o*r-s*d*r-u*i*c+n*d*c+s*i*f-n*o*f)*C,t[12]=b*C,t[13]=(u*_*a-y*d*a+y*i*h-n*_*h-u*i*v+n*d*v)*C,t[14]=(y*o*a-s*_*a-y*i*l+n*_*l+s*i*v-n*o*v)*C,t[15]=(s*d*a-u*o*a+u*i*l-n*d*l-s*i*h+n*o*h)*C,this}scale(t){let n=this.elements,i=t.x,a=t.y,r=t.z;return n[0]*=i,n[4]*=a,n[8]*=r,n[1]*=i,n[5]*=a,n[9]*=r,n[2]*=i,n[6]*=a,n[10]*=r,n[3]*=i,n[7]*=a,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),a=Math.sin(n),r=1-i,s=t.x,o=t.y,l=t.z,c=r*s,u=r*o;return this.set(c*s+i,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+i,u*l-a*s,0,c*l-a*o,u*l+a*s,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,a,r,s){return this.set(1,i,r,0,t,1,s,0,n,a,1,0,0,0,0,1),this}compose(t,n,i){let a=this.elements,r=n._x,s=n._y,o=n._z,l=n._w,c=r+r,u=s+s,d=o+o,h=r*c,f=r*u,y=r*d,_=s*u,v=s*d,p=o*d,m=l*c,g=l*u,x=l*d,b=i.x,A=i.y,C=i.z;return a[0]=(1-(_+p))*b,a[1]=(f+x)*b,a[2]=(y-g)*b,a[3]=0,a[4]=(f-x)*A,a[5]=(1-(h+p))*A,a[6]=(v+m)*A,a[7]=0,a[8]=(y+g)*C,a[9]=(v-m)*C,a[10]=(1-(h+_))*C,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,n,i){let a=this.elements,r=nl.set(a[0],a[1],a[2]).length(),s=nl.set(a[4],a[5],a[6]).length(),o=nl.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),t.x=a[12],t.y=a[13],t.z=a[14],zi.copy(this);let l=1/r,c=1/s,u=1/o;return zi.elements[0]*=l,zi.elements[1]*=l,zi.elements[2]*=l,zi.elements[4]*=c,zi.elements[5]*=c,zi.elements[6]*=c,zi.elements[8]*=u,zi.elements[9]*=u,zi.elements[10]*=u,n.setFromRotationMatrix(zi),i.x=r,i.y=s,i.z=o,this}makePerspective(t,n,i,a,r,s,o=2e3,l=!1){let c=this.elements,u=2*r/(n-t),d=2*r/(i-a),h=(n+t)/(n-t),f=(i+a)/(i-a),y,_;if(l)y=r/(s-r),_=s*r/(s-r);else if(o===Qa)y=-(s+r)/(s-r),_=-2*s*r/(s-r);else{if(o!==nu)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);y=-s/(s-r),_=-s*r/(s-r)}return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,a,r,s,o=2e3,l=!1){let c=this.elements,u=2/(n-t),d=2/(i-a),h=-(n+t)/(n-t),f=-(i+a)/(i-a),y,_;if(l)y=1/(s-r),_=s/(s-r);else if(o===Qa)y=-2/(s-r),_=-(s+r)/(s-r);else{if(o!==nu)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);y=-1/(s-r),_=-r/(s-r)}return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=y,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},nl=new R,zi=new Jt,S2=new R(0,0,0),M2=new R(1,1,1),kr=new R,wd=new R,pi=new R,cM=new Jt,uM=new Hi,ki=class e{constructor(t=0,n=0,i=0,a=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,a=this._order){return this._x=t,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let a=t.elements,r=a[0],s=a[4],o=a[8],l=a[1],c=a[5],u=a[9],d=a[2],h=a[6],f=a[10];switch(n){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return cM.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cM,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return uM.setFromEuler(this),this.setFromQuaternion(uM,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var ru=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},b2=0,hM=new R,il=new Hi,qa=new Jt,Rd=new R,jc=new R,T2=new R,E2=new Hi,dM=new R(1,0,0),fM=new R(0,1,0),pM=new R(0,0,1),mM={type:"added"},A2={type:"removed"},al={type:"childadded",child:null},f0={type:"childremoved",child:null},bn=class e extends $a{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new ki,i=new Hi,a=new R(1,1,1);n._onChange(function(){i.setFromEuler(n,!1)}),i._onChange(function(){n.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Wt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return il.setFromAxisAngle(t,n),this.quaternion.multiply(il),this}rotateOnWorldAxis(t,n){return il.setFromAxisAngle(t,n),this.quaternion.premultiply(il),this}rotateX(t){return this.rotateOnAxis(dM,t)}rotateY(t){return this.rotateOnAxis(fM,t)}rotateZ(t){return this.rotateOnAxis(pM,t)}translateOnAxis(t,n){return hM.copy(t).applyQuaternion(this.quaternion),this.position.add(hM.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(dM,t)}translateY(t){return this.translateOnAxis(fM,t)}translateZ(t){return this.translateOnAxis(pM,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qa.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Rd.copy(t):Rd.set(t,n,i);let a=this.parent;this.updateWorldMatrix(!0,!1),jc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qa.lookAt(jc,Rd,this.up):qa.lookAt(Rd,jc,this.up),this.quaternion.setFromRotationMatrix(qa),a&&(qa.extractRotation(a.matrixWorld),il.setFromRotationMatrix(qa),this.quaternion.premultiply(il.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mM),al.child=t,this.dispatchEvent(al),al.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(A2),f0.child=t,this.dispatchEvent(f0),f0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qa.multiply(t.parent.matrixWorld)),t.applyMatrix4(qa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mM),al.child=t,this.dispatchEvent(al),al.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,a=this.children.length;i<a;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jc,t,T2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jc,E2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));a.material=o}else a.material=r(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(t.animations,l))}}if(n){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),u=s(t.images),d=s(t.shapes),h=s(t.skeletons),f=s(t.animations),y=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),y.length>0&&(i.nodes=y)}return i.object=a,i;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}};bn.DEFAULT_UP=new R(0,1,0),bn.DEFAULT_MATRIX_AUTO_UPDATE=!0,bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new R,Ya=new R,p0=new R,Ja=new R,rl=new R,sl=new R,gM=new R,m0=new R,g0=new R,v0=new R,y0=new ve,_0=new ve,x0=new ve,la=class e{constructor(t=new R,n=new R,i=new R){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,a){a.subVectors(i,n),Fi.subVectors(t,n),a.cross(Fi);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(t,n,i,a,r){Fi.subVectors(a,n),Ya.subVectors(i,n),p0.subVectors(t,n);let s=Fi.dot(Fi),o=Fi.dot(Ya),l=Fi.dot(p0),c=Ya.dot(Ya),u=Ya.dot(p0),d=s*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,y=(s*u-o*l)*h;return r.set(1-f-y,y,f)}static containsPoint(t,n,i,a){return this.getBarycoord(t,n,i,a,Ja)!==null&&Ja.x>=0&&Ja.y>=0&&Ja.x+Ja.y<=1}static getInterpolation(t,n,i,a,r,s,o,l){return this.getBarycoord(t,n,i,a,Ja)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ja.x),l.addScaledVector(s,Ja.y),l.addScaledVector(o,Ja.z),l)}static getInterpolatedAttribute(t,n,i,a,r,s){return y0.setScalar(0),_0.setScalar(0),x0.setScalar(0),y0.fromBufferAttribute(t,n),_0.fromBufferAttribute(t,i),x0.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(y0,r.x),s.addScaledVector(_0,r.y),s.addScaledVector(x0,r.z),s}static isFrontFacing(t,n,i,a){return Fi.subVectors(i,n),Ya.subVectors(t,n),Fi.cross(Ya).dot(a)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,a){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,n,i,a){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),Ya.subVectors(this.a,this.b),.5*Fi.cross(Ya).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,a,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,a,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,a=this.b,r=this.c,s,o;rl.subVectors(a,i),sl.subVectors(r,i),m0.subVectors(t,i);let l=rl.dot(m0),c=sl.dot(m0);if(l<=0&&c<=0)return n.copy(i);g0.subVectors(t,a);let u=rl.dot(g0),d=sl.dot(g0);if(u>=0&&d<=u)return n.copy(a);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return s=l/(l-u),n.copy(i).addScaledVector(rl,s);v0.subVectors(t,r);let f=rl.dot(v0),y=sl.dot(v0);if(y>=0&&f<=y)return n.copy(r);let _=f*c-l*y;if(_<=0&&c>=0&&y<=0)return o=c/(c-y),n.copy(i).addScaledVector(sl,o);let v=u*y-f*d;if(v<=0&&d-u>=0&&f-y>=0)return gM.subVectors(r,a),o=(d-u)/(d-u+(f-y)),n.copy(a).addScaledVector(gM,o);let p=1/(v+_+h);return s=_*p,o=h*p,n.copy(i).addScaledVector(rl,s).addScaledVector(sl,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wb={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xr={h:0,s:0,l:0},Cd={h:0,s:0,l:0};function S0(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+6*(t-e)*n:n<.5?t:n<2/3?e+6*(t-e)*(2/3-n):e}var ee=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,fe.colorSpaceToWorking(this,n),this}setRGB(t,n,i,a=fe.workingColorSpace){return this.r=t,this.g=n,this.b=i,fe.colorSpaceToWorking(this,a),this}setHSL(t,n,i,a=fe.workingColorSpace){if(t=g2(t,1),n=se(n,0,1),i=se(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,s=2*i-r;this.r=S0(s,r,t+1/3),this.g=S0(s,r,t),this.b=S0(s,r,t-1/3)}return fe.colorSpaceToWorking(this,a),this}setStyle(t,n=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=an){let i=wb[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ka(t.r),this.g=Ka(t.g),this.b=Ka(t.b),this}copyLinearToSRGB(t){return this.r=fl(t.r),this.g=fl(t.g),this.b=fl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return fe.workingToColorSpace(wn.copy(this),t),65536*Math.round(se(255*wn.r,0,255))+256*Math.round(se(255*wn.g,0,255))+Math.round(se(255*wn.b,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=fe.workingColorSpace){fe.workingToColorSpace(wn.copy(this),n);let i=wn.r,a=wn.g,r=wn.b,s=Math.max(i,a,r),o=Math.min(i,a,r),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=u<=.5?d/(s+o):d/(2-s-o),s){case i:l=(a-r)/d+(a<r?6:0);break;case a:l=(r-i)/d+2;break;case r:l=(i-a)/d+4}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=fe.workingColorSpace){return fe.workingToColorSpace(wn.copy(this),n),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=an){fe.workingToColorSpace(wn.copy(this),t);let n=wn.r,i=wn.g,a=wn.b;return t!==an?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(255*n)},${Math.round(255*i)},${Math.round(255*a)})`}offsetHSL(t,n,i){return this.getHSL(Xr),this.setHSL(Xr.h+t,Xr.s+n,Xr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Xr),t.getHSL(Cd);let i=i0(Xr.h,Cd.h,n),a=i0(Xr.s,Cd.s,n),r=i0(Xr.l,Cd.l,n);return this.setHSL(i,a,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,a=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*a,this.g=r[1]*n+r[4]*i+r[7]*a,this.b=r[2]*n+r[5]*i+r[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new ee;ee.NAMES=wb;var w2=0,tr=class extends $a{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w2++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let a=this[n];a!==void 0?a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i:console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`)}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),n){let r=a(t.textures),s=a(t.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let a=n.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rn=class extends tr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},G3=R2();function R2(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,a[l]=24,a[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,a[l]=-c-1,a[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,a[l]=13,a[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,a[l]=24,a[256|l]=24):(i[l]=31744,i[256|l]=64512,a[l]=13,a[256|l]=13)}let r=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:n,baseTable:i,shiftTable:a,mantissaTable:r,exponentTable:s,offsetTable:o}}var nn=new R,Ld=new lt,C2=0,Tn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C2++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=tf,this.updateRanges=[],this.gpuType=va,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[t+a]=n.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ld.fromBufferAttribute(this,n),Ld.applyMatrix3(t),this.setXY(n,Ld.x,Ld.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix3(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix4(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyNormalMatrix(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.transformDirection(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=oa(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=oa(n,this.array)),n}setX(t,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=oa(n,this.array)),n}setY(t,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=oa(n,this.array)),n}setZ(t,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=oa(n,this.array)),n}setW(t,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=we(n,this.array),i=we(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,a){return t*=this.itemSize,this.normalized&&(n=we(n,this.array),i=we(i,this.array),a=we(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,n,i,a,r){return t*=this.itemSize,this.normalized&&(n=we(n,this.array),i=we(i,this.array),a=we(a,this.array),r=we(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tf&&(t.usage=this.usage),t}};var su=class extends Tn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var ou=class extends Tn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Nt=class extends Tn{constructor(t,n,i){super(new Float32Array(t),n,i)}},L2=0,Li=new Jt,M0=new bn,ol=new R,mi=new Gi,Wc=new Gi,mn=new R,Ne=class e extends $a{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rv(t)?ou:su)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,n,i){return Li.makeTranslation(t,n,i),this.applyMatrix4(Li),this}scale(t,n,i){return Li.makeScale(t,n,i),this.applyMatrix4(Li),this}lookAt(t){return M0.lookAt(t),M0.updateMatrix(),this.applyMatrix4(M0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ol).negate(),this.translate(ol.x,ol.y,ol.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let a=0,r=t.length;a<r;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(t.length,n.count);for(let a=0;a<i;a++){let r=t[a];n.setXYZ(a,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,a=n.length;i<a;i++){let r=n[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(t){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),n)for(let r=0,s=n.length;r<s;r++){let o=n[r];Wc.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(mi.min,Wc.min),mi.expandByPoint(mn),mn.addVectors(mi.max,Wc.max),mi.expandByPoint(mn)):(mi.expandByPoint(Wc.min),mi.expandByPoint(Wc.max))}mi.getCenter(i);let a=0;for(let r=0,s=t.count;r<s;r++)mn.fromBufferAttribute(t,r),a=Math.max(a,i.distanceToSquared(mn));if(n)for(let r=0,s=n.length;r<s;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)mn.fromBufferAttribute(o,c),l&&(ol.fromBufferAttribute(t,c),mn.add(ol)),a=Math.max(a,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=n.position,a=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<i.count;N++)o[N]=new R,l[N]=new R;let c=new R,u=new R,d=new R,h=new lt,f=new lt,y=new lt,_=new R,v=new R;function p(N,U,P){c.fromBufferAttribute(i,N),u.fromBufferAttribute(i,U),d.fromBufferAttribute(i,P),h.fromBufferAttribute(r,N),f.fromBufferAttribute(r,U),y.fromBufferAttribute(r,P),u.sub(c),d.sub(c),f.sub(h),y.sub(h);let F=1/(f.x*y.y-y.x*f.y);isFinite(F)&&(_.copy(u).multiplyScalar(y.y).addScaledVector(d,-f.y).multiplyScalar(F),v.copy(d).multiplyScalar(f.x).addScaledVector(u,-y.x).multiplyScalar(F),o[N].add(_),o[U].add(_),o[P].add(_),l[N].add(v),l[U].add(v),l[P].add(v))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let N=0,U=m.length;N<U;++N){let P=m[N],F=P.start;for(let G=F,Q=F+P.count;G<Q;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let g=new R,x=new R,b=new R,A=new R;function C(N){b.fromBufferAttribute(a,N),A.copy(b);let U=o[N];g.copy(U),g.sub(b.multiplyScalar(b.dot(U))).normalize(),x.crossVectors(A,U);let P=x.dot(l[N])<0?-1:1;s.setXYZW(N,g.x,g.y,g.z,P)}for(let N=0,U=m.length;N<U;++N){let P=m[N],F=P.start;for(let G=F,Q=F+P.count;G<Q;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tn(new Float32Array(3*n.count),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let a=new R,r=new R,s=new R,o=new R,l=new R,c=new R,u=new R,d=new R;if(t)for(let h=0,f=t.count;h<f;h+=3){let y=t.getX(h+0),_=t.getX(h+1),v=t.getX(h+2);a.fromBufferAttribute(n,y),r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,v),u.subVectors(s,r),d.subVectors(a,r),u.cross(d),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),o.add(u),l.add(u),c.add(u),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,f=n.count;h<f;h+=3)a.fromBufferAttribute(n,h+0),r.fromBufferAttribute(n,h+1),s.fromBufferAttribute(n,h+2),u.subVectors(s,r),d.subVectors(a,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)mn.fromBufferAttribute(t,n),mn.normalize(),t.setXYZ(n,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,y=0;for(let _=0,v=l.length;_<v;_++){f=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*u;for(let p=0;p<u;p++)h[y++]=c[f++]}return new Tn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,a=this.attributes;for(let o in a){let l=t(a[o],i);n.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=t(c[u],i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(a[l]=u,r=!0)}r&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let a=t.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(n))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,u=s.length;c<u;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vM=new Jt,Cs=new Os,Ud=new Vi,yM=new R,Dd=new R,Nd=new R,Od=new R,b0=new R,Id=new R,_M=new R,Bd=new R,gn=class extends bn{constructor(t=new Ne,n=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(t,n){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;n.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(r&&o){Id.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(b0.fromBufferAttribute(d,t),s?Id.addScaledVector(b0,u):Id.addScaledVector(b0.sub(n),u))}n.add(Id)}return n}raycast(t,n){let i=this.geometry,a=this.material,r=this.matrixWorld;if(a!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ud.copy(i.boundingSphere),Ud.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),Ud.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Ud,yM)===null||Cs.origin.distanceToSquared(yM)>(t.far-t.near)**2))return;vM.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(vM),i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1||this._computeIntersections(t,n,Cs)}}_computeIntersections(t,n,i){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(s))for(let y=0,_=h.length;y<_;y++){let v=h[y],p=s[v.materialIndex];for(let m=Math.max(v.start,f.start),g=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));m<g;m+=3)a=Pd(this,p,t,i,c,u,d,o.getX(m),o.getX(m+1),o.getX(m+2)),a&&(a.faceIndex=Math.floor(m/3),a.face.materialIndex=v.materialIndex,n.push(a))}else for(let y=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);y<_;y+=3)a=Pd(this,s,t,i,c,u,d,o.getX(y),o.getX(y+1),o.getX(y+2)),a&&(a.faceIndex=Math.floor(y/3),n.push(a));else if(l!==void 0)if(Array.isArray(s))for(let y=0,_=h.length;y<_;y++){let v=h[y],p=s[v.materialIndex];for(let m=Math.max(v.start,f.start),g=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));m<g;m+=3)a=Pd(this,p,t,i,c,u,d,m,m+1,m+2),a&&(a.faceIndex=Math.floor(m/3),a.face.materialIndex=v.materialIndex,n.push(a))}else for(let y=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);y<_;y+=3)a=Pd(this,s,t,i,c,u,d,y,y+1,y+2),a&&(a.faceIndex=Math.floor(y/3),n.push(a))}};function Pd(e,t,n,i,a,r,s,o,l,c){e.getVertexPosition(o,Dd),e.getVertexPosition(l,Nd),e.getVertexPosition(c,Od);let u=(function(d,h,f,y,_,v,p,m){let g;if(g=h.side===1?y.intersectTriangle(p,v,_,!0,m):y.intersectTriangle(_,v,p,h.side===0,m),g===null)return null;Bd.copy(m),Bd.applyMatrix4(d.matrixWorld);let x=f.ray.origin.distanceTo(Bd);return x<f.near||x>f.far?null:{distance:x,point:Bd.clone(),object:d}})(e,t,n,i,Dd,Nd,Od,_M);if(u){let d=new R;la.getBarycoord(_M,Dd,Nd,Od,d),a&&(u.uv=la.getInterpolatedAttribute(a,o,l,c,d,new lt)),r&&(u.uv1=la.getInterpolatedAttribute(r,o,l,c,d,new lt)),s&&(u.normal=la.getInterpolatedAttribute(s,o,l,c,d,new R),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new R,materialIndex:0};la.getNormal(Dd,Nd,Od,h.normal),u.face=h,u.barycoord=d}return u}var er=class e extends Ne{constructor(t=1,n=1,i=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=0,f=0;function y(_,v,p,m,g,x,b,A,C,N,U){let P=x/C,F=b/N,G=x/2,Q=b/2,V=A/2,$=C+1,K=N+1,ot=0,Z=0,gt=new R;for(let tt=0;tt<K;tt++){let pt=tt*F-Q;for(let et=0;et<$;et++){let ft=et*P-G;gt[_]=ft*m,gt[v]=pt*g,gt[p]=V,c.push(gt.x,gt.y,gt.z),gt[_]=0,gt[v]=0,gt[p]=A>0?1:-1,u.push(gt.x,gt.y,gt.z),d.push(et/C),d.push(1-tt/N),ot+=1}}for(let tt=0;tt<N;tt++)for(let pt=0;pt<C;pt++){let et=h+pt+$*tt,ft=h+pt+$*(tt+1),Mt=h+(pt+1)+$*(tt+1),rt=h+(pt+1)+$*tt;l.push(et,ft,rt),l.push(ft,Mt,rt),Z+=6}o.addGroup(f,Z,U),f+=Z,h+=ot}y("z","y","x",-1,-1,i,n,t,s,r,0),y("z","y","x",1,-1,i,n,-t,s,r,1),y("x","z","y",1,1,t,i,n,a,s,2),y("x","z","y",1,-1,t,i,-n,a,s,3),y("x","y","z",1,-1,t,n,i,a,r,4),y("x","y","z",-1,-1,t,n,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let a=e[n][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=a.clone():Array.isArray(a)?t[n][i]=a.slice():t[n][i]=a}}return t}function Rn(e){let t={};for(let n=0;n<e.length;n++){let i=qs(e[n]);for(let a in i)t[a]=i[a]}return t}function Cv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Rb={clone:qs,merge:Rn},Qn=class extends tr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=(function(n){let i=[];for(let a=0;a<n.length;a++)i.push(n[a].clone());return i})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},gl=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Qa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jr=new R,xM=new lt,SM=new lt,Mn=class extends gl{constructor(t=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=2*ef*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Zd*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*ef*Math.atan(Math.tan(.5*Zd*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jr.x,jr.y).multiplyScalar(-t/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jr.x,jr.y).multiplyScalar(-t/jr.z)}getViewSize(t,n){return this.getViewBounds(t,xM,SM),n.subVectors(SM,xM)}setViewOffset(t,n,i,a,r,s){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(.5*Zd*this.fov)/this.zoom,i=2*n,a=this.aspect*i,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*a/l,n-=s.offsetY*i/c,a*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},ll=-90,sf=class extends bn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Mn(ll,1,t,n);a.layers=this.layers,this.add(a);let r=new Mn(ll,1,t,n);r.layers=this.layers,this.add(r);let s=new Mn(ll,1,t,n);s.layers=this.layers,this.add(s);let o=new Mn(ll,1,t,n);o.layers=this.layers,this.add(o);let l=new Mn(ll,1,t,n);l.layers=this.layers,this.add(l);let c=new Mn(ll,1,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,a,r,s,o,l]=n;for(let c of n)this.remove(c);if(t===Qa)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==nu)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,a),t.render(n,r),t.setRenderTarget(i,1,a),t.render(n,s),t.setRenderTarget(i,2,a),t.render(n,o),t.setRenderTarget(i,3,a),t.render(n,l),t.setRenderTarget(i,4,a),t.render(n,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,a),t.render(n,u),t.setRenderTarget(d,h,f),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},lu=class extends Kn{constructor(t=[],n=301,i,a,r,s,o,l,c,u){super(t,n,i,a,r,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},of=class extends fa{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new lu(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new er(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=n;let s=new gn(a,r),o=n.minFilter;return n.minFilter===Xs&&(n.minFilter=da),new sf(1,10,this).update(t,s),n.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,n=!0,i=!0,a=!0){let r=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(n,i,a);t.setRenderTarget(r)}},ca=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},U2={type:"move"},vl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ca,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ca,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ca,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){s=!0;for(let _ of t.hand.values()){let v=n.getJointPose(_,i),p=this._getHandJoint(c,_);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,y=.005;c.inputState.pinching&&h>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=n.getPose(t.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U2)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new ca;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},cu=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new ee(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var uu=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},lf=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=tf,this.updateRanges=[],this.version=0,this.uuid=Za()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let a=0,r=this.stride;a<r;a++)this.array[t+a]=n.array[i+a];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Za()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Za()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new R,hu=class e{constructor(t,n,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Bn.fromBufferAttribute(this,n),Bn.applyMatrix4(t),this.setXYZ(n,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Bn.fromBufferAttribute(this,n),Bn.applyNormalMatrix(t),this.setXYZ(n,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Bn.fromBufferAttribute(this,n),Bn.transformDirection(t),this.setXYZ(n,Bn.x,Bn.y,Bn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=oa(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=oa(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=oa(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=oa(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=oa(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=we(n,this.array),i=we(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(n=we(n,this.array),i=we(i,this.array),a=we(a,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,n,i,a,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=we(n,this.array),i=we(i,this.array),a=we(a,this.array),r=we(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[a+r])}return new Tn(new this.array.constructor(n),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[a+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Is=class extends tr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cl,qc=new R,ul=new R,hl=new R,dl=new lt,Yc=new lt,Cb=new Jt,zd=new R,Jc=new R,Fd=new R,MM=new lt,T0=new lt,bM=new lt,yl=class extends bn{constructor(t=new Is){if(super(),this.isSprite=!0,this.type="Sprite",cl===void 0){cl=new Ne;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lf(n,5);cl.setIndex([0,1,2,0,2,3]),cl.setAttribute("position",new hu(i,3,0,!1)),cl.setAttribute("uv",new hu(i,2,3,!1))}this.geometry=cl,this.material=t,this.center=new lt(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ul.setFromMatrixScale(this.matrixWorld),Cb.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hl.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ul.multiplyScalar(-hl.z);let i=this.material.rotation,a,r;i!==0&&(r=Math.cos(i),a=Math.sin(i));let s=this.center;Hd(zd.set(-.5,-.5,0),hl,s,ul,a,r),Hd(Jc.set(.5,-.5,0),hl,s,ul,a,r),Hd(Fd.set(.5,.5,0),hl,s,ul,a,r),MM.set(0,0),T0.set(1,0),bM.set(1,1);let o=t.ray.intersectTriangle(zd,Jc,Fd,!1,qc);if(o===null&&(Hd(Jc.set(-.5,.5,0),hl,s,ul,a,r),T0.set(0,1),o=t.ray.intersectTriangle(zd,Fd,Jc,!1,qc),o===null))return;let l=t.ray.origin.distanceTo(qc);l<t.near||l>t.far||n.push({distance:l,point:qc.clone(),uv:la.getInterpolation(qc,zd,Jc,Fd,MM,T0,bM,new lt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Hd(e,t,n,i,a,r){dl.subVectors(e,n).addScalar(.5).multiply(i),a!==void 0?(Yc.x=r*dl.x-a*dl.y,Yc.y=a*dl.x+r*dl.y):Yc.copy(dl),e.copy(t),e.x+=Yc.x,e.y+=Yc.y,e.applyMatrix4(Cb)}var V3=new R,k3=new R;var X3=new R,j3=new ve,W3=new ve,q3=new R,Y3=new Jt,J3=new R,Z3=new Vi,K3=new Jt,Q3=new Os;var $3=new Jt,tR=new Jt;var eR=new Jt,nR=new Jt;var iR=new Gi,aR=new Jt,rR=new gn,sR=new Vi;var E0=new R,D2=new R,N2=new Wt,sa=class{constructor(t=new R(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,a){return this.normal.set(t,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let a=E0.subVectors(i,n).cross(D2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(E0),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||N2.getNormalMatrix(t),a=this.coplanarPoint(E0).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new Vi,O2=new lt(.5,.5),Gd=new R,Yr=class{constructor(t=new sa,n=new sa,i=new sa,a=new sa,r=new sa,s=new sa){this.planes=[t,n,i,a,r,s]}set(t,n,i,a,r,s){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=2e3,i=!1){let a=this.planes,r=t.elements,s=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],y=r[8],_=r[9],v=r[10],p=r[11],m=r[12],g=r[13],x=r[14],b=r[15];if(a[0].setComponents(c-s,f-u,p-y,b-m).normalize(),a[1].setComponents(c+s,f+u,p+y,b+m).normalize(),a[2].setComponents(c+o,f+d,p+_,b+g).normalize(),a[3].setComponents(c-o,f-d,p-_,b-g).normalize(),i)a[4].setComponents(l,h,v,x).normalize(),a[5].setComponents(c-l,f-h,p-v,b-x).normalize();else if(a[4].setComponents(c-l,f-h,p-v,b-x).normalize(),n===Qa)a[5].setComponents(c+l,f+h,p+v,b+x).normalize();else{if(n!==nu)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);a[5].setComponents(l,h,v,x).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let n=O2.distanceTo(t.center);return Ls.radius=.7071067811865476+n,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let n=this.planes,i=t.center,a=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let a=n[i];if(Gd.x=a.normal.x>0?t.max.x:t.min.x,Gd.y=a.normal.y>0?t.max.y:t.min.y,Gd.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Gd)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},aa=new Jt,ra=new Yr,cf=class e{constructor(){this.coordinateSystem=Qa}intersectsObject(t,n){if(!n.isArrayCamera||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let a=n.cameras[i];if(aa.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),ra.setFromProjectionMatrix(aa,a.coordinateSystem,a.reversedDepth),ra.intersectsObject(t))return!0}return!1}intersectsSprite(t,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let a=n.cameras[i];if(aa.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),ra.setFromProjectionMatrix(aa,a.coordinateSystem,a.reversedDepth),ra.intersectsSprite(t))return!0}return!1}intersectsSphere(t,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let a=n.cameras[i];if(aa.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),ra.setFromProjectionMatrix(aa,a.coordinateSystem,a.reversedDepth),ra.intersectsSphere(t))return!0}return!1}intersectsBox(t,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let a=n.cameras[i];if(aa.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),ra.setFromProjectionMatrix(aa,a.coordinateSystem,a.reversedDepth),ra.intersectsBox(t))return!0}return!1}containsPoint(t,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let a=n.cameras[i];if(aa.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),ra.setFromProjectionMatrix(aa,a.coordinateSystem,a.reversedDepth),ra.containsPoint(t))return!0}return!1}clone(){return new e}};var B0=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,n,i,a){let r=this.pool,s=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];s.push(o),this.index++,o.start=t,o.count=n,o.z=i,o.index=a}reset(){this.list.length=0,this.index=0}},oR=new Jt,lR=new ee(1,1,1),cR=new Yr,uR=new cf,hR=new Gi,dR=new Vi,fR=new R,pR=new R,mR=new R,gR=new B0,vR=new gn;var yR=new R,_R=new R,xR=new Jt,SR=new Os,MR=new Vi,bR=new R,TR=new R;var ER=new R,AR=new R;var wR=new Jt,RR=new Os,CR=new Vi,LR=new R;var nr=class extends Kn{constructor(t,n,i,a,r,s,o,l,c){super(t,n,i,a,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},du=class extends Kn{constructor(t,n,i=1014,a,r,s,o=1003,l=1003,c,u=1026,d=1){if(u!==Uu&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:n,depth:d},a,r,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ml(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},uf=class e extends Ne{constructor(t=1,n=1,i=4,a=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:a,heightSegments:r},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),a=Math.max(3,Math.floor(a)),r=Math.max(1,Math.floor(r));let s=[],o=[],l=[],c=[],u=n/2,d=Math.PI/2*t,h=n,f=2*d+h,y=2*i+r,_=a+1,v=new R,p=new R;for(let m=0;m<=y;m++){let g=0,x=0,b=0,A=0;if(m<=i){let U=m/i,P=U*Math.PI/2;x=-u-t*Math.cos(P),b=t*Math.sin(P),A=-t*Math.cos(P),g=U*d}else if(m<=i+r){let U=(m-i)/r;x=U*n-u,b=t,A=0,g=d+U*h}else{let U=(m-i-r)/i,P=U*Math.PI/2;x=u+t*Math.sin(P),b=t*Math.cos(P),A=t*Math.sin(P),g=d+h+U*d}let C=Math.max(0,Math.min(1,g/f)),N=0;m===0?N=.5/a:m===y&&(N=-.5/a);for(let U=0;U<=a;U++){let P=U/a,F=P*Math.PI*2,G=Math.sin(F),Q=Math.cos(F);p.x=-b*Q,p.y=x,p.z=b*G,o.push(p.x,p.y,p.z),v.set(-b*Q,A,b*G),v.normalize(),l.push(v.x,v.y,v.z),c.push(P+N,C)}if(m>0){let U=(m-1)*_;for(let P=0;P<a;P++){let F=U+P,G=U+P+1,Q=m*_+P,V=m*_+P+1;s.push(F,G,Q),s.push(G,V,Q)}}}this.setIndex(s),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},hf=class e extends Ne{constructor(t=1,n=32,i=0,a=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:a},n=Math.max(3,n);let r=[],s=[],o=[],l=[],c=new R,u=new lt;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=n;d++,h+=3){let f=i+d/n*a;c.x=t*Math.cos(f),c.y=t*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[h]/t+1)/2,u.y=(s[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=n;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(o,3)),this.setAttribute("uv",new Nt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Jr=class e extends Ne{constructor(t=1,n=1,i=1,a=32,r=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),r=Math.floor(r);let u=[],d=[],h=[],f=[],y=0,_=[],v=i/2,p=0;function m(g){let x=y,b=new lt,A=new R,C=0,N=g===!0?t:n,U=g===!0?1:-1;for(let F=1;F<=a;F++)d.push(0,v*U,0),h.push(0,U,0),f.push(.5,.5),y++;let P=y;for(let F=0;F<=a;F++){let G=F/a*l+o,Q=Math.cos(G),V=Math.sin(G);A.x=N*V,A.y=v*U,A.z=N*Q,d.push(A.x,A.y,A.z),h.push(0,U,0),b.x=.5*Q+.5,b.y=.5*V*U+.5,f.push(b.x,b.y),y++}for(let F=0;F<a;F++){let G=x+F,Q=P+F;g===!0?u.push(Q,Q+1,G):u.push(Q+1,Q,G),C+=3}c.addGroup(p,C,g===!0?1:2),p+=C}(function(){let g=new R,x=new R,b=0,A=(n-t)/i;for(let C=0;C<=r;C++){let N=[],U=C/r,P=U*(n-t)+t;for(let F=0;F<=a;F++){let G=F/a,Q=G*l+o,V=Math.sin(Q),$=Math.cos(Q);x.x=P*V,x.y=-U*i+v,x.z=P*$,d.push(x.x,x.y,x.z),g.set(V,A,$).normalize(),h.push(g.x,g.y,g.z),f.push(G,1-U),N.push(y++)}_.push(N)}for(let C=0;C<a;C++)for(let N=0;N<r;N++){let U=_[N][C],P=_[N+1][C],F=_[N+1][C+1],G=_[N][C+1];(t>0||N!==0)&&(u.push(U,P,G),b+=3),(n>0||N!==r-1)&&(u.push(P,F,G),b+=3)}c.addGroup(p,b,0),p+=b})(),s===!1&&(t>0&&m(!0),n>0&&m(!1)),this.setIndex(u),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bs=class e extends Jr{constructor(t=1,n=1,i=32,a=1,r=!1,s=0,o=2*Math.PI){super(0,t,n,i,a,r,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:s,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zr=class e extends Ne{constructor(t=[],n=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:a};let r=[],s=[];function o(f,y,_,v){let p=v+1,m=[];for(let g=0;g<=p;g++){m[g]=[];let x=f.clone().lerp(_,g/p),b=y.clone().lerp(_,g/p),A=p-g;for(let C=0;C<=A;C++)m[g][C]=C===0&&g===p?x:x.clone().lerp(b,C/A)}for(let g=0;g<p;g++)for(let x=0;x<2*(p-g)-1;x++){let b=Math.floor(x/2);x%2==0?(l(m[g][b+1]),l(m[g+1][b]),l(m[g][b])):(l(m[g][b+1]),l(m[g+1][b+1]),l(m[g+1][b]))}}function l(f){r.push(f.x,f.y,f.z)}function c(f,y){let _=3*f;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function u(f,y,_,v){v<0&&f.x===1&&(s[y]=f.x-1),_.x===0&&_.z===0&&(s[y]=v/2/Math.PI+.5)}function d(f){return Math.atan2(f.z,-f.x)}function h(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let y=new R,_=new R,v=new R;for(let p=0;p<n.length;p+=3)c(n[p+0],y),c(n[p+1],_),c(n[p+2],v),o(y,_,v,f)})(a),(function(f){let y=new R;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(f),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z})(i),(function(){let f=new R;for(let y=0;y<r.length;y+=3){f.x=r[y+0],f.y=r[y+1],f.z=r[y+2];let _=d(f)/2/Math.PI+.5,v=h(f)/Math.PI+.5;s.push(_,1-v)}(function(){let y=new R,_=new R,v=new R,p=new R,m=new lt,g=new lt,x=new lt;for(let b=0,A=0;b<r.length;b+=9,A+=6){y.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),m.set(s[A+0],s[A+1]),g.set(s[A+2],s[A+3]),x.set(s[A+4],s[A+5]),p.copy(y).add(_).add(v).divideScalar(3);let C=d(p);u(m,A+0,y,C),u(g,A+2,_,C),u(x,A+4,v,C)}})(),(function(){for(let y=0;y<s.length;y+=6){let _=s[y+0],v=s[y+2],p=s[y+4],m=Math.max(_,v,p),g=Math.min(_,v,p);m>.9&&g<.1&&(_<.2&&(s[y+0]+=1),v<.2&&(s[y+2]+=1),p<.2&&(s[y+4]+=1))}})()})(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},df=class e extends Zr{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,a=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-i,0,-a,i,0,a,-i,0,a,i,-a,-i,0,-a,i,0,a,-i,0,a,i,0,-i,0,-a,i,0,-a,-i,0,a,i,0,a],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,n),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},Vd=new R,kd=new R,A0=new R,Xd=new la,ff=class extends Ne{constructor(t=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:n},t!==null){let a=Math.pow(10,4),r=Math.cos(Zd*n),s=t.getIndex(),o=t.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let y=0;y<l;y+=3){s?(c[0]=s.getX(y),c[1]=s.getX(y+1),c[2]=s.getX(y+2)):(c[0]=y,c[1]=y+1,c[2]=y+2);let{a:_,b:v,c:p}=Xd;if(_.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Xd.getNormal(A0),d[0]=`${Math.round(_.x*a)},${Math.round(_.y*a)},${Math.round(_.z*a)}`,d[1]=`${Math.round(v.x*a)},${Math.round(v.y*a)},${Math.round(v.z*a)}`,d[2]=`${Math.round(p.x*a)},${Math.round(p.y*a)},${Math.round(p.z*a)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let m=0;m<3;m++){let g=(m+1)%3,x=d[m],b=d[g],A=Xd[u[m]],C=Xd[u[g]],N=`${x}_${b}`,U=`${b}_${x}`;U in h&&h[U]?(A0.dot(h[U].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(C.x,C.y,C.z)),h[U]=null):N in h||(h[N]={index0:c[m],index1:c[g],normal:A0.clone()})}}for(let y in h)if(h[y]){let{index0:_,index1:v}=h[y];Vd.fromBufferAttribute(o,_),kd.fromBufferAttribute(o,v),f.push(Vd.x,Vd.y,Vd.z),f.push(kd.x,kd.y,kd.z)}this.setAttribute("position",new Nt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,a=this.getPoint(0),r=0;n.push(0);for(let s=1;s<=t;s++)i=this.getPoint(s/t),r+=i.distanceTo(a),n.push(r),a=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),a=0,r=i.length,s;s=n||t*i[r-1];let o,l=0,c=r-1;for(;l<=c;)if(a=Math.floor(l+(c-l)/2),o=i[a]-s,o<0)l=a+1;else{if(!(o>0)){c=a;break}c=a-1}if(a=c,i[a]===s)return a/(r-1);let u=i[a];return(a+(s-u)/(i[a+1]-u))/(r-1)}getTangent(t,n){let a=t-1e-4,r=t+1e-4;a<0&&(a=0),r>1&&(r=1);let s=this.getPoint(a),o=this.getPoint(r),l=n||(s.isVector2?new lt:new R);return l.copy(o).sub(s).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new R,a=[],r=[],s=[],o=new R,l=new Jt;for(let f=0;f<=t;f++){let y=f/t;a[f]=this.getTangentAt(y,new R)}r[0]=new R,s[0]=new R;let c=Number.MAX_VALUE,u=Math.abs(a[0].x),d=Math.abs(a[0].y),h=Math.abs(a[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(a[0],i).normalize(),r[0].crossVectors(a[0],o),s[0].crossVectors(a[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(a[f-1],a[f]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(se(a[f-1].dot(a[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,y))}s[f].crossVectors(a[f],r[f])}if(n===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,a[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let y=1;y<=t;y++)r[y].applyMatrix4(l.makeRotationAxis(a[y],f*y)),s[y].crossVectors(a[y],r[y])}return{tangents:a,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},_l=class extends vi{constructor(t=0,n=0,i=1,a=1,r=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=a,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new lt){let i=n,a=2*Math.PI,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=a;for(;r>a;)r-=a;r<Number.EPSILON&&(r=s?0:a),this.aClockwise!==!0||s||(r===a?r=-a:r-=a);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pf=class extends _l{constructor(t,n,i,a,r,s){super(t,n,i,i,a,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Lv(){let e=0,t=0,n=0,i=0;function a(r,s,o,l){e=r,t=o,n=-3*r+3*s-2*o-l,i=2*r-2*s+o+l}return{initCatmullRom:function(r,s,o,l,c){a(s,o,c*(o-r),c*(l-s))},initNonuniformCatmullRom:function(r,s,o,l,c,u,d){let h=(s-r)/c-(o-r)/(c+u)+(o-s)/u,f=(o-s)/u-(l-s)/(u+d)+(l-o)/d;h*=u,f*=u,a(s,o,h,f)},calc:function(r){let s=r*r;return e+t*r+n*s+i*(s*r)}}}var jd=new R,w0=new Lv,R0=new Lv,C0=new Lv,xl=class extends vi{constructor(t=[],n=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=a}getPoint(t,n=new R){let i=n,a=this.points,r=a.length,s=(r-(this.closed?0:1))*t,o,l,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:u===0&&c===r-1&&(c=r-2,u=1),this.closed||c>0?o=a[(c-1)%r]:(jd.subVectors(a[0],a[1]).add(a[0]),o=jd);let d=a[c%r],h=a[(c+1)%r];if(this.closed||c+2<r?l=a[(c+2)%r]:(jd.subVectors(a[r-1],a[r-2]).add(a[r-1]),l=jd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(o.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(l),f);_<1e-4&&(_=1),y<1e-4&&(y=_),v<1e-4&&(v=_),w0.initNonuniformCatmullRom(o.x,d.x,h.x,l.x,y,_,v),R0.initNonuniformCatmullRom(o.y,d.y,h.y,l.y,y,_,v),C0.initNonuniformCatmullRom(o.z,d.z,h.z,l.z,y,_,v)}else this.curveType==="catmullrom"&&(w0.initCatmullRom(o.x,d.x,h.x,l.x,this.tension),R0.initCatmullRom(o.y,d.y,h.y,l.y,this.tension),C0.initCatmullRom(o.z,d.z,h.z,l.z,this.tension));return i.set(w0.calc(u),R0.calc(u),C0.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let a=t.points[n];this.points.push(a.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let a=this.points[n];t.points.push(a.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let a=t.points[n];this.points.push(new R().fromArray(a))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function TM(e,t,n,i,a){let r=.5*(i-t),s=.5*(a-n),o=e*e;return(2*n-2*i+r+s)*(e*o)+(-3*n+3*i-2*r-s)*o+r*e+n}function Qc(e,t,n,i){return(function(a,r){let s=1-a;return s*s*r})(e,t)+(function(a,r){return 2*(1-a)*a*r})(e,n)+(function(a,r){return a*a*r})(e,i)}function $c(e,t,n,i,a){return(function(r,s){let o=1-r;return o*o*o*s})(e,t)+(function(r,s){let o=1-r;return 3*o*o*r*s})(e,n)+(function(r,s){return 3*(1-r)*r*r*s})(e,i)+(function(r,s){return r*r*r*s})(e,a)}var fu=class extends vi{constructor(t=new lt,n=new lt,i=new lt,a=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=a}getPoint(t,n=new lt){let i=n,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return i.set($c(t,a.x,r.x,s.x,o.x),$c(t,a.y,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mf=class extends vi{constructor(t=new R,n=new R,i=new R,a=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=a}getPoint(t,n=new R){let i=n,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return i.set($c(t,a.x,r.x,s.x,o.x),$c(t,a.y,r.y,s.y,o.y),$c(t,a.z,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pu=class extends vi{constructor(t=new lt,n=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new lt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new lt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gf=class extends vi{constructor(t=new R,n=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new R){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new R){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mu=class extends vi{constructor(t=new lt,n=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new lt){let i=n,a=this.v0,r=this.v1,s=this.v2;return i.set(Qc(t,a.x,r.x,s.x),Qc(t,a.y,r.y,s.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gu=class extends vi{constructor(t=new R,n=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new R){let i=n,a=this.v0,r=this.v1,s=this.v2;return i.set(Qc(t,a.x,r.x,s.x),Qc(t,a.y,r.y,s.y),Qc(t,a.z,r.z,s.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vu=class extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new lt){let i=n,a=this.points,r=(a.length-1)*t,s=Math.floor(r),o=r-s,l=a[s===0?s:s-1],c=a[s],u=a[s>a.length-2?a.length-1:s+1],d=a[s>a.length-3?a.length-1:s+2];return i.set(TM(o,l.x,c.x,u.x,d.x),TM(o,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let a=t.points[n];this.points.push(a.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let a=this.points[n];t.points.push(a.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let a=t.points[n];this.points.push(new lt().fromArray(a))}return this}},vf=Object.freeze({__proto__:null,ArcCurve:pf,CatmullRomCurve3:xl,CubicBezierCurve:fu,CubicBezierCurve3:mf,EllipseCurve:_l,LineCurve:pu,LineCurve3:gf,QuadraticBezierCurve:mu,QuadraticBezierCurve3:gu,SplineCurve:vu}),yf=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vf[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),a=this.getCurveLengths(),r=0;for(;r<a.length;){if(a[r]>=i){let s=a[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,a=this.curves.length;i<a;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let a=0,r=this.curves;a<r.length;a++){let s=r[a],o=s.isEllipseCurve?2*t:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let a=t.curves[n];this.curves.push(a.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let a=this.curves[n];t.curves.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let a=t.curves[n];this.curves.push(new vf[a.type]().fromJSON(a))}return this}},yu=class extends yf{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new pu(this.currentPoint.clone(),new lt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,a){let r=new mu(this.currentPoint.clone(),new lt(t,n),new lt(i,a));return this.curves.push(r),this.currentPoint.set(i,a),this}bezierCurveTo(t,n,i,a,r,s){let o=new fu(this.currentPoint.clone(),new lt(t,n),new lt(i,a),new lt(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new vu(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,a,r,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,n+l,i,a,r,s),this}absarc(t,n,i,a,r,s){return this.absellipse(t,n,i,i,a,r,s),this}ellipse(t,n,i,a,r,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,n+u,i,a,r,s,o,l),this}absellipse(t,n,i,a,r,s,o,l){let c=new _l(t,n,i,a,r,s,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Kr=class extends yu{constructor(t){super(t),this.uuid=Za(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,a=this.holes.length;i<a;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let a=t.holes[n];this.holes.push(a.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let a=this.holes[n];t.holes.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let a=t.holes[n];this.holes.push(new yu().fromJSON(a))}return this}};function I2(e,t,n=2){let i=t&&t.length,a=i?t[0]*n:e.length,r=EM(e,0,a,n,!0),s=[];if(!r||r.next===r.prev)return s;let o,l,c;if(i&&(r=(function(u,d,h,f){let y=[];for(let _=0,v=d.length;_<v;_++){let p=EM(u,d[_]*f,_<v-1?d[_+1]*f:u.length,f,!1);p===p.next&&(p.steiner=!0),y.push(k2(p))}y.sort(H2);for(let _=0;_<y.length;_++)h=G2(y[_],h);return h})(e,t,r,n)),e.length>80*n){o=1/0,l=1/0;let u=-1/0,d=-1/0;for(let h=n;h<a;h+=n){let f=e[h],y=e[h+1];f<o&&(o=f),y<l&&(l=y),f>u&&(u=f),y>d&&(d=y)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return _u(r,s,n,o,l,c,0),s}function EM(e,t,n,i,a){let r;if(a===(function(s,o,l,c){let u=0;for(let d=o,h=l-c;d<l;d+=c)u+=(s[h]-s[d])*(s[d+1]+s[h+1]),h=d;return u})(e,t,n,i)>0)for(let s=t;s<n;s+=i)r=AM(s/i|0,e[s],e[s+1],r);else for(let s=n-i;s>=t;s-=i)r=AM(s/i|0,e[s],e[s+1],r);return r&&Sl(r,r.next)&&(Su(r),r=r.next),r}function Ps(e,t){if(!e)return e;t||(t=e);let n,i=e;do if(n=!1,i.steiner||!Sl(i,i.next)&&je(i.prev,i,i.next)!==0)i=i.next;else{if(Su(i),i=t=i.prev,i===i.next)break;n=!0}while(n||i!==t);return t}function _u(e,t,n,i,a,r,s){if(!e)return;!s&&r&&(function(l,c,u,d){let h=l;do h.z===0&&(h.z=P0(h.x,h.y,c,u,d)),h.prevZ=h.prev,h.nextZ=h.next,h=h.next;while(h!==l);h.prevZ.nextZ=null,h.prevZ=null,(function(f){let y,_=1;do{let v,p=f;f=null;let m=null;for(y=0;p;){y++;let g=p,x=0;for(let A=0;A<_&&(x++,g=g.nextZ,g);A++);let b=_;for(;x>0||b>0&&g;)x!==0&&(b===0||!g||p.z<=g.z)?(v=p,p=p.nextZ,x--):(v=g,g=g.nextZ,b--),m?m.nextZ=v:f=v,v.prevZ=m,m=v;p=g}m.nextZ=null,_*=2}while(y>1)})(h)})(e,i,a,r);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(r?P2(e,i,a,r):B2(e))t.push(l.i,e.i,c.i),Su(e),e=c.next,o=c.next;else if((e=c)===o){s?s===1?_u(e=z2(Ps(e),t),t,n,i,a,r,2):s===2&&F2(e,t,n,i,a,r):_u(Ps(e),t,n,i,a,r,1);break}}}function B2(e){let t=e.prev,n=e,i=e.next;if(je(t,n,i)>=0)return!1;let a=t.x,r=n.x,s=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(a,r,s),d=Math.min(o,l,c),h=Math.max(a,r,s),f=Math.max(o,l,c),y=i.next;for(;y!==t;){if(y.x>=u&&y.x<=h&&y.y>=d&&y.y<=f&&Kc(a,o,r,l,s,c,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function P2(e,t,n,i){let a=e.prev,r=e,s=e.next;if(je(a,r,s)>=0)return!1;let o=a.x,l=r.x,c=s.x,u=a.y,d=r.y,h=s.y,f=Math.min(o,l,c),y=Math.min(u,d,h),_=Math.max(o,l,c),v=Math.max(u,d,h),p=P0(f,y,t,n,i),m=P0(_,v,t,n,i),g=e.prevZ,x=e.nextZ;for(;g&&g.z>=p&&x&&x.z<=m;){if(g.x>=f&&g.x<=_&&g.y>=y&&g.y<=v&&g!==a&&g!==s&&Kc(o,u,l,d,c,h,g.x,g.y)&&je(g.prev,g,g.next)>=0||(g=g.prevZ,x.x>=f&&x.x<=_&&x.y>=y&&x.y<=v&&x!==a&&x!==s&&Kc(o,u,l,d,c,h,x.x,x.y)&&je(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;g&&g.z>=p;){if(g.x>=f&&g.x<=_&&g.y>=y&&g.y<=v&&g!==a&&g!==s&&Kc(o,u,l,d,c,h,g.x,g.y)&&je(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;x&&x.z<=m;){if(x.x>=f&&x.x<=_&&x.y>=y&&x.y<=v&&x!==a&&x!==s&&Kc(o,u,l,d,c,h,x.x,x.y)&&je(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function z2(e,t){let n=e;do{let i=n.prev,a=n.next.next;!Sl(i,a)&&Ub(i,n,n.next,a)&&xu(i,a)&&xu(a,i)&&(t.push(i.i,n.i,a.i),Su(n),Su(n.next),n=e=a),n=n.next}while(n!==e);return Ps(n)}function F2(e,t,n,i,a,r){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&X2(s,o)){let l=Db(s,o);return s=Ps(s,s.next),l=Ps(l,l.next),_u(s,t,n,i,a,r,0),void _u(l,t,n,i,a,r,0)}o=o.next}s=s.next}while(s!==e)}function H2(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0)&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function G2(e,t){let n=(function(a,r){let s=r,o=a.x,l=a.y,c,u=-1/0;if(Sl(a,s))return s;do{if(Sl(a,s.next))return s.next;if(l<=s.y&&l>=s.next.y&&s.next.y!==s.y){let _=s.x+(l-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(_<=o&&_>u&&(u=_,c=s.x<s.next.x?s:s.next,_===o))return c}s=s.next}while(s!==r);if(!c)return null;let d=c,h=c.x,f=c.y,y=1/0;s=c;do{if(o>=s.x&&s.x>=h&&o!==s.x&&Lb(l<f?o:u,l,h,f,l<f?u:o,l,s.x,s.y)){let _=Math.abs(l-s.y)/(o-s.x);xu(s,a)&&(_<y||_===y&&(s.x>c.x||s.x===c.x&&V2(c,s)))&&(c=s,y=_)}s=s.next}while(s!==d);return c})(e,t);if(!n)return t;let i=Db(n,e);return Ps(i,i.next),Ps(n,n.next)}function V2(e,t){return je(e.prev,e,t.prev)<0&&je(t.next,e,e.next)<0}function P0(e,t,n,i,a){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*a|0)|e<<8))|e<<4))|e<<2))|e<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-i)*a|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function k2(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Lb(e,t,n,i,a,r,s,o){return(a-s)*(t-o)>=(e-s)*(r-o)&&(e-s)*(i-o)>=(n-s)*(t-o)&&(n-s)*(r-o)>=(a-s)*(i-o)}function Kc(e,t,n,i,a,r,s,o){return!(e===s&&t===o)&&Lb(e,t,n,i,a,r,s,o)}function X2(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!(function(n,i){let a=n;do{if(a.i!==n.i&&a.next.i!==n.i&&a.i!==i.i&&a.next.i!==i.i&&Ub(a,a.next,n,i))return!0;a=a.next}while(a!==n);return!1})(e,t)&&(xu(e,t)&&xu(t,e)&&(function(n,i){let a=n,r=!1,s=(n.x+i.x)/2,o=(n.y+i.y)/2;do a.y>o!=a.next.y>o&&a.next.y!==a.y&&s<(a.next.x-a.x)*(o-a.y)/(a.next.y-a.y)+a.x&&(r=!r),a=a.next;while(a!==n);return r})(e,t)&&(je(e.prev,e,t.prev)||je(e,t.prev,t))||Sl(e,t)&&je(e.prev,e,e.next)>0&&je(t.prev,t,t.next)>0)}function je(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sl(e,t){return e.x===t.x&&e.y===t.y}function Ub(e,t,n,i){let a=qd(je(e,t,n)),r=qd(je(e,t,i)),s=qd(je(n,i,e)),o=qd(je(n,i,t));return a!==r&&s!==o||!(a!==0||!Wd(e,n,t))||!(r!==0||!Wd(e,i,t))||!(s!==0||!Wd(n,e,i))||!(o!==0||!Wd(n,t,i))}function Wd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function qd(e){return e>0?1:e<0?-1:0}function xu(e,t){return je(e.prev,e,e.next)<0?je(e,t,e.next)>=0&&je(e,e.prev,t)>=0:je(e,t,e.prev)<0||je(e,e.next,t)<0}function Db(e,t){let n=z0(e.i,e.x,e.y),i=z0(t.i,t.x,t.y),a=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=a,a.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function AM(e,t,n,i){let a=z0(e,t,n);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Su(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function z0(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var F0=class{static triangulate(t,n,i=2){return I2(t,n,i)}},ua=class e{static area(t){let n=t.length,i=0;for(let a=n-1,r=0;r<n;a=r++)i+=t[a].x*t[r].y-t[r].x*t[a].y;return .5*i}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],a=[],r=[];wM(t),RM(i,t);let s=t.length;n.forEach(wM);for(let l=0;l<n.length;l++)a.push(s),s+=n[l].length,RM(i,n[l]);let o=F0.triangulate(i,a);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wM(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function RM(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var zs=class e extends Ne{constructor(t=new Kr([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,a=[],r=[];for(let o=0,l=t.length;o<l;o++)s(t[o]);function s(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1,h=n.bevelEnabled===void 0||n.bevelEnabled,f=n.bevelThickness!==void 0?n.bevelThickness:.2,y=n.bevelSize!==void 0?n.bevelSize:f-.1,_=n.bevelOffset!==void 0?n.bevelOffset:0,v=n.bevelSegments!==void 0?n.bevelSegments:3,p=n.extrudePath,m=n.UVGenerator!==void 0?n.UVGenerator:j2,g,x,b,A,C,N=!1;p&&(g=p.getSpacedPoints(u),N=!0,h=!1,x=p.computeFrenetFrames(u,!1),b=new R,A=new R,C=new R),h||(v=0,f=0,y=0,_=0);let U=o.extractPoints(c),P=U.shape,F=U.holes;if(!ua.isClockWise(P)){P=P.reverse();for(let O=0,S=F.length;O<S;O++){let w=F[O];ua.isClockWise(w)&&(F[O]=w.reverse())}}function G(O){let S=10000000000000001e-36,w=O[0];for(let I=1;I<=O.length;I++){let D=I%O.length,J=O[D],H=J.x-w.x,k=J.y-w.y,ht=H*H+k*k,yt=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(w.x),Math.abs(w.y));ht<=S*yt*yt?(O.splice(D,1),I--):w=J}}G(P),F.forEach(G);let Q=F.length,V=P;for(let O=0;O<Q;O++){let S=F[O];P=P.concat(S)}function $(O,S,w){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(S,w)}let K=P.length;function ot(O,S,w){let I,D,J,H=O.x-S.x,k=O.y-S.y,ht=w.x-O.x,yt=w.y-O.y,at=H*H+k*k,Tt=H*yt-k*ht;if(Math.abs(Tt)>Number.EPSILON){let bt=Math.sqrt(at),Rt=Math.sqrt(ht*ht+yt*yt),Dt=S.x-k/bt,oe=S.y+H/bt,Ht=((w.x-yt/Rt-Dt)*yt-(w.y+ht/Rt-oe)*ht)/(H*yt-k*ht);I=Dt+H*Ht-O.x,D=oe+k*Ht-O.y;let St=I*I+D*D;if(St<=2)return new lt(I,D);J=Math.sqrt(St/2)}else{let bt=!1;H>Number.EPSILON?ht>Number.EPSILON&&(bt=!0):H<-Number.EPSILON?ht<-Number.EPSILON&&(bt=!0):Math.sign(k)===Math.sign(yt)&&(bt=!0),bt?(I=-k,D=H,J=Math.sqrt(at)):(I=H,D=k,J=Math.sqrt(at/2))}return new lt(I/J,D/J)}let Z=[];for(let O=0,S=V.length,w=S-1,I=O+1;O<S;O++,w++,I++)w===S&&(w=0),I===S&&(I=0),Z[O]=ot(V[O],V[w],V[I]);let gt=[],tt,pt,et=Z.concat();for(let O=0,S=Q;O<S;O++){let w=F[O];tt=[];for(let I=0,D=w.length,J=D-1,H=I+1;I<D;I++,J++,H++)J===D&&(J=0),H===D&&(H=0),tt[I]=ot(w[I],w[J],w[H]);gt.push(tt),et=et.concat(tt)}if(v===0)pt=ua.triangulateShape(V,F);else{let O=[],S=[];for(let w=0;w<v;w++){let I=w/v,D=f*Math.cos(I*Math.PI/2),J=y*Math.sin(I*Math.PI/2)+_;for(let H=0,k=V.length;H<k;H++){let ht=$(V[H],Z[H],J);It(ht.x,ht.y,-D),I===0&&O.push(ht)}for(let H=0,k=Q;H<k;H++){let ht=F[H];tt=gt[H];let yt=[];for(let at=0,Tt=ht.length;at<Tt;at++){let bt=$(ht[at],tt[at],J);It(bt.x,bt.y,-D),I===0&&yt.push(bt)}I===0&&S.push(yt)}}pt=ua.triangulateShape(O,S)}let ft=pt.length,Mt=y+_;for(let O=0;O<K;O++){let S=h?$(P[O],et[O],Mt):P[O];N?(A.copy(x.normals[0]).multiplyScalar(S.x),b.copy(x.binormals[0]).multiplyScalar(S.y),C.copy(g[0]).add(A).add(b),It(C.x,C.y,C.z)):It(S.x,S.y,0)}for(let O=1;O<=u;O++)for(let S=0;S<K;S++){let w=h?$(P[S],et[S],Mt):P[S];N?(A.copy(x.normals[O]).multiplyScalar(w.x),b.copy(x.binormals[O]).multiplyScalar(w.y),C.copy(g[O]).add(A).add(b),It(C.x,C.y,C.z)):It(w.x,w.y,d/u*O)}for(let O=v-1;O>=0;O--){let S=O/v,w=f*Math.cos(S*Math.PI/2),I=y*Math.sin(S*Math.PI/2)+_;for(let D=0,J=V.length;D<J;D++){let H=$(V[D],Z[D],I);It(H.x,H.y,d+w)}for(let D=0,J=F.length;D<J;D++){let H=F[D];tt=gt[D];for(let k=0,ht=H.length;k<ht;k++){let yt=$(H[k],tt[k],I);N?It(yt.x,yt.y+g[u-1].y,g[u-1].x+w):It(yt.x,yt.y,d+w)}}}function rt(O,S){let w=O.length;for(;--w>=0;){let I=w,D=w-1;D<0&&(D=O.length-1);for(let J=0,H=u+2*v;J<H;J++){let k=K*J,ht=K*(J+1);L(S+I+k,S+D+k,S+D+ht,S+I+ht)}}}function It(O,S,w){l.push(O),l.push(S),l.push(w)}function X(O,S,w){T(O),T(S),T(w);let I=a.length/3,D=m.generateTopUV(i,a,I-3,I-2,I-1);z(D[0]),z(D[1]),z(D[2])}function L(O,S,w,I){T(O),T(S),T(I),T(S),T(w),T(I);let D=a.length/3,J=m.generateSideWallUV(i,a,D-6,D-3,D-2,D-1);z(J[0]),z(J[1]),z(J[3]),z(J[1]),z(J[2]),z(J[3])}function T(O){a.push(l[3*O+0]),a.push(l[3*O+1]),a.push(l[3*O+2])}function z(O){r.push(O.x),r.push(O.y)}(function(){let O=a.length/3;if(h){let S=0,w=K*S;for(let I=0;I<ft;I++){let D=pt[I];X(D[2]+w,D[1]+w,D[0]+w)}S=u+2*v,w=K*S;for(let I=0;I<ft;I++){let D=pt[I];X(D[0]+w,D[1]+w,D[2]+w)}}else{for(let S=0;S<ft;S++){let w=pt[S];X(w[2],w[1],w[0])}for(let S=0;S<ft;S++){let w=pt[S];X(w[0]+K*u,w[1]+K*u,w[2]+K*u)}}i.addGroup(O,a.length/3-O,0)})(),(function(){let O=a.length/3,S=0;rt(V,S),S+=V.length;for(let w=0,I=F.length;w<I;w++){let D=F[w];rt(D,S),S+=D.length}i.addGroup(O,a.length/3-O,1)})()}this.setAttribute("position",new Nt(a,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(n,i,a){if(a.shapes=[],Array.isArray(n))for(let r=0,s=n.length;r<s;r++){let o=n[r];a.shapes.push(o.uuid)}else a.shapes.push(n.uuid);return a.options=Object.assign({},i),i.extrudePath!==void 0&&(a.options.extrudePath=i.extrudePath.toJSON()),a})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,n){let i=[];for(let r=0,s=t.shapes.length;r<s;r++){let o=n[t.shapes[r]];i.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new vf[a.type]().fromJSON(a)),new e(i,t.options)}},j2={generateTopUV:function(e,t,n,i,a){let r=t[3*n],s=t[3*n+1],o=t[3*i],l=t[3*i+1],c=t[3*a],u=t[3*a+1];return[new lt(r,s),new lt(o,l),new lt(c,u)]},generateSideWallUV:function(e,t,n,i,a,r){let s=t[3*n],o=t[3*n+1],l=t[3*n+2],c=t[3*i],u=t[3*i+1],d=t[3*i+2],h=t[3*a],f=t[3*a+1],y=t[3*a+2],_=t[3*r],v=t[3*r+1],p=t[3*r+2];return Math.abs(o-u)<Math.abs(s-c)?[new lt(s,1-l),new lt(c,1-d),new lt(h,1-y),new lt(_,1-p)]:[new lt(o,1-l),new lt(u,1-d),new lt(f,1-y),new lt(v,1-p)]}},_f=class e extends Zr{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},Fs=class e extends Ne{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],n=12,i=0,a=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:a},n=Math.floor(n),a=se(a,0,2*Math.PI);let r=[],s=[],o=[],l=[],c=[],u=1/n,d=new R,h=new lt,f=new R,y=new R,_=new R,v=0,p=0;for(let m=0;m<=t.length-1;m++)switch(m){case 0:v=t[m+1].x-t[m].x,p=t[m+1].y-t[m].y,f.x=1*p,f.y=-v,f.z=0*p,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:v=t[m+1].x-t[m].x,p=t[m+1].y-t[m].y,f.x=1*p,f.y=-v,f.z=0*p,y.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(y)}for(let m=0;m<=n;m++){let g=i+m*u*a,x=Math.sin(g),b=Math.cos(g);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*x,d.y=t[A].y,d.z=t[A].x*b,s.push(d.x,d.y,d.z),h.x=m/n,h.y=A/(t.length-1),o.push(h.x,h.y);let C=l[3*A+0]*x,N=l[3*A+1],U=l[3*A+0]*b;c.push(C,N,U)}}for(let m=0;m<n;m++)for(let g=0;g<t.length-1;g++){let x=g+m*t.length,b=x,A=x+t.length,C=x+t.length+1,N=x+1;r.push(b,A,N),r.push(C,N,A)}this.setIndex(r),this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(o,2)),this.setAttribute("normal",new Nt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},xf=class e extends Zr{constructor(t=1,n=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},pa=class e extends Ne{constructor(t=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:a};let r=t/2,s=n/2,o=Math.floor(i),l=Math.floor(a),c=o+1,u=l+1,d=t/o,h=n/l,f=[],y=[],_=[],v=[];for(let p=0;p<u;p++){let m=p*h-s;for(let g=0;g<c;g++){let x=g*d-r;y.push(x,-m,0),_.push(0,0,1),v.push(g/o),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let m=0;m<o;m++){let g=m+c*p,x=m+c*(p+1),b=m+1+c*(p+1),A=m+1+c*p;f.push(g,x,A),f.push(x,b,A)}this.setIndex(f),this.setAttribute("position",new Nt(y,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ml=class e extends Ne{constructor(t=.5,n=1,i=32,a=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:a,thetaStart:r,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],u=[],d=t,h=(n-t)/(a=Math.max(1,a)),f=new R,y=new lt;for(let _=0;_<=a;_++){for(let v=0;v<=i;v++){let p=r+v/i*s;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),y.x=(f.x/n+1)/2,y.y=(f.y/n+1)/2,u.push(y.x,y.y)}d+=h}for(let _=0;_<a;_++){let v=_*(i+1);for(let p=0;p<i;p++){let m=p+v,g=m,x=m+i+1,b=m+i+2,A=m+1;o.push(g,x,A),o.push(x,b,A)}}this.setIndex(o),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Sf=class e extends Ne{constructor(t=new Kr([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],a=[],r=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let d=a.length/3,h=u.extractPoints(n),f=h.shape,y=h.holes;ua.isClockWise(f)===!1&&(f=f.reverse());for(let v=0,p=y.length;v<p;v++){let m=y[v];ua.isClockWise(m)===!0&&(y[v]=m.reverse())}let _=ua.triangulateShape(f,y);for(let v=0,p=y.length;v<p;v++){let m=y[v];f=f.concat(m)}for(let v=0,p=f.length;v<p;v++){let m=f[v];a.push(m.x,m.y,0),r.push(0,0,1),s.push(m.x,m.y)}for(let v=0,p=_.length;v<p;v++){let m=_[v],g=m[0]+d,x=m[1]+d,b=m[2]+d;i.push(g,x,b),l+=3}}this.setIndex(i),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(r,3)),this.setAttribute("uv",new Nt(s,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(n,i){if(i.shapes=[],Array.isArray(n))for(let a=0,r=n.length;a<r;a++){let s=n[a];i.shapes.push(s.uuid)}else i.shapes.push(n.uuid);return i})(this.parameters.shapes,t)}static fromJSON(t,n){let i=[];for(let a=0,r=t.shapes.length;a<r;a++){let s=n[t.shapes[a]];i.push(s)}return new e(i,t.curveSegments)}},Qr=class e extends Ne{constructor(t=1,n=32,i=16,a=0,r=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,u=[],d=new R,h=new R,f=[],y=[],_=[],v=[];for(let p=0;p<=i;p++){let m=[],g=p/i,x=0;p===0&&s===0?x=.5/n:p===i&&l===Math.PI&&(x=-.5/n);for(let b=0;b<=n;b++){let A=b/n;d.x=-t*Math.cos(a+A*r)*Math.sin(s+g*o),d.y=t*Math.cos(s+g*o),d.z=t*Math.sin(a+A*r)*Math.sin(s+g*o),y.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),v.push(A+x,1-g),m.push(c++)}u.push(m)}for(let p=0;p<i;p++)for(let m=0;m<n;m++){let g=u[p][m+1],x=u[p][m],b=u[p+1][m],A=u[p+1][m+1];(p!==0||s>0)&&f.push(g,x,A),(p!==i-1||l<Math.PI)&&f.push(x,b,A)}this.setIndex(f),this.setAttribute("position",new Nt(y,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Mf=class e extends Zr{constructor(t=1,n=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,n),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},Xi=class e extends Ne{constructor(t=1,n=.4,i=12,a=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:a,arc:r},i=Math.floor(i),a=Math.floor(a);let s=[],o=[],l=[],c=[],u=new R,d=new R,h=new R;for(let f=0;f<=i;f++)for(let y=0;y<=a;y++){let _=y/a*r,v=f/i*Math.PI*2;d.x=(t+n*Math.cos(v))*Math.cos(_),d.y=(t+n*Math.cos(v))*Math.sin(_),d.z=n*Math.sin(v),o.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(y/a),c.push(f/i)}for(let f=1;f<=i;f++)for(let y=1;y<=a;y++){let _=(a+1)*f+y-1,v=(a+1)*(f-1)+y-1,p=(a+1)*(f-1)+y,m=(a+1)*f+y;s.push(_,v,m),s.push(v,p,m)}this.setIndex(s),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},bf=class e extends Ne{constructor(t=1,n=.4,i=64,a=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:n,tubularSegments:i,radialSegments:a,p:r,q:s},i=Math.floor(i),a=Math.floor(a);let o=[],l=[],c=[],u=[],d=new R,h=new R,f=new R,y=new R,_=new R,v=new R,p=new R;for(let g=0;g<=i;++g){let x=g/i*r*Math.PI*2;m(x,r,s,t,f),m(x+.01,r,s,t,y),v.subVectors(y,f),p.addVectors(y,f),_.crossVectors(v,p),p.crossVectors(_,v),_.normalize(),p.normalize();for(let b=0;b<=a;++b){let A=b/a*Math.PI*2,C=-n*Math.cos(A),N=n*Math.sin(A);d.x=f.x+(C*p.x+N*_.x),d.y=f.y+(C*p.y+N*_.y),d.z=f.z+(C*p.z+N*_.z),l.push(d.x,d.y,d.z),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),u.push(g/i),u.push(b/a)}}for(let g=1;g<=i;g++)for(let x=1;x<=a;x++){let b=(a+1)*(g-1)+(x-1),A=(a+1)*g+(x-1),C=(a+1)*g+x,N=(a+1)*(g-1)+x;o.push(b,A,N),o.push(A,C,N)}function m(g,x,b,A,C){let N=Math.cos(g),U=Math.sin(g),P=b/x*g,F=Math.cos(P);C.x=A*(2+F)*.5*N,C.y=A*(2+F)*U*.5,C.z=A*Math.sin(P)*.5}this.setIndex(o),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},bl=class e extends Ne{constructor(t=new gu(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),n=64,i=1,a=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:a,closed:r};let s=t.computeFrenetFrames(n,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new R,l=new R,c=new lt,u=new R,d=[],h=[],f=[],y=[];function _(v){u=t.getPointAt(v/n,u);let p=s.normals[v],m=s.binormals[v];for(let g=0;g<=a;g++){let x=g/a*Math.PI*2,b=Math.sin(x),A=-Math.cos(x);l.x=A*p.x+b*m.x,l.y=A*p.y+b*m.y,l.z=A*p.z+b*m.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<n;v++)_(v);_(r===!1?n:0),(function(){for(let v=0;v<=n;v++)for(let p=0;p<=a;p++)c.x=v/n,c.y=p/a,f.push(c.x,c.y)})(),(function(){for(let v=1;v<=n;v++)for(let p=1;p<=a;p++){let m=(a+1)*(v-1)+(p-1),g=(a+1)*v+(p-1),x=(a+1)*v+p,b=(a+1)*(v-1)+p;y.push(m,g,b),y.push(g,x,b)}})()})(),this.setIndex(y),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new vf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Tf=class extends Ne{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let n=[],i=new Set,a=new R,r=new R;if(t.index!==null){let s=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start;for(let f=h,y=h+d.count;f<y;f+=3)for(let _=0;_<3;_++){let v=o.getX(f+_),p=o.getX(f+(_+1)%3);a.fromBufferAttribute(s,v),r.fromBufferAttribute(s,p),CM(a,r,i)===!0&&(n.push(a.x,a.y,a.z),n.push(r.x,r.y,r.z))}}}else{let s=t.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,d=3*o+(c+1)%3;a.fromBufferAttribute(s,u),r.fromBufferAttribute(s,d),CM(a,r,i)===!0&&(n.push(a.x,a.y,a.z),n.push(r.x,r.y,r.z))}}this.setAttribute("position",new Nt(n,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function CM(e,t,n){let i=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(i)!==!0&&n.has(a)!==!0&&(n.add(i),n.add(a),!0)}var UR=Object.freeze({__proto__:null,BoxGeometry:er,CapsuleGeometry:uf,CircleGeometry:hf,ConeGeometry:Bs,CylinderGeometry:Jr,DodecahedronGeometry:df,EdgesGeometry:ff,ExtrudeGeometry:zs,IcosahedronGeometry:_f,LatheGeometry:Fs,OctahedronGeometry:xf,PlaneGeometry:pa,PolyhedronGeometry:Zr,RingGeometry:Ml,ShapeGeometry:Sf,SphereGeometry:Qr,TetrahedronGeometry:Mf,TorusGeometry:Xi,TorusKnotGeometry:bf,TubeGeometry:bl,WireframeGeometry:Tf});var Mu=class extends tr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ef=class extends tr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Af=class extends tr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yd(e,t){return e&&e.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e):e}function W2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Hs=class{constructor(t,n,i,a){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,a=n[i],r=n[i-1];t:{e:{let s;n:{i:if(!(t<a)){for(let o=i+2;;){if(a===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=a,a=n[++i],t<a)break e}s=n.length;break n}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=r,r=n[--i-1],t>=r)break e}s=i,i=0;break n}break t}for(;i<s;){let o=i+s>>>1;t<n[o]?s=o:i=o+1}if(a=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,t,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=t*a;for(let s=0;s!==a;++s)n[s]=i[r+s];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wf=class extends Hs{constructor(t,n,i,a){super(t,n,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:N0,endingEnd:N0}}intervalChanged_(t,n,i){let a=this.parameterPositions,r=t-2,s=t+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case O0:r=t,o=2*n-i;break;case I0:r=a.length-2,o=n+a[r]-a[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case O0:s=t,l=2*i-n;break;case I0:s=1,l=i+a[1]-a[0];break;default:s=t-1,l=n}let c=.5*(i-n),u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=s*u}interpolate_(t,n,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,y=(i-n)/(a-n),_=y*y,v=_*y,p=-h*v+2*h*_-h*y,m=(1+h)*v+(-1.5-2*h)*_+(-.5+h)*y+1,g=(-1-f)*v+(1.5+f)*_+.5*y,x=f*v-f*_;for(let b=0;b!==o;++b)r[b]=p*s[u+b]+m*s[c+b]+g*s[l+b]+x*s[d+b];return r}},Rf=class extends Hs{constructor(t,n,i,a){super(t,n,i,a)}interpolate_(t,n,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-n)/(a-n),d=1-u;for(let h=0;h!==o;++h)r[h]=s[c+h]*d+s[l+h]*u;return r}},Cf=class extends Hs{constructor(t,n,i,a){super(t,n,i,a)}interpolate_(t){return this.copySampleValue_(t-1)}},gi=class{constructor(t,n,i,a){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yd(n,this.TimeBufferType),this.values=Yd(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Yd(t.times,Array),values:Yd(t.values,Array)};let a=t.getInterpolation();a!==t.DefaultInterpolation&&(i.interpolation=a)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Cf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case tu:n=this.InterpolantFactoryMethodDiscrete;break;case $d:n=this.InterpolantFactoryMethodLinear;break;case Jd:n=this.InterpolantFactoryMethodSmooth}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tu;case this.InterpolantFactoryMethodLinear:return $d;case this.InterpolantFactoryMethodSmooth:return Jd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,a=n.length;i!==a;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,a=n.length;i!==a;++i)n[i]*=t}return this}trim(t,n){let i=this.times,a=i.length,r=0,s=a-1;for(;r!==a&&i[r]<t;)++r;for(;s!==-1&&i[s]>n;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=i.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,a=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),t=!1;break}s=l}if(a!==void 0&&W2(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===Jd,r=t.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(a)l=!0;else{let u=o*i,d=u-i,h=u+i;for(let f=0;f!==i;++f){let y=n[u+f];if(y!==n[d+f]||y!==n[h+f]){l=!0;break}}}if(l){if(o!==s){t[s]=t[o];let u=o*i,d=s*i;for(let h=0;h!==i;++h)n[d+h]=n[u+h]}++s}}if(r>0){t[s]=t[r];for(let o=r*i,l=s*i,c=0;c!==i;++c)n[l+c]=n[o+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=n.slice(0,s*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=new this.constructor(this.name,t,n);return i.createInterpolant=this.createInterpolant,i}};gi.prototype.ValueTypeName="",gi.prototype.TimeBufferType=Float32Array,gi.prototype.ValueBufferType=Float32Array,gi.prototype.DefaultInterpolation=$d;var Wr=class extends gi{constructor(t,n,i){super(t,n,i)}};Wr.prototype.ValueTypeName="bool",Wr.prototype.ValueBufferType=Array,Wr.prototype.DefaultInterpolation=tu,Wr.prototype.InterpolantFactoryMethodLinear=void 0,Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lf=class extends gi{constructor(t,n,i,a){super(t,n,i,a)}};Lf.prototype.ValueTypeName="color";var Uf=class extends gi{constructor(t,n,i,a){super(t,n,i,a)}};Uf.prototype.ValueTypeName="number";var Df=class extends Hs{constructor(t,n,i,a){super(t,n,i,a)}interpolate_(t,n,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-n)/(a-n),c=t*o;for(let u=c+o;c!==u;c+=4)Hi.slerpFlat(r,0,s,c-o,s,c,l);return r}},bu=class extends gi{constructor(t,n,i,a){super(t,n,i,a)}InterpolantFactoryMethodLinear(t){return new Df(this.times,this.values,this.getValueSize(),t)}};bu.prototype.ValueTypeName="quaternion",bu.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends gi{constructor(t,n,i){super(t,n,i)}};qr.prototype.ValueTypeName="string",qr.prototype.ValueBufferType=Array,qr.prototype.DefaultInterpolation=tu,qr.prototype.InterpolantFactoryMethodLinear=void 0,qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nf=class extends gi{constructor(t,n,i,a){super(t,n,i,a)}};Nf.prototype.ValueTypeName="vector";var Of=class{constructor(t,n,i){let a=this,r,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){l++,s===!1&&a.onStart!==void 0&&a.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,a.onProgress!==void 0&&a.onProgress(u,o,l),o===l&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return r?r(u):u},this.setURLModifier=function(u){return r=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],y=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nb=new Of,If=class{constructor(t){this.manager=t!==void 0?t:Nb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(a,r){i.load(t,a,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};If.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tl=class extends bn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},Tu=class extends Tl{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},L0=new Jt,LM=new R,UM=new R,Bf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=ga,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;LM.setFromMatrixPosition(t.matrixWorld),n.position.copy(LM),UM.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(UM),n.updateMatrixWorld(),L0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(L0,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(L0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var DM=new Jt,Zc=new R,U0=new R,H0=class extends Bf{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,a=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Zc.setFromMatrixPosition(t.matrixWorld),i.position.copy(Zc),U0.copy(i.position),U0.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(U0),i.updateMatrixWorld(),a.makeTranslation(-Zc.x,-Zc.y,-Zc.z),DM.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(DM,i.coordinateSystem,i.reversedDepth)}},Eu=class extends Tl{constructor(t,n,i=0,a=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new H0}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Au=class extends gl{constructor(t=-1,n=1,i=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-t,s=i+t,o=a+n,l=a-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},G0=class extends Bf{constructor(){super(new Au(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Tl{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new G0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var DR=new Jt,NR=new Jt,OR=new Jt;var Pf=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var IR=new R,BR=new Hi,PR=new R,zR=new R,FR=new R;var HR=new R,GR=new Hi,VR=new R,kR=new R;var Uv="\\[\\]\\.:\\/",q2=new RegExp("["+Uv+"]","g"),D0="[^"+Uv+"]",Y2="[^"+Uv.replace("\\.","")+"]",J2=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",D0)+/(WCOD+)?/.source.replace("WCOD",Y2)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",D0)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",D0)+"$"),Z2=["material","materials","bones","map"],He=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q2,"")}static parseTrackName(t){let n=J2.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=i.nodeName.substring(a+1);Z2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)t[n++]=i[a]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,a=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[i]}if(c!==void 0){if(t[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let s=t[a];if(s===void 0){let c=n.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t)}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=class{constructor(e,t,n){let i=n||He.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray],He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XR=new Float32Array(1);var jR=new Jt;var WR=new lt;var qR=new R,YR=new R,JR=new R,ZR=new R,KR=new R,QR=new R,$R=new R;var tC=new R;var eC=new R,nC=new Jt,iC=new Jt;var aC=new R,rC=new ee,sC=new ee;var oC=new R,lC=new R,cC=new R;var uC=new R,hC=new gl;var dC=new Gi;var fC=new R;function Dv(e,t,n,i){let a=(function(r){switch(r){case ga:case q0:return{byteLength:1,components:1};case Rl:case Y0:case Cl:return{byteLength:2,components:1};case Kf:case Qf:return{byteLength:2,components:4};case js:case Zf:case va:return{byteLength:4,components:1};case J0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(i);switch(n){case 1021:return e*t;case Z0:case $f:return e*t/a.components*a.byteLength;case 1030:case 1031:return e*t*2/a.components*a.byteLength;case 1022:return e*t*3/a.components*a.byteLength;case ji:case 1033:return e*t*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function iT(){let e=null,t=!1,n=null,i=null;function a(r,s){n(r,s),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Q2(e){let t=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let i=t.get(n);i&&(e.deleteBuffer(i.buffer),t.delete(n))},update:function(n,i){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let r=t.get(n);return void((!r||r.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}let a=t.get(n);if(a===void 0)t.set(n,(function(r,s){let o=r.array,l=r.usage,c=o.byteLength,u=e.createBuffer(),d;if(e.bindBuffer(s,u),e.bufferData(s,o,l),r.onUploadCallback(),o instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=e.HALF_FLOAT;else if(o instanceof Uint16Array)d=r.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=e.SHORT;else if(o instanceof Uint32Array)d=e.UNSIGNED_INT;else if(o instanceof Int32Array)d=e.INT;else if(o instanceof Int8Array)d=e.BYTE;else if(o instanceof Uint8Array)d=e.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=e.UNSIGNED_BYTE}return{buffer:u,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}})(n,i));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,s,o){let l=s.array,c=s.updateRanges;if(e.bindBuffer(o,r),c.length===0)e.bufferSubData(o,0,l);else{c.sort((d,h)=>d.start-h.start);let u=0;for(let d=1;d<c.length;d++){let h=c[u],f=c[d];f.start<=h.start+h.count+1?h.count=Math.max(h.count,f.start+f.count-h.start):(++u,c[u]=f)}c.length=u+1;for(let d=0,h=c.length;d<h;d++){let f=c[d];e.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(a.buffer,n,i),a.version=n.version}}}}var ne={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},xt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},ya={basic:{uniforms:Rn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Rn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Rn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Rn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Rn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Rn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Rn([xt.points,xt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Rn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Rn([xt.common,xt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Rn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Rn([xt.sprite,xt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Rn([xt.common,xt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Rn([xt.lights,xt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ya.physical={uniforms:Rn([ya.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var rp={r:0,b:0,g:0},Ys=new ki,$2=new Jt;function tw(e,t,n,i,a,r,s){let o=new ee(0),l,c,u=r===!0?0:1,d=null,h=0,f=null;function y(v){let p=v.isScene===!0?v.background:null;return p&&p.isTexture&&(p=(v.backgroundBlurriness>0?n:t).get(p)),p}function _(v,p){v.getRGB(rp,Cv(e)),i.buffers.color.setClear(rp.r,rp.g,rp.b,p,s)}return{getClearColor:function(){return o},setClearColor:function(v,p=1){o.set(v),u=p,_(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(v){u=v,_(o,u)},render:function(v){let p=!1,m=y(v);m===null?_(o,u):m&&m.isColor&&(_(m,1),p=!0);let g=e.xr.getEnvironmentBlendMode();g==="additive"?i.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||p)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(v,p){let m=y(p);m&&(m.isCubeTexture||m.mapping===Cu)?(c===void 0&&(c=new gn(new er(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:qs(ya.backgroundCube.uniforms),vertexShader:ya.backgroundCube.vertexShader,fragmentShader:ya.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,x,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),Ys.copy(p.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),c.material.uniforms.envMap.value=m,c.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($2.makeRotationFromEuler(Ys)),c.material.toneMapped=fe.getTransfer(m.colorSpace)!==be,d===m&&h===m.version&&f===e.toneMapping||(c.material.needsUpdate=!0,d=m,h=m.version,f=e.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new gn(new pa(2,2),new Qn({name:"BackgroundMaterial",uniforms:qs(ya.background.uniforms),vertexShader:ya.background.vertexShader,fragmentShader:ya.background.fragmentShader,side:El,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=fe.getTransfer(m.colorSpace)!==be,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),d===m&&h===m.version&&f===e.toneMapping||(l.material.needsUpdate=!0,d=m,h=m.version,f=e.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function ew(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=c(null),r=a,s=!1;function o(p){return e.bindVertexArray(p)}function l(p){return e.deleteVertexArray(p)}function c(p){let m=[],g=[],x=[];for(let b=0;b<n;b++)m[b]=0,g[b]=0,x[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:m,enabledAttributes:g,attributeDivisors:x,object:p,attributes:{},index:null}}function u(){let p=r.newAttributes;for(let m=0,g=p.length;m<g;m++)p[m]=0}function d(p){h(p,0)}function h(p,m){let g=r.newAttributes,x=r.enabledAttributes,b=r.attributeDivisors;g[p]=1,x[p]===0&&(e.enableVertexAttribArray(p),x[p]=1),b[p]!==m&&(e.vertexAttribDivisor(p,m),b[p]=m)}function f(){let p=r.newAttributes,m=r.enabledAttributes;for(let g=0,x=m.length;g<x;g++)m[g]!==p[g]&&(e.disableVertexAttribArray(g),m[g]=0)}function y(p,m,g,x,b,A,C){C===!0?e.vertexAttribIPointer(p,m,g,b,A):e.vertexAttribPointer(p,m,g,x,b,A)}function _(){v(),s=!0,r!==a&&(r=a,o(r.object))}function v(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:function(p,m,g,x,b){let A=!1,C=(function(N,U,P){let F=P.wireframe===!0,G=i[N.id];G===void 0&&(G={},i[N.id]=G);let Q=G[U.id];Q===void 0&&(Q={},G[U.id]=Q);let V=Q[F];return V===void 0&&(V=c(e.createVertexArray()),Q[F]=V),V})(x,g,m);r!==C&&(r=C,o(r.object)),A=(function(N,U,P,F){let G=r.attributes,Q=U.attributes,V=0,$=P.getAttributes();for(let K in $)if($[K].location>=0){let ot=G[K],Z=Q[K];if(Z===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),ot===void 0||ot.attribute!==Z||Z&&ot.data!==Z.data)return!0;V++}return r.attributesNum!==V||r.index!==F})(p,x,g,b),A&&(function(N,U,P,F){let G={},Q=U.attributes,V=0,$=P.getAttributes();for(let K in $)if($[K].location>=0){let ot=Q[K];ot===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor));let Z={};Z.attribute=ot,ot&&ot.data&&(Z.data=ot.data),G[K]=Z,V++}r.attributes=G,r.attributesNum=V,r.index=F})(p,x,g,b),b!==null&&t.update(b,e.ELEMENT_ARRAY_BUFFER),(A||s)&&(s=!1,(function(N,U,P,F){u();let G=F.attributes,Q=P.getAttributes(),V=U.defaultAttributeValues;for(let $ in Q){let K=Q[$];if(K.location>=0){let ot=G[$];if(ot===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor)),ot!==void 0){let Z=ot.normalized,gt=ot.itemSize,tt=t.get(ot);if(tt===void 0)continue;let pt=tt.buffer,et=tt.type,ft=tt.bytesPerElement,Mt=et===e.INT||et===e.UNSIGNED_INT||ot.gpuType===Zf;if(ot.isInterleavedBufferAttribute){let rt=ot.data,It=rt.stride,X=ot.offset;if(rt.isInstancedInterleavedBuffer){for(let L=0;L<K.locationSize;L++)h(K.location+L,rt.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let L=0;L<K.locationSize;L++)d(K.location+L);e.bindBuffer(e.ARRAY_BUFFER,pt);for(let L=0;L<K.locationSize;L++)y(K.location+L,gt/K.locationSize,et,Z,It*ft,(X+gt/K.locationSize*L)*ft,Mt)}else{if(ot.isInstancedBufferAttribute){for(let rt=0;rt<K.locationSize;rt++)h(K.location+rt,ot.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let rt=0;rt<K.locationSize;rt++)d(K.location+rt);e.bindBuffer(e.ARRAY_BUFFER,pt);for(let rt=0;rt<K.locationSize;rt++)y(K.location+rt,gt/K.locationSize,et,Z,gt*ft,gt/K.locationSize*rt*ft,Mt)}}else if(V!==void 0){let Z=V[$];if(Z!==void 0)switch(Z.length){case 2:e.vertexAttrib2fv(K.location,Z);break;case 3:e.vertexAttrib3fv(K.location,Z);break;case 4:e.vertexAttrib4fv(K.location,Z);break;default:e.vertexAttrib1fv(K.location,Z)}}}}f()})(p,m,g,x),b!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))},reset:_,resetDefaultState:v,dispose:function(){_();for(let p in i){let m=i[p];for(let g in m){let x=m[g];for(let b in x)l(x[b].object),delete x[b];delete m[g]}delete i[p]}},releaseStatesOfGeometry:function(p){if(i[p.id]===void 0)return;let m=i[p.id];for(let g in m){let x=m[g];for(let b in x)l(x[b].object),delete x[b];delete m[g]}delete i[p.id]},releaseStatesOfProgram:function(p){for(let m in i){let g=i[m];if(g[p.id]===void 0)continue;let x=g[p.id];for(let b in x)l(x[b].object),delete x[b];delete g[p.id]}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:f}}function nw(e,t,n){let i;function a(r,s,o){o!==0&&(e.drawArraysInstanced(i,r,s,o),n.update(s,i,o))}this.setMode=function(r){i=r},this.render=function(r,s){e.drawArrays(i,r,s),n.update(s,i,1)},this.renderInstances=a,this.renderMultiDraw=function(r,s,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];n.update(l,i,1)},this.renderMultiDrawInstances=function(r,s,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let u=0;u<r.length;u++)a(r[u],s[u],l[u]);else{c.multiDrawArraysInstancedWEBGL(i,r,0,s,0,l,0,o);let u=0;for(let d=0;d<o;d++)u+=s[d]*l[d];n.update(u,i,1)}}}function iw(e,t,n,i){let a;function r(h){if(h==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=n.precision!==void 0?n.precision:"highp",o=r(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=n.logarithmicDepthBuffer===!0,c=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a},getMaxPrecision:r,textureFormatReadable:function(h){return h===ji||i.convert(h)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let f=h===Cl&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==ga&&i.convert(h)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&h!==va&&!f)},precision:s,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:e.getParameter(e.MAX_SAMPLES)}}function aw(e){let t=this,n=null,i=0,a=!1,r=!1,s=new sa,o=new Wt,l={value:null,needsUpdate:!1};function c(u,d,h,f){let y=u!==null?u.length:0,_=null;if(y!==0){if(_=l.value,f!==!0||_===null){let v=h+4*y,p=d.matrixWorldInverse;o.getNormalMatrix(p),(_===null||_.length<v)&&(_=new Float32Array(v));for(let m=0,g=h;m!==y;++m,g+=4)s.copy(u[m]).applyMatrix4(p,o),s.normal.toArray(_,g),_[g+3]=s.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||i!==0||a;return a=d,i=u.length,h},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=c(u,d,0)},this.setState=function(u,d,h){let f=u.clippingPlanes,y=u.clipIntersection,_=u.clipShadows,v=e.get(u);if(!a||f===null||f.length===0||r&&!_)r?c(null):(function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0})();else{let p=r?0:i,m=4*p,g=v.clippingState||null;l.value=g,g=c(f,d,m,h);for(let x=0;x!==m;++x)g[x]=n[x];v.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=p}}}function rw(e){let t=new WeakMap;function n(a,r){return r===qf?a.mapping=wl:r===Yf&&(a.mapping=ks),a}function i(a){let r=a.target;r.removeEventListener("dispose",i);let s=t.get(r);s!==void 0&&(t.delete(r),s.dispose())}return{get:function(a){if(a&&a.isTexture){let r=a.mapping;if(r===qf||r===Yf){if(t.has(a))return n(t.get(a).texture,a.mapping);{let s=a.image;if(s&&s.height>0){let o=new of(s.height);return o.fromEquirectangularTexture(e,a),t.set(a,o),a.addEventListener("dispose",i),n(o.texture,a.mapping)}return null}}}return a},dispose:function(){t=new WeakMap}}}var Ob=[.125,.215,.35,.446,.526,.582],Nu=20,Nv=new Au,Ib=new ee,Ov=null,Iv=0,Bv=0,Pv=!1,Zs=(1+Math.sqrt(5))/2,Ul=1/Zs,Bb=[new R(-Zs,Ul,0),new R(Zs,Ul,0),new R(-Ul,0,Zs),new R(Ul,0,Zs),new R(0,Zs,-Ul),new R(0,Zs,Ul),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],sw=new R,lp=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,a=100,r={}){let{size:s=256,position:o=sw}=r;Ov=this._renderer.getRenderTarget(),Iv=this._renderer.getActiveCubeFace(),Bv=this._renderer.getActiveMipmapLevel(),Pv=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,a,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fb(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zb(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ov,Iv,Bv),this._renderer.xr.enabled=Pv,t.scissorTest=!1,sp(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===wl||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ov=this._renderer.getRenderTarget(),Iv=this._renderer.getActiveCubeFace(),Bv=this._renderer.getActiveMipmapLevel(),Pv=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:da,minFilter:da,generateMipmaps:!1,type:Cl,format:ji,colorSpace:Ds,depthBuffer:!1},a=Pb(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pb(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],u=s,d=s-4+1+Ob.length;for(let h=0;h<d;h++){let f=Math.pow(2,u);l.push(f);let y=1/f;h>s-4?y=Ob[h-s+4-1]:h===0&&(y=0),c.push(y);let _=1/(f-2),v=-_,p=1+_,m=[v,v,p,v,p,p,v,v,p,p,v,p],g=6,x=6,b=3,A=2,C=1,N=new Float32Array(b*x*g),U=new Float32Array(A*x*g),P=new Float32Array(C*x*g);for(let G=0;G<g;G++){let Q=G%3*2/3-1,V=G>2?0:-1,$=[Q,V,0,Q+2/3,V,0,Q+2/3,V+1,0,Q,V,0,Q+2/3,V+1,0,Q,V+1,0];N.set($,b*x*G),U.set(m,A*x*G);let K=[G,G,G,G,G,G];P.set(K,C*x*G)}let F=new Ne;F.setAttribute("position",new Tn(N,b)),F.setAttribute("uv",new Tn(U,A)),F.setAttribute("faceIndex",new Tn(P,C)),o.push(F),u>4&&u--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(r)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Nu),u=new R(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Nu,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:qv(),fragmentShader:`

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
		`,blending:$r,depthTest:!1,depthWrite:!1})})(r,t,n)}return a}_compileMaterial(t){let n=new gn(this._lodPlanes[0],t);this._renderer.compile(n,Nv)}_sceneToCubeUV(t,n,i,a,r){let s=new Mn(90,1,n,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Ib),c.toneMapping=ir,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(a),c.clearDepth(),c.setRenderTarget(null));let h=new rn({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),f=new gn(new er,h),y=!1,_=t.background;_?_.isColor&&(h.color.copy(_),t.background=null,y=!0):(h.color.copy(Ib),y=!0);for(let v=0;v<6;v++){let p=v%3;p===0?(s.up.set(0,o[v],0),s.position.set(r.x,r.y,r.z),s.lookAt(r.x+l[v],r.y,r.z)):p===1?(s.up.set(0,0,o[v]),s.position.set(r.x,r.y,r.z),s.lookAt(r.x,r.y+l[v],r.z)):(s.up.set(0,o[v],0),s.position.set(r.x,r.y,r.z),s.lookAt(r.x,r.y,r.z+l[v]));let m=this._cubeSize;sp(a,p*m,v>2?m:0,m,m),c.setRenderTarget(a),y&&c.render(f,s),c.render(t,s)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=_}_textureToCubeUV(t,n){let i=this._renderer,a=t.mapping===wl||t.mapping===ks;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fb()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zb());let r=a?this._cubemapMaterial:this._equirectMaterial,s=new gn(this._lodPlanes[0],r);r.uniforms.envMap.value=t;let o=this._cubeSize;sp(n,0,0,3*o,2*o),i.setRenderTarget(n),i.render(s,Nv)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let a=this._lodPlanes.length;for(let r=1;r<a;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bb[(a-r-1)%Bb.length];this._blur(t,r-1,r,s,o)}n.autoClear=i}_blur(t,n,i,a,r){let s=this._pingPongRenderTarget;this._halfBlur(t,s,n,i,a,"latitudinal",r),this._halfBlur(s,t,i,i,a,"longitudinal",r)}_halfBlur(t,n,i,a,r,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=new gn(this._lodPlanes[a],c),d=c.uniforms,h=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*h):2*Math.PI/39,y=r/f,_=isFinite(r)?1+Math.floor(3*y):Nu;_>Nu&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let v=[],p=0;for(let x=0;x<Nu;++x){let b=x/y,A=Math.exp(-b*b/2);v.push(A),x===0?p+=A:x<_&&(p+=2*A)}for(let x=0;x<v.length;x++)v[x]=v[x]/p;d.envMap.value=t.texture,d.samples.value=_,d.weights.value=v,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:m}=this;d.dTheta.value=f,d.mipInt.value=m-i;let g=this._sizeLods[a];sp(n,3*g*(a>m-4?a-m+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(n),l.render(u,Nv)}};function Pb(e,t,n){let i=new fa(e,t,n);return i.texture.mapping=Cu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sp(e,t,n,i,a){e.viewport.set(t,n,i,a),e.scissor.set(t,n,i,a)}function zb(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qv(),fragmentShader:`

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
		`,blending:$r,depthTest:!1,depthWrite:!1})}function Fb(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qv(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function qv(){return`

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
	`}function ow(e){let t=new WeakMap,n=null;function i(a){let r=a.target;r.removeEventListener("dispose",i);let s=t.get(r);s!==void 0&&(t.delete(r),s.dispose())}return{get:function(a){if(a&&a.isTexture){let r=a.mapping,s=r===qf||r===Yf,o=r===wl||r===ks;if(s||o){let l=t.get(a),c=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return n===null&&(n=new lp(e)),l=s?n.fromEquirectangular(a,l):n.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,t.set(a,l),l.texture;if(l!==void 0)return l.texture;{let u=a.image;return s&&u&&u.height>0||o&&u&&(function(d){let h=0,f=6;for(let y=0;y<f;y++)d[y]!==void 0&&h++;return h===f})(u)?(n===null&&(n=new lp(e)),l=s?n.fromEquirectangular(a):n.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,t.set(a,l),a.addEventListener("dispose",i),l.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function lw(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let a=n(i);return a===null&&Ns("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function cw(e,t,n,i){let a={},r=new WeakMap;function s(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let d in c.attributes)t.remove(c.attributes[d]);c.removeEventListener("dispose",s),delete a[c.id];let u=r.get(c);u&&(t.remove(u),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,n.memory.geometries--}function o(l){let c=[],u=l.index,d=l.attributes.position,h=0;if(u!==null){let _=u.array;h=u.version;for(let v=0,p=_.length;v<p;v+=3){let m=_[v+0],g=_[v+1],x=_[v+2];c.push(m,g,g,x,x,m)}}else{if(d===void 0)return;{let _=d.array;h=d.version;for(let v=0,p=_.length/3-1;v<p;v+=3){let m=v+0,g=v+1,x=v+2;c.push(m,g,g,x,x,m)}}}let f=new(Rv(c)?ou:su)(c,1);f.version=h;let y=r.get(l);y&&t.remove(y),r.set(l,f)}return{get:function(l,c){return a[c.id]===!0||(c.addEventListener("dispose",s),a[c.id]=!0,n.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)t.update(c[u],e.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=r.get(l);if(c){let u=l.index;u!==null&&c.version<u.version&&o(l)}else o(l);return r.get(l)}}}function uw(e,t,n){let i,a,r;function s(o,l,c){c!==0&&(e.drawElementsInstanced(i,l,a,o*r,c),n.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){a=o.type,r=o.bytesPerElement},this.render=function(o,l){e.drawElements(i,l,a,o*r),n.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,a,o,0,c);let u=0;for(let d=0;d<c;d++)u+=l[d];n.update(u,i,1)},this.renderMultiDrawInstances=function(o,l,c,u){if(c===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<o.length;h++)s(o[h]/r,l[h],u[h]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,a,o,0,u,0,c);let h=0;for(let f=0;f<c;f++)h+=l[f]*u[f];n.update(h,i,1)}}}function hw(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(n,i,a){switch(t.calls++,i){case e.TRIANGLES:t.triangles+=a*(n/3);break;case e.LINES:t.lines+=a*(n/2);break;case e.LINE_STRIP:t.lines+=a*(n-1);break;case e.LINE_LOOP:t.lines+=a*n;break;case e.POINTS:t.points+=a*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function dw(e,t,n){let i=new WeakMap,a=new ve;return{update:function(r,s,o){let l=r.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(s);if(d===void 0||d.count!==u){let N=function(){A.dispose(),i.delete(s),s.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let h=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,y=s.morphAttributes.color!==void 0,_=s.morphAttributes.position||[],v=s.morphAttributes.normal||[],p=s.morphAttributes.color||[],m=0;h===!0&&(m=1),f===!0&&(m=2),y===!0&&(m=3);let g=s.attributes.position.count*m,x=1;g>t.maxTextureSize&&(x=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let b=new Float32Array(g*x*4*u),A=new au(b,g,x,u);A.type=va,A.needsUpdate=!0;let C=4*m;for(let U=0;U<u;U++){let P=_[U],F=v[U],G=p[U],Q=g*x*4*U;for(let V=0;V<P.count;V++){let $=V*C;h===!0&&(a.fromBufferAttribute(P,V),b[Q+$+0]=a.x,b[Q+$+1]=a.y,b[Q+$+2]=a.z,b[Q+$+3]=0),f===!0&&(a.fromBufferAttribute(F,V),b[Q+$+4]=a.x,b[Q+$+5]=a.y,b[Q+$+6]=a.z,b[Q+$+7]=0),y===!0&&(a.fromBufferAttribute(G,V),b[Q+$+8]=a.x,b[Q+$+9]=a.y,b[Q+$+10]=a.z,b[Q+$+11]=G.itemSize===4?a.w:1)}}d={count:u,texture:A,size:new lt(g,x)},i.set(s,d),s.addEventListener("dispose",N)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let h=0;for(let y=0;y<l.length;y++)h+=l[y];let f=s.morphTargetsRelative?1:1-h;o.getUniforms().setValue(e,"morphTargetBaseInfluence",f),o.getUniforms().setValue(e,"morphTargetInfluences",l)}o.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),o.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}}}function fw(e,t,n,i){let a=new WeakMap;function r(s){let o=s.target;o.removeEventListener("dispose",r),n.remove(o.instanceMatrix),o.instanceColor!==null&&n.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=t.get(s,l);if(a.get(c)!==o&&(t.update(c),a.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",r)===!1&&s.addEventListener("dispose",r),a.get(s)!==o&&(n.update(s.instanceMatrix,e.ARRAY_BUFFER),s.instanceColor!==null&&n.update(s.instanceColor,e.ARRAY_BUFFER),a.set(s,o))),s.isSkinnedMesh){let u=s.skeleton;a.get(u)!==o&&(u.update(),a.set(u,o))}return c},dispose:function(){a=new WeakMap}}}var aT=new Kn,Hb=new du(1,1),rT=new au,sT=new rf,oT=new lu,Gb=[],Vb=[],kb=new Float32Array(16),Xb=new Float32Array(9),jb=new Float32Array(4);function Nl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let a=t*n,r=Gb[a];if(r===void 0&&(r=new Float32Array(a),Gb[a]=r),t!==0){i.toArray(r,0);for(let s=1,o=0;s!==t;++s)o+=n,e[s].toArray(r,o)}return r}function ln(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function cn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function hp(e,t){let n=Vb[t];n===void 0&&(n=new Int32Array(t),Vb[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function pw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mw(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ln(n,t))return;e.uniform2fv(this.addr,t),cn(n,t)}}function gw(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)n[0]===t.r&&n[1]===t.g&&n[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ln(n,t))return;e.uniform3fv(this.addr,t),cn(n,t)}}function vw(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ln(n,t))return;e.uniform4fv(this.addr,t),cn(n,t)}}function yw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ln(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cn(n,t)}else{if(ln(n,i))return;jb.set(i),e.uniformMatrix2fv(this.addr,!1,jb),cn(n,i)}}function _w(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ln(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cn(n,t)}else{if(ln(n,i))return;Xb.set(i),e.uniformMatrix3fv(this.addr,!1,Xb),cn(n,i)}}function xw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ln(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cn(n,t)}else{if(ln(n,i))return;kb.set(i),e.uniformMatrix4fv(this.addr,!1,kb),cn(n,i)}}function Sw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Mw(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ln(n,t))return;e.uniform2iv(this.addr,t),cn(n,t)}}function bw(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ln(n,t))return;e.uniform3iv(this.addr,t),cn(n,t)}}function Tw(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ln(n,t))return;e.uniform4iv(this.addr,t),cn(n,t)}}function Ew(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Aw(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ln(n,t))return;e.uniform2uiv(this.addr,t),cn(n,t)}}function ww(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ln(n,t))return;e.uniform3uiv(this.addr,t),cn(n,t)}}function Rw(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ln(n,t))return;e.uniform4uiv(this.addr,t),cn(n,t)}}function Cw(e,t,n){let i=this.cache,a=n.allocateTextureUnit(),r;i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),this.type===e.SAMPLER_2D_SHADOW?(Hb.compareFunction=Ev,r=Hb):r=aT,n.setTexture2D(t||r,a)}function Lw(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||sT,a)}function Uw(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTextureCube(t||oT,a)}function Dw(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||rT,a)}function Nw(e,t){e.uniform1fv(this.addr,t)}function Ow(e,t){let n=Nl(t,this.size,2);e.uniform2fv(this.addr,n)}function Iw(e,t){let n=Nl(t,this.size,3);e.uniform3fv(this.addr,n)}function Bw(e,t){let n=Nl(t,this.size,4);e.uniform4fv(this.addr,n)}function Pw(e,t){let n=Nl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function zw(e,t){let n=Nl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Fw(e,t){let n=Nl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Hw(e,t){e.uniform1iv(this.addr,t)}function Gw(e,t){e.uniform2iv(this.addr,t)}function Vw(e,t){e.uniform3iv(this.addr,t)}function kw(e,t){e.uniform4iv(this.addr,t)}function Xw(e,t){e.uniform1uiv(this.addr,t)}function jw(e,t){e.uniform2uiv(this.addr,t)}function Ww(e,t){e.uniform3uiv(this.addr,t)}function qw(e,t){e.uniform4uiv(this.addr,t)}function Yw(e,t,n){let i=this.cache,a=t.length,r=hp(n,a);ln(i,r)||(e.uniform1iv(this.addr,r),cn(i,r));for(let s=0;s!==a;++s)n.setTexture2D(t[s]||aT,r[s])}function Jw(e,t,n){let i=this.cache,a=t.length,r=hp(n,a);ln(i,r)||(e.uniform1iv(this.addr,r),cn(i,r));for(let s=0;s!==a;++s)n.setTexture3D(t[s]||sT,r[s])}function Zw(e,t,n){let i=this.cache,a=t.length,r=hp(n,a);ln(i,r)||(e.uniform1iv(this.addr,r),cn(i,r));for(let s=0;s!==a;++s)n.setTextureCube(t[s]||oT,r[s])}function Kw(e,t,n){let i=this.cache,a=t.length,r=hp(n,a);ln(i,r)||(e.uniform1iv(this.addr,r),cn(i,r));for(let s=0;s!==a;++s)n.setTexture2DArray(t[s]||rT,r[s])}var Fv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=(function(a){switch(a){case 5126:return pw;case 35664:return mw;case 35665:return gw;case 35666:return vw;case 35674:return yw;case 35675:return _w;case 35676:return xw;case 5124:case 35670:return Sw;case 35667:case 35671:return Mw;case 35668:case 35672:return bw;case 35669:case 35673:return Tw;case 5125:return Ew;case 36294:return Aw;case 36295:return ww;case 36296:return Rw;case 35678:case 36198:case 36298:case 36306:case 35682:return Cw;case 35679:case 36299:case 36307:return Lw;case 35680:case 36300:case 36308:case 36293:return Uw;case 36289:case 36303:case 36311:case 36292:return Dw}})(n.type)}},Hv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=(function(a){switch(a){case 5126:return Nw;case 35664:return Ow;case 35665:return Iw;case 35666:return Bw;case 35674:return Pw;case 35675:return zw;case 35676:return Fw;case 5124:case 35670:return Hw;case 35667:case 35671:return Gw;case 35668:case 35672:return Vw;case 35669:case 35673:return kw;case 5125:return Xw;case 36294:return jw;case 36295:return Ww;case 36296:return qw;case 35678:case 36198:case 36298:case 36306:case 35682:return Yw;case 35679:case 36299:case 36307:return Jw;case 35680:case 36300:case 36308:case 36293:return Zw;case 36289:case 36303:case 36311:case 36292:return Kw}})(n.type)}},Gv=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(t,n[o.id],i)}}},zv=/(\w+)(\])?(\[|\.)?/g;function Wb(e,t){e.seq.push(t),e.map[t.id]=t}function Qw(e,t,n){let i=e.name,a=i.length;for(zv.lastIndex=0;;){let r=zv.exec(i),s=zv.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===a){Wb(n,c===void 0?new Fv(o,e,t):new Hv(o,e,t));break}{let u=n.map[o];u===void 0&&(u=new Gv(o),Wb(n,u)),n=u}}}var Dl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let r=t.getActiveUniform(n,a);Qw(r,t.getUniformLocation(n,r.name),this)}}setValue(t,n,i,a){let r=this.map[n];r!==void 0&&r.setValue(t,i,a)}setOptional(t,n,i){let a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let r=0,s=n.length;r!==s;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,n){let i=[];for(let a=0,r=t.length;a!==r;++a){let s=t[a];s.id in n&&i.push(s)}return i}};function qb(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var $w=0,Yb=new Wt;function Jb(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let s=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+(function(o,l){let c=o.split(`
`),u=[],d=Math.max(l-6,0),h=Math.min(l+6,c.length);for(let f=d;f<h;f++){let y=f+1;u.push(`${y===l?">":" "} ${y}: ${c[f]}`)}return u.join(`
`)})(e.getShaderSource(t),s)}return a}function t3(e,t){let n=(function(i){fe._getMatrix(Yb,fe.workingColorSpace,i);let a=`mat3( ${Yb.elements.map(r=>r.toFixed(4))} )`;switch(fe.getTransfer(i)){case eu:return[a,"LinearTransferOETF"];case be:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[a,"LinearTransferOETF"]}})(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function e3(e,t){let n;switch(t){case ab:n="Linear";break;case rb:n="Reinhard";break;case sb:n="Cineon";break;case Wf:n="ACESFilmic";break;case lb:n="AgX";break;case cb:n="Neutral";break;case ob:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var op=new R;function n3(){return fe.getLuminanceCoefficients(op),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${op.x.toFixed(4)}, ${op.y.toFixed(4)}, ${op.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ou(e){return e!==""}function Zb(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kb(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vv(e){return e.replace(i3,r3)}var a3=new Map;function r3(e,t){let n=ne[t];if(n===void 0){let i=a3.get(t);if(i===void 0)throw new Error("Can not resolve #include <"+t+">");n=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i)}return Vv(n)}var s3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qb(e){return e.replace(s3,o3)}function o3(e,t,n,i){let a="";for(let r=parseInt(t);r<parseInt(n);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function $b(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function l3(e,t,n,i){let a=e.getContext(),r=n.defines,s=n.vertexShader,o=n.fragmentShader,l=(function(F){let G="SHADOWMAP_TYPE_BASIC";return F.shadowMapType===k0?G="SHADOWMAP_TYPE_PCF":F.shadowMapType===zf?G="SHADOWMAP_TYPE_PCF_SOFT":F.shadowMapType===ma&&(G="SHADOWMAP_TYPE_VSM"),G})(n),c=(function(F){let G="ENVMAP_TYPE_CUBE";if(F.envMap)switch(F.envMapMode){case wl:case ks:G="ENVMAP_TYPE_CUBE";break;case Cu:G="ENVMAP_TYPE_CUBE_UV"}return G})(n),u=(function(F){let G="ENVMAP_MODE_REFLECTION";return F.envMap&&F.envMapMode===ks&&(G="ENVMAP_MODE_REFRACTION"),G})(n),d=(function(F){let G="ENVMAP_BLENDING_NONE";if(F.envMap)switch(F.combine){case eb:G="ENVMAP_BLENDING_MULTIPLY";break;case nb:G="ENVMAP_BLENDING_MIX";break;case ib:G="ENVMAP_BLENDING_ADD"}return G})(n),h=(function(F){let G=F.envMapCubeUVHeight;if(G===null)return null;let Q=Math.log2(G)-2,V=1/G;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:V,maxMip:Q}})(n),f=(function(F){return[F.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",F.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ou).join(`
`)})(n),y=(function(F){let G=[];for(let Q in F){let V=F[Q];V!==!1&&G.push("#define "+Q+" "+V)}return G.join(`
`)})(r),_=a.createProgram(),v,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ou).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ou).join(`
`),p.length>0&&(p+=`
`)):(v=[$b(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ou).join(`
`),p=[$b(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ir?"#define TONE_MAPPING":"",n.toneMapping!==ir?ne.tonemapping_pars_fragment:"",n.toneMapping!==ir?e3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,t3("linearToOutputTexel",n.outputColorSpace),n3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ou).join(`
`)),s=Vv(s),s=Zb(s,n),s=Kb(s,n),o=Vv(o),o=Zb(o,n),o=Kb(o,n),s=Qb(s),o=Qb(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",n.glslVersion===wv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===wv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let g=m+v+s,x=m+p+o,b=qb(a,a.VERTEX_SHADER,g),A=qb(a,a.FRAGMENT_SHADER,x);function C(F){if(e.debug.checkShaderErrors){let G=a.getProgramInfoLog(_)||"",Q=a.getShaderInfoLog(b)||"",V=a.getShaderInfoLog(A)||"",$=G.trim(),K=Q.trim(),ot=V.trim(),Z=!0,gt=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(Z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,_,b,A);else{let tt=Jb(a,b,"vertex"),pt=Jb(a,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+$+`
`+tt+`
`+pt)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):K!==""&&ot!==""||(gt=!1);gt&&(F.diagnostics={runnable:Z,programLog:$,vertexShader:{log:K,prefix:v},fragmentShader:{log:ot,prefix:p}})}a.deleteShader(b),a.deleteShader(A),N=new Dl(a,_),U=(function(G,Q){let V={},$=G.getProgramParameter(Q,G.ACTIVE_ATTRIBUTES);for(let K=0;K<$;K++){let ot=G.getActiveAttrib(Q,K),Z=ot.name,gt=1;ot.type===G.FLOAT_MAT2&&(gt=2),ot.type===G.FLOAT_MAT3&&(gt=3),ot.type===G.FLOAT_MAT4&&(gt=4),V[Z]={type:ot.type,location:G.getAttribLocation(Q,Z),locationSize:gt}}return V})(a,_)}let N,U;a.attachShader(_,b),a.attachShader(_,A),n.index0AttributeName!==void 0?a.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_),this.getUniforms=function(){return N===void 0&&C(this),N},this.getAttributes=function(){return U===void 0&&C(this),U};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=a.getProgramParameter(_,37297)),P},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$w++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=A,this}var c3=0,kv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(n),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(t);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Xv(t),n.set(t,i)),i}},Xv=class{constructor(t){this.id=c3++,this.code=t,this.usedTimes=0}};function u3(e,t,n,i,a,r,s){let o=new ru,l=new kv,c=new Set,u=[],d=a.logarithmicDepthBuffer,h=a.vertexTextures,f=a.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}return{getParameters:function(v,p,m,g,x){let b=g.fog,A=x.geometry,C=v.isMeshStandardMaterial?g.environment:null,N=(v.isMeshStandardMaterial?n:t).get(v.envMap||C),U=N&&N.mapping===Cu?N.image.height:null,P=y[v.type];v.precision!==null&&(f=a.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let F=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,G=F!==void 0?F.length:0,Q,V,$,K,ot=0;if(A.morphAttributes.position!==void 0&&(ot=1),A.morphAttributes.normal!==void 0&&(ot=2),A.morphAttributes.color!==void 0&&(ot=3),P){let un=ya[P];Q=un.vertexShader,V=un.fragmentShader}else Q=v.vertexShader,V=v.fragmentShader,l.update(v),$=l.getVertexShaderID(v),K=l.getFragmentShaderID(v);let Z=e.getRenderTarget(),gt=e.state.buffers.depth.getReversed(),tt=x.isInstancedMesh===!0,pt=x.isBatchedMesh===!0,et=!!v.map,ft=!!v.matcap,Mt=!!N,rt=!!v.aoMap,It=!!v.lightMap,X=!!v.bumpMap,L=!!v.normalMap,T=!!v.displacementMap,z=!!v.emissiveMap,O=!!v.metalnessMap,S=!!v.roughnessMap,w=v.anisotropy>0,I=v.clearcoat>0,D=v.dispersion>0,J=v.iridescence>0,H=v.sheen>0,k=v.transmission>0,ht=w&&!!v.anisotropyMap,yt=I&&!!v.clearcoatMap,at=I&&!!v.clearcoatNormalMap,Tt=I&&!!v.clearcoatRoughnessMap,bt=J&&!!v.iridescenceMap,Rt=J&&!!v.iridescenceThicknessMap,Dt=H&&!!v.sheenColorMap,oe=H&&!!v.sheenRoughnessMap,Ht=!!v.specularMap,St=!!v.specularColorMap,Ut=!!v.specularIntensityMap,Zt=k&&!!v.transmissionMap,Ye=k&&!!v.thicknessMap,Et=!!v.gradientMap,ue=!!v.alphaMap,ie=v.alphaTest>0,Cn=!!v.alphaHash,Ui=!!v.extensions,B=ir;v.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||(B=e.toneMapping));let Ct={shaderID:P,shaderType:v.type,shaderName:v.name,vertexShader:Q,fragmentShader:V,defines:v.defines,customVertexShaderID:$,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:pt,batchingColor:pt&&x._colorsTexture!==null,instancing:tt,instancingColor:tt&&x.instanceColor!==null,instancingMorph:tt&&x.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Z===null?e.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ds,alphaToCoverage:!!v.alphaToCoverage,map:et,matcap:ft,envMap:Mt,envMapMode:Mt&&N.mapping,envMapCubeUVHeight:U,aoMap:rt,lightMap:It,bumpMap:X,normalMap:L,displacementMap:h&&T,emissiveMap:z,normalMapObjectSpace:L&&v.normalMapType===vb,normalMapTangentSpace:L&&v.normalMapType===gb,metalnessMap:O,roughnessMap:S,anisotropy:w,anisotropyMap:ht,clearcoat:I,clearcoatMap:yt,clearcoatNormalMap:at,clearcoatRoughnessMap:Tt,dispersion:D,iridescence:J,iridescenceMap:bt,iridescenceThicknessMap:Rt,sheen:H,sheenColorMap:Dt,sheenRoughnessMap:oe,specularMap:Ht,specularColorMap:St,specularIntensityMap:Ut,transmission:k,transmissionMap:Zt,thicknessMap:Ye,gradientMap:Et,opaque:v.transparent===!1&&v.blending===wu&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:ie,alphaHash:Cn,combine:v.combine,mapUv:et&&_(v.map.channel),aoMapUv:rt&&_(v.aoMap.channel),lightMapUv:It&&_(v.lightMap.channel),bumpMapUv:X&&_(v.bumpMap.channel),normalMapUv:L&&_(v.normalMap.channel),displacementMapUv:T&&_(v.displacementMap.channel),emissiveMapUv:z&&_(v.emissiveMap.channel),metalnessMapUv:O&&_(v.metalnessMap.channel),roughnessMapUv:S&&_(v.roughnessMap.channel),anisotropyMapUv:ht&&_(v.anisotropyMap.channel),clearcoatMapUv:yt&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:at&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:oe&&_(v.sheenRoughnessMap.channel),specularMapUv:Ht&&_(v.specularMap.channel),specularColorMapUv:St&&_(v.specularColorMap.channel),specularIntensityMapUv:Ut&&_(v.specularIntensityMap.channel),transmissionMapUv:Zt&&_(v.transmissionMap.channel),thicknessMapUv:Ye&&_(v.thicknessMap.channel),alphaMapUv:ue&&_(v.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(L||w),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!A.attributes.uv&&(et||ue),fog:!!b,useFog:v.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:x.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ot,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&m.length>0,shadowMapType:e.shadowMap.type,toneMapping:B,decodeVideoTexture:et&&v.map.isVideoTexture===!0&&fe.getTransfer(v.map.colorSpace)===be,decodeVideoTextureEmissive:z&&v.emissiveMap.isVideoTexture===!0&&fe.getTransfer(v.emissiveMap.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$n,flipSided:v.side===Pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ui&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ui&&v.extensions.multiDraw===!0||pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct},getProgramCacheKey:function(v){let p=[];if(v.shaderID?p.push(v.shaderID):(p.push(v.customVertexShaderID),p.push(v.customFragmentShaderID)),v.defines!==void 0)for(let m in v.defines)p.push(m),p.push(v.defines[m]);return v.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapCubeUVHeight),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.morphAttributeCount),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(p,v),(function(m,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),m.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),m.push(o.mask)})(p,v),p.push(e.outputColorSpace)),p.push(v.customProgramCacheKey),p.join()},getUniforms:function(v){let p=y[v.type],m;if(p){let g=ya[p];m=Rb.clone(g.uniforms)}else m=v.uniforms;return m},acquireProgram:function(v,p){let m;for(let g=0,x=u.length;g<x;g++){let b=u[g];if(b.cacheKey===p){m=b,++m.usedTimes;break}}return m===void 0&&(m=new l3(e,p,v,r),u.push(m)),m},releaseProgram:function(v){if(--v.usedTimes===0){let p=u.indexOf(v);u[p]=u[u.length-1],u.pop(),v.destroy()}},releaseShaderCache:function(v){l.remove(v)},programs:u,dispose:function(){l.dispose()}}}function h3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,i){e.get(t)[n]=i},dispose:function(){e=new WeakMap}}}function d3(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function tT(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function eT(){let e=[],t=0,n=[],i=[],a=[];function r(s,o,l,c,u,d){let h=e[t];return h===void 0?(h={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:u,group:d},e[t]=h):(h.id=s.id,h.object=s,h.geometry=o,h.material=l,h.groupOrder=c,h.renderOrder=s.renderOrder,h.z=u,h.group=d),t++,h}return{opaque:n,transmissive:i,transparent:a,init:function(){t=0,n.length=0,i.length=0,a.length=0},push:function(s,o,l,c,u,d){let h=r(s,o,l,c,u,d);l.transmission>0?i.push(h):l.transparent===!0?a.push(h):n.push(h)},unshift:function(s,o,l,c,u,d){let h=r(s,o,l,c,u,d);l.transmission>0?i.unshift(h):l.transparent===!0?a.unshift(h):n.unshift(h)},finish:function(){for(let s=t,o=e.length;s<o;s++){let l=e[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){n.length>1&&n.sort(s||d3),i.length>1&&i.sort(o||tT),a.length>1&&a.sort(o||tT)}}}function f3(){let e=new WeakMap;return{get:function(t,n){let i=e.get(t),a;return i===void 0?(a=new eT,e.set(t,[a])):n>=i.length?(a=new eT,i.push(a)):a=i[n],a},dispose:function(){e=new WeakMap}}}function p3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new R,color:new ee};break;case"SpotLight":n={position:new R,direction:new R,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new R,color:new ee,distance:0,decay:0};break;case"HemisphereLight":n={direction:new R,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":n={color:new ee,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}var m3=0;function g3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function v3(e){let t=new p3,n=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new R);let a=new R,r=new Jt,s=new Jt;return{setup:function(o){let l=0,c=0,u=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let d=0,h=0,f=0,y=0,_=0,v=0,p=0,m=0,g=0,x=0,b=0;o.sort(g3);for(let C=0,N=o.length;C<N;C++){let U=o[C],P=U.color,F=U.intensity,G=U.distance,Q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)l+=P.r*F,c+=P.g*F,u+=P.b*F;else if(U.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(U.sh.coefficients[V],F);b++}else if(U.isDirectionalLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,K=n.get(U);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=Q,i.directionalShadowMatrix[d]=U.shadow.matrix,v++}i.directional[d]=V,d++}else if(U.isSpotLight){let V=t.get(U);V.position.setFromMatrixPosition(U.matrixWorld),V.color.copy(P).multiplyScalar(F),V.distance=G,V.coneCos=Math.cos(U.angle),V.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),V.decay=U.decay,i.spot[f]=V;let $=U.shadow;if(U.map&&(i.spotLightMap[g]=U.map,g++,$.updateMatrices(U),U.castShadow&&x++),i.spotLightMatrix[f]=$.matrix,U.castShadow){let K=n.get(U);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.spotShadow[f]=K,i.spotShadowMap[f]=Q,m++}f++}else if(U.isRectAreaLight){let V=t.get(U);V.color.copy(P).multiplyScalar(F),V.halfWidth.set(.5*U.width,0,0),V.halfHeight.set(0,.5*U.height,0),i.rectArea[y]=V,y++}else if(U.isPointLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),V.distance=U.distance,V.decay=U.decay,U.castShadow){let $=U.shadow,K=n.get(U);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,i.pointShadow[h]=K,i.pointShadowMap[h]=Q,i.pointShadowMatrix[h]=U.shadow.matrix,p++}i.point[h]=V,h++}else if(U.isHemisphereLight){let V=t.get(U);V.skyColor.copy(U.color).multiplyScalar(F),V.groundColor.copy(U.groundColor).multiplyScalar(F),i.hemi[_]=V,_++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=u;let A=i.hash;A.directionalLength===d&&A.pointLength===h&&A.spotLength===f&&A.rectAreaLength===y&&A.hemiLength===_&&A.numDirectionalShadows===v&&A.numPointShadows===p&&A.numSpotShadows===m&&A.numSpotMaps===g&&A.numLightProbes===b||(i.directional.length=d,i.spot.length=f,i.rectArea.length=y,i.point.length=h,i.hemi.length=_,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=p,i.pointShadowMap.length=p,i.spotShadow.length=m,i.spotShadowMap.length=m,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=p,i.spotLightMatrix.length=m+g-x,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=b,A.directionalLength=d,A.pointLength=h,A.spotLength=f,A.rectAreaLength=y,A.hemiLength=_,A.numDirectionalShadows=v,A.numPointShadows=p,A.numSpotShadows=m,A.numSpotMaps=g,A.numLightProbes=b,i.version=m3++)},setupView:function(o,l){let c=0,u=0,d=0,h=0,f=0,y=l.matrixWorldInverse;for(let _=0,v=o.length;_<v;_++){let p=o[_];if(p.isDirectionalLight){let m=i.directional[c];m.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),m.direction.sub(a),m.direction.transformDirection(y),c++}else if(p.isSpotLight){let m=i.spot[d];m.position.setFromMatrixPosition(p.matrixWorld),m.position.applyMatrix4(y),m.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),m.direction.sub(a),m.direction.transformDirection(y),d++}else if(p.isRectAreaLight){let m=i.rectArea[h];m.position.setFromMatrixPosition(p.matrixWorld),m.position.applyMatrix4(y),s.identity(),r.copy(p.matrixWorld),r.premultiply(y),s.extractRotation(r),m.halfWidth.set(.5*p.width,0,0),m.halfHeight.set(0,.5*p.height,0),m.halfWidth.applyMatrix4(s),m.halfHeight.applyMatrix4(s),h++}else if(p.isPointLight){let m=i.point[u];m.position.setFromMatrixPosition(p.matrixWorld),m.position.applyMatrix4(y),u++}else if(p.isHemisphereLight){let m=i.hemi[f];m.direction.setFromMatrixPosition(p.matrixWorld),m.direction.transformDirection(y),f++}}},state:i}}function nT(e){let t=new v3(e),n=[],i=[],a={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(r){a.camera=r,n.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(r){t.setupView(n,r)},pushLight:function(r){n.push(r)},pushShadow:function(r){i.push(r)}}}function y3(e){let t=new WeakMap;return{get:function(n,i=0){let a=t.get(n),r;return a===void 0?(r=new nT(e),t.set(n,[r])):i>=a.length?(r=new nT(e),a.push(r)):r=a[i],r},dispose:function(){t=new WeakMap}}}function _3(e,t,n){let i=new Yr,a=new lt,r=new lt,s=new ve,o=new Ef({depthPacking:mb}),l=new Af,c={},u=n.maxTextureSize,d={[El]:Pn,[Pn]:El,[$n]:$n},h=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let y=new Ne;y.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new gn(y,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=k0;let p=this.type;function m(A,C){let N=t.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fa(a.x,a.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(C,null,N,h,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(C,null,N,f,_,null)}function g(A,C,N,U){let P=null,F=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)P=F;else if(P=N.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let G=P.uuid,Q=C.uuid,V=c[G];V===void 0&&(V={},c[G]=V);let $=V[Q];$===void 0&&($=P.clone(),V[Q]=$,C.addEventListener("dispose",b)),P=$}return P.visible=C.visible,P.wireframe=C.wireframe,P.side=U===ma?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:d[C.side],P.alphaMap=C.alphaMap,P.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,P.map=C.map,P.clipShadows=C.clipShadows,P.clippingPlanes=C.clippingPlanes,P.clipIntersection=C.clipIntersection,P.displacementMap=C.displacementMap,P.displacementScale=C.displacementScale,P.displacementBias=C.displacementBias,P.wireframeLinewidth=C.wireframeLinewidth,P.linewidth=C.linewidth,N.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(e.properties.get(P).light=N),P}function x(A,C,N,U,P){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===ma)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);let G=t.update(A),Q=A.material;if(Array.isArray(Q)){let V=G.groups;for(let $=0,K=V.length;$<K;$++){let ot=V[$],Z=Q[ot.materialIndex];if(Z&&Z.visible){let gt=g(A,Z,U,P);A.onBeforeShadow(e,A,C,N,G,gt,ot),e.renderBufferDirect(N,null,G,gt,A,ot),A.onAfterShadow(e,A,C,N,G,gt,ot)}}}else if(Q.visible){let V=g(A,Q,U,P);A.onBeforeShadow(e,A,C,N,G,V,null),e.renderBufferDirect(N,null,G,V,A,null),A.onAfterShadow(e,A,C,N,G,V,null)}}let F=A.children;for(let G=0,Q=F.length;G<Q;G++)x(F[G],C,N,U,P)}function b(A){A.target.removeEventListener("dispose",b);for(let C in c){let N=c[C],U=A.target.uuid;U in N&&(N[U].dispose(),delete N[U])}}this.render=function(A,C,N){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;let U=e.getRenderTarget(),P=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),G=e.state;G.setBlending($r),G.buffers.depth.getReversed()?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let Q=p!==ma&&this.type===ma,V=p===ma&&this.type!==ma;for(let $=0,K=A.length;$<K;$++){let ot=A[$],Z=ot.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;a.copy(Z.mapSize);let gt=Z.getFrameExtents();if(a.multiply(gt),r.copy(Z.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(r.x=Math.floor(u/gt.x),a.x=r.x*gt.x,Z.mapSize.x=r.x),a.y>u&&(r.y=Math.floor(u/gt.y),a.y=r.y*gt.y,Z.mapSize.y=r.y)),Z.map===null||Q===!0||V===!0){let pt=this.type!==ma?{minFilter:ha,magFilter:ha}:{};Z.map!==null&&Z.map.dispose(),Z.map=new fa(a.x,a.y,pt),Z.map.texture.name=ot.name+".shadowMap",Z.camera.updateProjectionMatrix()}e.setRenderTarget(Z.map),e.clear();let tt=Z.getViewportCount();for(let pt=0;pt<tt;pt++){let et=Z.getViewport(pt);s.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),G.viewport(s),Z.updateMatrices(ot,pt),i=Z.getFrustum(),x(C,N,Z.camera,ot,this.type)}Z.isPointLightShadow!==!0&&this.type===ma&&m(Z,N),Z.needsUpdate=!1}p=this.type,v.needsUpdate=!1,e.setRenderTarget(U,P,F)}}var x3={[Ff]:Hf,[Gf]:Xf,[Vf]:jf,[Ru]:kf,[Hf]:Ff,[Xf]:Gf,[jf]:Vf,[kf]:Ru};function S3(e,t){let n=new function(){let S=!1,w=new ve,I=null,D=new ve(0,0,0,0);return{setMask:function(J){I===J||S||(e.colorMask(J,J,J,J),I=J)},setLocked:function(J){S=J},setClear:function(J,H,k,ht,yt){yt===!0&&(J*=ht,H*=ht,k*=ht),w.set(J,H,k,ht),D.equals(w)===!1&&(e.clearColor(J,H,k,ht),D.copy(w))},reset:function(){S=!1,I=null,D.set(-1,0,0,0)}}},i=new function(){let S=!1,w=!1,I=null,D=null,J=null;return{setReversed:function(H){if(w!==H){let k=t.get("EXT_clip_control");H?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),w=H;let ht=J;J=null,this.setClear(ht)}},getReversed:function(){return w},setTest:function(H){H?Mt(e.DEPTH_TEST):rt(e.DEPTH_TEST)},setMask:function(H){I===H||S||(e.depthMask(H),I=H)},setFunc:function(H){if(w&&(H=x3[H]),D!==H){switch(H){case Ff:e.depthFunc(e.NEVER);break;case Hf:e.depthFunc(e.ALWAYS);break;case Gf:e.depthFunc(e.LESS);break;case Ru:e.depthFunc(e.LEQUAL);break;case Vf:e.depthFunc(e.EQUAL);break;case kf:e.depthFunc(e.GEQUAL);break;case Xf:e.depthFunc(e.GREATER);break;case jf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}D=H}},setLocked:function(H){S=H},setClear:function(H){J!==H&&(w&&(H=1-H),e.clearDepth(H),J=H)},reset:function(){S=!1,I=null,D=null,J=null,w=!1}}},a=new function(){let S=!1,w=null,I=null,D=null,J=null,H=null,k=null,ht=null,yt=null;return{setTest:function(at){S||(at?Mt(e.STENCIL_TEST):rt(e.STENCIL_TEST))},setMask:function(at){w===at||S||(e.stencilMask(at),w=at)},setFunc:function(at,Tt,bt){I===at&&D===Tt&&J===bt||(e.stencilFunc(at,Tt,bt),I=at,D=Tt,J=bt)},setOp:function(at,Tt,bt){H===at&&k===Tt&&ht===bt||(e.stencilOp(at,Tt,bt),H=at,k=Tt,ht=bt)},setLocked:function(at){S=at},setClear:function(at){yt!==at&&(e.clearStencil(at),yt=at)},reset:function(){S=!1,w=null,I=null,D=null,J=null,H=null,k=null,ht=null,yt=null}}},r=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,u=[],d=null,h=!1,f=null,y=null,_=null,v=null,p=null,m=null,g=null,x=new ee(0,0,0),b=0,A=!1,C=null,N=null,U=null,P=null,F=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,V=0,$=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec($)[1]),Q=V>=1):$.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Q=V>=2);let K=null,ot={},Z=e.getParameter(e.SCISSOR_BOX),gt=e.getParameter(e.VIEWPORT),tt=new ve().fromArray(Z),pt=new ve().fromArray(gt);function et(S,w,I,D){let J=new Uint8Array(4),H=e.createTexture();e.bindTexture(S,H),e.texParameteri(S,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(S,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let k=0;k<I;k++)S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY?e.texImage3D(w,0,e.RGBA,1,1,D,0,e.RGBA,e.UNSIGNED_BYTE,J):e.texImage2D(w+k,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,J);return H}let ft={};function Mt(S){o[S]!==!0&&(e.enable(S),o[S]=!0)}function rt(S){o[S]!==!1&&(e.disable(S),o[S]=!1)}ft[e.TEXTURE_2D]=et(e.TEXTURE_2D,e.TEXTURE_2D,1),ft[e.TEXTURE_CUBE_MAP]=et(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[e.TEXTURE_2D_ARRAY]=et(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ft[e.TEXTURE_3D]=et(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),i.setClear(1),a.setClear(0),Mt(e.DEPTH_TEST),i.setFunc(Ru),T(!1),z(V0),Mt(e.CULL_FACE),L($r);let It={[Al]:e.FUNC_ADD,[BM]:e.FUNC_SUBTRACT,[PM]:e.FUNC_REVERSE_SUBTRACT};It[zM]=e.MIN,It[FM]=e.MAX;let X={[HM]:e.ZERO,[GM]:e.ONE,[VM]:e.SRC_COLOR,[XM]:e.SRC_ALPHA,[ZM]:e.SRC_ALPHA_SATURATE,[YM]:e.DST_COLOR,[WM]:e.DST_ALPHA,[kM]:e.ONE_MINUS_SRC_COLOR,[jM]:e.ONE_MINUS_SRC_ALPHA,[JM]:e.ONE_MINUS_DST_COLOR,[qM]:e.ONE_MINUS_DST_ALPHA,[KM]:e.CONSTANT_COLOR,[QM]:e.ONE_MINUS_CONSTANT_COLOR,[$M]:e.CONSTANT_ALPHA,[tb]:e.ONE_MINUS_CONSTANT_ALPHA};function L(S,w,I,D,J,H,k,ht,yt,at){if(S!==$r){if(h===!1&&(Mt(e.BLEND),h=!0),S===IM)J=J||w,H=H||I,k=k||D,w===y&&J===p||(e.blendEquationSeparate(It[w],It[J]),y=w,p=J),I===_&&D===v&&H===m&&k===g||(e.blendFuncSeparate(X[I],X[D],X[H],X[k]),_=I,v=D,m=H,g=k),ht.equals(x)!==!1&&yt===b||(e.blendColor(ht.r,ht.g,ht.b,yt),x.copy(ht),b=yt),f=S,A=!1;else if(S!==f||at!==A){if(y===Al&&p===Al||(e.blendEquation(e.FUNC_ADD),y=Al,p=Al),at)switch(S){case wu:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vs:e.blendFunc(e.ONE,e.ONE);break;case X0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case j0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case wu:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case X0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case j0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}_=null,v=null,m=null,g=null,x.set(0,0,0),b=0,f=S,A=at}}else h===!0&&(rt(e.BLEND),h=!1)}function T(S){C!==S&&(S?e.frontFace(e.CW):e.frontFace(e.CCW),C=S)}function z(S){S!==NM?(Mt(e.CULL_FACE),S!==N&&(S===V0?e.cullFace(e.BACK):S===OM?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):rt(e.CULL_FACE),N=S}function O(S,w,I){S?(Mt(e.POLYGON_OFFSET_FILL),P===w&&F===I||(e.polygonOffset(w,I),P=w,F=I)):rt(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:i,stencil:a},enable:Mt,disable:rt,bindFramebuffer:function(S,w){return l[S]!==w&&(e.bindFramebuffer(S,w),l[S]=w,S===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=w),S===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=w),!0)},drawBuffers:function(S,w){let I=u,D=!1;if(S){I=c.get(w),I===void 0&&(I=[],c.set(w,I));let J=S.textures;if(I.length!==J.length||I[0]!==e.COLOR_ATTACHMENT0){for(let H=0,k=J.length;H<k;H++)I[H]=e.COLOR_ATTACHMENT0+H;I.length=J.length,D=!0}}else I[0]!==e.BACK&&(I[0]=e.BACK,D=!0);D&&e.drawBuffers(I)},useProgram:function(S){return d!==S&&(e.useProgram(S),d=S,!0)},setBlending:L,setMaterial:function(S,w){S.side===$n?rt(e.CULL_FACE):Mt(e.CULL_FACE);let I=S.side===Pn;w&&(I=!I),T(I),S.blending===wu&&S.transparent===!1?L($r):L(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),n.setMask(S.colorWrite);let D=S.stencilWrite;a.setTest(D),D&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),O(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?Mt(e.SAMPLE_ALPHA_TO_COVERAGE):rt(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:T,setCullFace:z,setLineWidth:function(S){S!==U&&(Q&&e.lineWidth(S),U=S)},setPolygonOffset:O,setScissorTest:function(S){S?Mt(e.SCISSOR_TEST):rt(e.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=e.TEXTURE0+G-1),K!==S&&(e.activeTexture(S),K=S)},bindTexture:function(S,w,I){I===void 0&&(I=K===null?e.TEXTURE0+G-1:K);let D=ot[I];D===void 0&&(D={type:void 0,texture:void 0},ot[I]=D),D.type===S&&D.texture===w||(K!==I&&(e.activeTexture(I),K=I),e.bindTexture(S,w||ft[S]),D.type=S,D.texture=w)},unbindTexture:function(){let S=ot[K];S!==void 0&&S.type!==void 0&&(e.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,w){let I=s.get(w);I===void 0&&(I=new WeakMap,s.set(w,I));let D=I.get(S);D===void 0&&(D=e.getUniformBlockIndex(w,S.name),I.set(S,D))},uniformBlockBinding:function(S,w){let I=s.get(w).get(S);r.get(w)!==I&&(e.uniformBlockBinding(w,I,S.__bindingPointIndex),r.set(w,I))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){tt.equals(S)===!1&&(e.scissor(S.x,S.y,S.z,S.w),tt.copy(S))},viewport:function(S){pt.equals(S)===!1&&(e.viewport(S.x,S.y,S.z,S.w),pt.copy(S))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),i.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),o={},K=null,ot={},l={},c=new WeakMap,u=[],d=null,h=!1,f=null,y=null,_=null,v=null,p=null,m=null,g=null,x=new ee(0,0,0),b=0,A=!1,C=null,N=null,U=null,P=null,F=null,tt.set(0,0,e.canvas.width,e.canvas.height),pt.set(0,0,e.canvas.width,e.canvas.height),n.reset(),i.reset(),a.reset()}}}function M3(e,t,n,i,a,r,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,T){return f?new OffscreenCanvas(L,T):iu("canvas")}function _(L,T,z){let O=1,S=X(L);if((S.width>z||S.height>z)&&(O=z/Math.max(S.width,S.height)),O<1){if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let w=Math.floor(O*S.width),I=Math.floor(O*S.height);d===void 0&&(d=y(w,I));let D=T?y(w,I):d;return D.width=w,D.height=I,D.getContext("2d").drawImage(L,0,0,w,I),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+w+"x"+I+")."),D}return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),L}return L}function v(L){return L.generateMipmaps}function p(L){e.generateMipmap(L)}function m(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function g(L,T,z,O,S=!1){if(L!==null){if(e[L]!==void 0)return e[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let w=T;if(T===e.RED&&(z===e.FLOAT&&(w=e.R32F),z===e.HALF_FLOAT&&(w=e.R16F),z===e.UNSIGNED_BYTE&&(w=e.R8)),T===e.RED_INTEGER&&(z===e.UNSIGNED_BYTE&&(w=e.R8UI),z===e.UNSIGNED_SHORT&&(w=e.R16UI),z===e.UNSIGNED_INT&&(w=e.R32UI),z===e.BYTE&&(w=e.R8I),z===e.SHORT&&(w=e.R16I),z===e.INT&&(w=e.R32I)),T===e.RG&&(z===e.FLOAT&&(w=e.RG32F),z===e.HALF_FLOAT&&(w=e.RG16F),z===e.UNSIGNED_BYTE&&(w=e.RG8)),T===e.RG_INTEGER&&(z===e.UNSIGNED_BYTE&&(w=e.RG8UI),z===e.UNSIGNED_SHORT&&(w=e.RG16UI),z===e.UNSIGNED_INT&&(w=e.RG32UI),z===e.BYTE&&(w=e.RG8I),z===e.SHORT&&(w=e.RG16I),z===e.INT&&(w=e.RG32I)),T===e.RGB_INTEGER&&(z===e.UNSIGNED_BYTE&&(w=e.RGB8UI),z===e.UNSIGNED_SHORT&&(w=e.RGB16UI),z===e.UNSIGNED_INT&&(w=e.RGB32UI),z===e.BYTE&&(w=e.RGB8I),z===e.SHORT&&(w=e.RGB16I),z===e.INT&&(w=e.RGB32I)),T===e.RGBA_INTEGER&&(z===e.UNSIGNED_BYTE&&(w=e.RGBA8UI),z===e.UNSIGNED_SHORT&&(w=e.RGBA16UI),z===e.UNSIGNED_INT&&(w=e.RGBA32UI),z===e.BYTE&&(w=e.RGBA8I),z===e.SHORT&&(w=e.RGBA16I),z===e.INT&&(w=e.RGBA32I)),T===e.RGB&&z===e.UNSIGNED_INT_5_9_9_9_REV&&(w=e.RGB9_E5),T===e.RGBA){let I=S?eu:fe.getTransfer(O);z===e.FLOAT&&(w=e.RGBA32F),z===e.HALF_FLOAT&&(w=e.RGBA16F),z===e.UNSIGNED_BYTE&&(w=I===be?e.SRGB8_ALPHA8:e.RGBA8),z===e.UNSIGNED_SHORT_4_4_4_4&&(w=e.RGBA4),z===e.UNSIGNED_SHORT_5_5_5_1&&(w=e.RGB5_A1)}return w!==e.R16F&&w!==e.R32F&&w!==e.RG16F&&w!==e.RG32F&&w!==e.RGBA16F&&w!==e.RGBA32F||t.get("EXT_color_buffer_float"),w}function x(L,T){let z;return L?T===null||T===js||T===Ll?z=e.DEPTH24_STENCIL8:T===va?z=e.DEPTH32F_STENCIL8:T===Rl&&(z=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===js||T===Ll?z=e.DEPTH_COMPONENT24:T===va?z=e.DEPTH_COMPONENT32F:T===Rl&&(z=e.DEPTH_COMPONENT16),z}function b(L,T){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==ha&&L.minFilter!==da?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function A(L){let T=L.target;T.removeEventListener("dispose",A),(function(z){let O=i.get(z);if(O.__webglInit===void 0)return;let S=z.source,w=h.get(S);if(w){let I=w[O.__cacheKey];I.usedTimes--,I.usedTimes===0&&N(z),Object.keys(w).length===0&&h.delete(S)}i.remove(z)})(T),T.isVideoTexture&&u.delete(T)}function C(L){let T=L.target;T.removeEventListener("dispose",C),(function(z){let O=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(O.__webglFramebuffer[w]))for(let I=0;I<O.__webglFramebuffer[w].length;I++)e.deleteFramebuffer(O.__webglFramebuffer[w][I]);else e.deleteFramebuffer(O.__webglFramebuffer[w]);O.__webglDepthbuffer&&e.deleteRenderbuffer(O.__webglDepthbuffer[w])}else{if(Array.isArray(O.__webglFramebuffer))for(let w=0;w<O.__webglFramebuffer.length;w++)e.deleteFramebuffer(O.__webglFramebuffer[w]);else e.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&e.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&e.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let w=0;w<O.__webglColorRenderbuffer.length;w++)O.__webglColorRenderbuffer[w]&&e.deleteRenderbuffer(O.__webglColorRenderbuffer[w]);O.__webglDepthRenderbuffer&&e.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let S=z.textures;for(let w=0,I=S.length;w<I;w++){let D=i.get(S[w]);D.__webglTexture&&(e.deleteTexture(D.__webglTexture),s.memory.textures--),i.remove(S[w])}i.remove(z)})(T)}function N(L){let T=i.get(L);e.deleteTexture(T.__webglTexture);let z=L.source;delete h.get(z)[T.__cacheKey],s.memory.textures--}let U=0;function P(L,T){let z=i.get(L);if(L.isVideoTexture&&(function(O){let S=s.render.frame;u.get(O)!==S&&(u.set(O,S),O.update())})(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&z.__version!==L.version){let O=L.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(O.complete!==!1)return void ot(z,L,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else L.isExternalTexture&&(z.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+T)}let F={[Kd]:e.REPEAT,[pl]:e.CLAMP_TO_EDGE,[Qd]:e.MIRRORED_REPEAT},G={[ha]:e.NEAREST,[ub]:e.NEAREST_MIPMAP_NEAREST,[Lu]:e.NEAREST_MIPMAP_LINEAR,[da]:e.LINEAR,[Jf]:e.LINEAR_MIPMAP_NEAREST,[Xs]:e.LINEAR_MIPMAP_LINEAR},Q={[yb]:e.NEVER,[Tb]:e.ALWAYS,[_b]:e.LESS,[Ev]:e.LEQUAL,[xb]:e.EQUAL,[bb]:e.GEQUAL,[Sb]:e.GREATER,[Mb]:e.NOTEQUAL};function V(L,T){if(T.type!==va||t.has("OES_texture_float_linear")!==!1||T.magFilter!==da&&T.magFilter!==Jf&&T.magFilter!==Lu&&T.magFilter!==Xs&&T.minFilter!==da&&T.minFilter!==Jf&&T.minFilter!==Lu&&T.minFilter!==Xs||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,F[T.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,F[T.wrapT]),L!==e.TEXTURE_3D&&L!==e.TEXTURE_2D_ARRAY||e.texParameteri(L,e.TEXTURE_WRAP_R,F[T.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,G[T.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,G[T.minFilter]),T.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,Q[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ha||T.minFilter!==Lu&&T.minFilter!==Xs||T.type===va&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function $(L,T){let z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",A));let O=T.source,S=h.get(O);S===void 0&&(S={},h.set(O,S));let w=(function(I){let D=[];return D.push(I.wrapS),D.push(I.wrapT),D.push(I.wrapR||0),D.push(I.magFilter),D.push(I.minFilter),D.push(I.anisotropy),D.push(I.internalFormat),D.push(I.format),D.push(I.type),D.push(I.generateMipmaps),D.push(I.premultiplyAlpha),D.push(I.flipY),D.push(I.unpackAlignment),D.push(I.colorSpace),D.join()})(T);if(w!==L.__cacheKey){S[w]===void 0&&(S[w]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,z=!0),S[w].usedTimes++;let I=S[L.__cacheKey];I!==void 0&&(S[L.__cacheKey].usedTimes--,I.usedTimes===0&&N(T)),L.__cacheKey=w,L.__webglTexture=S[w].texture}return z}function K(L,T,z){return Math.floor(Math.floor(L/z)/T)}function ot(L,T,z){let O=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(O=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(O=e.TEXTURE_3D);let S=$(L,T),w=T.source;n.bindTexture(O,L.__webglTexture,e.TEXTURE0+z);let I=i.get(w);if(w.version!==I.__version||S===!0){n.activeTexture(e.TEXTURE0+z);let D=fe.getPrimaries(fe.workingColorSpace),J=T.colorSpace===Ws?null:fe.getPrimaries(T.colorSpace),H=T.colorSpace===Ws||D===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let k=_(T.image,!1,a.maxTextureSize);k=It(T,k);let ht=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),at,Tt=g(T.internalFormat,ht,yt,T.colorSpace,T.isVideoTexture);V(O,T);let bt=T.mipmaps,Rt=T.isVideoTexture!==!0,Dt=I.__version===void 0||S===!0,oe=w.dataReady,Ht=b(T,k);if(T.isDepthTexture)Tt=x(T.format===Du,T.type),Dt&&(Rt?n.texStorage2D(e.TEXTURE_2D,1,Tt,k.width,k.height):n.texImage2D(e.TEXTURE_2D,0,Tt,k.width,k.height,0,ht,yt,null));else if(T.isDataTexture)if(bt.length>0){Rt&&Dt&&n.texStorage2D(e.TEXTURE_2D,Ht,Tt,bt[0].width,bt[0].height);for(let St=0,Ut=bt.length;St<Ut;St++)at=bt[St],Rt?oe&&n.texSubImage2D(e.TEXTURE_2D,St,0,0,at.width,at.height,ht,yt,at.data):n.texImage2D(e.TEXTURE_2D,St,Tt,at.width,at.height,0,ht,yt,at.data);T.generateMipmaps=!1}else Rt?(Dt&&n.texStorage2D(e.TEXTURE_2D,Ht,Tt,k.width,k.height),oe&&(function(St,Ut,Zt,Ye){let Et=St.updateRanges;if(Et.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Ut.width,Ut.height,Zt,Ye,Ut.data);else{Et.sort((B,Ct)=>B.start-Ct.start);let ue=0;for(let B=1;B<Et.length;B++){let Ct=Et[ue],un=Et[B],ye=Ct.start+Ct.count,_a=K(un.start,Ut.width,4),Wi=K(Ct.start,Ut.width,4);un.start<=ye+1&&_a===Wi&&K(un.start+un.count-1,Ut.width,4)===_a?Ct.count=Math.max(Ct.count,un.start+un.count-Ct.start):(++ue,Et[ue]=un)}Et.length=ue+1;let ie=e.getParameter(e.UNPACK_ROW_LENGTH),Cn=e.getParameter(e.UNPACK_SKIP_PIXELS),Ui=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,Ut.width);for(let B=0,Ct=Et.length;B<Ct;B++){let un=Et[B],ye=Math.floor(un.start/4),_a=Math.ceil(un.count/4),Wi=ye%Ut.width,ar=Math.floor(ye/Ut.width),ts=_a;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Wi),e.pixelStorei(e.UNPACK_SKIP_ROWS,ar),n.texSubImage2D(e.TEXTURE_2D,0,Wi,ar,ts,1,Zt,Ye,Ut.data)}St.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ie),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Cn),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ui)}})(T,k,ht,yt)):n.texImage2D(e.TEXTURE_2D,0,Tt,k.width,k.height,0,ht,yt,k.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Rt&&Dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ht,Tt,bt[0].width,bt[0].height,k.depth);for(let St=0,Ut=bt.length;St<Ut;St++)if(at=bt[St],T.format!==ji)if(ht!==null)if(Rt){if(oe)if(T.layerUpdates.size>0){let Zt=Dv(at.width,at.height,T.format,T.type);for(let Ye of T.layerUpdates){let Et=at.data.subarray(Ye*Zt/at.data.BYTES_PER_ELEMENT,(Ye+1)*Zt/at.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,Ye,at.width,at.height,1,ht,Et)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,0,at.width,at.height,k.depth,ht,at.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,St,Tt,at.width,at.height,k.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?oe&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,0,at.width,at.height,k.depth,ht,yt,at.data):n.texImage3D(e.TEXTURE_2D_ARRAY,St,Tt,at.width,at.height,k.depth,0,ht,yt,at.data)}else{Rt&&Dt&&n.texStorage2D(e.TEXTURE_2D,Ht,Tt,bt[0].width,bt[0].height);for(let St=0,Ut=bt.length;St<Ut;St++)at=bt[St],T.format!==ji?ht!==null?Rt?oe&&n.compressedTexSubImage2D(e.TEXTURE_2D,St,0,0,at.width,at.height,ht,at.data):n.compressedTexImage2D(e.TEXTURE_2D,St,Tt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?oe&&n.texSubImage2D(e.TEXTURE_2D,St,0,0,at.width,at.height,ht,yt,at.data):n.texImage2D(e.TEXTURE_2D,St,Tt,at.width,at.height,0,ht,yt,at.data)}else if(T.isDataArrayTexture)if(Rt){if(Dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ht,Tt,k.width,k.height,k.depth),oe)if(T.layerUpdates.size>0){let St=Dv(k.width,k.height,T.format,T.type);for(let Ut of T.layerUpdates){let Zt=k.data.subarray(Ut*St/k.data.BYTES_PER_ELEMENT,(Ut+1)*St/k.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ut,k.width,k.height,1,ht,yt,Zt)}T.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ht,yt,k.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Tt,k.width,k.height,k.depth,0,ht,yt,k.data);else if(T.isData3DTexture)Rt?(Dt&&n.texStorage3D(e.TEXTURE_3D,Ht,Tt,k.width,k.height,k.depth),oe&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ht,yt,k.data)):n.texImage3D(e.TEXTURE_3D,0,Tt,k.width,k.height,k.depth,0,ht,yt,k.data);else if(T.isFramebufferTexture){if(Dt)if(Rt)n.texStorage2D(e.TEXTURE_2D,Ht,Tt,k.width,k.height);else{let St=k.width,Ut=k.height;for(let Zt=0;Zt<Ht;Zt++)n.texImage2D(e.TEXTURE_2D,Zt,Tt,St,Ut,0,ht,yt,null),St>>=1,Ut>>=1}}else if(bt.length>0){if(Rt&&Dt){let St=X(bt[0]);n.texStorage2D(e.TEXTURE_2D,Ht,Tt,St.width,St.height)}for(let St=0,Ut=bt.length;St<Ut;St++)at=bt[St],Rt?oe&&n.texSubImage2D(e.TEXTURE_2D,St,0,0,ht,yt,at):n.texImage2D(e.TEXTURE_2D,St,Tt,ht,yt,at);T.generateMipmaps=!1}else if(Rt){if(Dt){let St=X(k);n.texStorage2D(e.TEXTURE_2D,Ht,Tt,St.width,St.height)}oe&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ht,yt,k)}else n.texImage2D(e.TEXTURE_2D,0,Tt,ht,yt,k);v(T)&&p(O),I.__version=w.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Z(L,T,z,O,S,w){let I=r.convert(z.format,z.colorSpace),D=r.convert(z.type),J=g(z.internalFormat,I,D,z.colorSpace),H=i.get(T),k=i.get(z);if(k.__renderTarget=T,!H.__hasExternalTextures){let ht=Math.max(1,T.width>>w),yt=Math.max(1,T.height>>w);S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY?n.texImage3D(S,w,J,ht,yt,T.depth,0,I,D,null):n.texImage2D(S,w,J,ht,yt,0,I,D,null)}n.bindFramebuffer(e.FRAMEBUFFER,L),rt(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,O,S,k.__webglTexture,0,Mt(T)):(S===e.TEXTURE_2D||S>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,O,S,k.__webglTexture,w),n.bindFramebuffer(e.FRAMEBUFFER,null)}function gt(L,T,z){if(e.bindRenderbuffer(e.RENDERBUFFER,L),T.depthBuffer){let O=T.depthTexture,S=O&&O.isDepthTexture?O.type:null,w=x(T.stencilBuffer,S),I=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,D=Mt(T);rt(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,D,w,T.width,T.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,D,w,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,w,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,I,e.RENDERBUFFER,L)}else{let O=T.textures;for(let S=0;S<O.length;S++){let w=O[S],I=r.convert(w.format,w.colorSpace),D=r.convert(w.type),J=g(w.internalFormat,I,D,w.colorSpace),H=Mt(T);z&&rt(T)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,H,J,T.width,T.height):rt(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,H,J,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,J,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function tt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,L),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(T.depthTexture);z.__renderTarget=T,z.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),P(T.depthTexture,0);let O=z.__webglTexture,S=Mt(T);if(T.depthTexture.format===Uu)rt(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,O,0,S):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,O,0);else{if(T.depthTexture.format!==Du)throw new Error("Unknown depthTexture format");rt(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,O,0,S):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,O,0)}}function pt(L){let T=i.get(L),z=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let O=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),O){let S=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,O.removeEventListener("dispose",S)};O.addEventListener("dispose",S),T.__depthDisposeCallback=S}T.__boundDepthTexture=O}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let O=L.texture.mipmaps;O&&O.length>0?tt(T.__webglFramebuffer[0],L):tt(T.__webglFramebuffer,L)}else if(z){T.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[O]),T.__webglDepthbuffer[O]===void 0)T.__webglDepthbuffer[O]=e.createRenderbuffer(),gt(T.__webglDepthbuffer[O],L,!1);else{let S=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,w=T.__webglDepthbuffer[O];e.bindRenderbuffer(e.RENDERBUFFER,w),e.framebufferRenderbuffer(e.FRAMEBUFFER,S,e.RENDERBUFFER,w)}}else{let O=L.texture.mipmaps;if(O&&O.length>0?n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),gt(T.__webglDepthbuffer,L,!1);else{let S=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,w=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,w),e.framebufferRenderbuffer(e.FRAMEBUFFER,S,e.RENDERBUFFER,w)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[],ft=[];function Mt(L){return Math.min(a.maxSamples,L.samples)}function rt(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function It(L,T){let z=L.colorSpace,O=L.format,S=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||z!==Ds&&z!==Ws&&(fe.getTransfer(z)===be?O===ji&&S===ga||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function X(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=function(){let L=U;return L>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+a.maxTextures),U+=1,L},this.resetTextureUnits=function(){U=0},this.setTexture2D=P,this.setTexture2DArray=function(L,T){let z=i.get(L);L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version?ot(z,L,T):n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+T)},this.setTexture3D=function(L,T){let z=i.get(L);L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version?ot(z,L,T):n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+T)},this.setTextureCube=function(L,T){let z=i.get(L);L.version>0&&z.__version!==L.version?(function(O,S,w){if(S.image.length!==6)return;let I=$(O,S),D=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+w);let J=i.get(D);if(D.version!==J.__version||I===!0){n.activeTexture(e.TEXTURE0+w);let H=fe.getPrimaries(fe.workingColorSpace),k=S.colorSpace===Ws?null:fe.getPrimaries(S.colorSpace),ht=S.colorSpace===Ws||H===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let yt=S.isCompressedTexture||S.image[0].isCompressedTexture,at=S.image[0]&&S.image[0].isDataTexture,Tt=[];for(let Et=0;Et<6;Et++)Tt[Et]=yt||at?at?S.image[Et].image:S.image[Et]:_(S.image[Et],!0,a.maxCubemapSize),Tt[Et]=It(S,Tt[Et]);let bt=Tt[0],Rt=r.convert(S.format,S.colorSpace),Dt=r.convert(S.type),oe=g(S.internalFormat,Rt,Dt,S.colorSpace),Ht=S.isVideoTexture!==!0,St=J.__version===void 0||I===!0,Ut=D.dataReady,Zt,Ye=b(S,bt);if(V(e.TEXTURE_CUBE_MAP,S),yt){Ht&&St&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,oe,bt.width,bt.height);for(let Et=0;Et<6;Et++){Zt=Tt[Et].mipmaps;for(let ue=0;ue<Zt.length;ue++){let ie=Zt[ue];S.format!==ji?Rt!==null?Ht?Ut&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue,0,0,ie.width,ie.height,Rt,ie.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue,oe,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?Ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue,0,0,ie.width,ie.height,Rt,Dt,ie.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue,oe,ie.width,ie.height,0,Rt,Dt,ie.data)}}}else{if(Zt=S.mipmaps,Ht&&St){Zt.length>0&&Ye++;let Et=X(Tt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,oe,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(at){Ht?Ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Tt[Et].width,Tt[Et].height,Rt,Dt,Tt[Et].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,oe,Tt[Et].width,Tt[Et].height,0,Rt,Dt,Tt[Et].data);for(let ue=0;ue<Zt.length;ue++){let ie=Zt[ue].image[Et].image;Ht?Ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue+1,0,0,ie.width,ie.height,Rt,Dt,ie.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue+1,oe,ie.width,ie.height,0,Rt,Dt,ie.data)}}else{Ht?Ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Rt,Dt,Tt[Et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,oe,Rt,Dt,Tt[Et]);for(let ue=0;ue<Zt.length;ue++){let ie=Zt[ue];Ht?Ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue+1,0,0,Rt,Dt,ie.image[Et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue+1,oe,Rt,Dt,ie.image[Et])}}}v(S)&&p(e.TEXTURE_CUBE_MAP),J.__version=D.version,S.onUpdate&&S.onUpdate(S)}O.__version=S.version})(z,L,T):n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+T)},this.rebindTextures=function(L,T,z){let O=i.get(L);T!==void 0&&Z(O.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),z!==void 0&&pt(L)},this.setupRenderTarget=function(L){let T=L.texture,z=i.get(L),O=i.get(T);L.addEventListener("dispose",C);let S=L.textures,w=L.isWebGLCubeRenderTarget===!0,I=S.length>1;if(I||(O.__webglTexture===void 0&&(O.__webglTexture=e.createTexture()),O.__version=T.version,s.memory.textures++),w){z.__webglFramebuffer=[];for(let D=0;D<6;D++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[D]=[];for(let J=0;J<T.mipmaps.length;J++)z.__webglFramebuffer[D][J]=e.createFramebuffer()}else z.__webglFramebuffer[D]=e.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let D=0;D<T.mipmaps.length;D++)z.__webglFramebuffer[D]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(I)for(let D=0,J=S.length;D<J;D++){let H=i.get(S[D]);H.__webglTexture===void 0&&(H.__webglTexture=e.createTexture(),s.memory.textures++)}if(L.samples>0&&rt(L)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let D=0;D<S.length;D++){let J=S[D];z.__webglColorRenderbuffer[D]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[D]);let H=r.convert(J.format,J.colorSpace),k=r.convert(J.type),ht=g(J.internalFormat,H,k,J.colorSpace,L.isXRRenderTarget===!0),yt=Mt(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,yt,ht,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+D,e.RENDERBUFFER,z.__webglColorRenderbuffer[D])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(z.__webglDepthRenderbuffer=e.createRenderbuffer(),gt(z.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(w){n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture),V(e.TEXTURE_CUBE_MAP,T);for(let D=0;D<6;D++)if(T.mipmaps&&T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Z(z.__webglFramebuffer[D][J],L,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,J);else Z(z.__webglFramebuffer[D],L,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);v(T)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(I){for(let D=0,J=S.length;D<J;D++){let H=S[D],k=i.get(H),ht=e.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ht=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ht,k.__webglTexture),V(ht,H),Z(z.__webglFramebuffer,L,H,e.COLOR_ATTACHMENT0+D,ht,0),v(H)&&p(ht)}n.unbindTexture()}else{let D=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(D=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(D,O.__webglTexture),V(D,T),T.mipmaps&&T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Z(z.__webglFramebuffer[J],L,T,e.COLOR_ATTACHMENT0,D,J);else Z(z.__webglFramebuffer,L,T,e.COLOR_ATTACHMENT0,D,0);v(T)&&p(D),n.unbindTexture()}L.depthBuffer&&pt(L)},this.updateRenderTargetMipmap=function(L){let T=L.textures;for(let z=0,O=T.length;z<O;z++){let S=T[z];if(v(S)){let w=m(L),I=i.get(S).__webglTexture;n.bindTexture(w,I),p(w),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(L){if(L.samples>0){if(rt(L)===!1){let T=L.textures,z=L.width,O=L.height,S=e.COLOR_BUFFER_BIT,w=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,I=i.get(L),D=T.length>1;if(D)for(let H=0;H<T.length;H++)n.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,I.__webglMultisampledFramebuffer);let J=L.texture.mipmaps;J&&J.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,I.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,I.__webglFramebuffer);for(let H=0;H<T.length;H++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(S|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(S|=e.STENCIL_BUFFER_BIT)),D){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,I.__webglColorRenderbuffer[H]);let k=i.get(T[H]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,k,0)}e.blitFramebuffer(0,0,z,O,0,0,z,O,S,e.NEAREST),l===!0&&(et.length=0,ft.length=0,et.push(e.COLOR_ATTACHMENT0+H),L.depthBuffer&&L.resolveDepthBuffer===!1&&(et.push(w),ft.push(w),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ft)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),D)for(let H=0;H<T.length;H++){n.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,I.__webglColorRenderbuffer[H]);let k=i.get(T[H]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.TEXTURE_2D,k,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,I.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=rt}function b3(e,t){return{convert:function(n,i=Ws){let a,r=fe.getTransfer(i);if(n===ga)return e.UNSIGNED_BYTE;if(n===Kf)return e.UNSIGNED_SHORT_4_4_4_4;if(n===Qf)return e.UNSIGNED_SHORT_5_5_5_1;if(n===J0)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===q0)return e.BYTE;if(n===Y0)return e.SHORT;if(n===Rl)return e.UNSIGNED_SHORT;if(n===Zf)return e.INT;if(n===js)return e.UNSIGNED_INT;if(n===va)return e.FLOAT;if(n===Cl)return e.HALF_FLOAT;if(n===hb)return e.ALPHA;if(n===db)return e.RGB;if(n===ji)return e.RGBA;if(n===Uu)return e.DEPTH_COMPONENT;if(n===Du)return e.DEPTH_STENCIL;if(n===Z0)return e.RED;if(n===$f)return e.RED_INTEGER;if(n===fb)return e.RG;if(n===K0)return e.RG_INTEGER;if(n===Q0)return e.RGBA_INTEGER;if(n===tp||n===ep||n===np||n===ip)if(r===be){if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===tp)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ep)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===np)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ip)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=t.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===tp)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ep)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===np)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ip)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===$0||n===tv||n===ev||n===nv){if(a=t.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===$0)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tv)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ev)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nv)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===iv||n===av||n===rv){if(a=t.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===iv||n===av)return r===be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===rv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===sv||n===ov||n===lv||n===cv||n===uv||n===hv||n===dv||n===fv||n===pv||n===mv||n===gv||n===vv||n===yv||n===_v){if(a=t.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===sv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ov)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yv)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_v)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===ap||n===xv||n===Sv){if(a=t.get("EXT_texture_compression_bptc"),a===null)return null;if(n===ap)return r===be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xv)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sv)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===pb||n===Mv||n===bv||n===Tv){if(a=t.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===ap)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Mv)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bv)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tv)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===Ll?e.UNSIGNED_INT_24_8:e[n]!==void 0?e[n]:null}}}var cp=class extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}},jv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new cp(t.texture);t.depthNear===n.depthNear&&t.depthFar===n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Qn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new gn(new pa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wv=class extends $a{constructor(t,n){super();let i=this,a=null,r=1,s=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,y=null,_=new jv,v={},p=n.getContextAttributes(),m=null,g=null,x=[],b=[],A=new lt,C=null,N=new Mn;N.viewport=new ve;let U=new Mn;U.viewport=new ve;let P=[N,U],F=new Pf,G=null,Q=null;function V(et){let ft=b.indexOf(et.inputSource);if(ft===-1)return;let Mt=x[ft];Mt!==void 0&&(Mt.update(et.inputSource,et.frame,c||s),Mt.dispatchEvent({type:et.type,data:et.inputSource}))}function $(){a.removeEventListener("select",V),a.removeEventListener("selectstart",V),a.removeEventListener("selectend",V),a.removeEventListener("squeeze",V),a.removeEventListener("squeezestart",V),a.removeEventListener("squeezeend",V),a.removeEventListener("end",$),a.removeEventListener("inputsourceschange",K);for(let et=0;et<x.length;et++){let ft=b[et];ft!==null&&(b[et]=null,x[et].disconnect(ft))}G=null,Q=null,_.reset();for(let et in v)delete v[et];t.setRenderTarget(m),f=null,h=null,d=null,a=null,g=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}function K(et){for(let ft=0;ft<et.removed.length;ft++){let Mt=et.removed[ft],rt=b.indexOf(Mt);rt>=0&&(b[rt]=null,x[rt].disconnect(Mt))}for(let ft=0;ft<et.added.length;ft++){let Mt=et.added[ft],rt=b.indexOf(Mt);if(rt===-1){for(let X=0;X<x.length;X++){if(X>=b.length){b.push(Mt),rt=X;break}if(b[X]===null){b[X]=Mt,rt=X;break}}if(rt===-1)break}let It=x[rt];It&&It.connect(Mt)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ft=x[et];return ft===void 0&&(ft=new vl,x[et]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(et){let ft=x[et];return ft===void 0&&(ft=new vl,x[et]=ft),ft.getGripSpace()},this.getHand=function(et){let ft=x[et];return ft===void 0&&(ft=new vl,x[et]=ft),ft.getHandSpace()},this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return a},this.setSession=async function(et){if(a=et,a!==null){if(m=t.getRenderTarget(),a.addEventListener("select",V),a.addEventListener("selectstart",V),a.addEventListener("selectend",V),a.addEventListener("squeeze",V),a.addEventListener("squeezestart",V),a.addEventListener("squeezeend",V),a.addEventListener("end",$),a.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await n.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&(d=new XRWebGLBinding(a,n)),d!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Mt=null,rt=null;p.depth&&(rt=p.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ft=p.stencil?Du:Uu,Mt=p.stencil?Ll:js);let It={colorFormat:n.RGBA8,depthFormat:rt,scaleFactor:r};h=d.createProjectionLayer(It),a.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),g=new fa(h.textureWidth,h.textureHeight,{format:ji,type:ga,depthTexture:new du(h.textureWidth,h.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ft={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(a,n,ft),a.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new fa(f.framebufferWidth,f.framebufferHeight,{format:ji,type:ga,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),pt.setContext(a),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};let ot=new R,Z=new R;function gt(et,ft){ft===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ft.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(a===null)return;let ft=et.near,Mt=et.far;_.texture!==null&&(_.depthNear>0&&(ft=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),F.near=U.near=N.near=ft,F.far=U.far=N.far=Mt,G===F.near&&Q===F.far||(a.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,Q=F.far),F.layers.mask=6|et.layers.mask,N.layers.mask=3&F.layers.mask,U.layers.mask=5&F.layers.mask;let rt=et.parent,It=F.cameras;gt(F,rt);for(let X=0;X<It.length;X++)gt(It[X],rt);It.length===2?(function(X,L,T){ot.setFromMatrixPosition(L.matrixWorld),Z.setFromMatrixPosition(T.matrixWorld);let z=ot.distanceTo(Z),O=L.projectionMatrix.elements,S=T.projectionMatrix.elements,w=O[14]/(O[10]-1),I=O[14]/(O[10]+1),D=(O[9]+1)/O[5],J=(O[9]-1)/O[5],H=(O[8]-1)/O[0],k=(S[8]+1)/S[0],ht=w*H,yt=w*k,at=z/(-H+k),Tt=at*-H;if(L.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Tt),X.translateZ(at),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),O[10]===-1)X.projectionMatrix.copy(L.projectionMatrix),X.projectionMatrixInverse.copy(L.projectionMatrixInverse);else{let bt=w+at,Rt=I+at,Dt=ht-Tt,oe=yt+(z-Tt),Ht=D*I/Rt*bt,St=J*I/Rt*bt;X.projectionMatrix.makePerspective(Dt,oe,Ht,St,bt,Rt),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}})(F,N,U):F.projectionMatrix.copy(N.projectionMatrix),(function(X,L,T){T===null?X.matrix.copy(L.matrixWorld):(X.matrix.copy(T.matrixWorld),X.matrix.invert(),X.matrix.multiply(L.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(L.projectionMatrix),X.projectionMatrixInverse.copy(L.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=2*ef*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)})(et,F,rt)},this.getCamera=function(){return F},this.getFoveation=function(){if(h!==null||f!==null)return l},this.setFoveation=function(et){l=et,h!==null&&(h.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(F)},this.getCameraTexture=function(et){return v[et]};let tt=null,pt=new iT;pt.setAnimationLoop(function(et,ft){if(u=ft.getViewerPose(c||s),y=ft,u!==null){let Mt=u.views;f!==null&&(t.setRenderTargetFramebuffer(g,f.framebuffer),t.setRenderTarget(g));let rt=!1;Mt.length!==F.cameras.length&&(F.cameras.length=0,rt=!0);for(let X=0;X<Mt.length;X++){let L=Mt[X],T=null;if(f!==null)T=f.getViewport(L);else{let O=d.getViewSubImage(h,L);T=O.viewport,X===0&&(t.setRenderTargetTextures(g,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(g))}let z=P[X];z===void 0&&(z=new Mn,z.layers.enable(X),z.viewport=new ve,P[X]=z),z.matrix.fromArray(L.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(L.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(T.x,T.y,T.width,T.height),X===0&&(F.matrix.copy(z.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),rt===!0&&F.cameras.push(z)}let It=a.enabledFeatures;if(It&&It.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&d){let X=d.getDepthInformation(Mt[0]);X&&X.isValid&&X.texture&&_.init(X,a.renderState)}if(It&&It.includes("camera-access")&&(t.state.unbindTexture(),d))for(let X=0;X<Mt.length;X++){let L=Mt[X].camera;if(L){let T=v[L];T||(T=new cp,v[L]=T);let z=d.getCameraImage(L);T.sourceTexture=z}}}for(let Mt=0;Mt<x.length;Mt++){let rt=b[Mt],It=x[Mt];rt!==null&&It!==void 0&&It.update(rt,ft,c||s)}tt&&tt(et,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),y=null}),this.setAnimationLoop=function(et){tt=et},this.dispose=function(){}}},Js=new ki,T3=new Jt;function E3(e,t){function n(a,r){a.matrixAutoUpdate===!0&&a.updateMatrix(),r.value.copy(a.matrix)}function i(a,r){a.opacity.value=r.opacity,r.color&&a.diffuse.value.copy(r.color),r.emissive&&a.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(a.map.value=r.map,n(r.map,a.mapTransform)),r.alphaMap&&(a.alphaMap.value=r.alphaMap,n(r.alphaMap,a.alphaMapTransform)),r.bumpMap&&(a.bumpMap.value=r.bumpMap,n(r.bumpMap,a.bumpMapTransform),a.bumpScale.value=r.bumpScale,r.side===Pn&&(a.bumpScale.value*=-1)),r.normalMap&&(a.normalMap.value=r.normalMap,n(r.normalMap,a.normalMapTransform),a.normalScale.value.copy(r.normalScale),r.side===Pn&&a.normalScale.value.negate()),r.displacementMap&&(a.displacementMap.value=r.displacementMap,n(r.displacementMap,a.displacementMapTransform),a.displacementScale.value=r.displacementScale,a.displacementBias.value=r.displacementBias),r.emissiveMap&&(a.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,a.emissiveMapTransform)),r.specularMap&&(a.specularMap.value=r.specularMap,n(r.specularMap,a.specularMapTransform)),r.alphaTest>0&&(a.alphaTest.value=r.alphaTest);let s=t.get(r),o=s.envMap,l=s.envMapRotation;o&&(a.envMap.value=o,Js.copy(l),Js.x*=-1,Js.y*=-1,Js.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),a.envMapRotation.value.setFromMatrix4(T3.makeRotationFromEuler(Js)),a.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,a.reflectivity.value=r.reflectivity,a.ior.value=r.ior,a.refractionRatio.value=r.refractionRatio),r.lightMap&&(a.lightMap.value=r.lightMap,a.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,a.lightMapTransform)),r.aoMap&&(a.aoMap.value=r.aoMap,a.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,a.aoMapTransform))}return{refreshFogUniforms:function(a,r){r.color.getRGB(a.fogColor.value,Cv(e)),r.isFog?(a.fogNear.value=r.near,a.fogFar.value=r.far):r.isFogExp2&&(a.fogDensity.value=r.density)},refreshMaterialUniforms:function(a,r,s,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(a,r):r.isMeshToonMaterial?(i(a,r),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(a,r)):r.isMeshPhongMaterial?(i(a,r),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(a,r)):r.isMeshStandardMaterial?(i(a,r),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(a,r),r.isMeshPhysicalMaterial&&(function(c,u,d){c.ior.value=u.ior,u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Pn&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,c.specularIntensityMapTransform))})(a,r,l)):r.isMeshMatcapMaterial?(i(a,r),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(a,r)):r.isMeshDepthMaterial?i(a,r):r.isMeshDistanceMaterial?(i(a,r),(function(c,u){let d=t.get(u).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(a,r)):r.isMeshNormalMaterial?i(a,r):r.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,n(u.map,c.mapTransform))})(a,r),r.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(a,r)):r.isPointsMaterial?(function(c,u,d,h){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*d,c.scale.value=.5*h,u.map&&(c.map.value=u.map,n(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,n(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(a,r,s,o):r.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,n(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,n(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(a,r):r.isShadowMaterial?(a.color.value.copy(r.color),a.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function A3(e,t,n,i){let a={},r={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,h,f,y){let _=d.value,v=h+"_"+f;if(y[v]===void 0)return y[v]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let p=y[v];if(typeof _=="number"||typeof _=="boolean"){if(p!==_)return y[v]=_,!0}else if(p.equals(_)===!1)return p.copy(_),!0}return!1}function c(d){let h={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(h.boundary=4,h.storage=4):d.isVector2?(h.boundary=8,h.storage=8):d.isVector3||d.isColor?(h.boundary=16,h.storage=12):d.isVector4?(h.boundary=16,h.storage=16):d.isMatrix3?(h.boundary=48,h.storage=48):d.isMatrix4?(h.boundary=64,h.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),h}function u(d){let h=d.target;h.removeEventListener("dispose",u);let f=s.indexOf(h.__bindingPointIndex);s.splice(f,1),e.deleteBuffer(a[h.id]),delete a[h.id],delete r[h.id]}return{bind:function(d,h){let f=h.program;i.uniformBlockBinding(d,f)},update:function(d,h){let f=a[d.id];f===void 0&&((function(v){let p=v.uniforms,m=0,g=16;for(let b=0,A=p.length;b<A;b++){let C=Array.isArray(p[b])?p[b]:[p[b]];for(let N=0,U=C.length;N<U;N++){let P=C[N],F=Array.isArray(P.value)?P.value:[P.value];for(let G=0,Q=F.length;G<Q;G++){let V=c(F[G]),$=m%g,K=$%V.boundary,ot=$+K;m+=K,ot!==0&&g-ot<V.storage&&(m+=g-ot),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=m,m+=V.storage}}}let x=m%g;x>0&&(m+=g-x),v.__size=m,v.__cache={}})(d),f=(function(v){let p=(function(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=p;let m=e.createBuffer(),g=v.__size,x=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,m),e.bufferData(e.UNIFORM_BUFFER,g,x),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,p,m),m})(d),a[d.id]=f,d.addEventListener("dispose",u));let y=h.program;i.updateUBOMapping(d,y);let _=t.render.frame;r[d.id]!==_&&((function(v){let p=a[v.id],m=v.uniforms,g=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,p);for(let x=0,b=m.length;x<b;x++){let A=Array.isArray(m[x])?m[x]:[m[x]];for(let C=0,N=A.length;C<N;C++){let U=A[C];if(l(U,x,C,g)===!0){let P=U.__offset,F=Array.isArray(U.value)?U.value:[U.value],G=0;for(let Q=0;Q<F.length;Q++){let V=F[Q],$=c(V);typeof V=="number"||typeof V=="boolean"?(U.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,P+G,U.__data)):V.isMatrix3?(U.__data[0]=V.elements[0],U.__data[1]=V.elements[1],U.__data[2]=V.elements[2],U.__data[3]=0,U.__data[4]=V.elements[3],U.__data[5]=V.elements[4],U.__data[6]=V.elements[5],U.__data[7]=0,U.__data[8]=V.elements[6],U.__data[9]=V.elements[7],U.__data[10]=V.elements[8],U.__data[11]=0):(V.toArray(U.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,P,U.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)})(d),r[d.id]=_)},dispose:function(){for(let d in a)e.deleteBuffer(a[d]);s=[],a={},r={}}}}var up=class{constructor(t={}){let{canvas:n=Eb(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=t,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;let y=new Uint32Array(4),_=new Int32Array(4),v=null,p=null,m=[],g=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=an;let A=0,C=0,N=null,U=-1,P=null,F=new ve,G=new ve,Q=null,V=new ee(0),$=0,K=n.width,ot=n.height,Z=1,gt=null,tt=null,pt=new ve(0,0,K,ot),et=new ve(0,0,K,ot),ft=!1,Mt=new Yr,rt=!1,It=!1,X=new Jt,L=new R,T=new ve,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function S(){return N===null?Z:1}let w,I,D,J,H,k,ht,yt,at,Tt,bt,Rt,Dt,oe,Ht,St,Ut,Zt,Ye,Et,ue,ie,Cn,Ui,B=i;function Ct(E,j){return n.getContext(E,j)}try{let E={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"179"}`),n.addEventListener("webglcontextlost",_a,!1),n.addEventListener("webglcontextrestored",Wi,!1),n.addEventListener("webglcontextcreationerror",ar,!1),B===null){let j="webgl2";if(B=Ct(j,E),B===null)throw Ct(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function un(){w=new lw(B),w.init(),ie=new b3(B,w),I=new iw(B,w,t,ie),D=new S3(B,w),I.reversedDepthBuffer&&h&&D.buffers.depth.setReversed(!0),J=new hw(B),H=new h3,k=new M3(B,w,D,H,I,ie,J),ht=new rw(x),yt=new ow(x),at=new Q2(B),Cn=new ew(B,at),Tt=new cw(B,at,J,Cn),bt=new fw(B,Tt,at,J),Ye=new dw(B,I,k),St=new aw(H),Rt=new u3(x,ht,yt,w,I,Cn,St),Dt=new E3(x,H),oe=new f3,Ht=new y3(w),Zt=new tw(x,ht,yt,D,bt,f,l),Ut=new _3(x,bt,I),Ui=new A3(B,J,I,D),Et=new nw(B,w,J),ue=new uw(B,w,J),J.programs=Rt.programs,x.capabilities=I,x.extensions=w,x.properties=H,x.renderLists=oe,x.shadowMap=Ut,x.state=D,x.info=J}un();let ye=new Wv(x,B);function _a(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Wi(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=J.autoReset,j=Ut.enabled,Y=Ut.autoUpdate,it=Ut.needsUpdate,W=Ut.type;un(),J.autoReset=E,Ut.enabled=j,Ut.autoUpdate=Y,Ut.needsUpdate=it,Ut.type=W}function ar(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ts(E){let j=E.target;j.removeEventListener("dispose",ts),(function(Y){(function(it){let W=H.get(it).programs;W!==void 0&&(W.forEach(function(ct){Rt.releaseProgram(ct)}),it.isShaderMaterial&&Rt.releaseShaderCache(it))})(Y),H.remove(Y)})(j)}function Ol(E,j,Y){E.transparent===!0&&E.side===$n&&E.forceSinglePass===!1?(E.side=Pn,E.needsUpdate=!0,Qs(E,j,Y),E.side=El,E.needsUpdate=!0,Qs(E,j,Y),E.side=$n):Qs(E,j,Y)}this.xr=ye,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=w.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=w.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(E){E!==void 0&&(Z=E,this.setSize(K,ot,!1))},this.getSize=function(E){return E.set(K,ot)},this.setSize=function(E,j,Y=!0){ye.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(K=E,ot=j,n.width=Math.floor(E*Z),n.height=Math.floor(j*Z),Y===!0&&(n.style.width=E+"px",n.style.height=j+"px"),this.setViewport(0,0,E,j))},this.getDrawingBufferSize=function(E){return E.set(K*Z,ot*Z).floor()},this.setDrawingBufferSize=function(E,j,Y){K=E,ot=j,Z=Y,n.width=Math.floor(E*Y),n.height=Math.floor(j*Y),this.setViewport(0,0,E,j)},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(pt)},this.setViewport=function(E,j,Y,it){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,j,Y,it),D.viewport(F.copy(pt).multiplyScalar(Z).round())},this.getScissor=function(E){return E.copy(et)},this.setScissor=function(E,j,Y,it){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,j,Y,it),D.scissor(G.copy(et).multiplyScalar(Z).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){D.setScissorTest(ft=E)},this.setOpaqueSort=function(E){gt=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(E=!0,j=!0,Y=!0){let it=0;if(E){let W=!1;if(N!==null){let ct=N.texture.format;W=ct===Q0||ct===K0||ct===$f}if(W){let ct=N.texture.type,vt=ct===ga||ct===js||ct===Rl||ct===Ll||ct===Kf||ct===Qf,At=Zt.getClearColor(),Lt=Zt.getClearAlpha(),Bt=At.r,wt=At.g,Pt=At.b;vt?(y[0]=Bt,y[1]=wt,y[2]=Pt,y[3]=Lt,B.clearBufferuiv(B.COLOR,0,y)):(_[0]=Bt,_[1]=wt,_[2]=Pt,_[3]=Lt,B.clearBufferiv(B.COLOR,0,_))}else it|=B.COLOR_BUFFER_BIT}j&&(it|=B.DEPTH_BUFFER_BIT),Y&&(it|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",_a,!1),n.removeEventListener("webglcontextrestored",Wi,!1),n.removeEventListener("webglcontextcreationerror",ar,!1),Zt.dispose(),oe.dispose(),Ht.dispose(),H.dispose(),ht.dispose(),yt.dispose(),bt.dispose(),Cn.dispose(),Ui.dispose(),Rt.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",fp),ye.removeEventListener("sessionend",es),Ce.stop()},this.renderBufferDirect=function(E,j,Y,it,W,ct){j===null&&(j=z);let vt=W.isMesh&&W.matrixWorld.determinant()<0,At=(function(re,Ue,Ke,kt,Ft){Ue.isScene!==!0&&(Ue=z),k.resetTextureUnits();let zn=Ue.fog,Ge=kt.isMeshStandardMaterial?Ue.environment:null,xa=N===null?x.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ds,ti=(kt.isMeshStandardMaterial?yt:ht).get(kt.envMap||Ge),Ln=kt.vertexColors===!0&&!!Ke.attributes.color&&Ke.attributes.color.itemSize===4,qi=!!Ke.attributes.tangent&&(!!kt.normalMap||kt.anisotropy>0),yi=!!Ke.morphAttributes.position,$s=!!Ke.morphAttributes.normal,Sa=!!Ke.morphAttributes.color,zu=ir;kt.toneMapped&&(N!==null&&N.isXRRenderTarget!==!0||(zu=x.toneMapping));let Yi=Ke.morphAttributes.position||Ke.morphAttributes.normal||Ke.morphAttributes.color,Fu=Yi!==void 0?Yi.length:0,Kt=H.get(kt),sr=p.state.lights;if(rt===!0&&(It===!0||re!==P)){let Un=re===P&&kt.id===U;St.setState(kt,re,Un)}let ei=!1;kt.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==sr.state.version||Kt.outputColorSpace!==xa||Ft.isBatchedMesh&&Kt.batching===!1?ei=!0:Ft.isBatchedMesh||Kt.batching!==!0?Ft.isBatchedMesh&&Kt.batchingColor===!0&&Ft.colorTexture===null||Ft.isBatchedMesh&&Kt.batchingColor===!1&&Ft.colorTexture!==null||Ft.isInstancedMesh&&Kt.instancing===!1?ei=!0:Ft.isInstancedMesh||Kt.instancing!==!0?Ft.isSkinnedMesh&&Kt.skinning===!1?ei=!0:Ft.isSkinnedMesh||Kt.skinning!==!0?Ft.isInstancedMesh&&Kt.instancingColor===!0&&Ft.instanceColor===null||Ft.isInstancedMesh&&Kt.instancingColor===!1&&Ft.instanceColor!==null||Ft.isInstancedMesh&&Kt.instancingMorph===!0&&Ft.morphTexture===null||Ft.isInstancedMesh&&Kt.instancingMorph===!1&&Ft.morphTexture!==null||Kt.envMap!==ti||kt.fog===!0&&Kt.fog!==zn?ei=!0:Kt.numClippingPlanes===void 0||Kt.numClippingPlanes===St.numPlanes&&Kt.numIntersection===St.numIntersection?(Kt.vertexAlphas!==Ln||Kt.vertexTangents!==qi||Kt.morphTargets!==yi||Kt.morphNormals!==$s||Kt.morphColors!==Sa||Kt.toneMapping!==zu||Kt.morphTargetsCount!==Fu)&&(ei=!0):ei=!0:ei=!0:ei=!0:ei=!0:(ei=!0,Kt.__version=kt.version);let Ji=Kt.currentProgram;ei===!0&&(Ji=Qs(kt,Ue,Ft));let is=!1,Ma=!1,ni=!1,Xe=Ji.getUniforms(),Di=Kt.uniforms;if(D.useProgram(Ji.program)&&(is=!0,Ma=!0,ni=!0),kt.id!==U&&(U=kt.id,Ma=!0),is||P!==re){D.buffers.depth.getReversed()&&re.reversedDepth!==!0&&(re._reversedDepth=!0,re.updateProjectionMatrix()),Xe.setValue(B,"projectionMatrix",re.projectionMatrix),Xe.setValue(B,"viewMatrix",re.matrixWorldInverse);let Un=Xe.map.cameraPosition;Un!==void 0&&Un.setValue(B,L.setFromMatrixPosition(re.matrixWorld)),I.logarithmicDepthBuffer&&Xe.setValue(B,"logDepthBufFC",2/(Math.log(re.far+1)/Math.LN2)),(kt.isMeshPhongMaterial||kt.isMeshToonMaterial||kt.isMeshLambertMaterial||kt.isMeshBasicMaterial||kt.isMeshStandardMaterial||kt.isShaderMaterial)&&Xe.setValue(B,"isOrthographic",re.isOrthographicCamera===!0),P!==re&&(P=re,Ma=!0,ni=!0)}if(Ft.isSkinnedMesh){Xe.setOptional(B,Ft,"bindMatrix"),Xe.setOptional(B,Ft,"bindMatrixInverse");let Un=Ft.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Xe.setValue(B,"boneTexture",Un.boneTexture,k))}Ft.isBatchedMesh&&(Xe.setOptional(B,Ft,"batchingTexture"),Xe.setValue(B,"batchingTexture",Ft._matricesTexture,k),Xe.setOptional(B,Ft,"batchingIdTexture"),Xe.setValue(B,"batchingIdTexture",Ft._indirectTexture,k),Xe.setOptional(B,Ft,"batchingColorTexture"),Ft._colorsTexture!==null&&Xe.setValue(B,"batchingColorTexture",Ft._colorsTexture,k));let to=Ke.morphAttributes;to.position===void 0&&to.normal===void 0&&to.color===void 0||Ye.update(Ft,Ke,Ji),(Ma||Kt.receiveShadow!==Ft.receiveShadow)&&(Kt.receiveShadow=Ft.receiveShadow,Xe.setValue(B,"receiveShadow",Ft.receiveShadow)),kt.isMeshGouraudMaterial&&kt.envMap!==null&&(Di.envMap.value=ti,Di.flipEnvMap.value=ti.isCubeTexture&&ti.isRenderTargetTexture===!1?-1:1),kt.isMeshStandardMaterial&&kt.envMap===null&&Ue.environment!==null&&(Di.envMapIntensity.value=Ue.environmentIntensity),Ma&&(Xe.setValue(B,"toneMappingExposure",x.toneMappingExposure),Kt.needsLights&&(ii=ni,(Fn=Di).ambientLightColor.needsUpdate=ii,Fn.lightProbe.needsUpdate=ii,Fn.directionalLights.needsUpdate=ii,Fn.directionalLightShadows.needsUpdate=ii,Fn.pointLights.needsUpdate=ii,Fn.pointLightShadows.needsUpdate=ii,Fn.spotLights.needsUpdate=ii,Fn.spotLightShadows.needsUpdate=ii,Fn.rectAreaLights.needsUpdate=ii,Fn.hemisphereLights.needsUpdate=ii),zn&&kt.fog===!0&&Dt.refreshFogUniforms(Di,zn),Dt.refreshMaterialUniforms(Di,kt,Z,ot,p.state.transmissionRenderTarget[re.id]),Dl.upload(B,Pu(Kt),Di,k));var Fn,ii;if(kt.isShaderMaterial&&kt.uniformsNeedUpdate===!0&&(Dl.upload(B,Pu(Kt),Di,k),kt.uniformsNeedUpdate=!1),kt.isSpriteMaterial&&Xe.setValue(B,"center",Ft.center),Xe.setValue(B,"modelViewMatrix",Ft.modelViewMatrix),Xe.setValue(B,"normalMatrix",Ft.normalMatrix),Xe.setValue(B,"modelMatrix",Ft.matrixWorld),kt.isShaderMaterial||kt.isRawShaderMaterial){let Un=kt.uniformsGroups;for(let or=0,zl=Un.length;or<zl;or++){let as=Un[or];Ui.update(as,Ji),Ui.bind(as,Ji)}}return Ji})(E,j,Y,it,W);D.setMaterial(it,vt);let Lt=Y.index,Bt=1;if(it.wireframe===!0){if(Lt=Tt.getWireframeAttribute(Y),Lt===void 0)return;Bt=2}let wt=Y.drawRange,Pt=Y.attributes.position,qt=wt.start*Bt,Le=(wt.start+wt.count)*Bt;ct!==null&&(qt=Math.max(qt,ct.start*Bt),Le=Math.min(Le,(ct.start+ct.count)*Bt)),Lt!==null?(qt=Math.max(qt,0),Le=Math.min(Le,Lt.count)):Pt!=null&&(qt=Math.max(qt,0),Le=Math.min(Le,Pt.count));let Oe=Le-qt;if(Oe<0||Oe===1/0)return;let ae;Cn.setup(W,it,At,Y,Lt);let Yt=Et;if(Lt!==null&&(ae=at.get(Lt),Yt=ue,Yt.setIndex(ae)),W.isMesh)it.wireframe===!0?(D.setLineWidth(it.wireframeLinewidth*S()),Yt.setMode(B.LINES)):Yt.setMode(B.TRIANGLES);else if(W.isLine){let re=it.linewidth;re===void 0&&(re=1),D.setLineWidth(re*S()),W.isLineSegments?Yt.setMode(B.LINES):W.isLineLoop?Yt.setMode(B.LINE_LOOP):Yt.setMode(B.LINE_STRIP)}else W.isPoints?Yt.setMode(B.POINTS):W.isSprite&&Yt.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Yt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(w.get("WEBGL_multi_draw"))Yt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let re=W._multiDrawStarts,Ue=W._multiDrawCounts,Ke=W._multiDrawCount,kt=Lt?at.get(Lt).bytesPerElement:1,Ft=H.get(it).currentProgram.getUniforms();for(let zn=0;zn<Ke;zn++)Ft.setValue(B,"_gl_DrawID",zn),Yt.render(re[zn]/kt,Ue[zn])}else if(W.isInstancedMesh)Yt.renderInstances(qt,Oe,W.count);else if(Y.isInstancedBufferGeometry){let re=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ue=Math.min(Y.instanceCount,re);Yt.renderInstances(qt,Oe,Ue)}else Yt.render(qt,Oe)},this.compile=function(E,j,Y=null){Y===null&&(Y=E),p=Ht.get(Y),p.init(j),g.push(p),Y.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),E!==Y&&E.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let it=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ct=W.material;if(ct)if(Array.isArray(ct))for(let vt=0;vt<ct.length;vt++){let At=ct[vt];Ol(At,Y,W),it.add(At)}else Ol(ct,Y,W),it.add(ct)}),p=g.pop(),it},this.compileAsync=function(E,j,Y=null){let it=this.compile(E,j,Y);return new Promise(W=>{function ct(){it.forEach(function(vt){H.get(vt).currentProgram.isReady()&&it.delete(vt)}),it.size!==0?setTimeout(ct,10):W(E)}w.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Il=null;function fp(){Ce.stop()}function es(){Ce.start()}let Ce=new iT;function ns(E,j,Y,it){if(E.visible===!1)return;if(E.layers.test(j.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(j);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Mt.intersectsSprite(E)){it&&T.setFromMatrixPosition(E.matrixWorld).applyMatrix4(X);let ct=bt.update(E),vt=E.material;vt.visible&&v.push(E,ct,vt,Y,T.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Mt.intersectsObject(E))){let ct=bt.update(E),vt=E.material;if(it&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),T.copy(E.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),T.copy(ct.boundingSphere.center)),T.applyMatrix4(E.matrixWorld).applyMatrix4(X)),Array.isArray(vt)){let At=ct.groups;for(let Lt=0,Bt=At.length;Lt<Bt;Lt++){let wt=At[Lt],Pt=vt[wt.materialIndex];Pt&&Pt.visible&&v.push(E,ct,Pt,Y,T.z,wt)}}else vt.visible&&v.push(E,ct,vt,Y,T.z,null)}}let W=E.children;for(let ct=0,vt=W.length;ct<vt;ct++)ns(W[ct],j,Y,it)}function Bu(E,j,Y,it){let W=E.opaque,ct=E.transmissive,vt=E.transparent;p.setupLightsView(Y),rt===!0&&St.setGlobalState(x.clippingPlanes,Y),it&&D.viewport(F.copy(it)),W.length>0&&rr(W,j,Y),ct.length>0&&rr(ct,j,Y),vt.length>0&&rr(vt,j,Y),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Bl(E,j,Y,it){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new fa(1,1,{generateMipmaps:!0,type:w.has("EXT_color_buffer_half_float")||w.has("EXT_color_buffer_float")?Cl:ga,minFilter:Xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let W=p.state.transmissionRenderTarget[it.id],ct=it.viewport||F;W.setSize(ct.z*x.transmissionResolutionScale,ct.w*x.transmissionResolutionScale);let vt=x.getRenderTarget(),At=x.getActiveCubeFace(),Lt=x.getActiveMipmapLevel();x.setRenderTarget(W),x.getClearColor(V),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),O&&Zt.render(Y);let Bt=x.toneMapping;x.toneMapping=ir;let wt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),rt===!0&&St.setGlobalState(x.clippingPlanes,it),rr(E,Y,it),k.updateMultisampleRenderTarget(W),k.updateRenderTargetMipmap(W),w.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let qt=0,Le=j.length;qt<Le;qt++){let Oe=j[qt],ae=Oe.object,Yt=Oe.geometry,re=Oe.material,Ue=Oe.group;if(re.side===$n&&ae.layers.test(it.layers)){let Ke=re.side;re.side=Pn,re.needsUpdate=!0,Ks(ae,Y,it,Yt,re,Ue),re.side=Ke,re.needsUpdate=!0,Pt=!0}}Pt===!0&&(k.updateMultisampleRenderTarget(W),k.updateRenderTargetMipmap(W))}x.setRenderTarget(vt,At,Lt),x.setClearColor(V,$),wt!==void 0&&(it.viewport=wt),x.toneMapping=Bt}function rr(E,j,Y){let it=j.isScene===!0?j.overrideMaterial:null;for(let W=0,ct=E.length;W<ct;W++){let vt=E[W],At=vt.object,Lt=vt.geometry,Bt=vt.group,wt=vt.material;wt.allowOverride===!0&&it!==null&&(wt=it),At.layers.test(Y.layers)&&Ks(At,j,Y,Lt,wt,Bt)}}function Ks(E,j,Y,it,W,ct){E.onBeforeRender(x,j,Y,it,W,ct),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(x,j,Y,it,E,ct),W.transparent===!0&&W.side===$n&&W.forceSinglePass===!1?(W.side=Pn,W.needsUpdate=!0,x.renderBufferDirect(Y,j,it,W,E,ct),W.side=El,W.needsUpdate=!0,x.renderBufferDirect(Y,j,it,W,E,ct),W.side=$n):x.renderBufferDirect(Y,j,it,W,E,ct),E.onAfterRender(x,j,Y,it,W,ct)}function Qs(E,j,Y){j.isScene!==!0&&(j=z);let it=H.get(E),W=p.state.lights,ct=p.state.shadowsArray,vt=W.state.version,At=Rt.getParameters(E,W.state,ct,j,Y),Lt=Rt.getProgramCacheKey(At),Bt=it.programs;it.environment=E.isMeshStandardMaterial?j.environment:null,it.fog=j.fog,it.envMap=(E.isMeshStandardMaterial?yt:ht).get(E.envMap||it.environment),it.envMapRotation=it.environment!==null&&E.envMap===null?j.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",ts),Bt=new Map,it.programs=Bt);let wt=Bt.get(Lt);if(wt!==void 0){if(it.currentProgram===wt&&it.lightsStateVersion===vt)return Pl(E,At),wt}else At.uniforms=Rt.getUniforms(E),E.onBeforeCompile(At,x),wt=Rt.acquireProgram(At,Lt),Bt.set(Lt,wt),it.uniforms=At.uniforms;let Pt=it.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Pt.clippingPlanes=St.uniform),Pl(E,At),it.needsLights=(function(qt){return qt.isMeshLambertMaterial||qt.isMeshToonMaterial||qt.isMeshPhongMaterial||qt.isMeshStandardMaterial||qt.isShadowMaterial||qt.isShaderMaterial&&qt.lights===!0})(E),it.lightsStateVersion=vt,it.needsLights&&(Pt.ambientLightColor.value=W.state.ambient,Pt.lightProbe.value=W.state.probe,Pt.directionalLights.value=W.state.directional,Pt.directionalLightShadows.value=W.state.directionalShadow,Pt.spotLights.value=W.state.spot,Pt.spotLightShadows.value=W.state.spotShadow,Pt.rectAreaLights.value=W.state.rectArea,Pt.ltc_1.value=W.state.rectAreaLTC1,Pt.ltc_2.value=W.state.rectAreaLTC2,Pt.pointLights.value=W.state.point,Pt.pointLightShadows.value=W.state.pointShadow,Pt.hemisphereLights.value=W.state.hemi,Pt.directionalShadowMap.value=W.state.directionalShadowMap,Pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pt.spotShadowMap.value=W.state.spotShadowMap,Pt.spotLightMatrix.value=W.state.spotLightMatrix,Pt.spotLightMap.value=W.state.spotLightMap,Pt.pointShadowMap.value=W.state.pointShadowMap,Pt.pointShadowMatrix.value=W.state.pointShadowMatrix),it.currentProgram=wt,it.uniformsList=null,wt}function Pu(E){if(E.uniformsList===null){let j=E.currentProgram.getUniforms();E.uniformsList=Dl.seqWithValue(j.seq,E.uniforms)}return E.uniformsList}function Pl(E,j){let Y=H.get(E);Y.outputColorSpace=j.outputColorSpace,Y.batching=j.batching,Y.batchingColor=j.batchingColor,Y.instancing=j.instancing,Y.instancingColor=j.instancingColor,Y.instancingMorph=j.instancingMorph,Y.skinning=j.skinning,Y.morphTargets=j.morphTargets,Y.morphNormals=j.morphNormals,Y.morphColors=j.morphColors,Y.morphTargetsCount=j.morphTargetsCount,Y.numClippingPlanes=j.numClippingPlanes,Y.numIntersection=j.numClipIntersection,Y.vertexAlphas=j.vertexAlphas,Y.vertexTangents=j.vertexTangents,Y.toneMapping=j.toneMapping}Ce.setAnimationLoop(function(E){Il&&Il(E)}),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(E){Il=E,ye.setAnimationLoop(E),E===null?Ce.stop():Ce.start()},ye.addEventListener("sessionstart",fp),ye.addEventListener("sessionend",es),this.render=function(E,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(j),j=ye.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,j,N),p=Ht.get(E,g.length),p.init(j),g.push(p),X.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Mt.setFromProjectionMatrix(X,Qa,j.reversedDepth),It=this.localClippingEnabled,rt=St.init(this.clippingPlanes,It),v=oe.get(E,m.length),v.init(),m.push(v),ye.enabled===!0&&ye.isPresenting===!0){let ct=x.xr.getDepthSensingMesh();ct!==null&&ns(ct,j,-1/0,x.sortObjects)}ns(E,j,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(gt,tt),O=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,O&&Zt.addToRenderList(v,E),this.info.render.frame++,rt===!0&&St.beginShadows();let Y=p.state.shadowsArray;Ut.render(Y,E,j),rt===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=v.opaque,W=v.transmissive;if(p.setupLights(),j.isArrayCamera){let ct=j.cameras;if(W.length>0)for(let vt=0,At=ct.length;vt<At;vt++)Bl(it,W,E,ct[vt]);O&&Zt.render(E);for(let vt=0,At=ct.length;vt<At;vt++){let Lt=ct[vt];Bu(v,E,Lt,Lt.viewport)}}else W.length>0&&Bl(it,W,E,j),O&&Zt.render(E),Bu(v,E,j);N!==null&&C===0&&(k.updateMultisampleRenderTarget(N),k.updateRenderTargetMipmap(N)),E.isScene===!0&&E.onAfterRender(x,E,j),Cn.resetDefaultState(),U=-1,P=null,g.pop(),g.length>0?(p=g[g.length-1],rt===!0&&St.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,m.pop(),v=m.length>0?m[m.length-1]:null},this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(E,j,Y){let it=H.get(E);it.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),H.get(E.texture).__webglTexture=j,H.get(E.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:Y,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,j){let Y=H.get(E);Y.__webglFramebuffer=j,Y.__useDefaultFramebuffer=j===void 0};let pp=B.createFramebuffer();this.setRenderTarget=function(E,j=0,Y=0){N=E,A=j,C=Y;let it=!0,W=null,ct=!1,vt=!1;if(E){let At=H.get(E);if(At.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(B.FRAMEBUFFER,null),it=!1;else if(At.__webglFramebuffer===void 0)k.setupRenderTarget(E);else if(At.__hasExternalTextures)k.rebindTextures(E,H.get(E.texture).__webglTexture,H.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let wt=E.depthTexture;if(At.__boundDepthTexture!==wt){if(wt!==null&&H.has(wt)&&(E.width!==wt.image.width||E.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(E)}}let Lt=E.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(vt=!0);let Bt=H.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(W=Array.isArray(Bt[j])?Bt[j][Y]:Bt[j],ct=!0):W=E.samples>0&&k.useMultisampledRTT(E)===!1?H.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?Bt[Y]:Bt,F.copy(E.viewport),G.copy(E.scissor),Q=E.scissorTest}else F.copy(pt).multiplyScalar(Z).floor(),G.copy(et).multiplyScalar(Z).floor(),Q=ft;if(Y!==0&&(W=pp),D.bindFramebuffer(B.FRAMEBUFFER,W)&&it&&D.drawBuffers(E,W),D.viewport(F),D.scissor(G),D.setScissorTest(Q),ct){let At=H.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+j,At.__webglTexture,Y)}else if(vt){let At=j;for(let Lt=0;Lt<E.textures.length;Lt++){let Bt=H.get(E.textures[Lt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Lt,Bt.__webglTexture,Y,At)}}else if(E!==null&&Y!==0){let At=H.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,At.__webglTexture,Y)}U=-1},this.readRenderTargetPixels=function(E,j,Y,it,W,ct,vt,At=0){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=H.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Lt=Lt[vt]),Lt){D.bindFramebuffer(B.FRAMEBUFFER,Lt);try{let Bt=E.textures[At],wt=Bt.format,Pt=Bt.type;if(!I.textureFormatReadable(wt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(Pt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=E.width-it&&Y>=0&&Y<=E.height-W&&(E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+At),B.readPixels(j,Y,it,W,ie.convert(wt),ie.convert(Pt),ct))}finally{let Bt=N!==null?H.get(N).__webglFramebuffer:null;D.bindFramebuffer(B.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,j,Y,it,W,ct,vt,At=0){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=H.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Lt=Lt[vt]),Lt){if(j>=0&&j<=E.width-it&&Y>=0&&Y<=E.height-W){D.bindFramebuffer(B.FRAMEBUFFER,Lt);let Bt=E.textures[At],wt=Bt.format,Pt=Bt.type;if(!I.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,qt),B.bufferData(B.PIXEL_PACK_BUFFER,ct.byteLength,B.STREAM_READ),E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+At),B.readPixels(j,Y,it,W,ie.convert(wt),ie.convert(Pt),0);let Le=N!==null?H.get(N).__webglFramebuffer:null;D.bindFramebuffer(B.FRAMEBUFFER,Le);let Oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ab(B,Oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,qt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ct),B.deleteBuffer(qt),B.deleteSync(Oe),ct}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,j=null,Y=0){let it=Math.pow(2,-Y),W=Math.floor(E.image.width*it),ct=Math.floor(E.image.height*it),vt=j!==null?j.x:0,At=j!==null?j.y:0;k.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,vt,At,W,ct),D.unbindTexture()};let xe=B.createFramebuffer(),hn=B.createFramebuffer();this.copyTextureToTexture=function(E,j,Y=null,it=null,W=0,ct=null){let vt,At,Lt,Bt,wt,Pt,qt,Le,Oe;ct===null&&(W!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=W,W=0):ct=0);let ae=E.isCompressedTexture?E.mipmaps[ct]:E.image;if(Y!==null)vt=Y.max.x-Y.min.x,At=Y.max.y-Y.min.y,Lt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,wt=Y.min.y,Pt=Y.isBox3?Y.min.z:0;else{let Ln=Math.pow(2,-W);vt=Math.floor(ae.width*Ln),At=Math.floor(ae.height*Ln),Lt=E.isDataArrayTexture?ae.depth:E.isData3DTexture?Math.floor(ae.depth*Ln):1,Bt=0,wt=0,Pt=0}it!==null?(qt=it.x,Le=it.y,Oe=it.z):(qt=0,Le=0,Oe=0);let Yt=ie.convert(j.format),re=ie.convert(j.type),Ue;j.isData3DTexture?(k.setTexture3D(j,0),Ue=B.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(k.setTexture2DArray(j,0),Ue=B.TEXTURE_2D_ARRAY):(k.setTexture2D(j,0),Ue=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,j.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,j.unpackAlignment);let Ke=B.getParameter(B.UNPACK_ROW_LENGTH),kt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ft=B.getParameter(B.UNPACK_SKIP_PIXELS),zn=B.getParameter(B.UNPACK_SKIP_ROWS),Ge=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ae.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ae.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Bt),B.pixelStorei(B.UNPACK_SKIP_ROWS,wt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Pt);let xa=E.isDataArrayTexture||E.isData3DTexture,ti=j.isDataArrayTexture||j.isData3DTexture;if(E.isDepthTexture){let Ln=H.get(E),qi=H.get(j),yi=H.get(Ln.__renderTarget),$s=H.get(qi.__renderTarget);D.bindFramebuffer(B.READ_FRAMEBUFFER,yi.__webglFramebuffer),D.bindFramebuffer(B.DRAW_FRAMEBUFFER,$s.__webglFramebuffer);for(let Sa=0;Sa<Lt;Sa++)xa&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(E).__webglTexture,W,Pt+Sa),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(j).__webglTexture,ct,Oe+Sa)),B.blitFramebuffer(Bt,wt,vt,At,qt,Le,vt,At,B.DEPTH_BUFFER_BIT,B.NEAREST);D.bindFramebuffer(B.READ_FRAMEBUFFER,null),D.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||H.has(E)){let Ln=H.get(E),qi=H.get(j);D.bindFramebuffer(B.READ_FRAMEBUFFER,xe),D.bindFramebuffer(B.DRAW_FRAMEBUFFER,hn);for(let yi=0;yi<Lt;yi++)xa?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ln.__webglTexture,W,Pt+yi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ln.__webglTexture,W),ti?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qi.__webglTexture,ct,Oe+yi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qi.__webglTexture,ct),W!==0?B.blitFramebuffer(Bt,wt,vt,At,qt,Le,vt,At,B.COLOR_BUFFER_BIT,B.NEAREST):ti?B.copyTexSubImage3D(Ue,ct,qt,Le,Oe+yi,Bt,wt,vt,At):B.copyTexSubImage2D(Ue,ct,qt,Le,Bt,wt,vt,At);D.bindFramebuffer(B.READ_FRAMEBUFFER,null),D.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ti?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Ue,ct,qt,Le,Oe,vt,At,Lt,Yt,re,ae.data):j.isCompressedArrayTexture?B.compressedTexSubImage3D(Ue,ct,qt,Le,Oe,vt,At,Lt,Yt,ae.data):B.texSubImage3D(Ue,ct,qt,Le,Oe,vt,At,Lt,Yt,re,ae):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ct,qt,Le,vt,At,Yt,re,ae.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ct,qt,Le,ae.width,ae.height,Yt,ae.data):B.texSubImage2D(B.TEXTURE_2D,ct,qt,Le,vt,At,Yt,re,ae);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ke),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,kt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ft),B.pixelStorei(B.UNPACK_SKIP_ROWS,zn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ge),ct===0&&j.generateMipmaps&&B.generateMipmap(Ue),D.unbindTexture()},this.copyTextureToTexture3D=function(E,j,Y=null,it=null,W=0){return Ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,j,Y,it,W)},this.initRenderTarget=function(E){H.get(E).__webglFramebuffer===void 0&&k.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?k.setTextureCube(E,0):E.isData3DTexture?k.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?k.setTexture2DArray(E,0):k.setTexture2D(E,0),D.unbindTexture()},this.resetState=function(){A=0,C=0,N=null,D.reset(),Cn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),n.unpackColorSpace=fe._getUnpackColorSpace()}};var dp=0,lT=10.52;function cT(e){let t=new uu;t.fog=new cu("#414c78",.036);let n=new up({canvas:e,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance",alpha:!1});n.setPixelRatio(Math.min(1.45,devicePixelRatio||1)),n.setSize(4,4,!1),n.outputColorSpace=an,n.toneMapping=Wf,n.toneMappingExposure=1.13,n.shadowMap.enabled=!0,n.shadowMap.type=zf;let i=new Mn(40,1,.1,150),a="#fff0ba",r="#edb874",s="#533479",o="#a53d62",l="#222d52",c="#cfd8f0",u=(M,q=.65,st=0,_t={})=>new Mu({color:M,roughness:q,metalness:st,..._t}),d=u("#efb875",.34,.23),h=u("#b9cceb",.88),f=u("#252d4a",.82),y=u(s,.56),_=u("#8258ad",.54),v=u("#ffdbab",.74),p=u("#7946a4",.7),m=u("#e2a0d8",.61),g=u("#fbc4a0",.75),x=u("#271735",.56),b=u("#4e2c43",.61),A=u("#7a4051",.61),C=u("#b36a92",.76),N=u("#813cc0",.61),U=u("#a36149",.72),P=u("#dfac86",.79),F=u("#4d333e",.72),G=u(o,.34,.04),Q=u("#5f2743",.47,.17),V=new Qr(1,20,14),$=new Qr(1,32,20),K=new er(1,1,1),ot=(M,q,st)=>new R(M,q,st),Z=(M,q=0,st=0,_t=0)=>{let dt=new ca;return dt.position.set(q,st,_t),M.add(dt),dt};function gt(M,q,st,_t=0,dt=0,zt=0,Qt=!0){let ut=new gn(q,st);return ut.position.set(_t,dt,zt),ut.castShadow=Qt,ut.receiveShadow=Qt,M.add(ut),ut}function tt(M,q,st,_t,dt,zt,Qt=zt,ut=zt,Xt=!1){let Te=gt(M,Xt?$:V,q,st,_t,dt);return Te.scale.set(zt,Qt,ut),Te}function pt(M,q,st,_t,dt,zt,Qt,ut,Xt=!0){let Te=gt(M,K,q,st,_t,dt,Xt);return Te.scale.set(zt,Qt,ut),Te}function et(M,q,st,_t,dt,zt=dt,Qt=14){let ut=ot(...st),Xt=ot(..._t),Te=Xt.clone().sub(ut),Dn=gt(M,new Jr(zt,dt,Te.length(),Qt),q);return Dn.position.copy(ut.clone().lerp(Xt,.5)),Dn.quaternion.setFromUnitVectors(ot(0,1,0),Te.normalize()),Dn}function ft(M,q,st,_t=.02,dt=24){let zt=new xl(st.map(Qt=>ot(...Qt)));return gt(M,new bl(zt,dt,_t,8,!1),q)}let Mt=M=>Math.max(0,Math.min(1,M)),rt=M=>(M=Mt(M),M*M*(3-2*M)),It=(M,q,st)=>M+(q-M)*st,X=M=>{let q=Math.sin((M+1)*127.1)*43758.5453;return q-Math.floor(q)},L=new Tu("#c6d8ff","#594380",1.22);t.add(L);let T=new Gs("#ffe1bf",2.1);T.position.set(-3,8,7),T.castShadow=!0,T.shadow.mapSize.set(1024,1024),T.shadow.camera.left=-8,T.shadow.camera.right=8,T.shadow.camera.top=6,T.shadow.camera.bottom=-6,T.shadow.normalBias=.024,T.shadow.bias=-2e-4,T.shadow.radius=3,t.add(T);let z=new Gs("#85c7ff",2.16);z.position.set(2.5,6,-7),t.add(z);let O=new Gs("#e886dd",.82);O.position.set(6,2,3),t.add(O);let S={value:0},w={value:0},I="varying vec3 d; void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",D=`varying vec3 d;uniform float tide,beat;
float h(vec3 q){return fract(sin(dot(q,vec3(47.1,123.5,68.24)))*43758.5453);}
void main(){vec3 q=normalize(d);float a=smoothstep(-.065,.49,q.y);vec3 c=mix(vec3(.25,.26,.42),vec3(.030,.031,.104),a); float x=q.x;
float p=q.y-(.34+.091*sin(x*6.4+tide*.22)+.046*sin(x*13.4+tide*.42));
float p2=q.y-(.49+.12*sin(x*4.2-.2+tide*.18));
float fil=max(0.,.76+.21*sin(x*100.+q.y*20.)+.14*sin(x*143.+q.y*29.));
float window=smoothstep(-.85,-.2,x)*(1.-smoothstep(.44,.87,x));
vec3 aurora=vec3(.147,.63,.53)*exp(-abs(p)*23.)*fil*.48+vec3(.47,.24,.68)*exp(-abs(p2)*17.)*.56;
c+=aurora*window*(.65+.49*beat);c+=vec3(.15,.084,.22)*exp(-length(q-vec3(-.58,.32,-.81))*3.4);
c+=(h(floor(q*1640.))-.5)*.025;gl_FragColor=vec4(c,1.);}`,J=new gn(new Qr(64,38,22),new Qn({side:Pn,depthWrite:!1,uniforms:{tide:w,beat:S},vertexShader:I,fragmentShader:D}));t.add(J);let H=gt(t,new pa(125,125,1,1),h,0,-.062,0);H.rotation.x=-Math.PI/2,H.castShadow=!1;let k=u("#abbad8",.92),ht=u("#8196c0",.95),yt=u("#526b9b",1);for(let M=0;M<9;M++){let q=tt(t,M>4?yt:ht,M%5*7.4-15,-1.15,-13-Math.floor(M/5)*5,6.5,1.8+X(M)*2.1,4.7);q.castShadow=!1}for(let[M,q,st,_t,dt,zt]of[[-6,-.61,1.2,3.2,1.01,3.1],[6,-.61,.4,3.4,.9,3.2],[.4,-.7,-5.4,6,1.08,2.4],[-4,-.75,-5.9,4.4,1.25,3.1]]){let Qt=tt(t,k,M,q,st,_t,dt,zt);Qt.castShadow=!1}let at=document.createElement("canvas");at.width=128,at.height=128;let Tt=at.getContext("2d"),bt=Tt.createRadialGradient(64,64,0,64,64,62);bt.addColorStop(0,"rgba(255,255,255,0.94)"),bt.addColorStop(.18,"rgba(255,250,237,0.73)"),bt.addColorStop(.43,"rgba(255,235,211,0.20)"),bt.addColorStop(1,"rgba(255,225,214,0)"),Tt.fillStyle=bt,Tt.fillRect(0,0,128,128);let Rt=new nr(at);Rt.colorSpace=an;function Dt(M,q,st,_t,dt,zt="#ffeab0",Qt=.72){let ut=new yl(new Is({map:Rt,color:zt,opacity:Qt,transparent:!0,depthWrite:!1,blending:Vs,fog:!1}));return ut.position.set(q,st,_t),ut.scale.set(dt,dt,1),M.add(ut),ut}let oe=document.createElement("canvas");oe.width=oe.height=128;let Ht=oe.getContext("2d"),St=Ht.createRadialGradient(64,64,1,64,64,58);St.addColorStop(0,"#fffdf3"),St.addColorStop(.1,"rgba(255,242,196,.74)"),St.addColorStop(.27,"rgba(255,220,158,.18)"),St.addColorStop(1,"rgba(255,225,214,0)"),Ht.fillStyle=St,Ht.fillRect(0,0,128,128),Ht.fillStyle="rgba(255,249,228,.97)",Ht.beginPath(),Ht.moveTo(64,9),Ht.quadraticCurveTo(68,61,110,64),Ht.quadraticCurveTo(67,68,64,117),Ht.quadraticCurveTo(59,68,16,64),Ht.quadraticCurveTo(59,59,64,9),Ht.fill();let Ut=new nr(oe);Ut.colorSpace=an;let Zt=[];for(let M=0;M<99;M++){let q=-27+X(M*6)*54,st=1.4+Math.pow(X(M*6+2),.82)*22,_t=-18-X(M*6+3)*29,dt=Dt(t,q,st,_t,M%9===0?.32+X(M*6+4)*.23:.075+X(M*6+4)*.12,M%6===0?"#ffcd8b":"#dce9ff",.75);M%9===0&&(dt.material.map=Ut),Zt.push([dt,dt.scale.x,X(M*6+5)])}let Ye=document.createElement("canvas");Ye.width=Ye.height=256;let Et=Ye.getContext("2d"),ue=Et.createRadialGradient(102,92,10,132,134,117);ue.addColorStop(0,"#fff0c5"),ue.addColorStop(.67,"#ffdea2"),ue.addColorStop(1,"#d7a886"),Et.fillStyle=ue,Et.beginPath(),Et.arc(128,128,117,0,Math.PI*2),Et.fill();for(let[M,q,st]of[[86,91,14],[167,117,21],[109,152,24],[64,139,10],[161,179,10],[137,63,8]]){let _t=Et.createRadialGradient(M-2,q-3,1,M,q,st);_t.addColorStop(0,"rgba(130,89,112,.33)"),_t.addColorStop(.75,"rgba(137,88,107,.15)"),_t.addColorStop(1,"rgba(137,88,107,0)"),Et.fillStyle=_t,Et.fillRect(M-st,q-st,st*2,st*2)}let ie=new nr(Ye);ie.colorSpace=an;let Cn=new yl(new Is({map:ie,transparent:!0,depthWrite:!1,fog:!1}));Cn.position.set(-7.1,8.8,-20),Cn.scale.set(2.32,2.32,1),t.add(Cn),Dt(t,-7.17,8.8,-20.1,6.3,"#ffc68e",.44);let Ui=["#152e42","#224656","#2c5d68","#507487"].map(M=>u(M,.86));function B(M,q,st,_t,dt=!1){let zt=Z(M,q,.04,st);zt.scale.setScalar(_t);let Qt=u("#493a53",.9);et(zt,Qt,[0,0,0],[0,1.2,0],.105,.078,9);for(let ut=0;ut<4;ut++){let Xt=.98-ut*.18,Te=1.04-ut*.12,Dn=.61+ut*.46,Hn=gt(zt,new Bs(Xt,Te,10),Ui[ut],0,Dn+Te*.18,0);Hn.rotation.y=ut*.74;let lr=gt(zt,new Bs(Xt*.92,Te*.92,10),ut%2?h:k,0,Dn+Te*.22,0);lr.rotation.y=ut*.74+.055,lr.scale.set(.89,.88,.89)}if(dt)for(let ut=0;ut<8;ut++){let Xt=.75+ut*.255,Te=.87-ut*.081,Dn=ut*2.1,Hn=Math.sin(Dn)*Te,lr=Math.cos(Dn)*Te;tt(zt,u(ut%2?"#a44369":"#f2bd72",.4,.22),Hn,Xt,lr,.065),Dt(zt,Hn,Xt,lr,.2,ut%2?"#ff80ab":"#ffdc99",.62)}return zt}for(let M=0;M<31;M++){let q=-14+X(M*6+30)*28,st=-14+X(M*6+31)*7.2;M%5===0&&(st-=3),B(t,q,st,.57+X(M*6+39)*.78)}B(t,-5.6,-.3,1.2,!0),B(t,-7.1,-2.6,.9),B(t,6.1,-2.5,1.21,!0),B(t,7.4,-3.2,.92);let Ct=Z(t,2.6,0,-2.65);Ct.rotation.y=-.12;let un=u("#263550",.72),ye=u("#56708b",.63),_a=u("#565372",.8),Wi=new rn({color:"#ffc879",toneMapped:!1}),ar=new rn({color:"#b97b71",toneMapped:!1}),ts=u("#cfa776",.38,.3);pt(Ct,_a,0,1.18,-.52,3.88,2.38,1.3),pt(Ct,un,0,1.18,.1,3.94,2.4,.22),pt(Ct,ye,0,.068,.2,4,.14,.25),pt(Ct,ye,0,2.36,.18,4.02,.09,.25);for(let M of[-1.46,-.77,.76,1.47]){pt(Ct,ye,M,.82,.237,.59,1.14,.07),pt(Ct,Wi,M,.885,.278,.51,.93,.023),pt(Ct,ar,M,.507,.291,.51,.22,.016),pt(Ct,f,M-.14,.873,.295,.025,.97,.023),pt(Ct,f,M,.883,.3,.52,.035,.03),pt(Ct,f,M,.48,.296,.52,.042,.028);let q=pt(Ct,new rn({color:"#ffe5ac",transparent:!0,opacity:.22}),M+.03,1.04,.3,.42,.055,.01,!1);q.rotation.z=.18,Dt(Ct,M,.93,.37,1.19,"#ffae6d",.16)}pt(Ct,ye,0,.68,.238,.7,1.32,.107),pt(Ct,f,0,.66,.31,.62,1.25,.063),pt(Ct,Wi,0,.83,.35,.47,.73,.02),pt(Ct,ar,0,.35,.35,.45,.17,.018),tt(Ct,ts,.22,.64,.39,.036,.048,.025);for(let M of[-1.83,-.36,.36,1.83])pt(Ct,ye,M,.79,.25,.065,1.35,.087);let Ol=pt(Ct,f,0,2.47,-.32,4.38,.22,1.81);Ol.rotation.x=.034;let Il=pt(Ct,f,0,1.52,.33,4.24,.13,.47);Il.rotation.x=.1;for(let M=0;M<12;M++){let q=tt(Ct,h,(M-5.5)*.35,2.59+X(M+306)*.035,.08+X(M+310)*.14,.25,.105,.73);q.castShadow=!1}for(let M=0;M<8;M++)tt(Ct,h,-1.93+M*.55,.02,.46,.44,.082,.17);let fp=pt(Ct,f,0,1.96,.32,3.76,.54,.3),es=document.createElement("canvas");es.width=1024,es.height=170;let Ce=es.getContext("2d");Ce.fillStyle="#23294a",Ce.fillRect(0,0,1024,170),Ce.strokeStyle="#8b779c",Ce.lineWidth=3,Ce.strokeRect(10,10,1004,150),Ce.fillStyle="#ffda96",Ce.beginPath(),Ce.moveTo(108,113),Ce.quadraticCurveTo(144,98,153,69),Ce.quadraticCurveTo(165,36,202,49),Ce.quadraticCurveTo(180,53,181,77),Ce.quadraticCurveTo(185,93,207,107),Ce.quadraticCurveTo(162,126,108,113),Ce.fill(),Ce.textBaseline="middle",Ce.textAlign="center",Ce.font="400 96px BagelSign",Ce.fillText("\uB9C8\uB140\uC758 \uB730",581,85);let ns=new nr(es);ns.colorSpace=an,ns.anisotropy=8,gt(Ct,new pa(3.69,.52),new rn({map:ns}),0,1.96,.473,!1);for(let M of[-1.62,1.62])et(Ct,ts,[M,1.531,.43],[M,1.38,.43],.023),tt(Ct,new rn({color:"#ffd8a1"}),M,1.36,.43,.045,.066,.042),Dt(Ct,M,1.36,.46,.4,"#ffb476",.39);let Bu=[new rn({color:"#ffd998",toneMapped:!1}),new rn({color:"#ffb494",toneMapped:!1}),new rn({color:"#fce9c9",toneMapped:!1})],Bl=[];for(let M=0;M<=20;M++){let q=-2.05+M*.205,st=2.35-.115*Math.sin(Math.PI*M/20);if(Bl.push([q,st,.5]),M%2===0){let _t=tt(Ct,Bu[M/2%3],q,st-.035,.51,.026,.034,.022);_t.castShadow=!1,Dt(Ct,q,st-.045,.55,.18,M%4===0?"#ffbb7b":"#ffddaf",.35)}}ft(Ct,ye,Bl,.01,26);let rr=new Eu("#ffab67",14,7,2);rr.position.set(0,1,.88),Ct.add(rr);let Ks=[],Qs=u("#285248",.9),Pu=u("#b33863",.44,.13,{emissive:"#401321",emissiveIntensity:.26}),Pl=u("#ffe6a8",.33,.1,{emissive:"#ffd090",emissiveIntensity:1.6});for(let M=0;M<37;M++){let q=M/37*Math.PI*2,st=.234+.023*Math.sin(M*17),_t=Math.cos(q)*st,dt=.942+Math.sin(q)*st,zt=tt(Ct,Qs,_t,dt,.41,.083,.039,.037);if(zt.rotation.z=q+.74,M%5===0){let Qt=tt(Ct,M%10===0?Pl:Pu,_t+.025,dt,.447,.03);Qt.castShadow=!1;let ut=Dt(Ct,_t+.025,dt,.478,.135,M%10===0?"#ffc569":"#e55194",.36);Ks.push(ut)}}for(let M of[-1.88,1.88])pp(M);function pp(M){let q=u("#561d3d",.54),st=M<0?"#f3a15f":"#ffce84",_t=Z(Ct,M,.04,.57);pt(_t,q,0,.21,0,.2,.43,.2),pt(_t,d,0,.427,0,.24,.04,.24),pt(_t,Pl,0,.262,.105,.115,.22,.014),Dt(_t,0,.25,.145,.56,st,.62)}for(let M=0;M<18;M++){let q=M/17,st=-2.05+q*4.1,_t=1.57+.033*Math.cos(q*25),dt=Dt(Ct,st,_t,.57,.2,M%4===0?"#ee9ed8":M%3===0?"#95f0de":"#ffd496",.44);Ks.push(dt)}let xe=Z(t),hn=Z(xe,0,0,0),E=new Kr;E.moveTo(-1.2,.57),E.bezierCurveTo(-.61,.41,.17,.39,.65,.54),E.bezierCurveTo(1,.66,1.1,.89,1.2,1),E.bezierCurveTo(1.25,1.09,1.37,1.07,1.36,.94),E.bezierCurveTo(1.35,.56,1.07,.34,.72,.28),E.bezierCurveTo(.14,.16,-.63,.2,-1.02,.3),E.quadraticCurveTo(-1.22,.37,-1.2,.57);let j=new zs(E,{depth:.071,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.039,bevelThickness:.042,curveSegments:24});for(let M of[-.54,.48]){gt(hn,j,G,0,0,M),ft(hn,d,[[-1.18,.57,M+.09],[-.72,.47,M+.09],[.08,.46,M+.09],[.68,.56,M+.09],[1.09,.79,M+.09],[1.22,.98,M+.09]],.037,28),ft(hn,d,[[-1.31,.13,M],[-.9,.105,M],[.3,.1,M],[.93,.14,M],[1.24,.23,M],[1.42,.43,M]],.038,28),ft(hn,Q,[[-1.29,.095,M],[-.8,.076,M],[.3,.073,M],[.93,.11,M],[1.26,.2,M],[1.4,.38,M]],.044,28);for(let q of[-.71,.69])et(hn,Q,[q,.14,M],[q+.1,.3,M],.039)}pt(hn,Q,-.1,.31,0,1.96,.15,1.04),pt(hn,G,.67,.55,0,.24,.26,1),pt(hn,Q,-.79,.63,0,.29,.18,.83);for(let M=0;M<6;M++)tt(hn,d,-.9+M*.245,.38+.015*Math.cos(M),.582,.038,.032,.02);function Y(M,q,st,_t,dt,zt=d){let Qt=new Kr;for(let ut=0;ut<10;ut++){let Xt=Math.PI/2+ut*Math.PI/5,Te=ut%2?dt*.42:dt,Dn=Math.cos(Xt)*Te,Hn=Math.sin(Xt)*Te;ut?Qt.lineTo(Dn,Hn):Qt.moveTo(Dn,Hn)}return Qt.closePath(),gt(M,new zs(Qt,{depth:.026,bevelEnabled:!0,bevelSize:.007,bevelThickness:.005,bevelSegments:2}),zt,q,st,_t)}Y(hn,.4,.355,.588,.102);let it=["#c5798b","#748f89","#a78bcb","#cf624d","#a06472","#446d9b"].map(M=>u(M,.65));function W(M,q,st,_t,dt,zt,Qt){let ut=Z(M,q,st,_t);ut.rotation.y=Qt;let Xt=it[zt%it.length];pt(ut,Xt,0,dt*.43,0,dt,dt*.86,dt),pt(ut,Xt,0,dt*.88,0,dt*1.07,dt*.177,dt*1.07);let Te=dt*.155;return pt(ut,d,0,dt*.48,0,Te,dt*.955,dt*1.08),pt(ut,d,0,dt*.48,0,dt*1.08,dt*.955,Te),ft(ut,d,[[0,dt*.99,0],[-dt*.23,dt*1.2,-dt*.07],[-dt*.32,dt*1.11,.03],[0,dt*.99,0],[dt*.24,dt*1.2,dt*.1],[dt*.32,dt*1.1,-.02],[0,dt*.99,0]],.025*dt,25),ut}W(hn,-.82,.45,.18,.42,1,-.17),W(hn,-.57,.43,.38,.38,0,-.23),W(hn,-.57,.47,-.31,.54,2,.23),W(hn,-.76,.89,-.28,.27,3,.32),W(hn,-.22,.49,-.34,.39,5,.16),W(hn,-.19,.87,-.35,.24,1,-.16);let ct=Z(xe,2.35,.02,.04),vt=Z(ct);tt(vt,U,0,.77,0,.73,.39,.33,!0),tt(vt,P,.1,.63,.012,.48,.22,.32);let At=tt(vt,U,-.57,.75,0,.3,.32,.31),Lt=tt(vt,U,.42,.8,0,.35,.36,.34),Bt=tt(vt,P,-.69,1.03,.012,.24,.102,.123);Bt.rotation.z=-.54,et(vt,U,[.41,.78,0],[.59,1.26,0],.27,.22),tt(vt,P,.603,1.05,.015,.21,.31,.24);let wt=Z(vt,.6,1.32,0);wt.rotation.y=-.08,tt(wt,U,.11,.018,0,.4,.265,.275,!0),tt(wt,P,.365,-.08,.011,.29,.166,.232,!0);let Pt=u("#fa294c",.32,0,{emissive:"#ff3852",emissiveIntensity:.46});tt(wt,Pt,.63,-.05,.015,.115,.108,.124,!0),tt(wt,v,.647,0,.097,.036,.029,.019);let qt=Dt(wt,.655,-.046,.02,.53,"#ff4765",.59);for(let M of[-1,1]){let q=tt(wt,U,-.14,.175,M*.2,.206,.087,.096);q.rotation.z=-.39,q.rotation.y=M*.24;let st=tt(wt,u("#d78c80"),-.18,.187,M*.265,.121,.048,.018);st.rotation.z=-.45;let _t=tt(wt,x,.225,.057,M*.236,.043,.054,.019);tt(wt,new rn({color:"#fff4d8"}),.239,.075,M*.254,.012,.014,.006);let dt=M*.173;ft(wt,d,[[-.095,.22,dt],[-.15,.38,dt*1.22],[-.25,.51,dt*1.61],[-.25,.64,dt*1.75]],.034,20),ft(wt,d,[[-.19,.43,dt*1.31],[-.32,.47,dt*1.72],[-.402,.58,dt*1.94]],.026,14),ft(wt,d,[[-.23,.52,dt*1.56],[-.13,.57,dt*1.75],[-.109,.68,dt*1.81]],.025,14);let zt=tt(wt,u("#c68073"),.33,-.041,M*.234,.068,.026,.008);zt.rotation.y=M*.14}ft(wt,F,[[.27,-.157,.209],[.346,-.171,.2],[.425,-.151,.191]],.009,9);let Le=gt(vt,new Xi(.228,.047,10,36),G,.565,1.02,.008);Le.rotation.x=Math.PI/2-.235,tt(vt,d,.65,.905,.202,.073,.081,.069),Dt(vt,.65,.92,.24,.2,"#ffc16d",.24);let Oe=[];for(let M of[-.39,.441])for(let q of[-.194,.203]){let st=Z(vt,M,.64,q),_t=Z(st,0,-.29,0);et(st,U,[0,.01,0],[0,-.31,0],.099,.066),tt(_t,P,0,0,0,.068),et(_t,U,[0,0,0],[.027,-.242,0],.065,.042),tt(_t,F,.042,-.257,.013,.09,.078,.072),Oe.push([st,_t,M,q])}for(let M of[-.29,.28])ft(xe,d,[[1.02,.58,M],[1.36,.545,M],[1.84,.553,M],[2.34,.61,M*.89],[2.77,.94,M*.75]],.021,30);let ae=Z(t),Yt=Z(ae,0,.88,0),re=new Fs([[.38,-.244],[.43,-.21],[.422,-.17],[.364,-.1],[.305,.012],[.253,.12],[.223,.245],[.172,.377],[.07,.41]].map(([M,q])=>new lt(M,q)),48);gt(Yt,re,N);let Ue=gt(Yt,new Xi(.4,.0295,12,48),m,0,-.214,0);Ue.rotation.x=Math.PI/2,Ue.scale.y=.91;let Ke=gt(Yt,new Xi(.383,.0135,8,40),d,0,-.171,0);Ke.rotation.x=Math.PI/2,Ke.scale.y=.93;let kt=gt(Yt,new Xi(.277,.037,9,40),y,0,.014,0);kt.rotation.x=Math.PI/2,kt.scale.y=.95,Y(Yt,0,.043,.3,.088);for(let M of[.148,.222])tt(Yt,d,0,M,.25,.024,.023,.016);tt(Yt,v,0,.361,0,.105,.124,.1);let Ft=gt(Yt,new Xi(.139,.04,10,35),u("#d7888a"),0,.345,0);Ft.rotation.x=Math.PI/2;let zn=Z(Yt,.118,.306,.12);tt(zn,u("#cf7d87"),.039,-.081,.04,.068,.13,.033),zn.rotation.z=.36;let Ge=Z(Yt,0,.638,.013);/* Peanut Witch face review: procedural meshes, same head rig. */
tt(Ge,b,0,.027,-.107,.37,.369,.304,!0);
const faceMesh = tt(Ge,g,0,.004,.102,.316,.32,.286,!0);
const jawWidth = y => 1 - .105 * Math.pow(Math.max(0, -y), 1.28);
const faceShape = faceMesh.geometry.clone();
const facePositions = faceShape.attributes.position;
for (let vtx=0; vtx<facePositions.count; vtx++) {
  facePositions.setX(vtx,facePositions.getX(vtx)*jawWidth(facePositions.getY(vtx)));
}
faceShape.computeVertexNormals();
faceMesh.geometry=faceShape;
const faceZ = (X,Y) => {
  const y=(Y-.004)/.32;
  return .102+.286*Math.sqrt(Math.max(.001,1-(X/(.316*jawWidth(y)))**2-y*y));
};
function faceStrip(upper,lower,layer,material) {
  const pos=[];
  for (let j=0;j<32;j++) {
    const point=(k,fn)=>{const x=k/16-1,X=fn.width*x,Y=fn(x);return [X,Y,faceZ(X,Y)+layer];};
    const a=point(j,upper),bb=point(j,lower),cc=point(j+1,upper),dd=point(j+1,lower);
    pos.push(...a,...bb,...cc,...cc,...bb,...dd);
  }
  const geom=new Ne;
  geom.setAttribute('position',new Nt(pos,3));
  geom.computeVertexNormals();
  const mesh=gt(Ge,geom,material,0,0,0,!1);
  return mesh;
}
const blushCanvas=document.createElement('canvas');
blushCanvas.width=blushCanvas.height=64;
const blushContext=blushCanvas.getContext('2d');
const blushInk=blushContext.createRadialGradient(32,32,0,32,32,31);
blushInk.addColorStop(0,'rgba(218,108,133,.75)');
blushInk.addColorStop(.40,'rgba(221,118,140,.52)');
blushInk.addColorStop(.74,'rgba(229,133,150,.22)');
blushInk.addColorStop(1,'rgba(234,146,157,0)');
blushContext.fillStyle=blushInk; blushContext.fillRect(0,0,64,64);
const blushTex=new nr(blushCanvas); blushTex.colorSpace=an;
const blushMat=u('#ffffff',.83,0,{map:blushTex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});
const linerMat=u('#412431',.68),browMat=u('#63394d',.72);
for (const sign of [-1,1]) {
  tt(Ge,v,sign*.314,-.054,.095,.072,.097,.071);
  tt(Ge,g,sign*.339,-.057,.12,.035,.06,.036);
  const hair=tt(Ge,b,sign*.285,-.134,-.018,.122,.211,.177,!0);
  hair.rotation.z=sign*.15;
  tt(Ge,A,sign*.301,-.229,.046,.103,.088,.116,!0);
  tt(Ge,d,sign*.326,-.129,.2,.025,.029,.018);
  const patch=new pa(1,1,12,12),coords=patch.attributes.position;
  for(let k=0;k<coords.count;k++) {
    const xx=coords.getX(k),yy=coords.getY(k),X=sign*(.182+.195*xx),Y=-.086+.110*yy+.028*xx;
    coords.setXYZ(k,X,Y,faceZ(X,Y)+.0048);
  }
  if(sign===-1){const inds=patch.index.array;for(let k=0;k<inds.length;k+=3){const temp=inds[k];inds[k]=inds[k+1];inds[k+1]=temp;}}
  patch.computeVertexNormals();
  gt(Ge,patch,blushMat,0,0,0,!1);
  const closedEye=Z(Ge);
  const onSkin=(x,y,z=.013)=>[sign*x,y,faceZ(x,y)+z];
  const curve=(parent,material,pts,radius,segments=14)=>{const line=ft(parent,material,pts.map(p=>onSkin(...p)),radius,segments);line.castShadow=false;return line;};
  // A clay lid that follows the cheek, with small upward lashes at the outer corner.
  curve(closedEye,linerMat,[[.069,.018,.007],[.083,.033,.009],[.101,.043,.011],[.120,.046,.012],[.141,.041,.012],[.159,.028,.010],[.172,.014,.007]],.0080,22);
  curve(closedEye,linerMat,[[.157,.029,.011],[.171,.029,.011],[.184,.041,.008]],.0045);
  curve(closedEye,linerMat,[[.165,.022,.010],[.177,.021,.010],[.189,.028,.007]],.0035);
  curve(Ge,browMat,[[.068,.106,.009],[.102,.124,.014],[.138,.128,.014],[.170,.115,.009]],.009);
}
const nose=tt(Ge,v,0,-.043,faceZ(0,-.043)+.002,.037,.027,.028,!0);
nose.castShadow=false;
const smileHalf=.100;
const lipFn=fn=>Object.assign(fn,{width:smileHalf});
const mouthArch=s=>Math.max(0,1-s*s);
const mouthTop=lipFn(s=>-.119-.016*mouthArch(s));
const mouthBottom=lipFn(s=>-.119-.053*mouthArch(s));
const upperEdge=lipFn(s=>mouthTop(s)+mouthArch(s)*(.008+.006*Math.exp(-((Math.abs(s)-.34)**2)/.05)));
const lowerEdge=lipFn(s=>mouthBottom(s)-mouthArch(s)*.018);
faceStrip(upperEdge,lowerEdge,.009,u('#b65872',.75));
faceStrip(mouthTop,mouthBottom,.011,new rn({color:'#57283a',side:$n}));
const teeth=[];
for(let j=0;j<=16;j++){const X=(j/8-1)*.060,Y=mouthTop(X/smileHalf)-.005;teeth.push([X,Y,faceZ(X,Y)+.012]);}
const teethMesh=ft(Ge,u('#ffead0',.87),teeth,.0055,18);teethMesh.castShadow=false;
const lipGlow=ft(Ge,u('#e099a4',.82),[-.039,-.019,.005,.026,.045].map(X=>{const Y=lowerEdge(X/smileHalf)+.006;return [X,Y,faceZ(X,Y)+.010];}),.0027,16);
lipGlow.castShadow=false;
let zu=[[-.204,.177,.274,.125,.055,-.58],[-.098,.204,.308,.152,.064,-.43],[.032,.218,.306,.159,.06,.13],[.163,.179,.278,.162,.069,.53]];for(let[M,q,st,_t,dt,zt]of zu){let Qt=tt(Ge,b,M,q,st,_t,dt,.068,!0);Qt.rotation.z=zt}let Yi=Z(Ge,0,.255,0);Yi.rotation.z=.16,tt(Yi,_,0,.006,0,.487,.067,.405,!0);let Fu=gt(Yi,new Xi(.409,.033,12,52),y,0,.012,0);Fu.rotation.x=Math.PI/2,Fu.scale.y=.84;let Kt=new Fs([[.311,0],[.304,.075],[.262,.15],[.2,.264],[.142,.392],[.104,.51],[.061,.58],[.015,.6]].map(M=>new lt(...M)),45),sr=Kt.attributes.position;for(let M=0;M<sr.count;M++){let q=sr.getY(M);sr.setX(M,sr.getX(M)+.29*Math.pow(q/.6,2.35)),sr.setZ(M,sr.getZ(M)-.09*Math.pow(q/.6,1.2))}Kt.computeVertexNormals(),gt(Yi,Kt,p);let ei=gt(Yi,new Jr(.282,.308,.092,45,1,!0),y,0,.075,0);ei.rotation.z=.02;let Ji=Z(Yi,-.023,.089,.298);for(let M of[-.074,.074])pt(Ji,d,M,0,0,.022,.117,.032);for(let M of[-.05,.05])pt(Ji,d,0,M,0,.147,.022,.032);Y(Yi,.29,.308,.14,.055);/* Each sleeve is one mesh from shoulder to wrist. Its rounded elbow follows the rig. */
const sleeveRings=22,sleeveSides=20,sleeveFaces=[];
for(let ring=0;ring<sleeveRings;ring++) for(let k=0;k<sleeveSides;k++){
  const a=ring*sleeveSides+k,b=ring*sleeveSides+(k+1)%sleeveSides;
  sleeveFaces.push(a,b,a+sleeveSides,b,b+sleeveSides,a+sleeveSides);
}
const skin=u('#fcc7a3',.74), palmLine=u('#e9a894',.81);
function witchArm(side){
  const shoulder=Z(Yt,side*.18,.264,.049);
  const elbow=Z(shoulder,side*.192,-.159,.024);
  const wrist=Z(elbow,side*.202,-.038,.025);
  const geo=new Ne(), points=new Tn(new Float32Array((sleeveRings+1)*sleeveSides*3),3).setUsage(Av);
  geo.setAttribute('position',points);geo.setIndex(sleeveFaces);
  const sleeve=gt(shoulder,geo,_);sleeve.frustumCulled=false;
  const cuff=tt(elbow,m,side*.188,-.035,.023,.048,.065,.061);
  cuff.rotation.z=-side*.186;
  const palm=Z(wrist,0,0,.003);
  palm.scale.x=side; // Same palm, mirrored so each thumb lies on the inner side.
  tt(palm,skin,.004,0,0,.042,.049,.040,true);
  tt(palm,skin,.064,0,.006,.072,.062,.038,true);
  const fingers=[];
  for(const [y,len,r,splay] of [[-.046,.091,.018,-.12],[-.015,.112,.019,-.047],[.017,.118,.019,.04],[.048,.099,.017,.115]]){
    const base=Z(palm,.104,y,.008);
    const tip=Z(base,len*.51,0,0);
    tt(base,skin,len*.26,0,0,len*.44,r,r,true);
    tt(tip,skin,len*.22,0,0,len*.47,r*.91,r*.91,true);
    fingers.push({base,tip,splay});
  }
  const thumb=Z(palm,.05,.045,.01);
  tt(thumb,skin,.035,0,0,.057,.022,.022,true);
  ft(palm,palmLine,[[.047,.032,.036],[.065,.016,.044],[.071,-.003,.046]],.0027,10).castShadow=false;
  return {side,shoulder,elbow,wrist,palm,fingers,thumb,geo,points,
    start:ot(-side*.072,.022,-.011),end:ot(0,0,0),before:ot(0,0,0),after:ot(0,0,0),
    center:ot(0,0,0),dir:ot(0,0,0),radial:ot(0,0,0),depth:ot(0,0,0)};
}
function drawSleeve(arm){
  const {elbow,wrist,geo,points,start,end,before,after,center,dir,radial,depth}=arm;
  const joint=elbow.position;
  end.copy(wrist.position).applyQuaternion(elbow.quaternion).add(joint);
  before.copy(start).lerp(joint,.77);after.copy(joint).lerp(end,.27);
  for(let j=0;j<=sleeveRings;j++){
    const x=j/sleeveRings;
    if(x<.42){center.copy(start).lerp(before,x/.42);dir.subVectors(before,start);}
    else if(x<.66){
      const q=(x-.42)/.24,p=1-q;
      center.copy(before).multiplyScalar(p*p).addScaledVector(joint,2*p*q).addScaledVector(after,q*q);
      dir.copy(joint).sub(before).multiplyScalar(p).addScaledVector(after,q).addScaledVector(joint,-q);
    }else{center.copy(after).lerp(end,(x-.66)/.34);dir.subVectors(end,after);}
    dir.normalize();radial.set(-dir.y,dir.x,0).normalize();depth.crossVectors(dir,radial);
    const radius=It(.099,.052,x)+.010*Math.sin(Math.PI*x);
    for(let k=0;k<sleeveSides;k++){
      const theta=k/sleeveSides*2*Math.PI,r=Math.cos(theta)*radius,d=Math.sin(theta)*radius*.94;
      points.setXYZ(j*sleeveSides+k,center.x+radial.x*r+depth.x*d,center.y+radial.y*r+depth.y*d,center.z+depth.z*d);
    }
  }
  points.needsUpdate=true;geo.computeVertexNormals();
}
const arms=[witchArm(-1),witchArm(1)],is=arms[0].shoulder,Ma=arms[1].shoulder;
let Fn=[];for(let M of[-1,1]){let q=Z(ae,M*.13,.66,0),st=Z(q,0,-.295,.021);et(q,C,[0,.07,0],[0,-.31,.02],.085,.071),tt(st,C,0,0,0,.072),et(st,C,[0,0,0],[0,-.218,.025],.073,.061),tt(st,y,M*.025,-.225,.05,.095,.11,.099),tt(st,y,M*.035,-.255,.112,.113,.084,.166,!0),tt(st,d,M*.035,-.214,.198,.027,.018,.016),Fn.push([q,st,M])}let ii=[];for(let M=0;M<14;M++){let q=-3.9+M*.2,st=-.1+X(M+254)*.78,_t=tt(t,k,q,-.057,st,.056+X(M+252)*.055,.007,.033+X(M+253)*.05);_t.castShadow=!1,_t.rotation.y=X(M+261)*Math.PI,ii.push(_t)}for(let M=0;M<10;M++){let q=-5.6+X(M+331)*12,st=3.8+X(M+338)*2.5,_t=tt(t,M%2===0?k:h,q,-.055,st,.15+X(M+388)*.15,.02,.052+X(M+343)*.04);_t.castShadow=!1,_t.rotation.y=X(M+342)*Math.PI}let Un=new ca;t.add(Un);let or=document.createElement("canvas");or.width=or.height=64;let zl=or.getContext("2d"),as=zl.createRadialGradient(32,32,3,32,32,31);as.addColorStop(0,"rgba(33,42,80,0.88)"),as.addColorStop(.55,"rgba(51,56,93,0.40)"),as.addColorStop(1,"rgba(39,47,81,0)"),zl.fillStyle=as,zl.fillRect(0,0,64,64);let Yv=new nr(or);Yv.colorSpace=an;function Jv(M,q,st,_t){let dt=new rn({map:Yv,transparent:!0,opacity:.52,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),zt=gt(Un,new pa(1,1),dt,M,-.048,q,!1);return zt.rotation.x=-Math.PI/2,zt.scale.set(st,_t,1),zt}let Hu=Jv(0,0,4.9,2),Gu=Jv(0,0,1.3,.86),Zv=[];for(let M=0;M<68;M++){let q=-8+X(M*8+177)*17,st=-10+X(M*8+180)*20,_t=.009+X(M*8+184)*.025,dt=tt(t,new rn({color:M%5===0?"#e6d6fc":"#eaf1ff",transparent:!0,opacity:.64}),st,0,q,_t);dt.castShadow=!1,Zv.push([dt,st,q,X(M*8+186)])}let Kv=[];for(let M=0;M<32;M++){let q=Dt(t,0,0,0,.17+X(M+804)*.3,"#dce6ff",0);Kv.push([q,M])}let mp=[];for(let M=0;M<38;M++){let q=Dt(t,0,0,0,.14+X(M+392)*.23,M%5===0?"#ffc980":"#fff1c0",0);M%3===0&&(q.material.map=Ut),mp.push([q,M,q.scale.x])}let Qv=[];for(let M=0;M<42;M++){let q=Dt(t,0,0,0,.16,M%4===0?"#c6b1ff":"#ffe2ad",0);M%3===0&&(q.material.map=Ut),Qv.push([q,M])}let $v=[],rs=44;for(let M=0;M<2;M++){let q=new Ne,st=new Float32Array(rs*2*3),_t=new Float32Array(rs*2*2),dt=[];for(let ut=0;ut<rs;ut++){for(let Xt=0;Xt<2;Xt++)_t[(ut*2+Xt)*2]=ut/(rs-1),_t[(ut*2+Xt)*2+1]=Xt;if(ut<rs-1){let Xt=ut*2;dt.push(Xt,Xt+1,Xt+2,Xt+1,Xt+3,Xt+2)}}q.setAttribute("position",new Tn(st,3).setUsage(Av)),q.setAttribute("uv",new Tn(_t,2)),q.setIndex(dt);let zt=new Qn({transparent:!0,side:$n,depthWrite:!1,blending:Vs,uniforms:{lit:{value:0},shift:{value:M}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;uniform float lit,shift;void main(){float f=(1.-smoothstep(.17,1.,vUv.x))*smoothstep(0.,.09,vUv.x);float cc=exp(-abs(vUv.y-.5)*11.);float edge=exp(-abs(vUv.y-.5)*3.);vec3 gold=mix(vec3(.99,.64,.28),vec3(.96,.44,.91),shift);vec3 blue=mix(vec3(.56,.81,1.),vec3(.50,.67,1.),shift);gl_FragColor=vec4(mix(gold,blue,vUv.x*.81),lit*f*(cc*.95+edge*.17));}"}),Qt=new gn(q,zt);Qt.frustumCulled=!1,t.add(Qt),$v.push({m:Qt,pos:st})}let ty=[];for(let M=0;M<2;M++){let q=new rn({color:M===0?"#ffdb99":"#a7e4ff",transparent:!0,opacity:0,depthWrite:!1,blending:Vs,side:$n}),st=gt(t,new Ml(.965,1,52),q,0,-.02,0,!1);st.rotation.x=-Math.PI/2,ty.push(st)}let ey=[];for(let M=0;M<26;M++){let q=Dt(t,0,0,0,.145,M%4===0?"#adfef3":"#ffdaa9",0);M%4===0&&(q.material.map=Ut),ey.push([q,M])}let ny=4,iy=4;function fT(M,q=!1,st=0,_t=0,dt=0){let zt=Math.max(4,Math.round(e.clientWidth)),Qt=Math.max(4,Math.round(e.clientHeight));(zt!==ny||Qt!==iy)&&(ny=zt,iy=Qt,n.setSize(zt,Qt,!1),i.aspect=zt/Qt,i.updateProjectionMatrix()),w.value=M+dt*.35,S.value=q?.55:.82+.18*Math.sin(M*1.6);let ut=M;
ut<3.62?M=ut/3.62*1.03:ut<4.23?M=1.03+(ut-3.62)/.61*.2:ut<5.46?M=1.23+(ut-4.23)/1.23*.67:M=1.9+(ut-5.46)*.78;let Xt=1-rt(ut/3.88),Te=ut<3.54?0:Math.exp(-4.8*(ut-3.54));rr.intensity=q?11.6+Math.sin(dt*1.7)*.45:15+Te*14+1.2*Math.sin(ut*2.6);for(let[$t,Gt]of Ks.entries())Gt.material.opacity=.33+.31*(.5+.5*Math.sin((ut+dt*.4)*2.9+$t*.83))+Te*.18;let Dn=Mt(M/1.03),Hn=Math.pow(1-Dn,1.63),lr=M>1.03?Math.sin(Math.PI*rt((M-1.03)/.32))*.09:0;xe.position.set(-1.1-1.23*Hn-.17*Xt,-.044+2.59*Hn+lr,-.47+.47*rt(Dn)-.37*Xt),xe.rotation.z=-.13*Hn+.038*Math.sin(ut*2.9)*Xt+.047*lr,ct.position.y=.015-.042*rt((M-.92)/.25),wt.rotation.z=-.085*Hn+.055*Math.sin(4.7*M),vt.rotation.z=.045*Math.sin(M*9)*(1-rt((M-1)/.24));for(let[$t,Gt,_e,te]of Oe){let pe=_e+te>0?1:-1,Ie=1-rt((M-.88)/.3);$t.rotation.z=Ie*(.28+.43*Math.sin(ut*8+pe*1.5))+pe*.09,Gt.rotation.z=Ie*(-.47+.23*Math.cos(ut*8+pe*2))-.11}let Gn=rt((M-1.23)/.67),pT=M>1.23&&M<1.9?Math.sin((M-1.23)/.67*Math.PI)*.24:0,cr=rt((M-1.88)/.29);ae.position.set(xe.position.x+.11+Gn*.21,xe.position.y+.305*(1-Gn)+pT-.045*cr,xe.position.z+.16+1.55*Gn),ae.rotation.set(-.07*Hn+.14*Math.sin(Gn*Math.PI)-.045*cr,.18-.31*Gn-.11*cr,.13*Math.sin(Gn*Math.PI)-.11*Hn),ae.scale.setScalar(.94),Yt.rotation.x=-.16*(1-Gn)+.084*Math.sin(Gn*Math.PI)-.035*cr,Yt.rotation.z=.015*Math.sin(4.3*M),Ge.rotation.set(.025*Math.cos(4.5*M)+.062*cr,-.065+.59*cr,-.09+.109*cr);
/* Raise both hands, with a slight offset and relaxed elbows; keep the sleigh grip closed. */
const riding=1-rt((ut-4.23)/1.02);
for(const arm of arms){
  const {side,shoulder,elbow,wrist,fingers,thumb}=arm;
  const lead=side>0?0:.115;
  const wave=rt((ut-5.49-lead)/.44)*(1-rt((ut-8.23+lead*.25)/.45));
  const beat=Math.sin((ut-5.62-lead)*8.8);
  const lift=.98+.11*beat+(side>0?.064:0);
  const tuck=side>0?.43:.44;
  shoulder.rotation.set(It(.11*wave,-.85,riding),side*.03*wave,side*It(It(-.59,lift,wave),-tuck,riding));
  elbow.rotation.set(0,It(-side*.07*wave,.3,riding),side*It(It(-.07,.42+.095*beat,wave),-.15,riding));
  wrist.rotation.set(-.045*wave,side*It(.10,-.19,wave),side*(.19+.27*beat)*wave);
  const open=rt((wave-.20)/.70), curl=1-open;
  for(const {base,tip,splay} of fingers){
    base.rotation.set(0,-.91*curl,splay*open);
    tip.rotation.y=-1.23*curl;
  }
  thumb.rotation.set(0,-.23*curl,It(-.52,1.12,open));
}
for(let[$t,Gt,_e]of Fn)$t.position.x=_e*.13,$t.rotation.z=_e*(.17+.16*cr)+Math.sin(Gn*Math.PI)*_e*.12,$t.rotation.x=-(1-Gn)*1.02+Math.sin(Gn*Math.PI)*_e*.3,Gt.rotation.x=(1-Gn)*1.29-.2*Math.sin(Gn*Math.PI);let ay=5.53,ba=Mt((ut-ay)/(8.65-ay)),no=ba*ba*(3-2*ba),Vn=rt(ba/.13)*(1-rt((ba-.87)/.13));if(ba>0){let $t=ba*2.15*2*Math.PI,Gt=.25+.17*Vn;ae.position.x+=.98*no,ae.position.z+=2.36*no,ae.position.y+=Vn*(-.035+.038*(1-Math.cos(2*$t))),ae.rotation.y+=(Gt-ae.rotation.y)*rt(ba/.17),ae.rotation.z+=Math.sin($t)*.058*Vn,Yt.rotation.z+=Math.sin($t)*.078*Vn,Yt.rotation.x+=.071*Vn,Ge.rotation.y=-.14-.11*Vn,Ge.rotation.x+=Math.sin(2*$t+.7)*.033*Vn,is.rotation.x+=Math.sin($t+.65)*.078*Vn,Ma.rotation.x-=Math.sin($t+.65)*.078*Vn;for(let[_e,te,pe]of Fn){let Ie=(ba*2.17+(pe>0?.5:0))%1,kn=Ie>.54?(Ie-.54)/.46:0,Zi=Ie<=.54?.22-Ie/.54*.44:-.22+.44*rt(kn),ur=Ie>.54?Math.sin(Math.PI*kn)**1.32*.133:0,Ta=Zi*Vn,Vu=.54-ur*Vn,Hl=.295,io=.274,oy=Math.max(.26,Math.min(Hl+io-.001,Math.hypot(Ta,Vu))),vp=Math.acos((oy*oy-Hl*Hl-io*io)/(2*Hl*io)),gT=-Math.atan2(Ta,Vu)-Math.atan2(io*Math.sin(vp),Hl+io*Math.cos(vp));_e.position.x=pe*(.13-.023*Vn),_e.rotation.x+=gT*Vn,te.rotation.x+=vp*Vn,_e.rotation.z-=pe*.19*Vn}}
/* Two little jumps after the wave: crouch, lift both feet, and land. */
let hopHeight=0,hopDip=0,hopLift=0,hopSide=0;
for(const [launch,length,peak,side] of [[8.88,.51,.31,-1],[9.62,.44,.24,1]]){
  const progress=(ut-launch)/length;
  if(progress>=0&&progress<=1){
    const arc=4*progress*(1-progress);
    hopHeight=peak*arc;hopLift=arc;hopSide=side*arc;
  }else if(progress<0&&ut>launch-.20){
    hopDip=.092*Math.sin((ut-launch+.20)/.20*Math.PI);
  }else if(progress>1&&ut<launch+length+.20){
    hopDip=.075*Math.sin((ut-launch-length)/.20*Math.PI);
  }
}
ae.position.y+=hopHeight-hopDip;
ae.position.x+=.065*hopSide;
ae.rotation.z+=.085*hopSide;
Yt.rotation.x+=hopDip*1.5-.04*hopLift;
Yt.rotation.z+=.035*hopSide;
Yi.rotation.z=.16+.10*hopSide;
Ma.rotation.z+=.37*hopLift+.14*hopDip;
is.rotation.z-=.32*hopLift+.14*hopDip;
Ma.rotation.x-=.18*hopLift;is.rotation.x-=.22*hopLift;
for(const arm of arms) drawSleeve(arm);
for(const [hip,knee,side] of Fn){
  hip.rotation.x-=.43*hopLift+hopDip*2.9;
  hip.rotation.z-=side*.15*hopLift;
  knee.rotation.x+=.84*hopLift+hopDip*5.8;
}
qt.material.opacity=.53+.12*Math.sin(M*5.8),Hu.position.x=xe.position.x+1.1,Hu.position.z=xe.position.z,Hu.material.opacity=.51/(1+.9*xe.position.y),Gu.position.x=ae.position.x,Gu.position.z=ae.position.z,Gu.material.opacity=.48*Gn/(1+hopHeight*3.2);for(let[$t,Gt,_e]of Zt){let te=.5+.5*Math.sin(ut*(2.1+_e*2.7)+_e*14);$t.material.opacity=.31+Math.pow(te,1.8)*.63,$t.scale.set(Gt*(.79+te*.73),Gt*(.79+te*.73),1)}for(let[$t,Gt,_e,te]of Zv)$t.position.set(Gt+Math.sin(ut*.9+te*14)*.3+ut*.084,(te*8.1+8.1-ut*(.41+te*.31))%8.1,_e),$t.material.opacity=.27+te*.61;for(let[$t,Gt]of Kv){let _e=Gt>=21,te=_e?1.87:1.01,pe=M-te,Ie=Mt(pe/.75),kn=X(930+Gt)*Math.PI*2,Zi=.33+X(Gt+958)*.99,ur=_e?ae.position.x:xe.position.x+1.1,Ta=_e?ae.position.z:xe.position.z;$t.position.set(ur+Math.cos(kn)*Zi*Ie*1.35,Math.max(.035,.035+Math.sin(Math.PI*Ie)*(.13+X(997+Gt)*.25)),Ta+Math.sin(kn)*Zi*Ie*.82),$t.material.opacity=pe>0&&pe<.75?Math.sin(Ie*Math.PI)*.47:0}for(let[$t,Gt,_e]of mp){let te=X(Gt+424),pe=(ut*(.55+X(Gt+399)*.32)+te)%1,Ie=(1-rt((ut-2.96)/1.06))*Math.sin(pe*Math.PI);$t.position.set(xe.position.x-1.05-pe*(1.6+.6*te),xe.position.y+.79+pe*.55+Math.sin(ut*4+te*14)*(.17+.11*pe),xe.position.z+.15+X(Gt+458)*.8-.62*pe),$t.scale.setScalar(_e*(.63+Ie*1.1)),$t.material.opacity=Ie*(.26+.61*te)}for(let[$t,Gt]of Qv){let _e=Gt/41,te=(_e+ut*.5)%1,pe=.58+.42*Math.sin(ut*4.8+Gt*21.2),Ie=(1-rt((ut-3.42)/.69))*Math.sin(te*Math.PI),kn=ut*4.4-te*6.1;$t.position.set(xe.position.x-1.05-te*3.55,xe.position.y+.34+te*1.23+Math.sin(kn)*te*.57,xe.position.z+Math.cos(kn)*te*.92),$t.scale.setScalar(.11+.32*X(Gt+293)+.12*Ie),$t.material.opacity=q?0:Ie*(.41+.49*pe)}for(let[$t,{m:Gt,pos:_e}]of $v.entries())if(Gt.material.uniforms.lit.value=q?0:(1-rt((ut-3.36)/.64))*($t===0?.72:.48),Gt.visible=Gt.material.uniforms.lit.value>.008,Gt.visible){for(let te=0;te<rs;te++){let pe=te/(rs-1),Ie=ut*3.8-pe*5.6+$t*2.2,kn=xe.position.x-1.02-pe*4.25,Zi=xe.position.y+.46+pe*1.44+Math.sin(Ie)*.38*pe,ur=xe.position.z+.06+Math.cos(Ie)*.53,Ta=(.06+Math.sin(pe*Math.PI)*.21)*(1-pe*.54),Vu=te*6;_e.set([kn,Zi-Ta,ur-.03,kn,Zi+Ta,ur+.03],Vu)}Gt.geometry.attributes.position.needsUpdate=!0}for(let[$t,Gt]of ty.entries()){let _e=(ut-3.57-$t*.135)/.6,te=Mt(_e);Gt.position.x=xe.position.x+.08,Gt.position.z=xe.position.z+.2,Gt.scale.set(.53+te*2.15,.24+te*1.3,1),Gt.material.opacity=q||_e<=0||_e>=1?0:.46*Math.sin(Math.PI*te)*(1-te)}for(let[$t,Gt]of ey){let _e=Gt<12?3.58:5.36+Gt%4*.42,te=ut-_e,pe=Mt(te/1.05),Ie=X(Gt+158)*Math.PI*2,kn=Gt<12,Zi=.7+X(Gt+114)*1.75,ur=kn?xe.position.x+.65:ae.position.x-.25,Ta=kn?xe.position.z+.23:ae.position.z-.25;$t.position.set(ur+Math.cos(Ie)*pe*Zi,.04+Math.sin(pe*Math.PI)*(.19+.72*X(Gt+16)),Ta+Math.sin(Ie)*pe*Zi),$t.scale.setScalar(.14+.28*X(Gt+41)),$t.material.opacity=q||te<=0||te>=1.05?0:Math.sin(Math.PI*pe)*.85}xe.visible=!q,ae.visible=!q,Hu.visible=!q,Gu.visible=!q;for(let[$t]of mp)$t.visible=!q;let ry=rt((i.aspect-1.05)/.8),mT=rt((ut-3.05)/2.02),sy=rt((ut-5.42)/3.3),Fl=q?0:Xt;i.fov=It(38,31,ry)+Fl*2.5,i.position.set(2.05-1.15*mT-.65*no+st*.6,2.58+.58*Fl-.27*sy+_t*.3,10.4+.56*Fl-.54*sy+ry*1.4),i.lookAt(.34-.28*Fl-.44*no,1.51+.52*Fl-.24*no+.42*hopHeight,-.83+1.48*no),i.updateProjectionMatrix(),n.render(t,i)}return{draw:fT,dispose(){t.traverse(M=>{M.geometry?.dispose();let q=Array.isArray(M.material)?M.material:[M.material];for(let st of q)st?.map?.dispose(),st?.dispose()}),n.dispose()}}}var Iu=lT-dp;function uT({standalone:e=!1}={}){let[t,n]=(0,mt.useState)(()=>e?Sd(window.location.hash):""),[i,a]=(0,mt.useState)(""),[r,s]=(0,mt.useState)(""),[o,l]=(0,mt.useState)(""),[c,u]=(0,mt.useState)(!1),[d,h]=(0,mt.useState)(!1),[f,y]=(0,mt.useState)(!1),_=(0,mt.useRef)(null),v=(0,mt.useRef)(null),p=(0,mt.useRef)(null),m=(0,mt.useRef)(null),g=e&&r&&/^https?:$/.test(window.location.protocol)?iM(window.location.href,r):"",x=(0,mt.useRef)(null),b=(0,mt.useRef)(null),A=(0,mt.useRef)(null),seekControl=(0,mt.useRef)(null),seekPointer=(0,mt.useRef)(null),[C,N]=(0,mt.useState)("ready"),U=(0,mt.useRef)("ready"),[P,F]=(0,mt.useState)("loading"),G=(0,mt.useRef)(!1),[Q,V]=(0,mt.useState)(!1),$=(0,mt.useRef)(!1),K=(0,mt.useRef)(0),ot=(0,mt.useRef)({x:0,y:0}),Z=X=>{U.current=X,N(X)},seekPaint=()=>{const slider=seekControl.current;if(!slider)return;const progress=Math.round(K.current/Iu*1000);if(Number(slider.value)!==progress)slider.value=String(progress);slider.style.setProperty('--played',`${progress/10}%`);slider.setAttribute('aria-valuetext',`${(K.current).toFixed(1)}초 / ${Iu.toFixed(1)}초`)},seekAt=(ev,commit)=>{if($.current||!G.current||U.current==='ready')return;const value=Math.max(0,Math.min(1000,Number(ev.currentTarget.value)));K.current=value/1000*Iu;if(commit&&value===1000)Z('done');else if(U.current==='done'&&value<1000)Z('paused');seekPaint()},seekPointerAt=(ev,commit)=>{const box=ev.currentTarget.getBoundingClientRect();ev.currentTarget.value=String(Math.round(1000*Math.max(0,Math.min(1,(ev.clientX-box.left)/box.width))));seekAt(ev,commit)},gt=()=>{if($.current||!G.current){K.current=Iu,Z("done");return}K.current=0,Z("playing")},tt=()=>{K.current=Iu,Z("done")},pt=()=>{a(""),s(""),l(""),h(!1)},et=()=>{K.current=0,Z("ready")};(0,mt.useEffect)(()=>{if(!e)return;y(typeof navigator.share=="function");let X=()=>{n(Sd(window.location.hash)),u(!1),pt(),et()};return window.addEventListener("hashchange",X),()=>window.removeEventListener("hashchange",X)},[e]),(0,mt.useEffect)(()=>{e&&(document.title=Vc(t))},[t,e]),(0,mt.useEffect)(()=>{d&&_.current&&(_.current.focus(),_.current.select())},[d]);let ft=()=>{let X=xd(i);if(!X){s(""),l("\uC774\uB984\uC774\uB098 \uBCC4\uBA85\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694."),v.current?.focus();return}a(X),s(X),l(""),h(!1)},Mt=()=>{r&&(n(r),u(!0),pt(),et(),requestAnimationFrame(()=>{p.current?.scrollIntoView({block:"center"}),m.current?.focus({preventScroll:!0})}))},rt=async()=>{if(g)try{await navigator.clipboard.writeText(g),l("\uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694. \uC6D0\uD558\uB294 \uB300\uD654\uBC29\uC5D0 \uBD99\uC5EC\uB123\uC73C\uC138\uC694.")}catch{h(!0),l("\uB9C1\uD06C\uB97C \uC120\uD0DD\uD574 \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694.")}},It=async()=>{if(!(!g||!f))try{await navigator.share({title:Vc(r),text:"\uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uC778\uC0AC\uB97C \uB2F4\uC558\uC5B4\uC694.",url:g})}catch(X){(!(X instanceof Error)||X.name!=="AbortError")&&await rt()}};return(0,mt.useEffect)(()=>{let X=!1,L=!1,T=0,z=0,O=0,S=!0,w=null,I=matchMedia("(prefers-reduced-motion: reduce)"),D=()=>{$.current=I.matches,V(I.matches),I.matches?(F("still"),(U.current==="playing"||U.current==="paused")&&tt()):w&&G.current?F("yes"):L||(F("loading"),ht())};I.addEventListener?.("change",D);let J=typeof IntersectionObserver=="function"?new IntersectionObserver(bt=>{S=bt.some(Rt=>Rt.isIntersecting)}):null;b.current&&J?.observe(b.current);let H=x.current,k=bt=>{bt.preventDefault(),G.current=!1,F("no"),cancelAnimationFrame(T),(U.current==="playing"||U.current==="paused")&&tt()};H?.addEventListener("webglcontextlost",k);async function ht(){L=!0;try{if(await document.fonts.load("400 90px BagelSign","\uB9C8\uB140\uC758 \uB730"),X||!H||$.current)return;w=cT(H),w.draw(dp,!0),G.current=!0,F("yes"),T=requestAnimationFrame(Tt)}catch{X||(G.current=!1,F($.current?"still":"no"))}finally{L=!1}}let yt=0,at=0;function Tt(bt){if(X||!w)return;let Rt=z?Math.min(.2,(bt-z)/1e3):0;if(z=bt,S){U.current==="playing"&&seekPointer.current===null&&(K.current=Math.min(Iu,K.current+Rt),K.current>=Iu&&Z("done"));let Dt=U.current==="playing"?30:65;bt-O>=Dt&&(O=bt,yt+=(ot.current.x-yt)*.1,at+=(ot.current.y-at)*.1,(!$.current||U.current!=="ready")&&w.draw(dp+K.current,U.current==="ready",$.current?0:yt,$.current?0:at,$.current?0:bt*.001),A.current&&(A.current.style.transform=`scaleX(${(K.current/Iu).toFixed(4)})`),seekPaint())}T=requestAnimationFrame(Tt)}return D(),()=>{X=!0,cancelAnimationFrame(T),J?.disconnect(),I.removeEventListener?.("change",D),H?.removeEventListener("webglcontextlost",k),w?.dispose()}},[]),mt.default.createElement($S,{lang:"ko"},mt.default.createElement("div",{className:"witch-demo"},mt.default.createElement("div",{ref:p,className:"witch-title"},mt.default.createElement(tM,{title:Vc(t),fact:"\uC6A9\uC778\uB9C8\uB140 \uACA8\uC6B8\uD3B8\uC9C0",intro:"\uBCC4\uC744 \uB20C\uB7EC \uC370\uB9E4\uB97C \uBD88\uB7EC\uBCF4\uC138\uC694."}),c&&mt.default.createElement("p",{className:"witch-trial"},"\uBC1B\uB294 \uD654\uBA74 \uBBF8\uB9AC\uBCF4\uAE30 ",mt.default.createElement("button",{type:"button",className:"witch-quiet",onClick:()=>{n(e?Sd(window.location.hash):""),u(!1),pt(),et()}},"\uC6D0\uB798 \uCE74\uB4DC\uB85C"))),mt.default.createElement("div",{ref:b,className:"witch-theatre","data-phase":C,"data-engine":P,onPointerMove:X=>{if(X.pointerType==="touch"&&!(X.buttons>0))return;let L=X.currentTarget.getBoundingClientRect();ot.current={x:(X.clientX-L.left)/L.width-.5,y:(X.clientY-L.top)/L.height-.5}},onPointerLeave:()=>{ot.current={x:0,y:0}}},C==="done"&&P!=="yes"?mt.default.createElement("picture",null,mt.default.createElement("source",{media:"(min-width: 650px)",srcSet:"./witch-3d-ending-wide-hop-v1.jpg"}),mt.default.createElement("img",{className:"witch-poster",src:"./witch-3d-ending-hop-v1.jpg",alt:"폴짝 뛰고 내려선 땅콩마녀가 눈웃음으로 전하는 마지막 인사"})):mt.default.createElement("img",{className:"witch-poster",src:aM,alt:"\uB208 \uB0B4\uB9AC\uB294 \uB9C8\uB140\uC758 \uB730 \uC55E\uC5D0 \uB3C4\uCC29\uD558\uB294 \uB545\uCF69\uB9C8\uB140\uC640 \uB8E8\uB3CC\uD504 \uC370\uB9E4"}),mt.default.createElement("canvas",{ref:x,className:"witch-canvas","aria-hidden":"true"}),mt.default.createElement("div",{className:"witch-shade","aria-hidden":"true"}),mt.default.createElement("div",{className:"witch-mark","aria-hidden":"true"},mt.default.createElement("i",null)," WINTER POST ",mt.default.createElement("span",null,"01")),C==="ready"&&mt.default.createElement("div",{className:"witch-launch"},mt.default.createElement("button",{type:"button",className:"witch-star",ref:m,onClick:gt,disabled:P==="loading","aria-label":P==="yes"&&!Q?"\uBCC4\uC744 \uB20C\uB7EC \uC120\uBB3C \uC5F4\uAE30":"\uC778\uC0AC \uBCF4\uAE30"},mt.default.createElement("svg",{viewBox:"0 0 64 64","aria-hidden":"true"},mt.default.createElement("path",{d:"M32 2c2.9 18.4 11.6 26.8 30 30-18.4 3.2-27.1 11.6-30 30C29.1 43.6 20.4 35.2 2 32 20.4 28.8 29.1 20.4 32 2Z",fill:"currentColor"}),mt.default.createElement("circle",{cx:"47.5",cy:"9",r:"1.6",fill:"currentColor"}))),mt.default.createElement("p",null,P==="loading"?"\uC7A5\uBA74\uC744 \uBD88\uB7EC\uC624\uB294 \uC911":P==="yes"&&!Q?"\uBCC4\uC744 \uB20C\uB7EC \uC120\uBB3C \uC5F4\uAE30":"\uBCC4\uC744 \uB20C\uB7EC \uC778\uC0AC \uBCF4\uAE30")),C==="paused"&&mt.default.createElement("div",{className:"witch-paused"},"\uC7A0\uAE50 \uBA48\uCDA4"),mt.default.createElement("div",{className:"witch-timeline","aria-hidden":"true"},mt.default.createElement("span",{ref:A})),C!=="ready"&&P==="yes"&&!Q&&mt.default.createElement("input",{ref:seekControl,type:"range",className:"witch-seek",min:0,max:1000,step:1,defaultValue:0,"aria-label":"영상 재생 위치",onInput:ev=>seekAt(ev,true),onPointerDown:ev=>{if(ev.button!==0||seekPointer.current!==null)return;ev.preventDefault();ev.currentTarget.focus({preventScroll:true});seekPointer.current=ev.pointerId;ev.currentTarget.setPointerCapture(ev.pointerId);seekPointerAt(ev,false)},onPointerMove:ev=>{if(seekPointer.current===ev.pointerId)seekPointerAt(ev,false)},onPointerUp:ev=>{if(seekPointer.current!==ev.pointerId)return;seekPointer.current=null;seekPointerAt(ev,true)},onPointerCancel:ev=>{if(seekPointer.current===ev.pointerId)seekPointer.current=null},onLostPointerCapture:ev=>{if(seekPointer.current===ev.pointerId)seekPointer.current=null}})),mt.default.createElement("div",{className:"witch-ctrl"},C==="ready"?mt.default.createElement("button",{type:"button",className:"witch-quiet",onClick:tt},"\uC6C0\uC9C1\uC784 \uC5C6\uC774 \uC778\uC0AC \uBCF4\uAE30"):null,C==="playing"||C==="paused"?mt.default.createElement(mt.default.Fragment,null,mt.default.createElement("button",{type:"button",className:"witch-quiet",onClick:()=>Z(C==="playing"?"paused":"playing")},C==="playing"?"\uC7A0\uAE50 \uBA48\uCDA4":"\uC774\uC5B4\uC11C \uBCF4\uAE30"),mt.default.createElement("button",{type:"button",className:"witch-quiet",onClick:tt},"\uC778\uC0AC \uBC14\uB85C \uBCF4\uAE30")):null,C==="done"&&P==="yes"&&!Q?mt.default.createElement("button",{type:"button",className:"witch-quiet",onClick:gt},"\uB2E4\uC2DC \uBCF4\uAE30"):null),P==="no"&&mt.default.createElement("p",{className:"witch-note",role:"status"},"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 3D \uC7A5\uBA74\uC744 \uC5F4 \uC218 \uC5C6\uC5B4\uC694. \uBCC4\uC744 \uB204\uB974\uAC70\uB098 \uC6C0\uC9C1\uC784 \uC5C6\uC774 \uC778\uC0AC \uBCF4\uAE30\uB97C \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."),C==="done"&&mt.default.createElement(mt.default.Fragment,null,mt.default.createElement("div",{className:"witch-letter","aria-live":"polite"},mt.default.createElement("span",{"aria-hidden":"true"},"\u2726"),mt.default.createElement("h2",null,"\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4!"),mt.default.createElement("p",null,"\uC62C\uD574\uB3C4 \uC815\uB9D0 \uC218\uACE0\uD588\uC5B4\uC694.",mt.default.createElement("br",null),"\uC624\uB298\uC740 \uB9C8\uC74C\uAE4C\uC9C0 \uB530\uB73B\uD55C \uBC24\uC774\uAE38."),mt.default.createElement("p",{className:"witch-signato"},nM(t))),mt.default.createElement("section",{className:"witch-forward","aria-labelledby":"witch-forward-title"},mt.default.createElement("p",{className:"witch-eyebrow","aria-hidden":"true"},"\u2726 \xA0 \uACA8\uC6B8 \uD3B8\uC9C0"),mt.default.createElement("h2",{id:"witch-forward-title"},"\uB0B4 \uC774\uB984\uC73C\uB85C \uC774\uC5B4 \uBCF4\uB0B4\uAE30"),mt.default.createElement("p",{className:"witch-forward-intro"},"\uC774\uB984\uC744 \uB2F4\uC544 \uC18C\uC911\uD55C \uC0AC\uB78C\uC5D0\uAC8C \uAC19\uC740 \uC120\uBB3C\uC744 \uBCF4\uB0B4 \uBCF4\uC138\uC694."),mt.default.createElement("label",{htmlFor:"witch-name"},"\uBCF4\uB0B4\uB294 \uC0AC\uB78C\uC758 \uC774\uB984 \uB610\uB294 \uBCC4\uBA85"),mt.default.createElement("div",{className:"witch-input-row"},mt.default.createElement("input",{id:"witch-name",maxLength:40,autoComplete:"off",placeholder:"\uC608: OO\uB9C8\uB140","aria-describedby":"witch-name-help",value:i,ref:v,onChange:X=>{a(X.target.value),s(""),l(""),h(!1)},onKeyDown:X=>{X.key==="Enter"&&!X.nativeEvent.isComposing&&(X.preventDefault(),ft())}}),mt.default.createElement("button",{type:"button",className:"witch-primary",onClick:ft},"\uB0B4 \uCE74\uB4DC \uB9CC\uB4E4\uAE30")),mt.default.createElement("p",{className:"witch-small",id:"witch-name-help"},"\uCD5C\uB300 20\uC790. \uC785\uB825\uD55C \uC774\uB984\uC774\uB098 \uBCC4\uBA85\uC740 \uACF5\uC720 \uB9C1\uD06C\uC5D0 \uB4E4\uC5B4\uAC00\uC694."),r&&mt.default.createElement("div",{className:"witch-output"},mt.default.createElement("p",{role:"status",className:"witch-ready"},Vc(r)),mt.default.createElement("div",{className:"witch-share-row"},mt.default.createElement("button",{type:"button",className:"witch-outline",onClick:Mt},"\uBC1B\uB294 \uD654\uBA74 \uBBF8\uB9AC\uBCF4\uAE30"),g&&mt.default.createElement("button",{type:"button",className:"witch-primary",onClick:()=>{rt()}},"\uB9C1\uD06C \uBCF5\uC0AC"),g&&f&&mt.default.createElement("button",{type:"button",className:"witch-outline",onClick:()=>{It()}},"\uACF5\uC720\uD558\uAE30")),d&&mt.default.createElement("input",{"aria-label":"\uACF5\uC720 \uB9C1\uD06C",type:"text",ref:_,value:g,readOnly:!0}),!e&&mt.default.createElement("p",{className:"witch-small"},"\uBE44\uACF5\uAC1C \uAC80\uC218\uC5D0\uC11C\uB294 \uBC1B\uB294 \uD654\uBA74\uC744 \uD655\uC778\uD560 \uC218 \uC788\uC5B4\uC694. \uB2E4\uB978 \uC0AC\uB78C\uC5D0\uAC8C \uBCF4\uB0B4\uB294 \uB9C1\uD06C\uB294 \uACF5\uAC1C \uD6C4\uC5D0 \uC5F4\uB824\uC694.")),o&&mt.default.createElement("p",{className:"witch-notice",role:"status"},o))),mt.default.createElement(eM,null,e?"\uC6A9\uC778\uB9C8\uB140 \xB7 \uB208 \uB0B4\uB9AC\uB294 \uACA8\uC6B8\uC758 \uD3B8\uC9C0":"\uBE44\uACF5\uAC1C \uAC80\uC218\uBCF8 \xB7 \uAE30\uC874 \uACF5\uAC1C \uCE74\uB4DC\uC640 \uBCC4\uAC1C\uC785\uB2C8\uB2E4.")))}(0,dT.createRoot)(document.getElementById("root")).render(hT.default.createElement(uT,{standalone:!0}));})();
