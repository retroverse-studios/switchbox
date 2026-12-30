(()=>{var Mb=Object.create;var oc=Object.defineProperty;var Eb=Object.getOwnPropertyDescriptor;var Tb=Object.getOwnPropertyNames;var Ab=Object.getPrototypeOf,Cb=Object.prototype.hasOwnProperty;var __=(i,e)=>()=>(i&&(e=i(i=0)),e);var Se=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),wd=(i,e)=>{for(var t in e)oc(i,t,{get:e[t],enumerable:!0})},g_=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Tb(e))!Cb.call(i,s)&&s!==t&&oc(i,s,{get:()=>e[s],enumerable:!(n=Eb(e,s))||n.enumerable});return i};var Rb=(i,e,t)=>(t=i!=null?Mb(Ab(i)):{},g_(e||!i||!i.__esModule?oc(t,"default",{value:i,enumerable:!0}):t,i)),st=i=>g_(oc({},"__esModule",{value:!0}),i);var rt={};wd(rt,{__addDisposableResource:()=>Lx,__assign:()=>du,__asyncDelegator:()=>Ex,__asyncGenerator:()=>Mx,__asyncValues:()=>Tx,__await:()=>mo,__awaiter:()=>xx,__classPrivateFieldGet:()=>Px,__classPrivateFieldIn:()=>Dx,__classPrivateFieldSet:()=>Ix,__createBinding:()=>pu,__decorate:()=>ux,__disposeResources:()=>Fx,__esDecorate:()=>fx,__exportStar:()=>vx,__extends:()=>cx,__generator:()=>yx,__importDefault:()=>Rx,__importStar:()=>Cx,__makeTemplateObject:()=>Ax,__metadata:()=>gx,__param:()=>dx,__propKey:()=>mx,__read:()=>lp,__rest:()=>hx,__rewriteRelativeImportExtension:()=>Ux,__runInitializers:()=>px,__setFunctionName:()=>_x,__spread:()=>bx,__spreadArray:()=>wx,__spreadArrays:()=>Sx,__values:()=>fu,default:()=>bT});function cx(i,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");ap(i,e);function t(){this.constructor=i}i.prototype=e===null?Object.create(e):(t.prototype=e.prototype,new t)}function hx(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t}function ux(i,e,t,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,n);else for(var o=i.length-1;o>=0;o--)(a=i[o])&&(r=(s<3?a(r):s>3?a(e,t,r):a(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r}function dx(i,e){return function(t,n){e(t,n,i)}}function fx(i,e,t,n,s,r){function a(p){if(p!==void 0&&typeof p!="function")throw new TypeError("Function expected");return p}for(var o=n.kind,c=o==="getter"?"get":o==="setter"?"set":"value",l=!e&&i?n.static?i:i.prototype:null,h=e||(l?Object.getOwnPropertyDescriptor(l,n.name):{}),u,f=!1,d=t.length-1;d>=0;d--){var g={};for(var x in n)g[x]=x==="access"?{}:n[x];for(var x in n.access)g.access[x]=n.access[x];g.addInitializer=function(p){if(f)throw new TypeError("Cannot add initializers after decoration has completed");r.push(a(p||null))};var _=(0,t[d])(o==="accessor"?{get:h.get,set:h.set}:h[c],g);if(o==="accessor"){if(_===void 0)continue;if(_===null||typeof _!="object")throw new TypeError("Object expected");(u=a(_.get))&&(h.get=u),(u=a(_.set))&&(h.set=u),(u=a(_.init))&&s.unshift(u)}else(u=a(_))&&(o==="field"?s.unshift(u):h[c]=u)}l&&Object.defineProperty(l,n.name,h),f=!0}function px(i,e,t){for(var n=arguments.length>2,s=0;s<e.length;s++)t=n?e[s].call(i,t):e[s].call(i);return n?t:void 0}function mx(i){return typeof i=="symbol"?i:"".concat(i)}function _x(i,e,t){return typeof e=="symbol"&&(e=e.description?"[".concat(e.description,"]"):""),Object.defineProperty(i,"name",{configurable:!0,value:t?"".concat(t," ",e):e})}function gx(i,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,e)}function xx(i,e,t,n){function s(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(h){try{l(n.next(h))}catch(u){a(u)}}function c(h){try{l(n.throw(h))}catch(u){a(u)}}function l(h){h.done?r(h.value):s(h.value).then(o,c)}l((n=n.apply(i,e||[])).next())})}function yx(i,e){var t={label:0,sent:function(){if(r[0]&1)throw r[1];return r[1]},trys:[],ops:[]},n,s,r,a=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return a.next=o(0),a.throw=o(1),a.return=o(2),typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function o(l){return function(h){return c([l,h])}}function c(l){if(n)throw new TypeError("Generator is already executing.");for(;a&&(a=0,l[0]&&(t=0)),t;)try{if(n=1,s&&(r=l[0]&2?s.return:l[0]?s.throw||((r=s.return)&&r.call(s),0):s.next)&&!(r=r.call(s,l[1])).done)return r;switch(s=0,r&&(l=[l[0]&2,r.value]),l[0]){case 0:case 1:r=l;break;case 4:return t.label++,{value:l[1],done:!1};case 5:t.label++,s=l[1],l=[0];continue;case 7:l=t.ops.pop(),t.trys.pop();continue;default:if(r=t.trys,!(r=r.length>0&&r[r.length-1])&&(l[0]===6||l[0]===2)){t=0;continue}if(l[0]===3&&(!r||l[1]>r[0]&&l[1]<r[3])){t.label=l[1];break}if(l[0]===6&&t.label<r[1]){t.label=r[1],r=l;break}if(r&&t.label<r[2]){t.label=r[2],t.ops.push(l);break}r[2]&&t.ops.pop(),t.trys.pop();continue}l=e.call(i,t)}catch(h){l=[6,h],s=0}finally{n=r=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}}function vx(i,e){for(var t in i)t!=="default"&&!Object.prototype.hasOwnProperty.call(e,t)&&pu(e,i,t)}function fu(i){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&i[e],n=0;if(t)return t.call(i);if(i&&typeof i.length=="number")return{next:function(){return i&&n>=i.length&&(i=void 0),{value:i&&i[n++],done:!i}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function lp(i,e){var t=typeof Symbol=="function"&&i[Symbol.iterator];if(!t)return i;var n=t.call(i),s,r=[],a;try{for(;(e===void 0||e-- >0)&&!(s=n.next()).done;)r.push(s.value)}catch(o){a={error:o}}finally{try{s&&!s.done&&(t=n.return)&&t.call(n)}finally{if(a)throw a.error}}return r}function bx(){for(var i=[],e=0;e<arguments.length;e++)i=i.concat(lp(arguments[e]));return i}function Sx(){for(var i=0,e=0,t=arguments.length;e<t;e++)i+=arguments[e].length;for(var n=Array(i),s=0,e=0;e<t;e++)for(var r=arguments[e],a=0,o=r.length;a<o;a++,s++)n[s]=r[a];return n}function wx(i,e,t){if(t||arguments.length===2)for(var n=0,s=e.length,r;n<s;n++)(r||!(n in e))&&(r||(r=Array.prototype.slice.call(e,0,n)),r[n]=e[n]);return i.concat(r||Array.prototype.slice.call(e))}function mo(i){return this instanceof mo?(this.v=i,this):new mo(i)}function Mx(i,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t.apply(i,e||[]),s,r=[];return s=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),o("next"),o("throw"),o("return",a),s[Symbol.asyncIterator]=function(){return this},s;function a(d){return function(g){return Promise.resolve(g).then(d,u)}}function o(d,g){n[d]&&(s[d]=function(x){return new Promise(function(_,p){r.push([d,x,_,p])>1||c(d,x)})},g&&(s[d]=g(s[d])))}function c(d,g){try{l(n[d](g))}catch(x){f(r[0][3],x)}}function l(d){d.value instanceof mo?Promise.resolve(d.value.v).then(h,u):f(r[0][2],d)}function h(d){c("next",d)}function u(d){c("throw",d)}function f(d,g){d(g),r.shift(),r.length&&c(r[0][0],r[0][1])}}function Ex(i){var e,t;return e={},n("next"),n("throw",function(s){throw s}),n("return"),e[Symbol.iterator]=function(){return this},e;function n(s,r){e[s]=i[s]?function(a){return(t=!t)?{value:mo(i[s](a)),done:!1}:r?r(a):a}:r}}function Tx(i){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=i[Symbol.asyncIterator],t;return e?e.call(i):(i=typeof fu=="function"?fu(i):i[Symbol.iterator](),t={},n("next"),n("throw"),n("return"),t[Symbol.asyncIterator]=function(){return this},t);function n(r){t[r]=i[r]&&function(a){return new Promise(function(o,c){a=i[r](a),s(o,c,a.done,a.value)})}}function s(r,a,o,c){Promise.resolve(c).then(function(l){r({value:l,done:o})},a)}}function Ax(i,e){return Object.defineProperty?Object.defineProperty(i,"raw",{value:e}):i.raw=e,i}function Cx(i){if(i&&i.__esModule)return i;var e={};if(i!=null)for(var t=op(i),n=0;n<t.length;n++)t[n]!=="default"&&pu(e,i,t[n]);return yT(e,i),e}function Rx(i){return i&&i.__esModule?i:{default:i}}function Px(i,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?i!==e||!n:!e.has(i))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(i):n?n.value:e.get(i)}function Ix(i,e,t,n,s){if(n==="m")throw new TypeError("Private method is not writable");if(n==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?i!==e||!s:!e.has(i))throw new TypeError("Cannot write private member to an object whose class did not declare it");return n==="a"?s.call(i,t):s?s.value=t:e.set(i,t),t}function Dx(i,e){if(e===null||typeof e!="object"&&typeof e!="function")throw new TypeError("Cannot use 'in' operator on non-object");return typeof i=="function"?e===i:i.has(e)}function Lx(i,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var n,s;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");n=e[Symbol.asyncDispose]}if(n===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");n=e[Symbol.dispose],t&&(s=n)}if(typeof n!="function")throw new TypeError("Object not disposable.");s&&(n=function(){try{s.call(this)}catch(r){return Promise.reject(r)}}),i.stack.push({value:e,dispose:n,async:t})}else t&&i.stack.push({async:!0});return e}function Fx(i){function e(r){i.error=i.hasError?new vT(r,i.error,"An error was suppressed during disposal."):r,i.hasError=!0}var t,n=0;function s(){for(;t=i.stack.pop();)try{if(!t.async&&n===1)return n=0,i.stack.push(t),Promise.resolve().then(s);if(t.dispose){var r=t.dispose.call(t.value);if(t.async)return n|=2,Promise.resolve(r).then(s,function(a){return e(a),s()})}else n|=1}catch(a){e(a)}if(n===1)return i.hasError?Promise.reject(i.error):Promise.resolve();if(i.hasError)throw i.error}return s()}function Ux(i,e,t,n){if(typeof i=="string"&&/^\.\.?\//.test(i)){if(t)for(var s in t){var r=i.slice(-s.length);if(r===s||n&&r.toLowerCase()===s.toLowerCase()){var a=t[s];return a===s?i:i.slice(0,-s.length)+a}}return i.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i,function(o,c,l,h,u){return c?e?".jsx":".js":l&&(!h||!u)?o:l+h+"."+u.toLowerCase()+"js"})}return i}var ap,du,pu,yT,op,vT,bT,at=__(()=>{ap=function(i,e){return ap=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(t,n){t.__proto__=n}||function(t,n){for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(t[s]=n[s])},ap(i,e)};du=function(){return du=Object.assign||function(e){for(var t,n=1,s=arguments.length;n<s;n++){t=arguments[n];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},du.apply(this,arguments)};pu=Object.create?function(i,e,t,n){n===void 0&&(n=t);var s=Object.getOwnPropertyDescriptor(e,t);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[t]}}),Object.defineProperty(i,n,s)}:function(i,e,t,n){n===void 0&&(n=t),i[n]=e[t]};yT=Object.create?function(i,e){Object.defineProperty(i,"default",{enumerable:!0,value:e})}:function(i,e){i.default=e},op=function(i){return op=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},op(i)};vT=typeof SuppressedError=="function"?SuppressedError:function(i,e,t){var n=new Error(t);return n.name="SuppressedError",n.error=i,n.suppressed=e,n};bT={__extends:cx,__assign:du,__rest:hx,__decorate:ux,__param:dx,__esDecorate:fx,__runInitializers:px,__propKey:mx,__setFunctionName:_x,__metadata:gx,__awaiter:xx,__generator:yx,__createBinding:pu,__exportStar:vx,__values:fu,__read:lp,__spread:bx,__spreadArrays:Sx,__spreadArray:wx,__await:mo,__asyncGenerator:Mx,__asyncDelegator:Ex,__asyncValues:Tx,__makeTemplateObject:Ax,__importStar:Cx,__importDefault:Rx,__classPrivateFieldGet:Px,__classPrivateFieldSet:Ix,__classPrivateFieldIn:Dx,__addDisposableResource:Lx,__disposeResources:Fx,__rewriteRelativeImportExtension:Ux}});var Hl=Se(Ar=>{"use strict";Object.defineProperty(Ar,"__esModule",{value:!0});Ar.E_CANCELED=Ar.E_ALREADY_LOCKED=Ar.E_TIMEOUT=void 0;Ar.E_TIMEOUT=new Error("timeout while waiting for mutex to become available");Ar.E_ALREADY_LOCKED=new Error("mutex already locked");Ar.E_CANCELED=new Error("request for lock canceled")});var hp=Se(cp=>{"use strict";Object.defineProperty(cp,"__esModule",{value:!0});var Nx=(at(),st(rt)),ST=Hl(),wT=function(){function i(e,t){t===void 0&&(t=ST.E_CANCELED),this._value=e,this._cancelError=t,this._weightedQueues=[],this._weightedWaiters=[]}return i.prototype.acquire=function(e){var t=this;if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));return new Promise(function(n,s){t._weightedQueues[e-1]||(t._weightedQueues[e-1]=[]),t._weightedQueues[e-1].push({resolve:n,reject:s}),t._dispatch()})},i.prototype.runExclusive=function(e,t){return t===void 0&&(t=1),Nx.__awaiter(this,void 0,void 0,function(){var n,s,r;return Nx.__generator(this,function(a){switch(a.label){case 0:return[4,this.acquire(t)];case 1:n=a.sent(),s=n[0],r=n[1],a.label=2;case 2:return a.trys.push([2,,4,5]),[4,e(s)];case 3:return[2,a.sent()];case 4:return r(),[7];case 5:return[2]}})})},i.prototype.waitForUnlock=function(e){var t=this;if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));return new Promise(function(n){t._weightedWaiters[e-1]||(t._weightedWaiters[e-1]=[]),t._weightedWaiters[e-1].push(n),t._dispatch()})},i.prototype.isLocked=function(){return this._value<=0},i.prototype.getValue=function(){return this._value},i.prototype.setValue=function(e){this._value=e,this._dispatch()},i.prototype.release=function(e){if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));this._value+=e,this._dispatch()},i.prototype.cancel=function(){var e=this;this._weightedQueues.forEach(function(t){return t.forEach(function(n){return n.reject(e._cancelError)})}),this._weightedQueues=[]},i.prototype._dispatch=function(){for(var e,t=this._value;t>0;t--){var n=(e=this._weightedQueues[t-1])===null||e===void 0?void 0:e.shift();if(n){var s=this._value,r=t;this._value-=t,t=this._value+1,n.resolve([s,this._newReleaser(r)])}}this._drainUnlockWaiters()},i.prototype._newReleaser=function(e){var t=this,n=!1;return function(){n||(n=!0,t.release(e))}},i.prototype._drainUnlockWaiters=function(){for(var e=this._value;e>0;e--)this._weightedWaiters[e-1]&&(this._weightedWaiters[e-1].forEach(function(t){return t()}),this._weightedWaiters[e-1]=[])},i}();cp.default=wT});var kx=Se(up=>{"use strict";Object.defineProperty(up,"__esModule",{value:!0});var Ox=(at(),st(rt)),MT=hp(),ET=function(){function i(e){this._semaphore=new MT.default(1,e)}return i.prototype.acquire=function(){return Ox.__awaiter(this,void 0,void 0,function(){var e,t;return Ox.__generator(this,function(n){switch(n.label){case 0:return[4,this._semaphore.acquire()];case 1:return e=n.sent(),t=e[1],[2,t]}})})},i.prototype.runExclusive=function(e){return this._semaphore.runExclusive(function(){return e()})},i.prototype.isLocked=function(){return this._semaphore.isLocked()},i.prototype.waitForUnlock=function(){return this._semaphore.waitForUnlock()},i.prototype.release=function(){this._semaphore.isLocked()&&this._semaphore.release()},i.prototype.cancel=function(){return this._semaphore.cancel()},i}();up.default=ET});var dp=Se(_u=>{"use strict";Object.defineProperty(_u,"__esModule",{value:!0});_u.withTimeout=void 0;var mu=(at(),st(rt)),TT=Hl();function AT(i,e,t){var n=this;return t===void 0&&(t=TT.E_TIMEOUT),{acquire:function(s){if(s!==void 0&&s<=0)throw new Error("invalid weight ".concat(s,": must be positive"));return new Promise(function(r,a){return mu.__awaiter(n,void 0,void 0,function(){var o,c,l,h,u;return mu.__generator(this,function(f){switch(f.label){case 0:o=!1,c=setTimeout(function(){o=!0,a(t)},e),f.label=1;case 1:return f.trys.push([1,3,,4]),[4,i.acquire(s)];case 2:return l=f.sent(),o?(h=Array.isArray(l)?l[1]:l,h()):(clearTimeout(c),r(l)),[3,4];case 3:return u=f.sent(),o||(clearTimeout(c),a(u)),[3,4];case 4:return[2]}})})})},runExclusive:function(s,r){return mu.__awaiter(this,void 0,void 0,function(){var a,o;return mu.__generator(this,function(c){switch(c.label){case 0:a=function(){},c.label=1;case 1:return c.trys.push([1,,7,8]),[4,this.acquire(r)];case 2:return o=c.sent(),Array.isArray(o)?(a=o[1],[4,s(o[0])]):[3,4];case 3:return[2,c.sent()];case 4:return a=o,[4,s()];case 5:return[2,c.sent()];case 6:return[3,8];case 7:return a(),[7];case 8:return[2]}})})},release:function(s){i.release(s)},cancel:function(){return i.cancel()},waitForUnlock:function(s){if(s!==void 0&&s<=0)throw new Error("invalid weight ".concat(s,": must be positive"));return new Promise(function(r,a){var o=setTimeout(function(){return a(t)},e);i.waitForUnlock(s).then(function(){clearTimeout(o),r()})})},isLocked:function(){return i.isLocked()},getValue:function(){return i.getValue()},setValue:function(s){return i.setValue(s)}}}_u.withTimeout=AT});var Bx=Se(gu=>{"use strict";Object.defineProperty(gu,"__esModule",{value:!0});gu.tryAcquire=void 0;var CT=Hl(),RT=dp();function PT(i,e){return e===void 0&&(e=CT.E_ALREADY_LOCKED),(0,RT.withTimeout)(i,0,e)}gu.tryAcquire=PT});var xu=Se(ss=>{"use strict";Object.defineProperty(ss,"__esModule",{value:!0});ss.tryAcquire=ss.withTimeout=ss.Semaphore=ss.Mutex=void 0;var IT=(at(),st(rt)),DT=kx();Object.defineProperty(ss,"Mutex",{enumerable:!0,get:function(){return DT.default}});var LT=hp();Object.defineProperty(ss,"Semaphore",{enumerable:!0,get:function(){return LT.default}});var FT=dp();Object.defineProperty(ss,"withTimeout",{enumerable:!0,get:function(){return FT.withTimeout}});var UT=Bx();Object.defineProperty(ss,"tryAcquire",{enumerable:!0,get:function(){return UT.tryAcquire}});IT.__exportStar(Hl(),ss)});var zx=Se(fp=>{"use strict";Object.defineProperty(fp,"__esModule",{value:!0});var Vl=[];Vl[0]=function(){return function(){}};Vl[1]=function(i,e){return typeof e>"u"?i:function(n){i(n,e)}};function NT(i){return Vl[i]||(Vl[i]=OT(i)),Vl[i]}function OT(i){for(var e="return function dispatcher"+i+`(payload) {
`,t=[],n=[],s=0;s<i;s++)t.push("cb"+s),n.push("ctx"+s),e+="    cb"+s+"(payload, ctx"+s+`);
`;return e+="};",new(Function.bind.apply(Function,[void 0].concat(t.concat(n),[e])))}var kT=function(){function i(){this.hasHandlers=!1,this._handlers=[],this._contexts=[],this._createDispatcher()}return i.prototype.addHandler=function(e,t){return this.isHandlerAttached(e,t)||(this._handlers.push(e),this._contexts.push(t),this._createDispatcher(),this._updateHasHandlers()),this},i.prototype.removeHandler=function(e,t){var n=this._getHandlerIndex(e,t);return typeof n<"u"&&(this._handlers.splice(n,1),this._contexts.splice(n,1),this._createDispatcher(),this._updateHasHandlers()),this},i.prototype.isHandlerAttached=function(e,t){return typeof this._getHandlerIndex(e,t)<"u"},i.prototype._updateHasHandlers=function(){this.hasHandlers=!!this._handlers.length},i.prototype._getHandlerIndex=function(e,t){var n=this._handlers.length,s;for(s=0;s<n&&!(this._handlers[s]===e&&this._contexts[s]===t);s++);return s<n?s:void 0},i.prototype._createDispatcher=function(){this.dispatch=NT(this._handlers.length).apply(this,this._handlers.concat(this._contexts))},i}();fp.default=kT});var Ci=Se(pp=>{"use strict";Object.defineProperty(pp,"__esModule",{value:!0});var BT=zx();pp.Event=BT.default});var vu=Se(yu=>{"use strict";Object.defineProperty(yu,"__esModule",{value:!0});yu.default=void 0;var mp;(function(i){let e;(function(t){t.stopped="stopped",t.running="running",t.paused="paused",t.error="error"})(e=i.State||(i.State={}))})(mp||(mp={}));yu.default=mp});var Wx=Se(gp=>{"use strict";Object.defineProperty(gp,"__esModule",{value:!0});var zT=Ci(),Hx="resolve_transaction",Vx="reject_transaction",Gx="error",_p=function(){function i(e,t){t===void 0&&(t=0),this._dispatch=e,this._rpcTimeout=t,this.error=new zT.Event,this._rpcHandlers={},this._signalHandlers={},this._pendingTransactions={},this._nextTransactionId=0}return i.prototype.dispatch=function(e){var t=e;switch(t.type){case i.MessageType.signal:return this._handleSignal(t);case i.MessageType.rpc:return this._handeRpc(t);case i.MessageType.internal:return this._handleInternal(t);default:this._raiseError("invalid message type "+t.type)}},i.prototype.rpc=function(e,t,n){var s=this,r=this._nextTransactionId++;return this._dispatch({type:i.MessageType.rpc,transactionId:r,id:e,payload:t},n||void 0),new Promise(function(a,o){var c=s._pendingTransactions[r]={id:r,resolve:a,reject:o};s._rpcTimeout>0&&(s._pendingTransactions[r].timeoutHandle=setTimeout(function(){return s._transactionTimeout(c)},s._rpcTimeout))})},i.prototype.signal=function(e,t,n){return this._dispatch({type:i.MessageType.signal,id:e,payload:t},n||void 0),this},i.prototype.registerRpcHandler=function(e,t){if(this._rpcHandlers[e])throw new Error("rpc handler for "+e+" already registered");return this._rpcHandlers[e]=t,this},i.prototype.registerSignalHandler=function(e,t){return this._signalHandlers[e]||(this._signalHandlers[e]=[]),this._signalHandlers[e].push(t),this},i.prototype.deregisterRpcHandler=function(e,t){return this._rpcHandlers[e]&&delete this._rpcHandlers[e],this},i.prototype.deregisterSignalHandler=function(e,t){return this._signalHandlers[e]&&(this._signalHandlers[e]=this._signalHandlers[e].filter(function(n){return t!==n})),this},i.prototype._raiseError=function(e){this.error.dispatch(new Error(e)),this._dispatch({type:i.MessageType.internal,id:Gx,payload:e})},i.prototype._handleSignal=function(e){if(!this._signalHandlers[e.id])return this._raiseError("invalid signal "+e.id);this._signalHandlers[e.id].forEach(function(t){return t(e.payload)})},i.prototype._handeRpc=function(e){var t=this;if(!this._rpcHandlers[e.id])return this._raiseError("invalid rpc "+e.id);Promise.resolve(this._rpcHandlers[e.id](e.payload)).then(function(n){return t._dispatch({type:i.MessageType.internal,id:Hx,transactionId:e.transactionId,payload:n})},function(n){return t._dispatch({type:i.MessageType.internal,id:Vx,transactionId:e.transactionId,payload:n})})},i.prototype._handleInternal=function(e){var t=typeof e.transactionId<"u"?this._pendingTransactions[e.transactionId]:void 0;switch(e.id){case Hx:if(!t||typeof e.transactionId>"u")return this._raiseError("no pending transaction with id "+e.transactionId);t.resolve(e.payload),this._clearTransaction(this._pendingTransactions[e.transactionId]);break;case Vx:if(!t||typeof e.transactionId>"u")return this._raiseError("no pending transaction with id "+e.transactionId);this._pendingTransactions[e.transactionId].reject(e.payload),this._clearTransaction(this._pendingTransactions[e.transactionId]);break;case Gx:this.error.dispatch(new Error("remote error: "+e.payload));break;default:this._raiseError("unhandled internal message "+e.id);break}},i.prototype._transactionTimeout=function(e){e.reject("transaction timed out"),this._raiseError("transaction "+e.id+" timed out"),delete this._pendingTransactions[e.id]},i.prototype._clearTransaction=function(e){typeof e.timeoutHandle<"u"&&clearTimeout(e.timeoutHandle),delete this._pendingTransactions[e.id]},i}();(function(i){var e;(function(t){t[t.signal=0]="signal",t[t.rpc=1]="rpc",t[t.internal=2]="internal"})(e=i.MessageType||(i.MessageType={}))})(_p||(_p={}));gp.default=_p});var qx=Se(xp=>{"use strict";Object.defineProperty(xp,"__esModule",{value:!0});var HT=Wx();xp.RpcProvider=HT.default});var Xx=Se(bu=>{"use strict";Object.defineProperty(bu,"__esModule",{value:!0});bu.default=void 0;var yp=class{constructor(e,t,n,s,r){if(this._videoProxy=e,this._controlProxy=t,this._waveformChannels=n,this._pcmChannel=s,this._asyncIOProxy=r,this._config=null,this._waveformChannels.length!==2)throw new Error(`invalid channel count ${this._waveformChannels.length}`)}setConfig(e){this._config=e}getConfig(){return this._config}getVideo(){return this._videoProxy}getJoystick(e){return this._controlProxy.getJoystick(e)}getControlPanel(){return this._controlProxy.getControlPanel()}getPaddle(e){return this._controlProxy.getPaddle(e)}getWaveformChannels(){return this._waveformChannels}getPCMChannel(){return this._pcmChannel}getVideoProxy(){return this._videoProxy}getAsyncIO(){return this._asyncIOProxy}};bu.default=yp});var Yx=Se(Su=>{"use strict";Object.defineProperty(Su,"__esModule",{value:!0});Su.default=void 0;var vp=class{constructor(e,t,n){this._value=e,this._releaseCB=t,this._disposeCB=n,this._isAvailable=!1,this._isDisposed=!1}adopt(e){this._value=e}get(){return this._value}release(){this._releaseCB(this)}dispose(){this._disposeCB(this)}};Su.default=vp});var Sp=Se(wu=>{"use strict";Object.defineProperty(wu,"__esModule",{value:!0});wu.default=void 0;var VT=(at(),st(rt)),jx=Ci(),GT=VT.__importDefault(Yx()),bp=class{constructor(e){this._factory=e,this.event={release:new jx.Event,dispose:new jx.Event},this._pool=[],this._poolSize=0}get(){let e;if(this._poolSize===0){let t=this._factory();e=new GT.default(t,n=>this._releaseMember(n),n=>this._disposeMember(n))}else e=this._pool[--this._poolSize],e._isAvailable=!1;return e}_releaseMember(e){if(e._isAvailable)throw new Error("Trying to release an already released pool member");if(e._isDisposed)throw new Error("Trying to release an already disposed pool member");let t=this._poolSize++;this._pool[t]=e,e._isAvailable=!0,e._poolPosition=t,this.event.release.dispatch(e.get())}_disposeMember(e){if(e._isDisposed)throw new Error("Trying to dispose of an already disposed pool member");e._isAvailable&&(this._poolSize>1&&(this._pool[e._poolPosition]=this._pool[this._poolSize-1]),this._poolSize--),e._isDisposed=!0,this.event.dispose.dispatch(e.get())}};wu.default=bp});var ma=Se(Cr=>{"use strict";Object.defineProperty(Cr,"__esModule",{value:!0});Cr.SIGNAL_TYPE=Cr.RPC_TYPE=void 0;Cr.RPC_TYPE={emulationPause:"emulation/pause",emulationReset:"emulation/reset",emulationResume:"emulation/resume",emulationSetRateLimit:"emulation/setRateLimit",emulationStart:"emulation/start",emulationStop:"emulation/stop",emulationFetchLastError:"emulation/fetchLastError",getVideoParameters:"video/getParameters",getWaveformAudioParameters:i=>`audio/waveform/getParameters/${i}`,getPCMAudioParameters:i=>`audio/pcm/getParameters/${i}`,setup:"/setup"};Object.freeze(Cr.RPC_TYPE);Cr.SIGNAL_TYPE={emulationError:"emulation/error",emulationFrequencyUpdate:"emulation/frequencyUpdate",videoNewFrame:"video/newFrame",videoReturnSurface:"video/returnSurface",controlStateUpdate:"control/stateUpdate",waveformAudioVolumeChange:"audio/waveform/volumeChange",waveformAudioBufferChange:"audio/waveform/bufferChange",pcmAudioNewFrame:i=>`audio/pcm/newFrame/${i}`,pcmAudioTogglePause:i=>`audio/pcm/togglePause/${i}`,pcmAudioReturnFrame:i=>`audio/pcm/returnFrame/${i}`,audioStop:"audio/stop",messageFromAsyncIO:"asyncIO/messageFrom",messageToAsyncIO:"asyncIO/messageTo"};Object.freeze(Cr.SIGNAL_TYPE)});var Jx=Se(Mu=>{"use strict";Object.defineProperty(Mu,"__esModule",{value:!0});Mu.default=void 0;var $x=(at(),st(rt)),WT=Ci(),qT=$x.__importDefault(Sp()),wp=ma(),Mp=class i{constructor(e){this._rpc=e,this.newFrame=new WT.Event,this._framePool=new qT.default(()=>null),this._frameMap=null,this._active=!1,this._width=0,this._height=0,this._framePool.event.release.addHandler(i._onDisposeFrame,this)}init(){this._rpc.registerSignalHandler(wp.SIGNAL_TYPE.videoNewFrame,this._onNewFrame.bind(this))}start(){return $x.__awaiter(this,void 0,void 0,function*(){this._active&&this.stop();let e=yield this._rpc.rpc(wp.RPC_TYPE.getVideoParameters);this._active=!0,this._width=e.width,this._height=e.height,this._frameMap=new WeakMap})}stop(){this._active=!1}getWidth(){return this._width}getHeight(){return this._height}static _onDisposeFrame(e,t){if(!t._active)return;if(!t._frameMap.has(e)){console.warn("unknown imageData returned to proxy");return}let n=t._frameMap.get(e);t._frameMap.delete(e),t._rpc.signal(wp.SIGNAL_TYPE.videoReturnSurface,{id:n,buffer:e.data.buffer},[e.data.buffer])}_onNewFrame(e){if(!this._active){console.warn("video proxy deactivated: ignoring frame");return}if(this._width!==e.width||this._height!==e.height){console.warn("surface dimensions do not match; ignoring frame");return}let t=this._framePool.get(),n=new ImageData(new Uint8ClampedArray(e.buffer),e.width,e.height);t.adopt(n),this._frameMap.set(n,e.id),this.newFrame.dispatch(t)}};Mu.default=Mp});var Eu=Se(Tp=>{"use strict";Object.defineProperty(Tp,"__esModule",{value:!0});var Zx=Ci(),Ep=class{constructor(e=!1){this._state=e,this.stateChanged=new Zx.Event,this.beforeRead=new Zx.Event}read(){return this.beforeRead.dispatch(this),this._state}peek(){return this._state}toggle(e){this._state!==e&&(this._state=e,this.stateChanged.dispatch(e))}};Tp.default=Ep});var Kx=Se(Cp=>{"use strict";Object.defineProperty(Cp,"__esModule",{value:!0});var XT=(at(),st(rt)),Gl=XT.__importDefault(Eu()),Ap=class{constructor(){this._left=new Gl.default,this._right=new Gl.default,this._up=new Gl.default,this._down=new Gl.default,this._fire=new Gl.default}getLeft(){return this._left}getRight(){return this._right}getUp(){return this._up}getDown(){return this._down}getFire(){return this._fire}};Cp.default=Ap});var Qx=Se(Tu=>{"use strict";Object.defineProperty(Tu,"__esModule",{value:!0});Tu.default=void 0;var YT=(at(),st(rt)),Wl=YT.__importDefault(Eu()),Rp=class{constructor(){this._selectSwitch=new Wl.default,this._resetButton=new Wl.default,this._colorSwitch=new Wl.default,this._difficutlyP0=new Wl.default,this._difficutlyP1=new Wl.default}getSelectSwitch(){return this._selectSwitch}getResetButton(){return this._resetButton}getColorSwitch(){return this._colorSwitch}getDifficultySwitchP0(){return this._difficutlyP0}getDifficultySwitchP1(){return this._difficutlyP1}};Tu.default=Rp});var ey=Se(Ip=>{"use strict";Object.defineProperty(Ip,"__esModule",{value:!0});var jT=(at(),st(rt)),$T=Ci(),JT=jT.__importDefault(Eu()),Pp=class{constructor(){this.valueChanged=new $T.Event,this._fireSwitch=new JT.default,this._value=.5}setValue(e){this._value=e,this.valueChanged.dispatch(e)}getValue(){return this._value}getFire(){return this._fireSwitch}};Ip.default=Pp});var ty=Se(Au=>{"use strict";Object.defineProperty(Au,"__esModule",{value:!0});Au.default=void 0;var Lp=(at(),st(rt)),ZT=Lp.__importDefault(Kx()),KT=Lp.__importDefault(Qx()),QT=Lp.__importDefault(ey()),eA=ma(),Dp=class i{constructor(e){this._rpc=e,this._joysticks=new Array(2),this._paddles=new Array(4),this._controlPanel=new KT.default;for(let t=0;t<2;t++)this._joysticks[t]=new ZT.default;for(let t=0;t<4;t++)this._paddles[t]=new QT.default}sendUpdate(){this._rpc.signal(eA.SIGNAL_TYPE.controlStateUpdate,{joystickState:this._joysticks.map(i._joystickState),paddleState:this._paddles.map(i._paddleState),controlPanelState:i._controlPanelState(this._controlPanel)})}getJoystick(e){if(e<0||e>1)throw new Error(`invalid joystick index ${e}`);return this._joysticks[e]}getControlPanel(){return this._controlPanel}getPaddle(e){if(e<0||e>3)throw new Error(`invalid paddle index ${e}`);return this._paddles[e]}static _joystickState(e){return{up:e.getUp().read(),down:e.getDown().read(),left:e.getLeft().read(),right:e.getRight().read(),fire:e.getFire().read()}}static _paddleState(e){return{value:e.getValue(),fire:e.getFire().read()}}static _controlPanelState(e){return{difficulty0:e.getDifficultySwitchP0().read(),difficulty1:e.getDifficultySwitchP1().read(),select:e.getSelectSwitch().read(),reset:e.getResetButton().read(),color:e.getColorSwitch().read()}}};Au.default=Dp});var ri=Se(Cu=>{"use strict";Object.defineProperty(Cu,"__esModule",{value:!0});Cu.default=void 0;var Fp;(function(i){class e{constructor(){this.a=0,this.x=0,this.y=0,this.s=0,this.p=0,this.flags=0,this.irq=!1,this.nmi=!1}}i.State=e})(Fp||(Fp={}));Cu.default=Fp});var pi=Se(Np=>{"use strict";Object.defineProperty(Np,"__esModule",{value:!0});var Up=class{constructor(){this.cycleType=0,this.address=0,this.value=0,this.pollInterrupts=!1,this.nextStep=null}read(e,t){return this.cycleType=0,this.address=t,this.nextStep=e,this}write(e,t,n){return this.cycleType=1,this.address=t,this.value=n,this.nextStep=e,this}poll(e){return this.pollInterrupts=e,this}};Np.default=Up});var mi=Se(_o=>{"use strict";Object.defineProperty(_o,"__esModule",{value:!0});_o.Immutable=_o.freezeImmutables=void 0;var Ru=Symbol("immutable properties");function tA(i){let e=i[Ru];if(e)for(let t of e)Object.defineProperty(i,t,{writable:!1,configurable:!1})}_o.freezeImmutables=tA;function iA(i,e){i[Ru]||Object.defineProperty(i,Ru,{value:[],writable:!1,enumerable:!1}),i[Ru].push(e)}_o.Immutable=iA});var iy=Se(Pu=>{"use strict";Object.defineProperty(Pu,"__esModule",{value:!0});Pu.boot=void 0;var li=(at(),st(rt)),nA=li.__importDefault(ri()),sA=li.__importDefault(pi()),rs=mi(),Pn=class{constructor(e){this.reset=()=>this._result.read(this._pre1Step,255),this._pre1Step=()=>this._result.read(this._pre2Step,255),this._pre2Step=()=>this._result.read(this._stack1Step,256),this._stack1Step=()=>this._result.read(this._stack2Step,511),this._stack2Step=()=>(this._state.s=253,this._result.read(this._stack3Step,510)),this._stack3Step=()=>this._result.read(this._readTargetLoStep,65532),this._readTargetLoStep=t=>(this._targetAddress=t,this._result.read(this._readTargetHiStep,65533)),this._readTargetHiStep=t=>(this._targetAddress|=t<<8,this._state.p=this._targetAddress,null),this._targetAddress=0,this._result=new sA.default,this._state=e,(0,rs.freezeImmutables)(this)}};li.__decorate([rs.Immutable,li.__metadata("design:type",Object)],Pn.prototype,"reset",void 0);li.__decorate([rs.Immutable,li.__metadata("design:type",Object)],Pn.prototype,"_pre1Step",void 0);li.__decorate([rs.Immutable,li.__metadata("design:type",Object)],Pn.prototype,"_pre2Step",void 0);li.__decorate([rs.Immutable,li.__metadata("design:type",Object)],Pn.prototype,"_stack1Step",void 0);li.__decorate([rs.Immutable,li.__metadata("design:type",Object)],Pn.prototype,"_stack2Step",void 0);li.__decorate([rs.Immutable,li.__metadata("design:type",Object)],Pn.prototype,"_stack3Step",void 0);li.__decorate([rs.Immutable,li.__metadata("design:type",Object)],Pn.prototype,"_readTargetLoStep",void 0);li.__decorate([rs.Immutable,li.__metadata("design:type",Object)],Pn.prototype,"_readTargetHiStep",void 0);li.__decorate([rs.Immutable,li.__metadata("design:type",Object)],Pn.prototype,"_result",void 0);li.__decorate([rs.Immutable,li.__metadata("design:type",nA.default.State)],Pn.prototype,"_state",void 0);var rA=i=>new Pn(i);Pu.boot=rA});var ny=Se(Rr=>{"use strict";Object.defineProperty(Rr,"__esModule",{value:!0});Rr.nmi=Rr.irq=Rr.brk=void 0;var Qt=(at(),st(rt)),aA=Qt.__importDefault(ri()),oA=Qt.__importDefault(pi()),Vn=mi(),qi=class{constructor(e,t,n){this.reset=()=>this._result.read(this._dummyRead,this._state.p),this._dummyRead=()=>(this._isBrk&&(this._state.p=this._state.p+1&65535),this._result.write(this._pushPch,256+this._state.s,this._state.p>>>8)),this._pushPch=()=>(this._state.s=this._state.s-1&255,this._result.write(this._pushPcl,256+this._state.s,this._state.p&255).poll(!0)),this._pushPcl=()=>(this._state.s=this._state.s-1&255,this._vector=this._state.nmi?65530:this._defaultVector,this._result.write(this._pushFlags,256+this._state.s,this._isBrk?this._state.flags|16:this._state.flags&-17)),this._pushFlags=()=>(this._state.s=this._state.s-1&255,this._result.read(this._fetchPcl,this._vector)),this._fetchPcl=s=>(this._state.flags|=4,this._state.p=s,this._result.read(this._fetchPch,++this._vector)),this._fetchPch=s=>(this._state.p=this._state.p|s<<8,this._state.nmi=this._state.irq=!1,null),this._vector=0,this._result=new oA.default,this._state=e,this._defaultVector=t,this._isBrk=n,(0,Vn.freezeImmutables)(this)}};Qt.__decorate([Vn.Immutable,Qt.__metadata("design:type",Object)],qi.prototype,"reset",void 0);Qt.__decorate([Vn.Immutable,Qt.__metadata("design:type",Object)],qi.prototype,"_dummyRead",void 0);Qt.__decorate([Vn.Immutable,Qt.__metadata("design:type",Object)],qi.prototype,"_pushPch",void 0);Qt.__decorate([Vn.Immutable,Qt.__metadata("design:type",Object)],qi.prototype,"_pushPcl",void 0);Qt.__decorate([Vn.Immutable,Qt.__metadata("design:type",Object)],qi.prototype,"_pushFlags",void 0);Qt.__decorate([Vn.Immutable,Qt.__metadata("design:type",Object)],qi.prototype,"_fetchPcl",void 0);Qt.__decorate([Vn.Immutable,Qt.__metadata("design:type",Object)],qi.prototype,"_fetchPch",void 0);Qt.__decorate([Vn.Immutable,Qt.__metadata("design:type",Object)],qi.prototype,"_result",void 0);Qt.__decorate([Vn.Immutable,Qt.__metadata("design:type",aA.default.State)],qi.prototype,"_state",void 0);Qt.__decorate([Vn.Immutable,Qt.__metadata("design:type",Number)],qi.prototype,"_defaultVector",void 0);Qt.__decorate([Vn.Immutable,Qt.__metadata("design:type",Boolean)],qi.prototype,"_isBrk",void 0);var lA=i=>new qi(i,65534,!0);Rr.brk=lA;var cA=i=>new qi(i,65534,!1);Rr.irq=cA;var hA=i=>new qi(i,65530,!1);Rr.nmi=hA});var kp=Se(vs=>{"use strict";Object.defineProperty(vs,"__esModule",{value:!0});vs.irq=vs.nmi=vs.brk=vs.boot=void 0;var uA=iy();Object.defineProperty(vs,"boot",{enumerable:!0,get:function(){return uA.boot}});var Op=ny();Object.defineProperty(vs,"brk",{enumerable:!0,get:function(){return Op.brk}});Object.defineProperty(vs,"nmi",{enumerable:!0,get:function(){return Op.nmi}});Object.defineProperty(vs,"irq",{enumerable:!0,get:function(){return Op.irq}})});var Bp=Se(go=>{"use strict";Object.defineProperty(go,"__esModule",{value:!0});go.default=void 0;var qs=class{constructor(e,t,n=t){this.operation=e,this.addressingMode=t,this.effectiveAddressingMode=n}getSize(){switch(this.effectiveAddressingMode){case 1:case 2:case 6:case 9:case 8:case 11:case 5:return 2;case 3:case 7:case 10:case 4:return 3;default:return 1}}};go.default=qs;(function(i){let e;(function(t){t[t.adc=0]="adc",t[t.and=1]="and",t[t.asl=2]="asl",t[t.bcc=3]="bcc",t[t.bcs=4]="bcs",t[t.beq=5]="beq",t[t.bit=6]="bit",t[t.bmi=7]="bmi",t[t.bne=8]="bne",t[t.bpl=9]="bpl",t[t.brk=10]="brk",t[t.bvc=11]="bvc",t[t.bvs=12]="bvs",t[t.clc=13]="clc",t[t.cld=14]="cld",t[t.cli=15]="cli",t[t.clv=16]="clv",t[t.cmp=17]="cmp",t[t.cpx=18]="cpx",t[t.cpy=19]="cpy",t[t.dec=20]="dec",t[t.dex=21]="dex",t[t.dey=22]="dey",t[t.eor=23]="eor",t[t.inc=24]="inc",t[t.inx=25]="inx",t[t.iny=26]="iny",t[t.jmp=27]="jmp",t[t.jsr=28]="jsr",t[t.lda=29]="lda",t[t.ldx=30]="ldx",t[t.ldy=31]="ldy",t[t.lsr=32]="lsr",t[t.nop=33]="nop",t[t.ora=34]="ora",t[t.pha=35]="pha",t[t.php=36]="php",t[t.pla=37]="pla",t[t.plp=38]="plp",t[t.rol=39]="rol",t[t.ror=40]="ror",t[t.rti=41]="rti",t[t.rts=42]="rts",t[t.sbc=43]="sbc",t[t.sec=44]="sec",t[t.sed=45]="sed",t[t.sei=46]="sei",t[t.sta=47]="sta",t[t.stx=48]="stx",t[t.sty=49]="sty",t[t.tax=50]="tax",t[t.tay=51]="tay",t[t.tsx=52]="tsx",t[t.txa=53]="txa",t[t.txs=54]="txs",t[t.tya=55]="tya",t[t.dop=56]="dop",t[t.top=57]="top",t[t.alr=58]="alr",t[t.axs=59]="axs",t[t.dcp=60]="dcp",t[t.lax=61]="lax",t[t.arr=62]="arr",t[t.slo=63]="slo",t[t.aax=64]="aax",t[t.lar=65]="lar",t[t.isc=66]="isc",t[t.aac=67]="aac",t[t.atx=68]="atx",t[t.rra=69]="rra",t[t.rla=70]="rla",t[t.invalid=71]="invalid"})(e=i.OperationMap||(i.OperationMap={})),i.opcodes=new Array(256)})(qs||(qs={}));go.default=qs;(function(i){let e;(function(t){for(let o=0;o<256;o++)i.opcodes[o]=new i(71,12);let n,s,r;for(let o=0;o<8;o++){switch(o){case 0:n=34;break;case 1:n=1;break;case 2:n=23;break;case 3:n=0;break;case 4:n=47;break;case 5:n=29;break;case 6:n=17;break;case 7:n=43;break}for(let c=0;c<8;c++){switch(c){case 0:s=8;break;case 1:s=2;break;case 2:s=1;break;case 3:s=3;break;case 4:s=11;break;case 5:s=6;break;case 6:s=10;break;case 7:s=7;break}n===47&&s===1&&(s=12),n!==71&&s!==12&&(r=o<<5|c<<2|1,i.opcodes[r]=new i(n,s))}}function a(o,c,l,h){if(i.opcodes[o].operation!==71)throw new Error("entry for opcode "+o+" already exists");i.opcodes[o]=new i(c,l,h)}a(6,2,2),a(10,2,0),a(14,2,3),a(22,2,6),a(30,2,7),a(38,39,2),a(42,39,0),a(46,39,3),a(54,39,6),a(62,39,7),a(70,32,2),a(74,32,0),a(78,32,3),a(86,32,6),a(94,32,7),a(102,40,2),a(106,40,0),a(110,40,3),a(118,40,6),a(126,40,7),a(134,48,2),a(142,48,3),a(150,48,9),a(162,30,1),a(166,30,2),a(174,30,3),a(182,30,9),a(190,30,10),a(198,20,2),a(206,20,3),a(214,20,6),a(222,20,7),a(230,24,2),a(238,24,3),a(246,24,6),a(254,24,7),a(36,6,2),a(44,6,3),a(76,27,3),a(108,27,4),a(132,49,2),a(140,49,3),a(148,49,6),a(160,31,1),a(164,31,2),a(172,31,3),a(180,31,6),a(188,31,7),a(192,19,1),a(196,19,2),a(204,19,3),a(224,18,1),a(228,18,2),a(236,18,3),a(16,9,5),a(48,7,5),a(80,11,5),a(112,12,5),a(144,3,5),a(176,4,5),a(208,8,5),a(240,5,5),a(0,10,0),a(32,28,0,3),a(64,41,0),a(96,42,0),a(8,36,0),a(40,38,0),a(72,35,0),a(104,37,0),a(136,22,0),a(168,51,0),a(200,26,0),a(232,25,0),a(24,13,0),a(56,44,0),a(88,15,0),a(120,46,0),a(152,55,0),a(184,16,0),a(216,14,0),a(248,45,0),a(138,53,0),a(154,54,0),a(170,50,0),a(186,52,0),a(202,21,0),a(234,33,0),a(26,33,0),a(58,33,0),a(90,33,0),a(122,33,0),a(218,33,0),a(250,33,0),a(4,56,2),a(20,56,6),a(52,56,6),a(68,56,2),a(84,56,6),a(100,56,2),a(116,56,6),a(128,56,1),a(130,56,1),a(137,56,1),a(194,56,1),a(212,56,6),a(226,56,1),a(244,56,6),a(12,57,3),a(28,57,7),a(60,57,7),a(92,57,7),a(124,57,7),a(220,57,7),a(252,57,7),a(235,43,1),a(75,58,1),a(203,59,1),a(199,60,2),a(215,60,6),a(207,60,3),a(223,60,7),a(219,60,10),a(195,60,8),a(211,60,11),a(167,61,2),a(183,61,9),a(175,61,3),a(191,61,10),a(163,61,8),a(179,61,11),a(107,62,1),a(7,63,2),a(23,63,6),a(15,63,3),a(31,63,7),a(27,63,10),a(3,63,8),a(19,63,11),a(135,64,2),a(151,64,9),a(131,64,8),a(143,64,3),a(187,65,10),a(231,66,2),a(247,66,6),a(239,66,3),a(255,66,7),a(251,66,10),a(227,66,8),a(243,66,11),a(11,67,1),a(43,67,1),a(171,68,1),a(103,69,2),a(119,69,6),a(111,69,3),a(127,69,7),a(123,69,10),a(99,69,8),a(115,69,11),a(39,70,2),a(55,70,6),a(47,70,3),a(63,70,7),a(59,70,10),a(35,70,8),a(51,70,11)})(e=i.__init||(i.__init={}))})(qs||(qs={}));go.default=qs});var sy=Se(Iu=>{"use strict";Object.defineProperty(Iu,"__esModule",{value:!0});Iu.absolute=void 0;var mn=(at(),st(rt)),dA=mn.__importDefault(ri()),fA=mn.__importDefault(pi()),_a=mi(),Xs=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchLo,this._state.p),this._fetchLo=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._result.read(this._fetchHi,this._state.p)),this._fetchHi=n=>(this._operand|=n<<8,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new fA.default,this._state=e,this._next=t,(0,_a.freezeImmutables)(this)}};mn.__decorate([_a.Immutable,mn.__metadata("design:type",Object)],Xs.prototype,"reset",void 0);mn.__decorate([_a.Immutable,mn.__metadata("design:type",Object)],Xs.prototype,"_fetchLo",void 0);mn.__decorate([_a.Immutable,mn.__metadata("design:type",Object)],Xs.prototype,"_fetchHi",void 0);mn.__decorate([_a.Immutable,mn.__metadata("design:type",Object)],Xs.prototype,"_result",void 0);mn.__decorate([_a.Immutable,mn.__metadata("design:type",dA.default.State)],Xs.prototype,"_state",void 0);mn.__decorate([_a.Immutable,mn.__metadata("design:type",Function)],Xs.prototype,"_next",void 0);var pA=(i,e)=>new Xs(i,e);Iu.absolute=pA});var ry=Se(xo=>{"use strict";Object.defineProperty(xo,"__esModule",{value:!0});xo.absoluteY=xo.absoluteX=void 0;var Wt=(at(),st(rt)),zp=Wt.__importDefault(ri()),mA=Wt.__importDefault(pi()),Gn=mi(),ki=class i{constructor(e,t,n=()=>null,s=!1){this.reset=()=>this._result.read(this._fetchLo,this._state.p),this._fetchLo=r=>(this._operand=r,this._state.p=this._state.p+1&65535,this._result.read(this._fetchHi,this._state.p)),this._fetchHi=r=>{this._operand|=r<<8,this._state.p=this._state.p+1&65535;let a=this._indexExtractor(this._state);return this._carry=(this._operand&255)+a>255,this._operand=this._operand&65280|this._operand+a&255,this._carry||this._writeOp?this._result.read(this._dereferenceAndCarry,this._operand):this._next(this._operand,this._state)},this._dereferenceAndCarry=r=>(this._carry&&(this._operand=this._operand+256&65535),this._next(this._operand,this._state)),this._operand=0,this._carry=!1,this._result=new mA.default,this._state=e,this._indexExtractor=t,this._next=n,this._writeOp=s,(0,Gn.freezeImmutables)(this)}static absoluteX(e,t,n){return new i(e,s=>s.x,t,n)}static absoluteY(e,t,n){return new i(e,s=>s.y,t,n)}};Wt.__decorate([Gn.Immutable,Wt.__metadata("design:type",Object)],ki.prototype,"reset",void 0);Wt.__decorate([Gn.Immutable,Wt.__metadata("design:type",Object)],ki.prototype,"_fetchLo",void 0);Wt.__decorate([Gn.Immutable,Wt.__metadata("design:type",Object)],ki.prototype,"_fetchHi",void 0);Wt.__decorate([Gn.Immutable,Wt.__metadata("design:type",Object)],ki.prototype,"_dereferenceAndCarry",void 0);Wt.__decorate([Gn.Immutable,Wt.__metadata("design:type",Object)],ki.prototype,"_result",void 0);Wt.__decorate([Gn.Immutable,Wt.__metadata("design:type",zp.default.State)],ki.prototype,"_state",void 0);Wt.__decorate([Gn.Immutable,Wt.__metadata("design:type",Function)],ki.prototype,"_indexExtractor",void 0);Wt.__decorate([Gn.Immutable,Wt.__metadata("design:type",Function)],ki.prototype,"_next",void 0);Wt.__decorate([Gn.Immutable,Wt.__metadata("design:type",Boolean)],ki.prototype,"_writeOp",void 0);Wt.__decorate([Gn.Immutable,Wt.__metadata("design:type",Function),Wt.__metadata("design:paramtypes",[zp.default.State,Function,Boolean]),Wt.__metadata("design:returntype",ki)],ki,"absoluteX",null);Wt.__decorate([Gn.Immutable,Wt.__metadata("design:type",Function),Wt.__metadata("design:paramtypes",[zp.default.State,Function,Boolean]),Wt.__metadata("design:returntype",ki)],ki,"absoluteY",null);var _A=(i,e,t)=>ki.absoluteX(i,e,t);xo.absoluteX=_A;var gA=(i,e,t)=>ki.absoluteY(i,e,t);xo.absoluteY=gA});var ay=Se(Du=>{"use strict";Object.defineProperty(Du,"__esModule",{value:!0});Du.dereference=void 0;var Wn=(at(),st(rt)),xA=Wn.__importDefault(pi()),yo=mi(),yA=Wn.__importDefault(ri()),Pr=class{constructor(e,t=()=>null){this.reset=n=>this._result.read(this._dereference,n),this._dereference=n=>this._next(n,this._state),this._result=new xA.default,this._next=t,this._state=e,(0,yo.freezeImmutables)(this)}};Wn.__decorate([yo.Immutable,Wn.__metadata("design:type",Object)],Pr.prototype,"reset",void 0);Wn.__decorate([yo.Immutable,Wn.__metadata("design:type",Object)],Pr.prototype,"_dereference",void 0);Wn.__decorate([yo.Immutable,Wn.__metadata("design:type",Object)],Pr.prototype,"_result",void 0);Wn.__decorate([yo.Immutable,Wn.__metadata("design:type",yA.default.State)],Pr.prototype,"_state",void 0);Wn.__decorate([yo.Immutable,Wn.__metadata("design:type",Function)],Pr.prototype,"_next",void 0);var vA=(i,e)=>new Pr(i,e);Du.dereference=vA});var oy=Se(Lu=>{"use strict";Object.defineProperty(Lu,"__esModule",{value:!0});Lu.immediate=void 0;var qn=(at(),st(rt)),bA=qn.__importDefault(ri()),SA=qn.__importDefault(pi()),vo=mi(),Ir=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchOperand,this._state.p),this._fetchOperand=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new SA.default,this._state=e,this._next=t,(0,vo.freezeImmutables)(this)}};qn.__decorate([vo.Immutable,qn.__metadata("design:type",Object)],Ir.prototype,"reset",void 0);qn.__decorate([vo.Immutable,qn.__metadata("design:type",Object)],Ir.prototype,"_fetchOperand",void 0);qn.__decorate([vo.Immutable,qn.__metadata("design:type",Object)],Ir.prototype,"_result",void 0);qn.__decorate([vo.Immutable,qn.__metadata("design:type",bA.default.State)],Ir.prototype,"_state",void 0);qn.__decorate([vo.Immutable,qn.__metadata("design:type",Function)],Ir.prototype,"_next",void 0);var wA=(i,e)=>new Ir(i,e);Lu.immediate=wA});var ly=Se(Fu=>{"use strict";Object.defineProperty(Fu,"__esModule",{value:!0});Fu.indexedIndirectX=void 0;var Ri=(at(),st(rt)),MA=Ri.__importDefault(ri()),EA=Ri.__importDefault(pi()),Ys=mi(),as=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=n=>(this._address=n,this._state.p=this._state.p+1&65535,this._result.read(this._addIndex,this._address)),this._addIndex=n=>(this._address=this._address+this._state.x&255,this._result.read(this._fetchLo,this._address)),this._fetchLo=n=>(this._operand=n,this._address=this._address+1&255,this._result.read(this._fetchHi,this._address)),this._fetchHi=n=>(this._operand|=n<<8,this._next(this._operand,this._state)),this._operand=0,this._address=0,this._result=new EA.default,this._state=e,this._next=t,(0,Ys.freezeImmutables)(this)}};Ri.__decorate([Ys.Immutable,Ri.__metadata("design:type",Object)],as.prototype,"reset",void 0);Ri.__decorate([Ys.Immutable,Ri.__metadata("design:type",Object)],as.prototype,"_fetchAddress",void 0);Ri.__decorate([Ys.Immutable,Ri.__metadata("design:type",Object)],as.prototype,"_addIndex",void 0);Ri.__decorate([Ys.Immutable,Ri.__metadata("design:type",Object)],as.prototype,"_fetchLo",void 0);Ri.__decorate([Ys.Immutable,Ri.__metadata("design:type",Object)],as.prototype,"_fetchHi",void 0);Ri.__decorate([Ys.Immutable,Ri.__metadata("design:type",Object)],as.prototype,"_result",void 0);Ri.__decorate([Ys.Immutable,Ri.__metadata("design:type",MA.default.State)],as.prototype,"_state",void 0);Ri.__decorate([Ys.Immutable,Ri.__metadata("design:type",Function)],as.prototype,"_next",void 0);var TA=(i,e)=>new as(i,e);Fu.indexedIndirectX=TA});var cy=Se(Uu=>{"use strict";Object.defineProperty(Uu,"__esModule",{value:!0});Uu.indirectIndexedY=void 0;var yi=(at(),st(rt)),AA=yi.__importDefault(ri()),CA=yi.__importDefault(pi()),bs=mi(),Xn=class{constructor(e,t=()=>null,n){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=s=>(this._address=s,this._state.p=this._state.p+1&65535,this._result.read(this._fetchLo,this._address)),this._fetchLo=s=>(this._operand=s,this._address=this._address+1&255,this._result.read(this._fetchHi,this._address)),this._fetchHi=s=>(this._operand|=s<<8,this._carry=(this._operand&255)+this._state.y>255,this._operand=this._operand&65280|this._operand+this._state.y&255,this._carry||this._writeOp?this._result.read(this._dereferenceAndCarry,this._operand):this._next(this._operand,this._state)),this._dereferenceAndCarry=s=>(this._carry&&(this._operand=this._operand+256&65535),this._next(this._operand,this._state)),this._operand=0,this._address=0,this._carry=!1,this._result=new CA.default,this._state=e,this._next=t,this._writeOp=n,(0,bs.freezeImmutables)(this)}};yi.__decorate([bs.Immutable,yi.__metadata("design:type",Object)],Xn.prototype,"reset",void 0);yi.__decorate([bs.Immutable,yi.__metadata("design:type",Object)],Xn.prototype,"_fetchAddress",void 0);yi.__decorate([bs.Immutable,yi.__metadata("design:type",Object)],Xn.prototype,"_fetchLo",void 0);yi.__decorate([bs.Immutable,yi.__metadata("design:type",Object)],Xn.prototype,"_fetchHi",void 0);yi.__decorate([bs.Immutable,yi.__metadata("design:type",Object)],Xn.prototype,"_dereferenceAndCarry",void 0);yi.__decorate([bs.Immutable,yi.__metadata("design:type",Object)],Xn.prototype,"_result",void 0);yi.__decorate([bs.Immutable,yi.__metadata("design:type",AA.default.State)],Xn.prototype,"_state",void 0);yi.__decorate([bs.Immutable,yi.__metadata("design:type",Function)],Xn.prototype,"_next",void 0);yi.__decorate([bs.Immutable,yi.__metadata("design:type",Boolean)],Xn.prototype,"_writeOp",void 0);var RA=(i,e,t)=>new Xn(i,e,t);Uu.indirectIndexedY=RA});var hy=Se(Nu=>{"use strict";Object.defineProperty(Nu,"__esModule",{value:!0});Nu.zeroPage=void 0;var Yn=(at(),st(rt)),PA=Yn.__importDefault(ri()),IA=Yn.__importDefault(pi()),bo=mi(),Dr=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new IA.default,this._state=e,this._next=t,(0,bo.freezeImmutables)(this)}};Yn.__decorate([bo.Immutable,Yn.__metadata("design:type",Object)],Dr.prototype,"reset",void 0);Yn.__decorate([bo.Immutable,Yn.__metadata("design:type",Object)],Dr.prototype,"_fetchAddress",void 0);Yn.__decorate([bo.Immutable,Yn.__metadata("design:type",Object)],Dr.prototype,"_result",void 0);Yn.__decorate([bo.Immutable,Yn.__metadata("design:type",PA.default.State)],Dr.prototype,"_state",void 0);Yn.__decorate([bo.Immutable,Yn.__metadata("design:type",Function)],Dr.prototype,"_next",void 0);var DA=(i,e)=>new Dr(i,e);Nu.zeroPage=DA});var uy=Se(So=>{"use strict";Object.defineProperty(So,"__esModule",{value:!0});So.zeroPageY=So.zeroPageX=void 0;var Xi=(at(),st(rt)),LA=Xi.__importDefault(ri()),FA=Xi.__importDefault(pi()),Lr=mi(),os=class i{constructor(e,t,n){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=s=>(this._operand=s,this._state.p=this._state.p+1&65535,this._result.read(this._addIndex,this._operand)),this._addIndex=s=>(this._operand=this._operand+this._indexExtractor(this._state)&255,this._next(this._operand,this._state)),this._operand=0,this._result=new FA.default,this._state=e,this._indexExtractor=t,this._next=n,(0,Lr.freezeImmutables)(this)}static zeroPageX(e,t=()=>null){return new i(e,n=>n.x,t)}static zeroPageY(e,t=()=>null){return new i(e,n=>n.y,t)}};Xi.__decorate([Lr.Immutable,Xi.__metadata("design:type",Object)],os.prototype,"reset",void 0);Xi.__decorate([Lr.Immutable,Xi.__metadata("design:type",Object)],os.prototype,"_fetchAddress",void 0);Xi.__decorate([Lr.Immutable,Xi.__metadata("design:type",Object)],os.prototype,"_addIndex",void 0);Xi.__decorate([Lr.Immutable,Xi.__metadata("design:type",Object)],os.prototype,"_result",void 0);Xi.__decorate([Lr.Immutable,Xi.__metadata("design:type",LA.default.State)],os.prototype,"_state",void 0);Xi.__decorate([Lr.Immutable,Xi.__metadata("design:type",Function)],os.prototype,"_next",void 0);Xi.__decorate([Lr.Immutable,Xi.__metadata("design:type",Function)],os.prototype,"_indexExtractor",void 0);var UA=(i,e)=>os.zeroPageX(i,e);So.zeroPageX=UA;var NA=(i,e)=>os.zeroPageY(i,e);So.zeroPageY=NA});var py=Se(ci=>{"use strict";Object.defineProperty(ci,"__esModule",{value:!0});ci.zeroPageY=ci.zeroPageX=ci.zeroPage=ci.indirectIndexedY=ci.indexedIndirectX=ci.immediate=ci.dereference=ci.absoluteY=ci.absoluteX=ci.absolute=void 0;var OA=sy();Object.defineProperty(ci,"absolute",{enumerable:!0,get:function(){return OA.absolute}});var dy=ry();Object.defineProperty(ci,"absoluteX",{enumerable:!0,get:function(){return dy.absoluteX}});Object.defineProperty(ci,"absoluteY",{enumerable:!0,get:function(){return dy.absoluteY}});var kA=ay();Object.defineProperty(ci,"dereference",{enumerable:!0,get:function(){return kA.dereference}});var BA=oy();Object.defineProperty(ci,"immediate",{enumerable:!0,get:function(){return BA.immediate}});var zA=ly();Object.defineProperty(ci,"indexedIndirectX",{enumerable:!0,get:function(){return zA.indexedIndirectX}});var HA=cy();Object.defineProperty(ci,"indirectIndexedY",{enumerable:!0,get:function(){return HA.indirectIndexedY}});var VA=hy();Object.defineProperty(ci,"zeroPage",{enumerable:!0,get:function(){return VA.zeroPage}});var fy=uy();Object.defineProperty(ci,"zeroPageX",{enumerable:!0,get:function(){return fy.zeroPageX}});Object.defineProperty(ci,"zeroPageY",{enumerable:!0,get:function(){return fy.zeroPageY}})});var my=Se(Ou=>{"use strict";Object.defineProperty(Ou,"__esModule",{value:!0});Ou.branch=void 0;var Yi=(at(),st(rt)),GA=Yi.__importDefault(ri()),WA=Yi.__importDefault(pi()),Fr=mi(),Ss=class{constructor(e,t){this.reset=()=>this._result.read(this._fetchTarget,this._state.p).poll(!0),this._fetchTarget=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._predicate(this._state.flags)?this._result.read(this._firstDummyRead,this._state.p):null),this._firstDummyRead=n=>(this._target=this._state.p+(this._operand&128?this._operand-256:this._operand)&65535,(this._target&65280)===(this._state.p&65280)?(this._state.p=this._target,null):this._result.read(this._secondDummyRead,this._state.p&65280|this._target&255).poll(!0)),this._secondDummyRead=n=>(this._state.p=this._target,null),this._target=0,this._operand=0,this._result=new WA.default,this._state=e,this._predicate=t,(0,Fr.freezeImmutables)(this)}};Yi.__decorate([Fr.Immutable,Yi.__metadata("design:type",Object)],Ss.prototype,"reset",void 0);Yi.__decorate([Fr.Immutable,Yi.__metadata("design:type",Object)],Ss.prototype,"_fetchTarget",void 0);Yi.__decorate([Fr.Immutable,Yi.__metadata("design:type",Object)],Ss.prototype,"_firstDummyRead",void 0);Yi.__decorate([Fr.Immutable,Yi.__metadata("design:type",Object)],Ss.prototype,"_secondDummyRead",void 0);Yi.__decorate([Fr.Immutable,Yi.__metadata("design:type",Object)],Ss.prototype,"_result",void 0);Yi.__decorate([Fr.Immutable,Yi.__metadata("design:type",GA.default.State)],Ss.prototype,"_state",void 0);Yi.__decorate([Fr.Immutable,Yi.__metadata("design:type",Function)],Ss.prototype,"_predicate",void 0);var qA=(i,e)=>new Ss(i,e);Ou.branch=qA});var _y=Se(ku=>{"use strict";Object.defineProperty(ku,"__esModule",{value:!0});ku.jsr=void 0;var ji=(at(),st(rt)),XA=ji.__importDefault(ri()),YA=ji.__importDefault(pi()),Ur=mi(),ws=class{constructor(e){this.reset=()=>this._result.read(this._fetchPcl,this._state.p),this._fetchPcl=t=>(this._addressLo=t,this._state.p=this._state.p+1&65535,this._result.read(this._dummyStackRead,256+this._state.s)),this._dummyStackRead=()=>this._result.write(this._pushPch,256+this._state.s,this._state.p>>>8),this._pushPch=()=>(this._state.s=this._state.s-1&255,this._result.write(this._pushPcl,256+this._state.s,this._state.p&255)),this._pushPcl=()=>(this._state.s=this._state.s-1&255,this._result.read(this._fetchPch,this._state.p)),this._fetchPch=t=>(this._state.p=this._addressLo|t<<8,null),this._addressLo=0,this._result=new YA.default,this._state=e,(0,Ur.freezeImmutables)(this)}};ji.__decorate([Ur.Immutable,ji.__metadata("design:type",Object)],ws.prototype,"_fetchPcl",void 0);ji.__decorate([Ur.Immutable,ji.__metadata("design:type",Object)],ws.prototype,"_dummyStackRead",void 0);ji.__decorate([Ur.Immutable,ji.__metadata("design:type",Object)],ws.prototype,"_pushPch",void 0);ji.__decorate([Ur.Immutable,ji.__metadata("design:type",Object)],ws.prototype,"_pushPcl",void 0);ji.__decorate([Ur.Immutable,ji.__metadata("design:type",Object)],ws.prototype,"_fetchPch",void 0);ji.__decorate([Ur.Immutable,ji.__metadata("design:type",Object)],ws.prototype,"_result",void 0);ji.__decorate([Ur.Immutable,ji.__metadata("design:type",XA.default.State)],ws.prototype,"_state",void 0);var jA=i=>new ws(i);ku.jsr=jA});var gy=Se(Bu=>{"use strict";Object.defineProperty(Bu,"__esModule",{value:!0});Bu.readModifyWrite=void 0;var $i=(at(),st(rt)),$A=$i.__importDefault(ri()),JA=$i.__importDefault(pi()),Nr=mi(),Ms=class{constructor(e,t){this.reset=n=>(this._address=n,this._result.read(this._read,n)),this._read=n=>(this._operand=n,this._result.write(this._dummyWrite,this._address,this._operand)),this._dummyWrite=n=>this._result.write(this._write,this._address,this._operation(this._operand,this._state)),this._write=()=>null,this._result=new JA.default,this._state=e,this._operation=t,(0,Nr.freezeImmutables)(this)}};$i.__decorate([Nr.Immutable,$i.__metadata("design:type",Object)],Ms.prototype,"reset",void 0);$i.__decorate([Nr.Immutable,$i.__metadata("design:type",Object)],Ms.prototype,"_read",void 0);$i.__decorate([Nr.Immutable,$i.__metadata("design:type",Object)],Ms.prototype,"_dummyWrite",void 0);$i.__decorate([Nr.Immutable,$i.__metadata("design:type",Object)],Ms.prototype,"_write",void 0);$i.__decorate([Nr.Immutable,$i.__metadata("design:type",Object)],Ms.prototype,"_result",void 0);$i.__decorate([Nr.Immutable,$i.__metadata("design:type",$A.default.State)],Ms.prototype,"_state",void 0);$i.__decorate([Nr.Immutable,$i.__metadata("design:type",Function)],Ms.prototype,"_operation",void 0);var ZA=(i,e)=>new Ms(i,e);Bu.readModifyWrite=ZA});var xy=Se(zu=>{"use strict";Object.defineProperty(zu,"__esModule",{value:!0});zu.rts=void 0;var Pi=(at(),st(rt)),KA=Pi.__importDefault(ri()),QA=Pi.__importDefault(pi()),js=mi(),ls=class{constructor(e){this.reset=()=>this._result.read(this._dummyOperandRead,this._state.p),this._dummyOperandRead=()=>this._result.read(this._dummyStackRead,256+this._state.s),this._dummyStackRead=()=>(this._state.s=this._state.s+1&255,this._result.read(this._popPcl,256+this._state.s)),this._popPcl=t=>(this._state.p=this._state.p&65280|t,this._state.s=this._state.s+1&255,this._result.read(this._popPch,256+this._state.s)),this._popPch=t=>(this._state.p=this._state.p&255|t<<8,this._result.read(this._incrementP,this._state.p)),this._incrementP=()=>(this._state.p=this._state.p+1&65535,null),this._result=new QA.default,this._state=e,(0,js.freezeImmutables)(this)}};Pi.__decorate([js.Immutable,Pi.__metadata("design:type",Object)],ls.prototype,"reset",void 0);Pi.__decorate([js.Immutable,Pi.__metadata("design:type",Object)],ls.prototype,"_dummyOperandRead",void 0);Pi.__decorate([js.Immutable,Pi.__metadata("design:type",Object)],ls.prototype,"_dummyStackRead",void 0);Pi.__decorate([js.Immutable,Pi.__metadata("design:type",Object)],ls.prototype,"_popPcl",void 0);Pi.__decorate([js.Immutable,Pi.__metadata("design:type",Object)],ls.prototype,"_popPch",void 0);Pi.__decorate([js.Immutable,Pi.__metadata("design:type",Object)],ls.prototype,"_incrementP",void 0);Pi.__decorate([js.Immutable,Pi.__metadata("design:type",Object)],ls.prototype,"_result",void 0);Pi.__decorate([js.Immutable,Pi.__metadata("design:type",KA.default.State)],ls.prototype,"_state",void 0);var e2=i=>new ls(i);zu.rts=e2});var yy=Se(Hu=>{"use strict";Object.defineProperty(Hu,"__esModule",{value:!0});Hu.nullaryOneCycle=void 0;var jn=(at(),st(rt)),t2=jn.__importDefault(ri()),i2=jn.__importDefault(pi()),wo=mi(),Or=class{constructor(e,t){this.reset=()=>this._result.read(this._executeOperation,this._state.p).poll(!0),this._executeOperation=()=>(this._operation(this._state),null),this._result=new i2.default,this._state=e,this._operation=t,(0,wo.freezeImmutables)(this)}};jn.__decorate([wo.Immutable,jn.__metadata("design:type",Object)],Or.prototype,"reset",void 0);jn.__decorate([wo.Immutable,jn.__metadata("design:type",Object)],Or.prototype,"_executeOperation",void 0);jn.__decorate([wo.Immutable,jn.__metadata("design:type",Object)],Or.prototype,"_result",void 0);jn.__decorate([wo.Immutable,jn.__metadata("design:type",t2.default.State)],Or.prototype,"_state",void 0);jn.__decorate([wo.Immutable,jn.__metadata("design:type",Function)],Or.prototype,"_operation",void 0);var n2=(i,e)=>new Or(i,e);Hu.nullaryOneCycle=n2});var vy=Se(Vu=>{"use strict";Object.defineProperty(Vu,"__esModule",{value:!0});Vu.pull=void 0;var Ji=(at(),st(rt)),kr=mi(),s2=Ji.__importDefault(pi()),r2=Ji.__importDefault(ri()),Es=class{constructor(e,t){this.reset=()=>this._result.read(this._dummyRead,this._state.p).poll(!0),this._dummyRead=()=>this._result.read(this._incrementS,256+this._state.s),this._incrementS=()=>(this._state.s=this._state.s+1&255,this._result.read(this._pull,256+this._state.s)),this._pull=n=>(this._operation(this._state,n),null),this._result=new s2.default,this._state=e,this._operation=t,(0,kr.freezeImmutables)(this)}};Ji.__decorate([kr.Immutable,Ji.__metadata("design:type",Object)],Es.prototype,"reset",void 0);Ji.__decorate([kr.Immutable,Ji.__metadata("design:type",Object)],Es.prototype,"_dummyRead",void 0);Ji.__decorate([kr.Immutable,Ji.__metadata("design:type",Object)],Es.prototype,"_incrementS",void 0);Ji.__decorate([kr.Immutable,Ji.__metadata("design:type",Object)],Es.prototype,"_pull",void 0);Ji.__decorate([kr.Immutable,Ji.__metadata("design:type",Object)],Es.prototype,"_result",void 0);Ji.__decorate([kr.Immutable,Ji.__metadata("design:type",r2.default.State)],Es.prototype,"_state",void 0);Ji.__decorate([kr.Immutable,Ji.__metadata("design:type",Function)],Es.prototype,"_operation",void 0);var a2=(i,e)=>new Es(i,e);Vu.pull=a2});var by=Se(Gu=>{"use strict";Object.defineProperty(Gu,"__esModule",{value:!0});Gu.push=void 0;var _n=(at(),st(rt)),ga=mi(),o2=_n.__importDefault(ri()),l2=_n.__importDefault(pi()),$s=class{constructor(e,t){this.reset=()=>this._result.read(this._dummyRead,this._state.p),this._dummyRead=()=>this._result.write(this._push,256+this._state.s,this._operation(this._state)),this._push=()=>(this._state.s=this._state.s-1&255,null),this._result=new l2.default,this._state=e,this._operation=t,(0,ga.freezeImmutables)(this)}};_n.__decorate([ga.Immutable,_n.__metadata("design:type",Object)],$s.prototype,"reset",void 0);_n.__decorate([ga.Immutable,_n.__metadata("design:type",Object)],$s.prototype,"_dummyRead",void 0);_n.__decorate([ga.Immutable,_n.__metadata("design:type",Object)],$s.prototype,"_push",void 0);_n.__decorate([ga.Immutable,_n.__metadata("design:type",Object)],$s.prototype,"_result",void 0);_n.__decorate([ga.Immutable,_n.__metadata("design:type",o2.default.State)],$s.prototype,"_state",void 0);_n.__decorate([ga.Immutable,_n.__metadata("design:type",Function)],$s.prototype,"_operation",void 0);var c2=(i,e)=>new $s(i,e);Gu.push=c2});var Sy=Se(Wu=>{"use strict";Object.defineProperty(Wu,"__esModule",{value:!0});Wu.rti=void 0;var Ii=(at(),st(rt)),h2=Ii.__importDefault(ri()),u2=Ii.__importDefault(pi()),Js=mi(),cs=class{constructor(e){this.reset=()=>this._result.read(this._dummyOperandRead,this._state.p),this._dummyOperandRead=()=>this._result.read(this._dummyStackRead,256+this._state.s),this._dummyStackRead=()=>(this._state.s=this._state.s+1&255,this._result.read(this._popP,256+this._state.s)),this._popP=t=>(this._state.flags=(t|32)&-17,this._state.s=this._state.s+1&255,this._result.read(this._popPcl,256+this._state.s)),this._popPcl=t=>(this._state.p=this._state.p&65280|t,this._state.s=this._state.s+1&255,this._result.read(this._popPch,256+this._state.s)),this._popPch=t=>(this._state.p=this._state.p&255|t<<8,null),this._result=new u2.default,this._state=e,(0,Js.freezeImmutables)(this)}};Ii.__decorate([Js.Immutable,Ii.__metadata("design:type",Object)],cs.prototype,"reset",void 0);Ii.__decorate([Js.Immutable,Ii.__metadata("design:type",Object)],cs.prototype,"_dummyOperandRead",void 0);Ii.__decorate([Js.Immutable,Ii.__metadata("design:type",Object)],cs.prototype,"_dummyStackRead",void 0);Ii.__decorate([Js.Immutable,Ii.__metadata("design:type",Object)],cs.prototype,"_popP",void 0);Ii.__decorate([Js.Immutable,Ii.__metadata("design:type",Object)],cs.prototype,"_popPcl",void 0);Ii.__decorate([Js.Immutable,Ii.__metadata("design:type",Object)],cs.prototype,"_popPch",void 0);Ii.__decorate([Js.Immutable,Ii.__metadata("design:type",Object)],cs.prototype,"_result",void 0);Ii.__decorate([Js.Immutable,Ii.__metadata("design:type",h2.default.State)],cs.prototype,"_state",void 0);var d2=i=>new cs(i);Wu.rti=d2});var wy=Se(qu=>{"use strict";Object.defineProperty(qu,"__esModule",{value:!0});qu.write=void 0;var Ts=(at(),st(rt)),f2=Ts.__importDefault(ri()),p2=Ts.__importDefault(pi()),ql=mi(),xa=class{constructor(e,t){this.reset=n=>this._result.write(()=>null,n,this._operation(this._state)),this._result=new p2.default,this._state=e,this._operation=t,(0,ql.freezeImmutables)(this)}};Ts.__decorate([ql.Immutable,Ts.__metadata("design:type",Object)],xa.prototype,"reset",void 0);Ts.__decorate([ql.Immutable,Ts.__metadata("design:type",Object)],xa.prototype,"_result",void 0);Ts.__decorate([ql.Immutable,Ts.__metadata("design:type",f2.default.State)],xa.prototype,"_state",void 0);Ts.__decorate([ql.Immutable,Ts.__metadata("design:type",Function)],xa.prototype,"_operation",void 0);var m2=(i,e)=>new xa(i,e);qu.write=m2});var My=Se(vi=>{"use strict";Object.defineProperty(vi,"__esModule",{value:!0});vi.write=vi.rti=vi.push=vi.pull=vi.nullaryOneCycle=vi.rts=vi.readModifyWrite=vi.jsr=vi.branch=void 0;var _2=my();Object.defineProperty(vi,"branch",{enumerable:!0,get:function(){return _2.branch}});var g2=_y();Object.defineProperty(vi,"jsr",{enumerable:!0,get:function(){return g2.jsr}});var x2=gy();Object.defineProperty(vi,"readModifyWrite",{enumerable:!0,get:function(){return x2.readModifyWrite}});var y2=xy();Object.defineProperty(vi,"rts",{enumerable:!0,get:function(){return y2.rts}});var v2=yy();Object.defineProperty(vi,"nullaryOneCycle",{enumerable:!0,get:function(){return v2.nullaryOneCycle}});var b2=vy();Object.defineProperty(vi,"pull",{enumerable:!0,get:function(){return b2.pull}});var S2=by();Object.defineProperty(vi,"push",{enumerable:!0,get:function(){return S2.push}});var w2=Sy();Object.defineProperty(vi,"rti",{enumerable:!0,get:function(){return w2.rti}});var M2=wy();Object.defineProperty(vi,"write",{enumerable:!0,get:function(){return M2.write}})});var Ay=Se(ct=>{"use strict";Object.defineProperty(ct,"__esModule",{value:!0});ct.aac=ct.isc=ct.aax=ct.slo=ct.rla=ct.rra=ct.axs=ct.dcp=ct.alr=ct.arr=ct.rorRmw=ct.rorImmediate=ct.rolRmw=ct.rolImmediate=ct.lsrRmw=ct.lsrImmediate=ct.sbc=ct.cmp=ct.bit=ct.aslRmw=ct.aslImmediate=ct.adc=ct.genUnary=ct.genNullary=ct.genRmw=void 0;function ya(i,e){e.flags=e.flags&-131|i&128|(i?0:2)}function E2(i,e,t){let n=t(i);return ya(n,e),n}ct.genRmw=E2;function T2(i,e){ya(e(i),i)}ct.genNullary=T2;function A2(i,e,t){return ya(t(i,e),e),null}ct.genUnary=A2;function Ey(i,e){if(e.flags&8){let t=(i&15)+(e.a&15)+(e.flags&1),n=(i>>>4)+(e.a>>>4)+(t>9?1:0);e.a=t%10|n%10<<4,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|(n>9?1:0)}else{let t=e.a+i+(e.flags&1),n=t&255;e.flags=e.flags&-196|n&128|(n?0:2)|t>>>8|(~(i^e.a)&(n^i)&128)>>>1,e.a=n}return null}ct.adc=Ey;function C2(i){let e=i.a;i.a=i.a<<1&255,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}ct.aslImmediate=C2;function R2(i,e){let t=i<<1&255;return e.flags=e.flags&-132|t&128|(t?0:2)|i>>>7,t}ct.aslRmw=R2;function P2(i,e){return e.flags=e.flags&-195|i&192|(i&e.a?0:2),null}ct.bit=P2;function I2(i,e,t){let n=t(e)+(~i&255)+1;e.flags=e.flags&-132|n&128|(n&255?0:2)|n>>>8}ct.cmp=I2;function Ty(i,e){if(e.flags&8){let t=(e.a&15)-(i&15)-(~e.flags&1),n=(e.a>>>4)-(i>>>4)-(t<0?1:0);e.a=(t<0?10+t:t)|(n<0?10+n:n)<<4,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|(n<0?0:1)}else{i=~i&255;let t=e.a+i+(e.flags&1),n=t&255;e.flags=e.flags&-196|n&128|(n?0:2)|t>>>8|(~(i^e.a)&(n^i)&128)>>>1,e.a=n}return null}ct.sbc=Ty;function D2(i){let e=i.a;i.a=i.a>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}ct.lsrImmediate=D2;function L2(i,e){let t=i>>>1;return e.flags=e.flags&-132|t&128|(t?0:2)|i&1,t}ct.lsrRmw=L2;function F2(i){let e=i.a;i.a=i.a<<1&255|i.flags&1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}ct.rolImmediate=F2;function U2(i,e){let t=i<<1&255|e.flags&1;return e.flags=e.flags&-132|t&128|(t?0:2)|i>>>7,t}ct.rolRmw=U2;function N2(i){let e=i.a;i.a=i.a>>>1|(i.flags&1)<<7,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}ct.rorImmediate=N2;function O2(i,e){let t=i>>>1|(e.flags&1)<<7;return e.flags=e.flags&-132|t&128|(t?0:2)|i&1,t}ct.rorRmw=O2;function k2(i,e){e.a=(e.a&i)>>>1|(e.flags&1?128:0),e.flags=e.flags&-196|(e.a&64)>>>6|(e.a?0:2)|e.a&128|e.a&64^(e.a&32)<<1}ct.arr=k2;function B2(i,e){let t=e.a&i;return e.a=t>>>1,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|t&1,null}ct.alr=B2;function z2(i,e){let t=i+255&255,n=e.a+(~t&255)+1;return e.flags=e.flags&-132|n&128|(n&255?0:2)|n>>>8,t}ct.dcp=z2;function H2(i,e){let t=(e.a&e.x)+(~i&255)+1;return e.x=t&255,e.flags=e.flags&-132|e.x&128|(e.x&255?0:2)|t>>>8,null}ct.axs=H2;function V2(i,e){let t=i>>>1|(e.flags&1)<<7;return e.flags=e.flags&-2|i&1,Ey(t,e),t}ct.rra=V2;function G2(i,e){let t=i<<1&255|e.flags&1;return e.flags=e.flags&-2|i>>>7,ya(e.a&=t,e),t}ct.rla=G2;function W2(i,e){e.flags=e.flags&-2|i>>>7;let t=i<<1&255;return e.a=e.a|t,ya(e.a,e),t}ct.slo=W2;function q2(i){let e=i.a&i.x;return ya(e,i),e}ct.aax=q2;function X2(i,e){let t=i+1&255;return Ty(t,e),t}ct.isc=X2;function Y2(i,e){return e.a&=i,ya(e.a,e),e.flags=e.flags&-2|(e.a&128)>>>7,null}ct.aac=Y2});var Cy=Se(Xu=>{"use strict";Object.defineProperty(Xu,"__esModule",{value:!0});Xu.indirect=void 0;var Di=(at(),st(rt)),j2=Di.__importDefault(ri()),$2=Di.__importDefault(pi()),Zs=mi(),hs=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddressLo,this._state.p),this._fetchAddressLo=n=>(this._address=n,this._state.p=this._state.p+1&65535,this._result.read(this._fetchAddressHi,this._state.p)),this._fetchAddressHi=n=>(this._address|=n<<8,this._state.p=this._state.p+1&65535,this._result.read(this._fetchLo,this._address)),this._fetchLo=n=>(this._operand=n,(this._address&255)===255?this._address&=65280:this._address=this._address+1&65535,this._result.read(this._fetchHi,this._address)),this._fetchHi=n=>(this._operand|=n<<8,this._next(this._operand,this._state)),this._operand=0,this._address=0,this._result=new $2.default,this._state=e,this._next=t,(0,Zs.freezeImmutables)(this)}};Di.__decorate([Zs.Immutable,Di.__metadata("design:type",Object)],hs.prototype,"reset",void 0);Di.__decorate([Zs.Immutable,Di.__metadata("design:type",Object)],hs.prototype,"_fetchAddressLo",void 0);Di.__decorate([Zs.Immutable,Di.__metadata("design:type",Object)],hs.prototype,"_fetchAddressHi",void 0);Di.__decorate([Zs.Immutable,Di.__metadata("design:type",Object)],hs.prototype,"_fetchLo",void 0);Di.__decorate([Zs.Immutable,Di.__metadata("design:type",Object)],hs.prototype,"_fetchHi",void 0);Di.__decorate([Zs.Immutable,Di.__metadata("design:type",Object)],hs.prototype,"_result",void 0);Di.__decorate([Zs.Immutable,Di.__metadata("design:type",j2.default.State)],hs.prototype,"_state",void 0);Di.__decorate([Zs.Immutable,Di.__metadata("design:type",Function)],hs.prototype,"_next",void 0);var J2=(i,e)=>new hs(i,e);Xu.indirect=J2});var Py=Se(Vp=>{"use strict";Object.defineProperty(Vp,"__esModule",{value:!0});var Ry=(at(),st(rt)),Z2=Ry.__importDefault(Bp()),As=py(),ht=My(),yt=Ry.__importStar(Ay()),K2=Cy(),Q2=kp(),Hp=class{constructor(e){this._state=e}compile(e){let t=Z2.default.opcodes[e];switch(t.operation){case 0:return this._createAddressing(t.addressingMode,yt.adc,{deref:!0});case 1:return this._createAddressing(t.addressingMode,(n,s)=>yt.genUnary(n,s,(r,a)=>a.a=a.a&r),{deref:!0});case 2:return t.addressingMode===0?(0,ht.nullaryOneCycle)(this._state,yt.aslImmediate):this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,yt.aslRmw).reset,{writeOp:!0});case 6:return this._createAddressing(t.addressingMode,yt.bit,{deref:!0});case 10:return(0,Q2.brk)(this._state);case 17:return this._createAddressing(t.addressingMode,(n,s)=>(yt.cmp(n,s,r=>r.a),null),{deref:!0});case 18:return this._createAddressing(t.addressingMode,(n,s)=>(yt.cmp(n,s,r=>r.x),null),{deref:!0});case 19:return this._createAddressing(t.addressingMode,(n,s)=>(yt.cmp(n,s,r=>r.y),null),{deref:!0});case 20:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,(n,s)=>yt.genRmw(n,s,r=>r-1&255)).reset,{writeOp:!0});case 21:return(0,ht.nullaryOneCycle)(this._state,n=>yt.genNullary(n,s=>s.x=s.x-1&255));case 22:return(0,ht.nullaryOneCycle)(this._state,n=>yt.genNullary(n,s=>s.y=s.y-1&255));case 24:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,(n,s)=>yt.genRmw(n,s,r=>r+1&255)).reset,{writeOp:!0});case 25:return(0,ht.nullaryOneCycle)(this._state,n=>yt.genNullary(n,s=>s.x=s.x+1&255));case 26:return(0,ht.nullaryOneCycle)(this._state,n=>yt.genNullary(n,s=>s.y=s.y+1&255));case 23:return this._createAddressing(t.addressingMode,(n,s)=>yt.genUnary(n,s,(r,a)=>a.a=a.a^r),{deref:!0});case 27:return this._createAddressing(t.addressingMode,(n,s)=>(s.p=n,null));case 28:return(0,ht.jsr)(this._state);case 29:return this._createAddressing(t.addressingMode,(n,s)=>yt.genUnary(n,s,(r,a)=>a.a=r),{deref:!0});case 30:return this._createAddressing(t.addressingMode,(n,s)=>yt.genUnary(n,s,(r,a)=>a.x=r),{deref:!0});case 31:return this._createAddressing(t.addressingMode,(n,s)=>yt.genUnary(n,s,(r,a)=>a.y=r),{deref:!0});case 32:return t.addressingMode===0?(0,ht.nullaryOneCycle)(this._state,yt.lsrImmediate):this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,yt.lsrRmw).reset,{writeOp:!0});case 33:return(0,ht.nullaryOneCycle)(this._state,()=>{});case 34:return this._createAddressing(t.addressingMode,(n,s)=>yt.genUnary(n,s,(r,a)=>a.a|=r),{deref:!0});case 35:return(0,ht.push)(this._state,n=>n.a);case 36:return(0,ht.push)(this._state,n=>n.flags|16);case 37:return(0,ht.pull)(this._state,(n,s)=>yt.genNullary(n,r=>r.a=s));case 38:return(0,ht.pull)(this._state,(n,s)=>n.flags=(s|32)&-17);case 39:return t.addressingMode===0?(0,ht.nullaryOneCycle)(this._state,yt.rolImmediate):this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,yt.rolRmw).reset,{writeOp:!0});case 40:return t.addressingMode===0?(0,ht.nullaryOneCycle)(this._state,yt.rorImmediate):this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,yt.rorRmw).reset,{writeOp:!0});case 41:return(0,ht.rti)(this._state);case 42:return(0,ht.rts)(this._state);case 43:return this._createAddressing(t.addressingMode,yt.sbc,{deref:!0});case 48:return this._createAddressing(t.addressingMode,(0,ht.write)(this._state,n=>n.x).reset,{writeOp:!0});case 49:return this._createAddressing(t.addressingMode,(0,ht.write)(this._state,n=>n.y).reset,{writeOp:!0});case 50:return(0,ht.nullaryOneCycle)(this._state,n=>yt.genNullary(n,s=>s.x=s.a));case 51:return(0,ht.nullaryOneCycle)(this._state,n=>yt.genNullary(n,s=>s.y=s.a));case 52:return(0,ht.nullaryOneCycle)(this._state,n=>yt.genNullary(n,s=>s.x=s.s));case 53:return(0,ht.nullaryOneCycle)(this._state,n=>yt.genNullary(n,s=>s.a=s.x));case 54:return(0,ht.nullaryOneCycle)(this._state,n=>n.s=n.x);case 55:return(0,ht.nullaryOneCycle)(this._state,n=>yt.genNullary(n,s=>s.a=s.y));case 3:return(0,ht.branch)(this._state,n=>(n&1)===0);case 4:return(0,ht.branch)(this._state,n=>(n&1)>0);case 8:return(0,ht.branch)(this._state,n=>(n&2)===0);case 5:return(0,ht.branch)(this._state,n=>(n&2)>0);case 9:return(0,ht.branch)(this._state,n=>(n&128)===0);case 7:return(0,ht.branch)(this._state,n=>(n&128)>0);case 11:return(0,ht.branch)(this._state,n=>(n&64)===0);case 12:return(0,ht.branch)(this._state,n=>(n&64)>0);case 44:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags|=1);case 45:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags|=8);case 46:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags|=4);case 47:return this._createAddressing(t.addressingMode,(0,ht.write)(this._state,n=>n.a).reset,{writeOp:!0});case 13:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags&=-2);case 14:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags&=-9);case 15:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags&=-5);case 16:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags&=-65);case 56:case 57:return this._createAddressing(t.addressingMode,()=>null,{deref:!0});case 67:return this._createAddressing(t.addressingMode,yt.aac);case 64:return this._createAddressing(t.addressingMode,(0,ht.write)(this._state,yt.aax).reset,{writeOp:!0});case 58:return this._createAddressing(t.addressingMode,yt.alr,{deref:!0});case 62:return this._createAddressing(t.addressingMode,(n,s)=>(yt.arr(n,s),null),{deref:!0});case 59:return this._createAddressing(t.addressingMode,yt.axs,{deref:!0});case 68:return this._createAddressing(t.addressingMode,(n,s)=>yt.genUnary(n,s,(r,a)=>a.x=a.a=a.a&r),{deref:!0});case 60:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,yt.dcp).reset,{writeOp:!0});case 66:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,yt.isc).reset,{writeOp:!0});case 61:return this._createAddressing(t.addressingMode,(n,s)=>yt.genUnary(n,s,(r,a)=>a.a=a.x=r),{deref:!0});case 65:return this._createAddressing(t.addressingMode,(n,s)=>yt.genUnary(n,s,(r,a)=>a.s=a.x=a.a=a.s&r),{deref:!0});case 70:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,yt.rla).reset,{writeOp:!0});case 69:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,yt.rra).reset,{writeOp:!0});case 63:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,yt.slo).reset,{writeOp:!0});default:return null}}_createAddressing(e,t,{deref:n=!1,writeOp:s=!1}={}){switch(n&&e!==1&&(t=(0,As.dereference)(this._state,t).reset),e){case 1:return(0,As.immediate)(this._state,t);case 2:return(0,As.zeroPage)(this._state,t);case 3:return(0,As.absolute)(this._state,t);case 6:return(0,As.zeroPageX)(this._state,t);case 9:return(0,As.zeroPageY)(this._state,t);case 7:return(0,As.absoluteX)(this._state,t,s);case 10:return(0,As.absoluteY)(this._state,t,s);case 8:return(0,As.indexedIndirectX)(this._state,t);case 11:return(0,As.indirectIndexedY)(this._state,t,s);case 4:return(0,K2.indirect)(this._state,t);default:throw new Error(`invalid addressing mode ${e}`)}}};Vp.default=Hp});var Dy=Se(qp=>{"use strict";Object.defineProperty(qp,"__esModule",{value:!0});var Iy=(at(),st(rt)),eC=Iy.__importDefault(ri()),Gp=kp(),tC=Iy.__importDefault(Py()),Wp=class{constructor(e,t){this._bus=e,this._rng=t,this.executionState=0,this.state=new eC.default.State,this._invalidInstructionCallback=null,this._interruptPending=!1,this._nmiPending=!1,this._halt=!1,this._pollInterruptsAfterLastInstruction=!1,this._lastInstructionPointer=0,this._operations=new Array(255),this._opBoot=(0,Gp.boot)(this.state),this._opIrq=(0,Gp.irq)(this.state),this._opNmi=(0,Gp.nmi)(this.state);let n=new tC.default(this.state);for(let s=0;s<256;s++)this._operations[s]=n.compile(s);this.reset()}reset(){return this.state.a=this._rng?this._rng.int(255):0,this.state.x=this._rng?this._rng.int(255):0,this.state.y=this._rng?this._rng.int(255):0,this.state.s=253,this.state.p=this._rng?this._rng.int(65535):0,this.state.flags=(this._rng?this._rng.int(255):0)|4|32|16,this.state.irq=!1,this.state.nmi=!1,this.executionState=0,this._interruptPending=!1,this._nmiPending=!1,this._halt=!1,this._lastResult=this._opBoot.reset(void 0),this._lastInstructionPointer=0,this}setInterrupt(e){return this._interruptPending=e,this}isInterrupt(){return this._interruptPending}nmi(){return this._nmiPending=!0,this}halt(){return this._halt=!0,this}resume(){return this._halt=!1,this}isHalt(){return this._halt}setInvalidInstructionCallback(e){return this._invalidInstructionCallback=e,this}getInvalidInstructionCallback(){return this._invalidInstructionCallback}getLastInstructionPointer(){return this._lastInstructionPointer}cycle(){if(this._halt&&(!this._lastResult||this._lastResult.cycleType===0))return this;if(this.executionState===1)return this._fetch(),this;let e;switch(this._lastResult.cycleType){case 0:e=this._bus.read(this._lastResult.address);break;case 1:e=this._lastResult.value,this._bus.write(this._lastResult.address,e);break;default:throw new Error("invalid cycle type")}return this._lastResult.pollInterrupts&&(this._pollInterrupts(),this._lastResult.pollInterrupts=!1,this._pollInterruptsAfterLastInstruction=!1),this._lastResult=this._lastResult.nextStep(e),this._lastResult===null&&(this.executionState=1),this}_fetch(){this._pollInterruptsAfterLastInstruction&&this._pollInterrupts(),this._lastInstructionPointer=this.state.p;let e,t=this._bus.read(this.state.p);if(this.state.nmi?(e=this._opNmi,this._pollInterruptsAfterLastInstruction=!1):this.state.irq?(e=this._opIrq,this._pollInterruptsAfterLastInstruction=!1):(e=this._operations[t],this.state.p=this.state.p+1&65535,this._pollInterruptsAfterLastInstruction=!0),!e){this._invalidInstructionCallback&&this._invalidInstructionCallback(this);return}this.executionState=2,this._lastResult=e.reset(void 0)}_pollInterrupts(){if(this.state.irq=!1,this._nmiPending){this.state.nmi=!0,this._nmiPending=!1;return}this._interruptPending&&!this.state.nmi&&!(this.state.flags&4)&&(this.state.irq=!0)}};qp.default=Wp});var Oy=Se(ne=>{"use strict";Object.defineProperty(ne,"__esModule",{value:!0});ne.opTxa=ne.opTsx=ne.opTay=ne.opTax=ne.opSty=ne.opStx=ne.opSta=ne.opSei=ne.opSed=ne.opSec=ne.opSbc=ne.opRts=ne.opRti=ne.opRorMem=ne.opRorAcc=ne.opRolMem=ne.opRolAcc=ne.opPla=ne.opPha=ne.opPlp=ne.opPhp=ne.opOra=ne.opNop=ne.opLsrMem=ne.opLsrAcc=ne.opLdy=ne.opLdx=ne.opLda=ne.opJsr=ne.opJmp=ne.opIny=ne.opInx=ne.opInc=ne.opDey=ne.opEor=ne.opDex=ne.opDec=ne.opCpy=ne.opCpx=ne.opCmp=ne.opClv=ne.opCli=ne.opCld=ne.opClc=ne.opBrk=ne.opBit=ne.opAslMem=ne.opAslAcc=ne.opAnd=ne.opAdc=void 0;ne.opRla=ne.opRra=ne.opAtx=ne.opAac=ne.opIsc=ne.opLar=ne.opAax=ne.opSlo=ne.opArr=ne.opLax=ne.opDcp=ne.opAxs=ne.opAlr=ne.opTya=ne.opTxs=void 0;function Ly(i,e){i.s=i.s+1&255,i.flags=(e.read(256+i.s)|32)&-17}function ei(i,e){i.flags=i.flags&-131|e&128|(e?0:2)}function Fy(i,e,t){if(i.flags&8){let n=(t&15)+(i.a&15)+(i.flags&1),s=(t>>>4)+(i.a>>>4)+(n>9?1:0);i.a=n%10|s%10<<4,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|(s>9?1:0)}else{let n=i.a+t+(i.flags&1),s=n&255;i.flags=i.flags&-196|s&128|(s?0:2)|n>>>8|(~(t^i.a)&(s^t)&128)>>>1,i.a=s}}ne.opAdc=Fy;function Uy(i,e,t){i.a&=t,ei(i,i.a)}ne.opAnd=Uy;function iC(i){let e=i.a;i.a=i.a<<1&255,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}ne.opAslAcc=iC;function nC(i,e,t){let n=e.read(t),s=n<<1&255;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n>>>7}ne.opAslMem=nC;function sC(i,e,t){i.flags=i.flags&-195|t&192|(t&i.a?0:2)}ne.opBit=sC;function rC(i,e){let t=i.p+1&65535,n=65534;i.nmi&&(n=65530,i.nmi=!1),i.nmi=i.irq=!1,e.write(i.s+256,t>>>8&255),i.s=i.s+255&255,e.write(i.s+256,t&255),i.s=i.s+255&255,e.write(i.s+256,i.flags|16),i.s=i.s+255&255,i.flags|=4,i.p=e.readWord(n)}ne.opBrk=rC;function aC(i){i.flags&=-2}ne.opClc=aC;function oC(i){i.flags&=-9}ne.opCld=oC;function lC(i){i.flags&=-5}ne.opCli=lC;function cC(i){i.flags&=-65}ne.opClv=cC;function hC(i,e,t){let n=i.a+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}ne.opCmp=hC;function uC(i,e,t){let n=i.x+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}ne.opCpx=uC;function dC(i,e,t){let n=i.y+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}ne.opCpy=dC;function fC(i,e,t){let n=e.read(t)+255&255;e.write(t,n),ei(i,n)}ne.opDec=fC;function pC(i){i.x=i.x+255&255,ei(i,i.x)}ne.opDex=pC;function mC(i,e,t){i.a=i.a^t,ei(i,i.a)}ne.opEor=mC;function _C(i){i.y=i.y+255&255,ei(i,i.y)}ne.opDey=_C;function gC(i,e,t){let n=e.read(t)+1&255;e.write(t,n),ei(i,n)}ne.opInc=gC;function xC(i){i.x=i.x+1&255,ei(i,i.x)}ne.opInx=xC;function yC(i){i.y=i.y+1&255,ei(i,i.y)}ne.opIny=yC;function vC(i,e,t){i.p=t}ne.opJmp=vC;function bC(i,e,t){let n=i.p+1&65535,s=e.read(i.p);e.read(256+i.s),e.write(256+i.s,n>>>8),i.s=i.s+255&255,e.write(256+i.s,n&255),i.s=i.s+255&255,i.p=s|e.read(i.p+1&65535)<<8}ne.opJsr=bC;function SC(i,e,t,n){i.a=n===1?t:e.read(t),ei(i,i.a)}ne.opLda=SC;function wC(i,e,t,n){i.x=n===1?t:e.read(t),ei(i,i.x)}ne.opLdx=wC;function MC(i,e,t,n){i.y=n===1?t:e.read(t),ei(i,i.y)}ne.opLdy=MC;function EC(i){let e=i.a;i.a=i.a>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}ne.opLsrAcc=EC;function TC(i,e,t){let n=e.read(t),s=n>>>1;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n&1}ne.opLsrMem=TC;function AC(){}ne.opNop=AC;function CC(i,e,t){i.a|=t,ei(i,i.a)}ne.opOra=CC;function RC(i,e){e.write(256+i.s,i.flags|16),i.s=i.s+255&255}ne.opPhp=RC;function PC(i,e){Ly(i,e)}ne.opPlp=PC;function IC(i,e){e.write(256+i.s,i.a),i.s=i.s+255&255}ne.opPha=IC;function DC(i,e){i.s=i.s+1&255,i.a=e.read(256+i.s),ei(i,i.a)}ne.opPla=DC;function LC(i){let e=i.a;i.a=i.a<<1&255|i.flags&1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}ne.opRolAcc=LC;function FC(i,e,t){let n=e.read(t),s=n<<1&255|i.flags&1;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n>>>7}ne.opRolMem=FC;function UC(i){let e=i.a;i.a=i.a>>>1|(i.flags&1)<<7,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}ne.opRorAcc=UC;function NC(i,e,t){let n=e.read(t),s=n>>>1|(i.flags&1)<<7;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n&1}ne.opRorMem=NC;function OC(i,e){let t;Ly(i,e),i.s=i.s+1&255,t=e.read(256+i.s),i.s=i.s+1&255,t|=e.read(256+i.s)<<8,i.p=t}ne.opRti=OC;function kC(i,e){let t;e.read(256+i.s),i.s=i.s+1&255,t=e.read(256+i.s),i.s=i.s+1&255,t+=e.read(256+i.s)<<8,i.p=t+1&65535}ne.opRts=kC;function Ny(i,e,t){if(i.flags&8){let n=(i.a&15)-(t&15)-(~i.flags&1),s=(i.a>>>4)-(t>>>4)-(n<0?1:0);i.a=(n<0?10+n:n)|(s<0?10+s:s)<<4,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|(s<0?0:1)}else{t=~t&255;let n=i.a+t+(i.flags&1),s=n&255;i.flags=i.flags&-196|s&128|(s?0:2)|n>>>8|(~(t^i.a)&(s^t)&128)>>>1,i.a=s}}ne.opSbc=Ny;function BC(i){i.flags|=1}ne.opSec=BC;function zC(i){i.flags|=8}ne.opSed=zC;function HC(i){i.flags|=4}ne.opSei=HC;function VC(i,e,t){e.write(t,i.a)}ne.opSta=VC;function GC(i,e,t){e.write(t,i.x)}ne.opStx=GC;function WC(i,e,t){e.write(t,i.y)}ne.opSty=WC;function qC(i){i.x=i.a,ei(i,i.a)}ne.opTax=qC;function XC(i){i.y=i.a,ei(i,i.a)}ne.opTay=XC;function YC(i){i.x=i.s,ei(i,i.x)}ne.opTsx=YC;function jC(i){i.a=i.x,ei(i,i.a)}ne.opTxa=jC;function $C(i){i.s=i.x}ne.opTxs=$C;function JC(i){i.a=i.y,ei(i,i.a)}ne.opTya=JC;function ZC(i,e,t){let n=i.a&t;i.a=n>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|n&1}ne.opAlr=ZC;function KC(i,e,t){let n=(i.a&i.x)+(~t&255)+1;i.x=n&255,i.flags=i.flags&-132|i.x&128|(i.x&255?0:2)|n>>>8}ne.opAxs=KC;function QC(i,e,t){let n=e.read(t)+255&255;e.write(t,n);let s=i.a+(~n&255)+1;i.flags=i.flags&-132|s&128|(s&255?0:2)|s>>>8}ne.opDcp=QC;function eR(i,e,t){i.a=t,i.x=t,ei(i,t)}ne.opLax=eR;function tR(i,e,t){i.a=(i.a&t)>>>1|(i.flags&1?128:0),i.flags=i.flags&-196|(i.a&64)>>>6|(i.a?0:2)|i.a&128|i.a&64^(i.a&32)<<1}ne.opArr=tR;function iR(i,e,t){let n=e.read(t);i.flags=i.flags&-2|n>>>7,n=n<<1&255,e.write(t,n),i.a=i.a|n,ei(i,i.a)}ne.opSlo=iR;function nR(i,e,t){let n=i.x&i.a;e.write(t,n),ei(i,n)}ne.opAax=nR;function sR(i,e,t){i.s=i.a=i.x=i.s&t,ei(i,i.a)}ne.opLar=sR;function rR(i,e,t){let n=e.read(t)+1&255;e.write(t,n),Ny(i,e,n)}ne.opIsc=rR;function aR(i,e,t){i.a&=t,ei(i,i.a),i.flags=i.flags&-2|(i.a&128)>>>7}ne.opAac=aR;function oR(i,e,t){i.a&=t,i.x=i.a,ei(i,i.a)}ne.opAtx=oR;function lR(i,e,t){let n=e.read(t),s=n>>>1|(i.flags&1)<<7;e.write(t,s),i.flags=i.flags&-2|n&1,Fy(i,e,s)}ne.opRra=lR;function cR(i,e,t){let n=e.read(t),s=n<<1&255|i.flags&1;e.write(t,s),i.flags=i.flags&-2|n>>>7,Uy(i,e,s)}ne.opRla=cR});var Vy=Se(Cs=>{"use strict";Object.defineProperty(Cs,"__esModule",{value:!0});Cs.default=Cs.opNmi=Cs.opIrq=Cs.opBoot=void 0;var Yp=(at(),st(rt)),hR=Yp.__importDefault(Bp()),uR=Yp.__importDefault(ri()),Le=Yp.__importStar(Oy());function ky(i,e){i.p=e.readWord(65532)}Cs.opBoot=ky;function By(i,e,t){let n=i.p;i.nmi&&(t=65530),i.nmi=i.irq=!1,e.write(i.s+256,n>>>8&255),i.s=i.s+255&255,e.write(i.s+256,n&255),i.s=i.s+255&255,e.write(i.s+256,i.flags&-17),i.s=i.s+255&255,i.flags|=4,i.p=e.readWord(t)}function zy(i,e){By(i,e,65534)}Cs.opIrq=zy;function Hy(i,e){By(i,e,65530)}Cs.opNmi=Hy;var Xp=class{constructor(e,t){this._bus=e,this._rng=t,this.executionState=0,this.state=new uR.default.State,this._opCycles=0,this._instructionCallback=null,this._invalidInstructionCallback=null,this._interruptPending=!1,this._nmiPending=!1,this._interuptCheck=0,this._halted=!1,this._operand=0,this._lastInstructionPointer=0,this._currentAddressingMode=12,this._dereference=!1,this.reset()}setInterrupt(e){return this._interruptPending=e,this}isInterrupt(){return this._interruptPending}nmi(){return this._nmiPending=!0,this}halt(){return this._halted=!0,this}resume(){return this._halted=!1,this}isHalt(){return this._halted}setInvalidInstructionCallback(e){return this._invalidInstructionCallback=e,this}getInvalidInstructionCallback(){return this._invalidInstructionCallback}getLastInstructionPointer(){return this._lastInstructionPointer}reset(){return this.state.a=this._rng?this._rng.int(255):0,this.state.x=this._rng?this._rng.int(255):0,this.state.y=this._rng?this._rng.int(255):0,this.state.s=253,this.state.p=this._rng?this._rng.int(65535):0,this.state.flags=(this._rng?this._rng.int(255):0)|4|32|16,this.state.irq=!1,this.state.nmi=!1,this.executionState=0,this._opCycles=7,this._interruptPending=!1,this._nmiPending=!1,this._instructionCallback=ky,this}cycle(){if(this._halted)return this;switch(this.executionState){case 0:case 2:--this._opCycles===0&&(this._dereference&&(this._operand=this._bus.read(this._operand)),this._interuptCheck===1&&this._checkForInterrupts(),this._instructionCallback(this.state,this._bus,this._operand,this._currentAddressingMode),this.executionState=1,this._interuptCheck===0&&this._checkForInterrupts());break;case 1:if(this.state.nmi)return this._instructionCallback=Hy,this._opCycles=6,this.state.nmi=this.state.irq=!1,this._interuptCheck=1,this.executionState=2,this;if(this.state.irq)return this._instructionCallback=zy,this._opCycles=6,this.state.nmi=this.state.irq=!1,this._interuptCheck=1,this.executionState=2,this;this._fetch();break}return this}_fetch(){let e=hR.default.opcodes[this._bus.read(this.state.p)],t=e.addressingMode,n=!1,s=!1;switch(this._lastInstructionPointer=this.state.p,this._currentAddressingMode=t,this._interuptCheck=0,e.operation){case 0:this._opCycles=0,this._instructionCallback=Le.opAdc,n=!0;break;case 1:this._opCycles=0,this._instructionCallback=Le.opAnd,n=!0;break;case 2:t===0?(this._opCycles=1,this._instructionCallback=Le.opAslAcc):(this._opCycles=3,this._instructionCallback=Le.opAslMem,s=!0);break;case 3:this.state.flags&1?(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Le.opJmp,this._opCycles=0);break;case 4:this.state.flags&1?(this._instructionCallback=Le.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 5:this.state.flags&2?(this._instructionCallback=Le.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 6:this._opCycles=0,this._instructionCallback=Le.opBit,n=!0;break;case 7:this.state.flags&128?(this._instructionCallback=Le.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 8:this.state.flags&2?(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Le.opJmp,this._opCycles=0);break;case 9:this.state.flags&128?(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Le.opJmp,this._opCycles=0);break;case 11:this.state.flags&64?(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Le.opJmp,this._opCycles=0);break;case 12:this.state.flags&64?(this._instructionCallback=Le.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 10:this._opCycles=6,this._instructionCallback=Le.opBrk,this._interuptCheck=1;break;case 13:this._opCycles=1,this._instructionCallback=Le.opClc;break;case 14:this._opCycles=1,this._instructionCallback=Le.opCld;break;case 15:this._opCycles=1,this._instructionCallback=Le.opCli,this._interuptCheck=1;break;case 16:this._opCycles=1,this._instructionCallback=Le.opClv;break;case 17:this._opCycles=0,this._instructionCallback=Le.opCmp,n=!0;break;case 18:this._opCycles=0,this._instructionCallback=Le.opCpx,n=!0;break;case 19:this._opCycles=0,this._instructionCallback=Le.opCpy,n=!0;break;case 20:this._opCycles=3,this._instructionCallback=Le.opDec,s=!0;break;case 21:this._opCycles=1,this._instructionCallback=Le.opDex;break;case 22:this._opCycles=1,this._instructionCallback=Le.opDey;break;case 23:this._opCycles=0,this._instructionCallback=Le.opEor,n=!0;break;case 24:this._opCycles=3,this._instructionCallback=Le.opInc,s=!0;break;case 25:this._opCycles=1,this._instructionCallback=Le.opInx;break;case 26:this._opCycles=1,this._instructionCallback=Le.opIny;break;case 27:this._opCycles=0,this._instructionCallback=Le.opJmp;break;case 28:this._opCycles=5,this._instructionCallback=Le.opJsr;break;case 29:this._opCycles=t===1?0:1,this._instructionCallback=Le.opLda;break;case 30:this._opCycles=t===1?0:1,this._instructionCallback=Le.opLdx;break;case 31:this._opCycles=t===1?0:1,this._instructionCallback=Le.opLdy;break;case 32:t===0?(this._opCycles=1,this._instructionCallback=Le.opLsrAcc):(this._opCycles=3,this._instructionCallback=Le.opLsrMem,s=!0);break;case 33:this._opCycles=1,this._instructionCallback=Le.opNop;break;case 56:case 57:this._opCycles=0,n=!0,this._instructionCallback=Le.opNop;break;case 34:this._opCycles=0,this._instructionCallback=Le.opOra,n=!0;break;case 36:this._opCycles=2,this._instructionCallback=Le.opPhp;break;case 35:this._opCycles=2,this._instructionCallback=Le.opPha;break;case 37:this._opCycles=3,this._instructionCallback=Le.opPla;break;case 38:this._opCycles=3,this._instructionCallback=Le.opPlp,this._interuptCheck=1;break;case 39:t===0?(this._opCycles=1,this._instructionCallback=Le.opRolAcc):(this._opCycles=3,this._instructionCallback=Le.opRolMem,s=!0);break;case 40:t===0?(this._opCycles=1,this._instructionCallback=Le.opRorAcc):(this._opCycles=3,this._instructionCallback=Le.opRorMem,s=!0);break;case 41:this._opCycles=5,this._instructionCallback=Le.opRti;break;case 42:this._opCycles=5,this._instructionCallback=Le.opRts;break;case 43:this._opCycles=0,this._instructionCallback=Le.opSbc,n=!0;break;case 44:this._opCycles=1,this._instructionCallback=Le.opSec;break;case 45:this._opCycles=1,this._instructionCallback=Le.opSed;break;case 46:this._opCycles=1,this._instructionCallback=Le.opSei,this._interuptCheck=1;break;case 47:this._opCycles=1,this._instructionCallback=Le.opSta,s=!0;break;case 48:this._opCycles=1,this._instructionCallback=Le.opStx,s=!0;break;case 49:this._opCycles=1,this._instructionCallback=Le.opSty,s=!0;break;case 50:this._opCycles=1,this._instructionCallback=Le.opTax;break;case 51:this._opCycles=1,this._instructionCallback=Le.opTay;break;case 52:this._opCycles=1,this._instructionCallback=Le.opTsx;break;case 53:this._opCycles=1,this._instructionCallback=Le.opTxa;break;case 54:this._opCycles=1,this._instructionCallback=Le.opTxs;break;case 55:this._opCycles=1,this._instructionCallback=Le.opTya;break;case 62:this._opCycles=0,this._instructionCallback=Le.opArr;break;case 58:this._opCycles=0,this._instructionCallback=Le.opAlr;break;case 59:this._opCycles=0,this._instructionCallback=Le.opAxs;break;case 60:this._opCycles=3,this._instructionCallback=Le.opDcp,s=!0;break;case 61:this._opCycles=0,this._instructionCallback=Le.opLax,n=!0;break;case 63:this._opCycles=3,this._instructionCallback=Le.opSlo,s=!0,n=!1;break;case 64:this._opCycles=1,this._instructionCallback=Le.opAax;break;case 65:this._opCycles=0,this._instructionCallback=Le.opLar,n=!0;break;case 66:this._opCycles=3,this._instructionCallback=Le.opIsc,s=!0;break;case 67:this._opCycles=0,this._instructionCallback=Le.opAac;break;case 68:this._opCycles=0,this._instructionCallback=Le.opAtx;break;case 69:this._opCycles=3,n=!1,s=!0,this._instructionCallback=Le.opRra;break;case 70:this._opCycles=3,n=!1,s=!0,this._instructionCallback=Le.opRla;break;default:this._invalidInstructionCallback&&this._invalidInstructionCallback(this);return}this.state.p=this.state.p+1&65535;let r,a;switch(t){case 1:this._operand=this._bus.read(this.state.p),n=!1,this.state.p=this.state.p+1&65535,this._opCycles++;break;case 2:this._operand=this._bus.read(this.state.p),this.state.p=this.state.p+1&65535,this._opCycles++;break;case 3:this._operand=this._bus.readWord(this.state.p),this.state.p=this.state.p+2&65535,this._opCycles+=2;break;case 4:r=this._bus.readWord(this.state.p),(r&255)===255?this._operand=this._bus.read(r)+(this._bus.read(r&65280)<<8):this._operand=this._bus.readWord(r),this.state.p=this.state.p+2&65535,this._opCycles+=4;break;case 5:r=this._bus.read(this.state.p),r=r&128?-(~(r-1)&255):r,this._operand=this.state.p+r+65537&65535,this.state.p=this.state.p+1&65535,this._opCycles+=(this._operand&65280)!==(this.state.p&65280)?3:2;break;case 6:a=this._bus.read(this.state.p),this._bus.read(a),this._operand=a+this.state.x&255,this.state.p=this.state.p+1&65535,this._opCycles+=2;break;case 7:r=this._bus.readWord(this.state.p),this._operand=r+this.state.x&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(this._operand&65280)!==(r&65280)?3:2,this.state.p=this.state.p+2&65535;break;case 9:a=this._bus.read(this.state.p),this._bus.read(a),this._operand=a+this.state.y&255,this.state.p=this.state.p+1&65535,this._opCycles+=2;break;case 10:r=this._bus.readWord(this.state.p),this._operand=r+this.state.y&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(this._operand&65280)!==(r&65280)?3:2,this.state.p=this.state.p+2&65535;break;case 8:a=this._bus.read(this.state.p),this._bus.read(a),r=a+this.state.x&255,r===255?this._operand=this._bus.read(255)+(this._bus.read(0)<<8):this._operand=this._bus.readWord(r),this._opCycles+=4,this.state.p=this.state.p+1&65535;break;case 11:r=this._bus.read(this.state.p),r===255?r=this._bus.read(255)+(this._bus.read(0)<<8):r=this._bus.readWord(r),this._operand=r+this.state.y&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(r&65280)!==(this._operand&65280)?4:3,this.state.p=this.state.p+1&65535;break}this._dereference=n,n&&this._opCycles++,this.executionState=2}_checkForInterrupts(){this._nmiPending&&(this.state.irq=!1,this.state.nmi=!0,this._nmiPending=!1),this._interruptPending&&!this.state.nmi&&!(this.state.flags&4)&&(this.state.irq=!0)}};Cs.default=Xp});var $p=Se(jp=>{"use strict";Object.defineProperty(jp,"__esModule",{value:!0});var Gy=(at(),st(rt)),dR=Gy.__importDefault(Dy()),fR=Gy.__importDefault(Vy()),Xl=class i{constructor(e){this._type=e}create(e,t){switch(this._type){case i.Type.stateMachine:return new dR.default(e,t);case i.Type.batchedAccess:return new fR.default(e,t);default:throw new Error("invalid CPU type")}}};(function(i){let e;(function(t){t[t.stateMachine=0]="stateMachine",t[t.batchedAccess=1]="batchedAccess"})(e=i.Type||(i.Type={}))})(Xl||(Xl={}));jp.default=Xl});var Zp=Se(Yu=>{"use strict";Object.defineProperty(Yu,"__esModule",{value:!0});Yu.default=void 0;var pR=(at(),st(rt)),mR=pR.__importDefault($p()),Jp;(function(i){function e(n={}){return Object.assign({tvMode:0,enableAudio:!0,randomSeed:-1,emulatePaddles:!0,frameStart:-1,pcmAudio:!1,cpuType:mR.default.Type.stateMachine},n)}i.create=e;function t(n){switch(n.tvMode){case 0:return 262*228*60;case 1:case 2:return 312*228*50}}i.getClockHz=t})(Jp||(Jp={}));Yu.default=Jp});var Wy=Se(ju=>{"use strict";Object.defineProperty(ju,"__esModule",{value:!0});ju.default=void 0;var Kp=class{constructor(e,t){this._content=e,this._sampleRate=t}getLength(){return this._content.length}getContent(){return this._content}getSampleRate(){return this._sampleRate}replaceUnderlyingBuffer(e){this._content=e}};ju.default=Kp});var Qp=Se(va=>{"use strict";Object.defineProperty(va,"__esModule",{value:!0});va.decode=va.__init=void 0;var _R="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ju=new Uint8Array(256),gR;(function(i){let e;for(e=0;e<256;e++)Ju[e]=255;for(e=0;e<64;e++)Ju[_R.charCodeAt(e)]=e;Ju[61]=0})(gR=va.__init||(va.__init={}));function $u(i,e){let t=Ju[i.charCodeAt(e)];if(t>63)throw new Error('invalid base64 character "'+i[e]+'" at index '+e);return t}function xR(i,e){return($u(i,e)<<18)+($u(i,e+1)<<12)+($u(i,e+2)<<6)+$u(i,e+3)}function yR(i){let e=0,t=i.length-1;for(;t>=0&&i[t--]==="=";)e++;return e}function vR(i){if(i.length%4!==0)throw new Error("invalid base64 data --- char count mismatch");let e=i.length/4,t=e*3-yR(i),n=new Uint8Array(t),s=0;for(let r=0;r<e;r++){let a=xR(i,r*4);for(let o=0;o<3&&s<t;o++)n[s++]=a>>>8*(2-o)&255}return n}va.decode=vR});var Jy=Se(Zu=>{"use strict";Object.defineProperty(Zu,"__esModule",{value:!0});Zu.default=void 0;var $y=(at(),st(rt)),bR=$y.__importDefault(Zp()),SR=$y.__importDefault(Wy()),Mo=Qp(),em=(0,Mo.decode)("AQEPAQEBAQEBAQEBAwMDAQ=="),qy=new Int8Array([1]),Yl=new Int8Array([1,1]),tm=new Int8Array([16,15]),Xy=(0,Mo.decode)("AQICAQEBBAM="),Yy=(0,Mo.decode)("AQIBAQICBQQCAQMBAQEBBA=="),wR=(0,Mo.decode)("AQQBAwIEAQIDAgEBAQEBAQIEAgEEAQECAgEDAgEDAQEBBAEBAQECAQECBgECAgECAQIBAQIBBgIBAgIBAQEBAgICAgcCAwICAQEBAwIBAQIBAQcBAQMBAQIDAwEBAQICAQECAgQDBQEDAQEFAgEBAQIBAgEDAQIFAQECAQEBBQEBAQEBAQEBBgEBAQIBAQEBBAIBAQMBAwYDAgMBAQIBAgQBAQEDAQEBAQMBAgEEAgIDBAEBBAECAQICAgEBBAMBBAQJBQQBBQMBAQMCAgIBBQECAQEBAgMBAgEBAwQCBQICAQIDAQEBAQECAQMDAwIBAgEBAQEBAwMBAgIDAQMBCA=="),MR=(0,Mo.decode)("BQYEBQoFAwcECgYDBgQJBg=="),ER=(0,Mo.decode)("AgMCAQQBBgoCBAIBAQQFCQMDBAEBAQgFBQUEAQEBCAQCCAMDAQEHBAIHBQEDAQcEAQQIAgEDBAcBAwcDAgEGBgICBAUDAgYGAQMDAgUDBwMEAwICAgUJAwEFAwECAgsFAQUDAQECDAUBAgUCAQEMBgECBQECAQoGAwICBAECBgo="),jy=[qy,Xy,Xy,ER,Yl,Yl,tm,Yy,wR,Yy,tm,qy,Yl,Yl,tm,MR],im=class{constructor(e){this._config=e}setConfig(e){this._config=e}getKey(e,t){return jy[e]===Yl&&em[e]*(t+1)===1?0:e<<5|t}getBuffer(e){let t=e>>>5&15,n=e&31,s=jy[t],r=0;for(let f=0;f<s.length;f++)r+=s[f];r=r*em[t]*(n+1);let a=new Float32Array(r),o=bR.default.getClockHz(this._config)/114,c=0,l=0,h=0,u=!0;for(let f=0;f<r;f++)c++,c===em[t]*(n+1)&&(c=0,l++,l===s[h]&&(h++,l=0,s.length===h&&(h=0)),u=!(h&1)),a[f]=u?1:-1;return new SR.default(a,o)}};Zu.default=im});var Ky=Se(Qu=>{"use strict";Object.defineProperty(Qu,"__esModule",{value:!0});Qu.default=void 0;var Zy=(at(),st(rt)),nm=Ci(),TR=Zy.__importDefault(Jy()),Ku=ma(),sm=class{constructor(e,t){this._index=e,this._rpc=t,this.bufferChanged=new nm.Event,this.volumeChanged=new nm.Event,this.stop=new nm.Event,this._toneGenerator=new TR.default,this._volume=0}init(){return this._rpc.registerSignalHandler(Ku.SIGNAL_TYPE.waveformAudioBufferChange,this._onBufferChangeSignal.bind(this)).registerSignalHandler(Ku.SIGNAL_TYPE.waveformAudioVolumeChange,this._onVolumeChangeSignal.bind(this)).registerSignalHandler(Ku.SIGNAL_TYPE.audioStop,this._onStopSignal.bind(this)),this}start(e){return Zy.__awaiter(this,void 0,void 0,function*(){let t=yield this._rpc.rpc(Ku.RPC_TYPE.getWaveformAudioParameters(this._index));this._toneGenerator.setConfig(e),this.setVolume(t.volume)})}setVolume(e){return this._volume=e,this}getVolume(){return this._volume}getBuffer(e){return this._toneGenerator.getBuffer(e)}_onVolumeChangeSignal(e){e.index===this._index&&(this._volume=e.value,this.volumeChanged.dispatch(this._volume))}_onBufferChangeSignal(e){e.index===this._index&&this.bufferChanged.dispatch(e.key)}_onStopSignal(e){e===this._index&&this.stop.dispatch(void 0)}};Qu.default=sm});var tv=Se(td=>{"use strict";Object.defineProperty(td,"__esModule",{value:!0});td.default=void 0;var ev=(at(),st(rt)),Qy=Ci(),AR=ev.__importDefault(Sp()),ed=ma(),rm=class i{constructor(e,t){this._index=e,this._rpc=t,this.newFrame=new Qy.Event,this.togglePause=new Qy.Event,this._sampleRate=0,this._frameSize=0,this._paused=!1,this._framePool=new AR.default(()=>null),this._frameMap=new WeakMap,this._enabled=!1,this._signalReturnFrame="",this._framePool.event.release.addHandler(i._onReleaseFragment,this),this._signalReturnFrame=ed.SIGNAL_TYPE.pcmAudioReturnFrame(this._index)}init(){return this._rpc.registerSignalHandler(ed.SIGNAL_TYPE.pcmAudioNewFrame(this._index),this._onNewFrame.bind(this)).registerSignalHandler(ed.SIGNAL_TYPE.pcmAudioTogglePause(this._index),this._onTogglePause.bind(this)),this}start(){return ev.__awaiter(this,void 0,void 0,function*(){if(this._enabled)return;let e=yield this._rpc.rpc(ed.RPC_TYPE.getPCMAudioParameters(this._index));this._sampleRate=e.sampleRate,this._frameSize=e.frameSize,this._paused=e.paused,this._enabled=!0})}stop(){this._enabled=!1}isPaused(){return this._paused}getSampleRate(){return this._sampleRate}getFrameSize(){return this._frameSize}static _onReleaseFragment(e,t){t._frameMap.has(e)&&t._rpc.signal(t._signalReturnFrame,{id:t._frameMap.get(e),buffer:e.buffer},[e.buffer])}_onNewFrame(e){if(!this._enabled)return;let t=this._framePool.get(),n=new Float32Array(e.buffer);t.adopt(n),this._frameMap.set(n,e.id),this.newFrame.dispatch(t)}_onTogglePause(e){e.paused!==this._paused&&(this._paused=e.paused,this.togglePause.dispatch(this._paused))}};td.default=rm});var nv=Se(om=>{"use strict";Object.defineProperty(om,"__esModule",{value:!0});var iv=ma(),CR=Ci(),am=class{constructor(e){this._rpc=e,this.message=new CR.Event}init(){this._rpc.registerSignalHandler(iv.SIGNAL_TYPE.messageFromAsyncIO,e=>this.message.dispatch(e))}send(e){this._rpc.signal(iv.SIGNAL_TYPE.messageToAsyncIO,Array.from(e))}};om.default=am});var rv=Se(id=>{"use strict";Object.defineProperty(id,"__esModule",{value:!0});id.default=void 0;var $n=(at(),st(rt)),sv=Ci(),RR=qx(),Ks=$n.__importDefault(vu()),PR=$n.__importDefault(Xx()),IR=$n.__importDefault(Jx()),DR=$n.__importDefault(ty()),LR=$n.__importDefault(Ky()),FR=$n.__importDefault(tv()),UR=xu(),Qs=ma(),NR=$n.__importDefault(nv()),OR=25,lm=class{constructor(e){this._stellaWorkerUri=e,this.stateChanged=new sv.Event,this.frequencyUpdate=new sv.Event,this._rateLimitEnforced=!0,this._mutex=new UR.Mutex,this._worker=null,this._rpc=null,this._state=Ks.default.State.stopped,this._lastError=null,this._emulationContext=null,this._frequency=0,this._waveformChannels=new Array(2),this._pcmChannel=null,this._controlProxy=null,this._controlProxyUpdateHandle=null,this._proxyState=0,this._savedConfig=null}init(){return $n.__awaiter(this,void 0,void 0,function*(){this._worker=new Worker(this._stellaWorkerUri),this._rpc=new RR.RpcProvider((s,r)=>this._worker.postMessage(s,r)),this._pcmChannel=new FR.default(0,this._rpc).init();for(let s=0;s<2;s++)this._waveformChannels[s]=new LR.default(s,this._rpc).init();let e=new IR.default(this._rpc),t=new DR.default(this._rpc),n=new NR.default(this._rpc);n.init(),e.init(),this._emulationContext=new PR.default(e,t,this._waveformChannels,this._pcmChannel,n),this._worker.onmessage=s=>this._rpc.dispatch(s.data),this._rpc.registerSignalHandler(Qs.SIGNAL_TYPE.emulationFrequencyUpdate,this._onFrequencyUpdate.bind(this)).registerSignalHandler(Qs.SIGNAL_TYPE.emulationError,this._onEmulationError.bind(this)),this._controlProxy=t})}start(e,t,n){return $n.__awaiter(this,void 0,void 0,function*(){return yield this.stop(),this._mutex.runExclusive(()=>$n.__awaiter(this,void 0,void 0,function*(){let s=yield this._rpc.rpc(Qs.RPC_TYPE.emulationStart,{buffer:e,config:t,cartridgeType:n});return s===Ks.default.State.paused?(this._savedConfig=t,this._emulationContext.setConfig(t),yield this._startProxies(t)):this._savedConfig=null,this._applyState(s)}))})}pause(){return this._mutex.runExclusive(()=>this._rpc.rpc(Qs.RPC_TYPE.emulationPause).then(e=>(this._pauseProxies(),this._applyState(e))))}stop(){return this._mutex.runExclusive(()=>this._rpc.rpc(Qs.RPC_TYPE.emulationStop).then(e=>(this._stopProxies(),this._applyState(e))))}reset(){return this._mutex.runExclusive(()=>$n.__awaiter(this,void 0,void 0,function*(){let e=yield this._rpc.rpc(Qs.RPC_TYPE.emulationReset);return this._state===Ks.default.State.error&&(e===Ks.default.State.running||e===Ks.default.State.paused)&&this._savedConfig&&(yield this._startProxies(this._savedConfig)),this._applyState(e)}))}resume(){return this._mutex.runExclusive(()=>this._rpc.rpc(Qs.RPC_TYPE.emulationResume).then(e=>(this._resumeProxies(),this._applyState(e))))}setRateLimit(e){return this._rateLimitEnforced=e,this._rpc.rpc(Qs.RPC_TYPE.emulationSetRateLimit,e)}getFrequency(){return this._frequency}getRateLimit(){return this._rateLimitEnforced}getState(){return this._state}getLastError(){return this._lastError}getEmulationContext(){switch(this._state){case Ks.default.State.running:case Ks.default.State.paused:return this._emulationContext;default:return null}}_fetchLastError(){return this._rpc.rpc(Qs.RPC_TYPE.emulationFetchLastError).then(e=>e?new Error(e):null)}_applyState(e){return e===Ks.default.State.error?this._fetchLastError().then(t=>(this._state=e,this._lastError=t,this._stopProxies(),this.stateChanged.dispatch(e),e)):(this._state=e,this.stateChanged.dispatch(e),e)}_onFrequencyUpdate(e){this._frequency=e,this.frequencyUpdate.dispatch(this._frequency)}_onEmulationError(e){this._lastError=new Error(e||""),this._stopProxies(),this._state=Ks.default.State.error,this.stateChanged.dispatch(this._state)}_startProxies(e){return $n.__awaiter(this,void 0,void 0,function*(){yield this._emulationContext.getVideoProxy().start();for(let t=0;t<this._waveformChannels.length;t++)yield this._waveformChannels[t].start(e);yield this._pcmChannel.start(),this._startControlUpdates(),this._proxyState=1})}_stopProxies(){this._proxyState!==0&&(this._emulationContext.getVideoProxy().stop(),this._pcmChannel.stop(),this._stopControlUpdates(),this._proxyState=0)}_pauseProxies(){this._proxyState===1&&(this._stopControlUpdates(),this._proxyState=2)}_resumeProxies(){this._proxyState===2&&(this._startControlUpdates(),this._proxyState=1)}_startControlUpdates(){this._controlProxyUpdateHandle===null&&(this._controlProxyUpdateHandle=setInterval(()=>this._controlProxy.sendUpdate(),OR))}_stopControlUpdates(){this._controlProxyUpdateHandle!==null&&(clearInterval(this._controlProxyUpdateHandle),this._controlProxyUpdateHandle=null)}};id.default=lm});var ov=Se(jl=>{"use strict";Object.defineProperty(jl,"__esModule",{value:!0});jl.default=void 0;var kR=(at(),st(rt)),av=kR.__importDefault(vu()),Eo=class i{constructor(){this._drivers=new Map,this._driversBound=!1}bind(e){return this._driversBound?this:(this._emulationService=e,this._shouldBindDrivers()&&this._bindDrivers(),this._emulationService.stateChanged.addHandler(i._onEmuStateChange,this),this)}unbind(){return this._emulationService?(this._unbindDrivers(),this._emulationService.stateChanged.removeHandler(i._onEmuStateChange,this),this._emulationService=null,this):this}addDriver(e,t){return this._drivers.set(e,new i.DriverContext(e,t)),this._driversBound&&t(this._emulationService.getEmulationContext(),e),this}removeDriver(e){return this._drivers.get(e)?(e.unbind(),this._drivers.delete(e),this):this}static _onEmuStateChange(e,t){t._shouldBindDrivers(e)?t._bindDrivers():t._unbindDrivers()}_shouldBindDrivers(e=this._emulationService?this._emulationService.getState():void 0){return this._emulationService&&(e===av.default.State.running||e===av.default.State.paused)}_bindDrivers(){this._driversBound||(this._drivers.forEach(e=>e.binder(this._emulationService.getEmulationContext(),e.driver)),this._driversBound=!0)}_unbindDrivers(){this._driversBound&&(this._drivers.forEach(e=>e.driver.unbind()),this._driversBound=!1)}};jl.default=Eo;(function(i){class e{constructor(n,s){this.driver=n,this.binder=s}}i.DriverContext=e})(Eo||(Eo={}));jl.default=Eo});var Ao=Se(Br=>{"use strict";Object.defineProperty(Br,"__esModule",{value:!0});Br.fsh=Br.vsh=void 0;function To(i){return`precision ${i.highpInVsh?"highp":"mediump"} float;`}function BR(i){return`precision ${i.highpInVsh?"highp":"mediump"} float;`}var zR;(function(i){let e;(function(t){t.source=n=>`
            ${BR(n)}

            attribute vec2 a_VertexPosition;
            attribute vec2 a_TextureCoordinate;

            varying vec2 v_TextureCoordinate;

            void main() {
                v_TextureCoordinate = a_TextureCoordinate;
                gl_Position = vec4(a_VertexPosition, 0, 1);
            }
        `})(e=i.plain||(i.plain={}))})(zR=Br.vsh||(Br.vsh={}));var HR;(function(i){let e;(function(o){o.source=c=>`
            ${To(c)}

            varying vec2 v_TextureCoordinate;

            uniform sampler2D u_Sampler0;

            void main() {
                gl_FragColor = vec4(texture2D(u_Sampler0, v_TextureCoordinate).rgb, 1.0);
            }
        `})(e=i.blit||(i.blit={}));let t;(function(o){o.source=c=>`
            ${To(c)}

            varying vec2 v_TextureCoordinate;

            uniform sampler2D u_Sampler0;
            uniform float u_Gamma;

            void main() {
                vec4 texel = texture2D(u_Sampler0, v_TextureCoordinate);

                gl_FragColor = vec4(pow(texel.rgb, vec3(u_Gamma)), 1.);
            }
        `})(t=i.blitWithGamma||(i.blitWithGamma={}));let n;(function(o){o.source=c=>`
            ${To(c)}

            varying vec2 v_TextureCoordinate;

            uniform float u_PhosphorLevel;
            uniform sampler2D u_Sampler_NewImage;
            uniform sampler2D u_Sampler_PreviousImage;

            float applyPhosphor(float new, float previous) {
                float decayed = previous * u_PhosphorLevel;
                decayed = step(0.5, (previous - decayed) * 255.0) * decayed;

                return max(new, decayed);
            }

            void main() {
                vec4 new = texture2D(u_Sampler_NewImage, v_TextureCoordinate);
                vec4 previous = texture2D(u_Sampler_PreviousImage, v_TextureCoordinate);

                gl_FragColor = vec4(
                    applyPhosphor(new.r, previous.r),
                    applyPhosphor(new.g, previous.g),
                    applyPhosphor(new.b, previous.b),
                    1.0
                );
            }
        `})(n=i.phosphor||(i.phosphor={}));let s;(function(o){o.source=c=>`
            ${To(c)}

            #define PI 3.14159265

            #define CHROMA_MOD_FREQ (PI / 3.0)

            #define SATURATION 1.0
            #define BRIGHTNESS 1.0

            uniform sampler2D u_Sampler0;
            uniform float u_Fringing;
            uniform float u_Artifacting;

            varying vec2 v_TextureCoordinate;

            const mat3 yiq_mat = mat3(
                0.2989, 0.5870, 0.1140,
                0.5959, -0.2744, -0.3216,
                0.2115, -0.5229, 0.3114
            );

            vec3 rgb2yiq(vec3 col) {
                return col * yiq_mat;
            }

            ${c.floatTextures||c.halfFloatTextures?"":`
                vec4 pack(vec3 yiq) {
                    yiq += 1.2;
                    yiq /= 3.4;

                    int y_byte = int(yiq.r * 1024.0);
                    int i_byte = int(yiq.g * 1024.0);
                    int q_byte = int(yiq.b * 1024.0);

                    int y_high = (y_byte / 4) * 4;
                    int i_high = (i_byte / 4) * 4;
                    int q_high = (q_byte / 4) * 4;
                    int alpha = (q_byte - q_high) * 16 + (i_byte - i_high) * 4 + (y_byte - y_high);

                    return vec4(
                        float(y_high / 4) / 255.0,
                        float(i_high / 4) / 255.0,
                        float(q_high / 4) / 255.0,
                        float(alpha) / 255.0
                    );
                }
                `}

            void main() {
                mat3 mix_mat = mat3(
                    BRIGHTNESS, u_Fringing, u_Fringing,
                    u_Artifacting, 2.0 * SATURATION, 0.0,
                    u_Artifacting, 0.0, 2.0 * SATURATION
                );

                vec3 col = texture2D(u_Sampler0, v_TextureCoordinate).rgb;
                vec3 yiq = rgb2yiq(col);

                float mod_phase = v_TextureCoordinate.x * 960.0 * CHROMA_MOD_FREQ;

                float i_mod = cos(mod_phase);
                float q_mod = sin(mod_phase);

                yiq.yz *= vec2(i_mod, q_mod); // Modulate.
                yiq *= mix_mat; // Cross-talk.
                yiq.yz *= vec2(i_mod, q_mod); // Demodulate.

                gl_FragColor = ${c.floatTextures||c.halfFloatTextures?"vec4(yiq, 1.0)":"pack(yiq)"};
            }
        `})(s=i.ntscPass1||(i.ntscPass1={}));let r;(function(o){let c=[1202e-8,22146e-9,13155e-9,1202e-8,49979e-9,11394e-8,12215e-8,5612e-9,170516e-9,237199e-9,16964e-8,285688e-9,984574e-9,.002018683,.002002275,-909882e-9,-.007049081,-.01322286,-.012606931,.00246086,.035868225,.084016453,.1355635,.175261268,.190176552],l=[118847e-9,271306e-9,502642e-9,930833e-9,.001451013,.002064744,.002700432,.003241276,.003524948,-.003350284,-.002491729,-721149e-9,.002164659,.006313635,.011789103,.01854566,.026414396,.03510071,.044196567,.053207202,.061590275,.068803602,.074356193,.077856564,.079052396];function h(u,f){return u.floatTextures||u.halfFloatTextures?`${f}.rgb`:`unpack(${f})`}o.source=u=>`
            ${To(u)}

            uniform sampler2D u_Sampler0;
            varying vec2 v_TextureCoordinate;

            const mat3 yiq2rgb_mat = mat3(
                1.0, 0.956, 0.6210,
                1.0, -0.2720, -0.6474,
                1.0, -1.1060, 1.7046
            );

            vec3 yiq2rgb(vec3 yiq) {
                return yiq * yiq2rgb_mat;
            }

            ${u.floatTextures||u.halfFloatTextures?"":`
                vec3 unpack(vec4 yiqPacked) {
                    int y_high = int(yiqPacked.r * 1024.0);
                    int i_high = int(yiqPacked.g * 1024.0);
                    int q_high = int(yiqPacked.b * 1024.0);
                    int alpha = int(yiqPacked.a * 256.0);

                    int y_low = alpha - (alpha / 4) * 4;
                    int i_low = alpha - y_low - (alpha / 16) * 16;
                    int q_low = alpha - i_low - y_low;

                    return vec3(
                        float(y_high + y_low) / 1023.0,
                        float(i_high + i_low) / 1023.0,
                        float(q_high + q_low) / 1023.0
                    ) * 3.4 - 1.2;
                }
                `}

            vec3 fetch_offset(int offset) {
                float x = (floor(v_TextureCoordinate.x * 960.0) + 0.5 + float(offset)) / 960.0;

                return step(0.0, x) * step(-1.0, -x) *
                    ${h(u,"texture2D(u_Sampler0, vec2(x, v_TextureCoordinate.y))")};
            }

            void main() {
                float one_x = 1.0 / 960.0;
                vec3 signal = vec3(0.0);

                ${new Array(24).fill(0).map((f,d)=>`
                signal +=
                    (fetch_offset(${d-24}) + fetch_offset(${24-d})) *
                        vec3(${c[d]}, ${l[d]}, ${l[d]});
                `).join(`
`)}

                signal += ${h(u,"texture2D(u_Sampler0, v_TextureCoordinate)")} *
                    vec3(${c[24]}, ${l[24]}, ${l[24]});

                vec3 rgb = yiq2rgb(signal);
                gl_FragColor = vec4(rgb, 1.0);
            }
        `})(r=i.ntscPass2||(i.ntscPass2={}));let a;(function(o){o.source=c=>`
            ${To(c)}

            uniform sampler2D u_Sampler0;
            uniform float u_Level;
            uniform float u_Height;

            varying vec2 v_TextureCoordinate;

            void main() {
                vec3 texel = texture2D(u_Sampler0, v_TextureCoordinate).rgb;

                gl_FragColor = vec4(
                    (step(1.0, mod(v_TextureCoordinate.y * u_Height, 2.0)) * (1.0 - u_Level) + u_Level) * texel, 1.0);
            }
        `})(a=i.scanlines||(i.scanlines={}))})(HR=Br.fsh||(Br.fsh={}))});var Co=Se(hm=>{"use strict";Object.defineProperty(hm,"__esModule",{value:!0});function lv(i,e,t){let n=i.createShader(e);if(i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw new Error(`failed to compile shader:

${i.getShaderInfoLog(n)}

${t}`);return n}var cm=class i{constructor(e,t,n,s){this._gl=e,this._program=t,this._vsh=n,this._fsh=s,this._attributeLocations=new Map,this._uniformLocations=new Map}static compile(e,t,n,s={a_VertexPosition:0}){let r=lv(e,e.VERTEX_SHADER,t),a=lv(e,e.FRAGMENT_SHADER,n),o=e.createProgram();for(let c of Object.keys(s))e.bindAttribLocation(o,s[c],c);if(e.attachShader(o,r),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(`failed to link program:

${e.getProgramInfoLog(o)}`);return new i(e,o,r,a)}delete(){let e=this._gl;e.deleteProgram(this._program),e.deleteShader(this._vsh),e.deleteShader(this._fsh)}use(){this._gl.useProgram(this._program)}getAttribLocation(e){if(!this._attributeLocations.has(e)){let t=this._gl.getAttribLocation(this._program,e);if(t<0)throw new Error(`invalid attribute ${e}`);this._attributeLocations.set(e,t)}return this._attributeLocations.get(e)}getUniformLocation(e){if(!this._uniformLocations.has(e)){let t=this._gl.getUniformLocation(this._program,e);if(t===null)throw new Error(`invalid uniform ${e}`);this._uniformLocations.set(e,t)}return this._uniformLocations.get(e)}bindVertexAttribArray(e,t,n,s,r,a,o){let c=this._gl;c.bindBuffer(c.ARRAY_BUFFER,t),c.vertexAttribPointer(this.getAttribLocation(e),n,s,r,a,o),c.enableVertexAttribArray(this.getAttribLocation(e))}uniform1i(e,t){this._gl.uniform1i(this.getUniformLocation(e),t)}uniform1f(e,t){this._gl.uniform1f(this.getUniformLocation(e),t)}};hm.default=cm});var hv=Se(dm=>{"use strict";Object.defineProperty(dm,"__esModule",{value:!0});var VR=(at(),st(rt)),GR=VR.__importDefault(Co()),cv=Ao(),um=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._texture0=null,this._texture1=null,this._framebuffer=null,this._program=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=GR.default.compile(e,cv.vsh.plain.source(this._capabilities),cv.fsh.phosphor.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler_NewImage",0),this._program.uniform1i("u_Sampler_PreviousImage",1),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture0&&e.deleteTexture(this._texture0),this._texture1&&e.deleteTexture(this._texture1),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this._texture0),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture1,0),t.viewport(0,0,this._width,this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4);let n=this._texture1;this._texture1=this._texture0,this._texture0=n}getWidth(){return this._width}getHeight(){return this._height}getTexture(){return this._texture0}resize(e,t){if(!this._initialized)return;this._width=e,this._height=t;let n=this._gl;this._texture0&&n.deleteTexture(this._texture0),this._texture1&&n.deleteTexture(this._texture1),this._texture0=n.createTexture(),this._texture1=n.createTexture(),n.bindFramebuffer(n.FRAMEBUFFER,this._framebuffer),n.viewport(0,0,e,t),n.clearColor(0,0,0,1),n.activeTexture(n.TEXTURE0);for(let s of[this._texture0,this._texture1])n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,s,0),n.clear(n.COLOR_BUFFER_BIT)}configure(e){this._initialized&&(this._program.use(),this._program.uniform1f("u_PhosphorLevel",e))}};dm.default=um});var dv=Se(pm=>{"use strict";Object.defineProperty(pm,"__esModule",{value:!0});var WR=(at(),st(rt)),uv=WR.__importDefault(Co()),nd=Ao(),fm=class{constructor(e,t){this._gl=e,this._capabilities=t,this._height=0,this._programPass1=null,this._programPass2=null,this._targetPass1=null,this._targetPass2=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;e.getExtension("WEBGL_color_buffer_float"),e.getExtension("OES_texture_float"),this._programPass1=uv.default.compile(e,nd.vsh.plain.source(this._capabilities),nd.fsh.ntscPass1.source(this._capabilities)),this._programPass2=uv.default.compile(e,nd.vsh.plain.source(this._capabilities),nd.fsh.ntscPass2.source(this._capabilities)),this._programPass1.use(),this._programPass1.uniform1i("u_Sampler0",0),this._programPass2.use(),this._programPass2.uniform1i("u_Sampler0",0),this._framebuffer=e.createFramebuffer(),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._programPass1.delete(),this._programPass2.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteTexture(this._targetPass1),e.deleteTexture(this._targetPass2),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._initialized=!1}render(e){this._pass(e,this._targetPass1,this._programPass1,960),this._pass(this._targetPass1,this._targetPass2,this._programPass2,480)}getWidth(){return 480}getHeight(){return this._height}getTexture(){return this._targetPass2}resize(e,t){if(!this._initialized)return;if(e!==160)throw new Error("NTSC postprocessor supports only for width = 160");this._height=t;let n=this._gl;this._targetPass1&&n.deleteTexture(this._targetPass1),this._targetPass2&&n.deleteTexture(this._targetPass2),this._targetPass1=n.createTexture(),this._targetPass2=n.createTexture(),n.activeTexture(n.TEXTURE0);for(let s of[this._targetPass1,this._targetPass2])n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,s===this._targetPass2?480:960,t,0,n.RGBA,s===this._targetPass1?this._textureType():n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR)}configure(e){this._initialized&&(this._programPass1.use(),e==="composite"?(this._programPass1.uniform1f("u_Artifacting",1),this._programPass1.uniform1f("u_Fringing",1)):(this._programPass1.uniform1f("u_Artifacting",0),this._programPass1.uniform1f("u_Fringing",0)))}_pass(e,t,n,s){let r=this._gl;n.use(),n.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,r.FLOAT,!1,0,0),n.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,r.FLOAT,!1,0,0),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.bindFramebuffer(r.FRAMEBUFFER,this._framebuffer),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0),r.viewport(0,0,s,this._height),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_STRIP,0,4)}_textureType(){let e=this._gl;return this._capabilities.floatTextures?e.FLOAT:this._capabilities.halfFloatTextures?e.getExtension("OES_texture_half_float").HALF_FLOAT_OES:e.UNSIGNED_BYTE}};pm.default=fm});var pv=Se(_m=>{"use strict";Object.defineProperty(_m,"__esModule",{value:!0});var qR=(at(),st(rt)),XR=qR.__importDefault(Co()),fv=Ao(),mm=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._texture=null,this._program=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=XR.default.compile(e,fv.vsh.plain.source(this._capabilities),fv.fsh.scanlines.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler0",0),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture&&e.deleteTexture(this._texture),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture,0),t.viewport(0,0,this._width,2*this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4)}getWidth(){return this._width}getHeight(){return 2*this._height}getTexture(){return this._texture}resize(e,t){if(!this._initialized)return;this._width=e,this._height=t;let n=this._gl;this._texture&&n.deleteTexture(this._texture),this._texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this._texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,2*t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),this._program.use(),this._program.uniform1f("u_Height",2*this._height)}configure(e){this._initialized&&(this._program.use(),this._program.uniform1f("u_Level",1-e))}};_m.default=mm});var _v=Se(xm=>{"use strict";Object.defineProperty(xm,"__esModule",{value:!0});var YR=(at(),st(rt)),jR=YR.__importDefault(Co()),mv=Ao(),gm=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._widthFrom=0,this._heightFrom=0,this._widthTo=0,this._heightTo=0,this._texture=null,this._program=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=jR.default.compile(e,mv.vsh.plain.source(this._capabilities),mv.fsh.blit.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler0",0),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture&&e.deleteTexture(this._texture),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture,0),t.viewport(0,0,this._width,this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4)}getWidth(){return this._width}getHeight(){return this._height}getTexture(){return this._texture}resize(e,t){this._widthFrom=e,this._heightFrom=t,this._reconfigure()}configure(e,t){this._widthTo=e,this._heightTo=t,this._reconfigure()}_reconfigure(){if(this._widthFrom<=0||this._heightFrom<=0||this._widthTo<=0||this._heightTo<=0||!this._initialized)return;this._width=this._widthTo>this._widthFrom?Math.floor(this._widthTo/this._widthFrom)*this._widthFrom:this._widthFrom,this._height=this._heightTo>this._heightFrom?Math.floor(this._heightTo/this._heightFrom)*this._heightFrom:this._heightFrom;let e=this._gl;this._texture&&e.deleteTexture(this._texture),this._texture=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,this._width,this._height,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}};xm.default=gm});var vm=Se(sd=>{"use strict";Object.defineProperty(sd,"__esModule",{value:!0});sd.default=void 0;var $R=Ci(),ym=class{constructor(e){this._capacity=e,this.evict=new $R.Event,this._size=0,this._index=0,this._buffer=new Array(this._capacity);for(let t=0;t<this._capacity;t++)this._buffer[t]=null}size(){return this._size}pop(){if(this._size===0)return;let e=this._buffer[this._index];return this._buffer[this._index]=null,this._index=(this._index+1)%this._capacity,this._size--,e}push(e){return this._size===this._capacity&&this.evict.dispatch(this.pop()),this._buffer[(this._index+this._size++)%this._capacity]=e,this}forEach(e){for(let t=0;t<this._size;t++)e(this._buffer[(this._index+t)%this._capacity]);return this}clear(){for(let e=0;e<this._capacity;e++)this._buffer[e]=null;return this._size=0,this._index=0,this}capacity(){return this._capacity}};sd.default=ym});var yv=Se(rd=>{"use strict";Object.defineProperty(rd,"__esModule",{value:!0});rd.detect=void 0;function xv(i,e){let t=i.createTexture(),n=i.createFramebuffer();i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,t),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,64,64,0,i.RGBA,e,null),i.bindFramebuffer(i.FRAMEBUFFER,n),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,t,0);let s=i.checkFramebufferStatus(i.FRAMEBUFFER);return i.deleteFramebuffer(n),i.deleteTexture(t),s===i.FRAMEBUFFER_COMPLETE}function JR(i){return i.getExtension("WEBGL_color_buffer_float"),i.getExtension("OES_texture_float")?xv(i,i.FLOAT):!1}function ZR(i){i.getExtension("EXT_color_buffer_half_float");let e=i.getExtension("OES_texture_half_float");return e?xv(i,e.HALF_FLOAT_OES):!1}function gv(i,e,t){let n=i.getShaderPrecisionFormat(e,t);return!!n&&n.precision>0}function KR(i=null){if(!i){let e=document.createElement("canvas");e.width=64,e.height=64,i=e.getContext("webgl")||e.getContext("experimental-webgl")}return i?{floatTextures:JR(i),halfFloatTextures:ZR(i),highpInFsh:gv(i,i.FRAGMENT_SHADER,i.HIGH_FLOAT),highpInVsh:gv(i,i.VERTEX_SHADER,i.HIGH_FLOAT)}:null}rd.detect=KR});var bv=Se(Sm=>{"use strict";Object.defineProperty(Sm,"__esModule",{value:!0});var Ro=(at(),st(rt)),vv=Ao(),QR=Ro.__importDefault(Co()),eP=Ro.__importDefault(hv()),tP=Ro.__importDefault(dv()),iP=Ro.__importDefault(pv()),nP=Ro.__importDefault(_v()),sP=Ro.__importDefault(vm()),rP=yv(),aP=5,bm=class i{constructor(e,t={}){this._canvas=e,this._onContextLost=s=>{s.preventDefault(),this._gl=null,this._mainProgram=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._sourceTexture=null,this._phosphorProcessor=null,this._ntscProcessor=null,this._integerScalingProcessor=null,this._scanlineProcessor=null,this._processors=[]},this._onContextRestored=()=>{this._getRenderingContext(),this.init()},this._config=null,this._gl=null,this._video=null,this._capabilities=null,this._mainProgram=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._sourceTexture=null,this._anmiationFrameHandle=0,this._phosphorProcessor=null,this._ntscProcessor=null,this._scanlineProcessor=null,this._integerScalingProcessor=null,this._processors=[],this._pendingFrames=new sP.default(3),this._consecutiveUnderflows=0,this._hasFrame=!1;let n={gamma:1,scalingMode:"qis",phosphorLevel:.5,scanlineLevel:.2,tvEmulation:"composite"};this._config=Object.assign(Object.assign({},n),t),this._getRenderingContext(),this._canvas.addEventListener("webglcontextlost",this._onContextLost),this._canvas.addEventListener("webglcontextrestored",this._onContextRestored),this._pendingFrames.evict.addHandler(s=>s.release())}init(){return this._gl?(this._phosphorProcessor=new eP.default(this._gl,this._capabilities),this._ntscProcessor=new tP.default(this._gl,this._capabilities),this._scanlineProcessor=new iP.default(this._gl,this._capabilities),this._integerScalingProcessor=new nP.default(this._gl,this._capabilities),this._updateCanvasSize(),this._mainProgram=QR.default.compile(this._gl,vv.vsh.plain.source(this._capabilities),vv.fsh.blitWithGamma.source(this._capabilities)),this._mainProgram.use(),this._mainProgram.uniform1i("u_Sampler0",0),this._createVertexCoordinateBuffer(),this._createTextureCoordinateBuffer(),this._configureSourceTexture(),this._applyConfiguration(),this):this}close(){let e=this._gl;if(this._cancelDraw(),this.unbind(),e)return this._mainProgram.delete(),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),e.deleteTexture(this._sourceTexture),this._ntscProcessor.destroy(),this._phosphorProcessor.destroy(),this._scanlineProcessor.destroy(),this._integerScalingProcessor.destroy(),this;this._canvas.removeEventListener("webglcontextlost",this._onContextLost),this._canvas.removeEventListener("webglcontextrestored",this._onContextRestored),this._pendingFrames.forEach(t=>t.release())}resize(e,t){return this._updateCanvasSize(e,t),this._updateVertexBuffer(),this._video&&(this._configureProcessors(),this._scheduleDraw()),this._hasFrame&&this._draw(),this}getCanvas(){return this._canvas}bind(e){return this._video?this:(this._video=e,this._video.newFrame.addHandler(i._frameHandler,this),this._configureProcessors(),this._scheduleDraw(),this)}unbind(){return this._video?(this._cancelDraw(),this._video.newFrame.removeHandler(i._frameHandler,this),this._video=null,this._pendingFrames.forEach(e=>e.release()),this._pendingFrames.clear(),this):this}getConfig(){return this._config}updateConfig(e){return this}static _frameHandler(e,t){t._pendingFrames.size()===t._pendingFrames.capacity()&&(t._pendingFrames.forEach(n=>n.release()),t._pendingFrames.clear()),t._pendingFrames.push(e),t._scheduleDraw()}_getRenderingContext(){let e={alpha:!1,depth:!1,antialias:!1};if(this._gl=this._canvas.getContext("webgl",e)||this._canvas.getContext("experimental-webgl",e),!this._gl)throw new Error("unable to acquire webgl context");this._capabilities=(0,rP.detect)(this._gl)}_scheduleDraw(){this._anmiationFrameHandle===0&&(this._anmiationFrameHandle=requestAnimationFrame(()=>this._onAnimationFrame()))}_cancelDraw(){this._anmiationFrameHandle!==0&&cancelAnimationFrame(this._anmiationFrameHandle),this._anmiationFrameHandle=0}_onAnimationFrame(){let e=this._gl;if(this._anmiationFrameHandle=0,this._pendingFrames.size()===0){this._consecutiveUnderflows++<=aP&&this._scheduleDraw();return}this._consecutiveUnderflows=0,this._scheduleDraw();let t=this._pendingFrames.pop();e&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._sourceTexture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t.get()),t.release(),this._hasFrame=!0,this._draw())}_draw(){if(!this._gl)return;let e=this._gl,t=this._sourceTexture;for(let n of this._processors)n.render(t),t=n.getTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,this._config.scalingMode==="none"?e.NEAREST:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,this._config.scalingMode==="none"?e.NEAREST:e.LINEAR),this._mainProgram.use(),this._mainProgram.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,e.FLOAT,!1,0,0),this._mainProgram.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,e.FLOAT,!1,0,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_STRIP,0,4)}_createVertexCoordinateBuffer(){if(!this._gl)return;let e=this._gl,t=e.drawingBufferWidth,n=e.drawingBufferHeight,s=t>0?2/t:1,r=n>0?2/n:1,a,o,c,l;4/3*n<=t?(o=2,a=4/3*n*s,l=1,c=Math.floor(-4/3*n)/2*s):(o=t/(4/3)*r,a=2,l=Math.floor(t/(4/3))/2*r,c=-1);let h=[c+a,l,c,l,c+a,l-o,c,l-o];this._vertexCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(h),e.STATIC_DRAW)}_updateVertexBuffer(){this._gl&&(this._gl.deleteBuffer(this._vertexCoordinateBuffer),this._createVertexCoordinateBuffer())}_createTextureCoordinateBuffer(){if(!this._gl)return;let e=this._gl,t=[1,1,0,1,1,0,0,0];this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t),e.STATIC_DRAW)}_updateCanvasSize(e,t){(typeof e>"u"||typeof t>"u")&&(e=this.getCanvas().clientWidth,t=this.getCanvas().clientHeight);let n=window.devicePixelRatio||1;this.getCanvas().width=e*n,this.getCanvas().height=t*n}_configureSourceTexture(){if(!this._gl)return;let e=this._gl;this._sourceTexture||(this._sourceTexture=e.createTexture()),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._sourceTexture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,1)}_configureProcessors(){if(!this._video||!this._gl)return;switch(this._phosphorProcessor.configure(this._config.phosphorLevel),this._scanlineProcessor.configure(this._config.scanlineLevel),this._integerScalingProcessor.configure(this._gl.drawingBufferWidth,this._gl.drawingBufferHeight),this._config.tvEmulation){case"composite":this._ntscProcessor.configure("composite");break;case"svideo":this._ntscProcessor.configure("svideo");break}let e=this._video.getWidth(),t=this._video.getHeight();for(let n of this._processors)n.resize(e,t),e=n.getWidth(),t=n.getHeight()}_applyConfiguration(){this._gl&&(this._mainProgram.use(),this._mainProgram.uniform1f("u_Gamma",this._config.gamma),this._processors=[],this._config.tvEmulation!=="none"&&(this._ntscProcessor.init(),this._processors.push(this._ntscProcessor)),this._config.phosphorLevel>0&&(this._phosphorProcessor.init(),this._processors.push(this._phosphorProcessor)),this._config.scanlineLevel>0&&(this._scanlineProcessor.init(),this._processors.push(this._scanlineProcessor)),this._config.scalingMode==="qis"&&(this._integerScalingProcessor.init(),this._processors.push(this._integerScalingProcessor)),this._configureProcessors())}};Sm.default=bm});var Sv=Se(ad=>{"use strict";Object.defineProperty(ad,"__esModule",{value:!0});ad.default=void 0;var wm=class i{constructor(e){this._cache=e,this._context=null,this._source=null,this._gain=null,this._audio=null,this._volume=0,this._masterVolume=1}init(e,t){this._context=e,this._gain=this._context.createGain(),this._gain.connect(t)}bind(e){this._audio||(this._audio=e,this._volume=this._audio.getVolume(),this._updateGain(),this._audio.volumeChanged.addHandler(i._onVolumeChanged,this),this._audio.bufferChanged.addHandler(i._onBufferChanged,this),this._audio.stop.addHandler(i._onStop,this))}unbind(){this._audio&&(this._audio.volumeChanged.removeHandler(i._onVolumeChanged,this),this._audio.bufferChanged.removeHandler(i._onBufferChanged,this),this._audio.stop.removeHandler(i._onStop,this),this._source&&(this._source.stop(),this._source=null),this._audio=null)}setMasterVolume(e){this._masterVolume=e,this._updateGain()}static _onVolumeChanged(e,t){t._volume=e,t._updateGain()}static _onBufferChanged(e,t){if(!t._cache.has(e)){let r=t._audio.getBuffer(e),a=t._context.createBuffer(1,r.getLength(),r.getSampleRate());a.getChannelData(0).set(r.getContent()),t._cache.set(e,a)}let n=t._cache.get(e),s=t._context.createBufferSource();t._source&&t._source.stop(),s.loop=!0,s.buffer=n,s.connect(t._gain),s.start(),t._source=s}static _onStop(e,t){t._source&&(t._source.stop(),t._source=null)}_updateGain(){this._gain.gain.value=this._volume*this._masterVolume}};ad.default=wm});var wv=Se(od=>{"use strict";Object.defineProperty(od,"__esModule",{value:!0});od.default=void 0;var Mm=class{constructor(){this._buffer=new Float32Array(2),this._fractionalIndex=0,this._needsData=!1,this._ratio=0,this.reset(1,1)}reset(e,t){this._ratio=e/t,this._needsData=!1,this._fractionalIndex=0;for(let n=0;n<2;n++)this._buffer[n]=0}get(){let e=(1-this._fractionalIndex)*this._buffer[0]+this._fractionalIndex*this._buffer[1];return this._fractionalIndex+=this._ratio,this._fractionalIndex>1&&(this._fractionalIndex-=1,this._needsData=!0),e}push(e){this._buffer[0]=this._buffer[1],this._buffer[1]=e,this._needsData=!1}needsData(){return this._needsData}};od.default=Mm});var Ev=Se(ld=>{"use strict";Object.defineProperty(ld,"__esModule",{value:!0});ld.default=void 0;var Mv=(at(),st(rt)),oP=Mv.__importDefault(vm()),lP=Mv.__importDefault(wv()),Em=class i{constructor(e=1024){this._hostFragmentSize=e,this._outputSampleRate=0,this._bufferSize=0,this._volume=1,this._gain=null,this._processor=null,this._bufferUnderrun=!1,this._fragmentRing=null,this._fragmentSize=0,this._inputSampleRate=0,this._fragmentIndex=0,this._currentFragment=null,this._lastFragment=null,this._resampler=new lP.default}init(e,t){this._outputSampleRate=e.sampleRate,this._gain=e.createGain(),this._gain.gain.value=this._volume,this._gain.connect(t),this._processor=e.createScriptProcessor(this._hostFragmentSize,1,1),this._bufferSize=this._processor.bufferSize,this._processor.connect(this._gain),this._processor.onaudioprocess=s=>this._processAudio(s),e.createBuffer(1,1,e.sampleRate).getChannelData(0).set([0])}bind(e){this.unbind(),this._audio=e,this._fragmentSize=e.getFrameSize(),this._inputSampleRate=e.getSampleRate(),this._fragmentIndex=0,this._lastFragment=null,this._bufferUnderrun=!0,this._fragmentRing=new oP.default(Math.ceil(4*this._bufferSize/this._outputSampleRate/this._fragmentSize*this._inputSampleRate)),this._fragmentRing.evict.addHandler(t=>t.release()),this._audio.newFrame.addHandler(i._onNewFragment,this),this._resampler.reset(this._inputSampleRate,this._outputSampleRate)}unbind(){this._audio&&(this._audio.newFrame.removeHandler(i._onNewFragment,this),this._lastFragment&&(this._lastFragment.release(),this._lastFragment=null),this._currentFragment&&(this._currentFragment.release(),this._currentFragment=null),this._fragmentRing&&(this._fragmentRing.forEach(e=>e.release()),this._fragmentRing.clear(),this._fragmentRing=null))}setMasterVolume(e){this._volume=e}static _onNewFragment(e,t){t._fragmentRing.push(e),t._currentFragment||(t._currentFragment=t._fragmentRing.pop(),t._fragmentIndex=0)}_processAudio(e){if(!this._audio)return;let t=e.outputBuffer.getChannelData(0),n=0,s=a=>{let o=this._lastFragment&&this._lastFragment.get();for(;n<a;)this._resampler.needsData()&&(this._resampler.push(this._audio&&this._audio.isPaused()||!o?0:o[this._fragmentIndex++]*this._volume),this._fragmentIndex>=this._fragmentSize&&(this._fragmentIndex=0)),t[n++]=this._resampler.get()};this._currentFragment&&this._bufferUnderrun&&(s(this._bufferSize>>>1),this._bufferUnderrun=!1);let r=this._currentFragment&&this._currentFragment.get();for(;n<this._bufferSize&&this._currentFragment;)this._resampler.needsData()&&(this._resampler.push(r[this._fragmentIndex++]*this._volume),this._fragmentIndex>=this._fragmentSize&&(this._fragmentIndex=0,this._lastFragment&&this._lastFragment.release(),this._lastFragment=this._currentFragment,this._currentFragment=this._fragmentRing.pop(),r=this._currentFragment&&this._currentFragment.get())),t[n++]=this._resampler.get();n<this._bufferSize&&(this._bufferUnderrun=!0),s(this._bufferSize)}};ld.default=Em});var Rv=Se(ud=>{"use strict";Object.defineProperty(ud,"__esModule",{value:!0});ud.default=void 0;var Po=(at(),st(rt)),Cv=xu(),cP=Po.__importDefault(Sv()),hP=Po.__importDefault(Ev()),$l=["touchstart","click","keydown"],Tv=window.AudioContext||window.webkitAudioContext;function cd(i,e=500){return new Promise(t=>{i.then(()=>t()),setTimeout(t,e)})}var hd=class{constructor(){if(this._interactionListener=()=>{let e=this.context;this.interactionRequired=!1,$l.forEach(t=>document.removeEventListener(t,this._interactionListener)),this.mutex.runExclusive(()=>Po.__awaiter(this,void 0,void 0,function*(){return yield cd(e.resume()),new Promise(t=>setTimeout(()=>Po.__awaiter(this,void 0,void 0,function*(){yield cd(e.suspend()),t()}),100))}))},this.mutex=new Cv.Mutex,this.context=null,this.interactionRequired=!0,!!Tv){this.context=new Tv;try{this.context.destination.channelCount=1}catch{console.warn("audio driver: failed to set channel count")}$l.forEach(e=>document.addEventListener(e,this._interactionListener))}}stopListening(){$l.forEach(e=>document.removeEventListener(e,this._interactionListener))}},Av=new hd,Tm=class{constructor(e=0,t=0,n){this._touchListener=()=>{$l.forEach(s=>document.removeEventListener(s,this._touchListener,!0)),this._context&&(this._context.resume(),setTimeout(()=>{this._mutex.runExclusive(()=>this._suspended?this._context.suspend():this._context.resume())},10))},this._context=null,this._merger=null,this._waveformChannels=null,this._pcmChannels=null,this._channels=null,this._cache=new Map,this._mutex=new Cv.Mutex,this._suspended=!0,this._isBound=!1,this._waveformChannels=new Array(e),this._pcmChannels=new Array(t);for(let s=0;s<e;s++)this._waveformChannels[s]=new cP.default(this._cache);for(let s=0;s<t;s++)this._pcmChannels[s]=new hP.default(n);this._channels=[...this._waveformChannels,...this._pcmChannels]}init(){let e=Av;Av=new hd,this._context=e.context,e.stopListening(),this._mutex=e.mutex,e.interactionRequired&&$l.forEach(t=>document.addEventListener(t,this._touchListener,!0)),this._merger=this._context.createChannelMerger(this._channels.length),this._merger.connect(this._context.destination),this._channels.forEach(t=>t.init(this._context,this._merger))}bind(e=[],t=[]){if(!this._isBound){if(e.length!==this._waveformChannels.length)throw new Error(`invalid number of waveform sources: expected ${this._waveformChannels.length}, got ${e.length}`);if(t.length!==this._pcmChannels.length)throw new Error(`invalid number of waveform sources: expected ${this._pcmChannels.length}, got ${t.length}`);this._waveformChannels.forEach((n,s)=>n.bind(e[s])),this._pcmChannels.forEach((n,s)=>n.bind(t[s])),this._isBound=!0,this.resume()}}unbind(){this._isBound&&(this._channels.forEach(e=>e.unbind()),this._isBound=!1,this.pause())}setMasterVolume(e,t){this._channels[e].setMasterVolume(t)}pause(){return this._mutex.runExclusive(()=>Po.__awaiter(this,void 0,void 0,function*(){this._suspended||(this._suspended=!0,yield cd(this._context.suspend()))}))}resume(){return this._mutex.runExclusive(()=>Po.__awaiter(this,void 0,void 0,function*(){this._suspended&&(this._suspended=!1,yield cd(this._context.resume()))}))}close(){this._mutex.runExclusive(()=>this._context.close())}};ud.default=Tm});var Iv=Se(dd=>{"use strict";Object.defineProperty(dd,"__esModule",{value:!0});dd.default=void 0;var Am=(at(),st(rt)),Pv=Am.__importDefault(Rv()),Cm=class{constructor(e){this._fragmentSize=e,this._pcmAudio=!1,this._volume=1}init(){}bind(e,t){if(!this._channels){this._channels=[...t],(!this._driver||this._pcmAudio!==e)&&(this._driver&&this._driver.close(),this._driver=e?new Pv.default(0,this._channels.length,this._fragmentSize):new Pv.default(this._channels.length,0,this._fragmentSize),this._driver.init()),e?this._driver.bind([],this._channels):this._driver.bind(this._channels,[]);for(let n=0;n<this._channels.length;n++)this._driver.setMasterVolume(n,this._volume);this._pcmAudio=e}}unbind(){this._channels&&(this._driver.unbind(),this._channels=null)}setMasterVolume(e){if(this._volume=e,this._channels)for(let t=0;t<this._channels.length;t++)this._driver.setMasterVolume(t,this._volume)}getMasterVolume(){return this._volume}pause(){return Am.__awaiter(this,void 0,void 0,function*(){this._driver&&(yield this._driver.pause())})}resume(){return Am.__awaiter(this,void 0,void 0,function*(){this._driver&&(yield this._driver.resume())})}};dd.default=Cm});var Dv=Se(Jl=>{"use strict";Object.defineProperty(Jl,"__esModule",{value:!0});Jl.default=void 0;var Rm=Ci();function Jn(i){return{type:0,swtch:i}}function Pm(i){return{type:1,trigger:i}}var Io=class i{constructor(e,t=i.defaultMappings){this._target=e,this.toggleFullscreen=new Rm.Event,this.hardReset=new Rm.Event,this.togglePause=new Rm.Event,this._keydownListener=null,this._keyupListener=null,this._joystick0=null,this._joystick1=null,this._controlPanel=null,this._dispatchTable={},this._compiledMappings=new Map,this._compileMappings(t)}bind(e,t,n){this._joystick0||(this._joystick0=e,this._joystick1=t,this._controlPanel=n,this._updateActionTable(),this._keydownListener=s=>{if(!this._compiledMappings.has(s.keyCode))return;let r=(s.shiftKey?4:0)|(s.ctrlKey?1:0)|(s.altKey?2:0);if(!this._compiledMappings.get(s.keyCode).has(r))return;let a=this._compiledMappings.get(s.keyCode).get(r);if(typeof a<"u"){s.preventDefault();let o=this._dispatchTable[a];switch(o.type){case 0:o.swtch.toggle(!0);break;case 1:o.trigger.dispatch(void 0);break;default:}}},this._keyupListener=s=>{if(this._compiledMappings.has(s.keyCode))for(let r of this._compiledMappings.get(s.keyCode).values()){s.preventDefault();let a=this._dispatchTable[r];switch(a.type){case 0:a.swtch.toggle(!1);break;default:}}},this._target.addEventListener("keydown",this._keydownListener),this._target.addEventListener("keyup",this._keyupListener))}unbind(){this._joystick0&&(this._target.removeEventListener("keydown",this._keydownListener),this._target.removeEventListener("keyup",this._keyupListener),this._joystick0=this._joystick1=this._controlPanel=null,this._keydownListener=this._keyupListener=null)}_updateActionTable(){this._dispatchTable[12]=Pm(this.toggleFullscreen),this._dispatchTable[13]=Pm(this.hardReset),this._dispatchTable[14]=Pm(this.togglePause),this._dispatchTable[0]=Jn(this._controlPanel.getSelectSwitch()),this._dispatchTable[1]=Jn(this._controlPanel.getResetButton()),this._dispatchTable[2]=Jn(this._joystick0.getLeft()),this._dispatchTable[3]=Jn(this._joystick0.getRight()),this._dispatchTable[4]=Jn(this._joystick0.getUp()),this._dispatchTable[5]=Jn(this._joystick0.getDown()),this._dispatchTable[10]=Jn(this._joystick0.getFire()),this._dispatchTable[6]=Jn(this._joystick1.getLeft()),this._dispatchTable[7]=Jn(this._joystick1.getRight()),this._dispatchTable[8]=Jn(this._joystick1.getUp()),this._dispatchTable[9]=Jn(this._joystick1.getDown()),this._dispatchTable[11]=Jn(this._joystick1.getFire())}_compileMappings(e){let t=(n,s,r)=>{if(r&-8)throw new Error(`invalid modifier set ${r}`);this._compiledMappings.has(s)||this._compiledMappings.set(s,new Map),this._compiledMappings.get(s).set(r,n)};e.forEach(n=>{let s=n.action;(Array.isArray(n.spec)?n.spec:[n.spec]).forEach(a=>t(s,typeof a=="object"?a.keycode:a,typeof a=="object"?a.modifiers:0))})}};Jl.default=Io;(function(i){i.defaultMappings=[{action:0,spec:{keycode:32,modifiers:4}},{action:1,spec:{keycode:13,modifiers:4}},{action:2,spec:[65,37]},{action:3,spec:[68,39]},{action:4,spec:[87,38]},{action:5,spec:[83,40]},{action:10,spec:[32,86]},{action:6,spec:74},{action:7,spec:76},{action:8,spec:73},{action:9,spec:75},{action:11,spec:66},{action:12,spec:13},{action:13,spec:{keycode:82,modifiers:4}},{action:14,spec:80}]})(Io||(Io={}));Jl.default=Io});var Lv=Se(Dm=>{"use strict";Object.defineProperty(Dm,"__esModule",{value:!0});var uP=Ci(),Im=class{constructor(e=500,t=200){this._maxTapLength=e,this._timeout=t,this.trigger=new uP.Event,this._dispatch=!1,this._touching=!1,this._lastTouchEligible=!1,this._lastTouchStart=0,this._lastTouchEnd=0}startTouch(){this._lastTouchStart=Date.now(),!this._touching&&(this._touching=!0,this._dispatch=this._lastTouchEligible&&this._lastTouchStart-this._lastTouchEnd<this._timeout)}endTouch(){this._lastTouchEnd=Date.now(),this._dispatch&&(this._dispatch=!1,this.trigger.dispatch(void 0)),this._touching&&(this._touching=!1,this._lastTouchEligible=this._lastTouchStart-this._lastTouchEnd<this._maxTapLength)}cancelTouch(){this.endTouch(),this._lastTouchEligible=!1}isDispatching(){return this._dispatch}};Dm.default=Im});var Fv=Se(Um=>{"use strict";Object.defineProperty(Um,"__esModule",{value:!0});var dP=(at(),st(rt)),fP=Ci(),pP=dP.__importDefault(Lv()),Lm=class{constructor(e,t=15,n=!1){this._canvas=e,this._joystickSensitivity=t,this._leftHanded=n,this._onTouchStart=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=new Fm(s.changedTouches.item(r),this._canvas),o=a.touch.identifier;if((this._leftHanded?a.x>.5:a.x<=.5)?a.y<=.5?a.type="alt":a.type=this._isAlt?"pause":"fire":a.y<=.5?a.type=this._isAlt?"select":"joystick":a.type=this._isAlt?"reset":"joystick",!(this._pendingTouches.has(o)||this._pendingTouches.has(a.type)))switch(this._pendingTouches.set(o,a),this._pendingTouches.set(a.type,a),a.type){case"alt":this._isAlt=!0,this._fullscreenDoubleTapDetector.startTouch();break;case"fire":this._joystick.getFire().toggle(!0);break;case"pause":this.togglePause.dispatch(void 0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"select":this._select.toggle(!0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"reset":this._reset.toggle(!0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"joystick":break;default:throw new Error("invalid touch type")}}s.preventDefault()},this._onTouchEnd=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=this._pendingTouches.get(s.changedTouches.item(r).identifier);if(a){switch(a.type){case"alt":this._isAlt=!1,this._fullscreenDoubleTapDetector.endTouch();break;case"fire":this._joystick.getFire().toggle(!1);break;case"select":this._select.toggle(!1);break;case"reset":this._reset.toggle(!1);break;case"joystick":this._joystick.getDown().toggle(!1),this._joystick.getUp().toggle(!1),this._joystick.getLeft().toggle(!1),this._joystick.getRight().toggle(!1);break;case"pause":break;default:throw new Error("invalid touch type")}this._pendingTouches.delete(a.type),this._pendingTouches.delete(a.touch.identifier)}}s.preventDefault()},this._onTouchMove=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=s.changedTouches.item(r),o=this._pendingTouches.get(a.identifier);if(!o||o.type!=="joystick")continue;let c=a.clientX-o.x0,l=a.clientY-o.y0,h=Math.sqrt(c*c+l*l),u=Math.abs(l/h),f=Math.abs(c/h),d=h>this._joystickSensitivity;this._joystick.getLeft().toggle(d&&c<0&&f>.5),this._joystick.getRight().toggle(d&&c>0&&f>.5),this._joystick.getUp().toggle(d&&l<0&&u>.5),this._joystick.getDown().toggle(d&&l>0&&u>.5),h>3*this._joystickSensitivity&&(o.x0+=c/h*(h-3*this._joystickSensitivity),o.y0+=l/h*(h-3*this._joystickSensitivity))}s.preventDefault()},this.togglePause=new fP.Event,this._fullscreenDoubleTapDetector=new pP.default,this._bound=!1,this._joystick=null,this._select=null,this._reset=null,this._isAlt=!1,this._pendingTouches=new Map,this.toggleFullscreen=this._fullscreenDoubleTapDetector.trigger}static isSupported(){return"ontouchstart"in window}bind(e,t){this._bound||(this._bound=!0,this._joystick=e,this._select=t.getSelectSwitch(),this._reset=t.getResetButton(),this._bindListeners())}unbind(){this._bound&&(this._unbindListeners(),this._bound=!1,this._joystick=this._reset=this._select=null)}_bindListeners(){this._canvas.addEventListener("touchstart",this._onTouchStart),this._canvas.addEventListener("touchend",this._onTouchEnd),this._canvas.addEventListener("touchmove",this._onTouchMove)}_unbindListeners(){this._canvas.removeEventListener("touchstart",this._onTouchStart),this._canvas.removeEventListener("touchend",this._onTouchEnd),this._canvas.removeEventListener("touchmove",this._onTouchMove)}},Fm=class{constructor(e,t){this.touch=e,this.type="unknown";let n=t.getBoundingClientRect();this.x=(e.clientX-n.left)/n.width,this.y=(e.clientY-n.top)/n.height,this.x0=e.clientX,this.y0=e.clientY}};Um.default=Lm});var Uv=Se(Om=>{"use strict";Object.defineProperty(Om,"__esModule",{value:!0});var Nm=class{constructor(){this._x=-1,this._listener=this._onDocumentMouseMove.bind(this)}bind(e){this._paddle||(this._paddle=e,this._x=-1,document.addEventListener("mousemove",this._listener))}unbind(){this._paddle&&(document.removeEventListener("mousemove",this._listener),this._paddle=null)}_onDocumentMouseMove(e){if(this._x>=0){let t=e.screenX-this._x,n=this._paddle.getValue();n+=-t/window.innerWidth/.9,n<0&&(n=0),n>1&&(n=1),this._paddle.setValue(n)}this._x=e.screenX}};Om.default=Nm});var Nv=Se(Bm=>{"use strict";Object.defineProperty(Bm,"__esModule",{value:!0});var km=class{constructor(){this._state=!1,this._dirty=!1}toggle(e){e!==this._state&&(this._state=e,this._dirty=!0)}setState(e){this._state=e,this._dirty=!1}sync(e){this._dirty&&(e.toggle(this._state),this._dirty=!1)}};Bm.default=km});var Ov=Se(Do=>{"use strict";Object.defineProperty(Do,"__esModule",{value:!0});Do.axis=Do.button=void 0;function mP(i,e){return{type:"button",index:i,target:e}}Do.button=mP;function _P(i,e,t){return{type:"axis",index:i,sign:e,target:t}}Do.axis=_P});var kv=Se(Lo=>{"use strict";Object.defineProperty(Lo,"__esModule",{value:!0});Lo.defaultMapping=void 0;var Zi=Ov();Lo.defaultMapping=[(0,Zi.button)(12,"up"),(0,Zi.button)(13,"down"),(0,Zi.button)(14,"left"),(0,Zi.button)(15,"right"),(0,Zi.button)(8,"select"),(0,Zi.button)(9,"start"),...[0,1,2,3,10,11].map(i=>(0,Zi.button)(i,"fire")),...[4,5,6,7].map(i=>(0,Zi.button)(i,"pause")),(0,Zi.axis)(0,"negative","left"),(0,Zi.axis)(0,"positive","right"),(0,Zi.axis)(1,"negative","up"),(0,Zi.axis)(1,"positive","down"),(0,Zi.axis)(2,"negative","left"),(0,Zi.axis)(2,"positive","right"),(0,Zi.axis)(3,"negative","up"),(0,Zi.axis)(3,"positive","down")];Lo.default=Lo.defaultMapping});var zv=Se(ba=>{"use strict";Object.defineProperty(ba,"__esModule",{value:!0});ba.auxTargets=ba.joystickTargets=void 0;var gP=(at(),st(rt)),xP=Ci(),yP=gP.__importDefault(Nv()),Bv=kv(),vP=50;ba.joystickTargets=["left","right","up","down","fire","start","select","pause"];ba.auxTargets=["start","select","pause"];function bP(i){return typeof i=="object"?i.pressed:i>.5}var zm=class i{constructor(){this._onGamepadConnect=()=>this.probeGamepads(),this._onGamepadDisconnect=()=>this.probeGamepads(),this.gamepadCountChanged=new xP.Event,this._shadows=null,this._mappings=new Map,this._mappingStates=new WeakMap,this._mappingTargets=new WeakMap,this._bound=!1,this._joysticks=[],this._auxSwitches={},this._gamepadCount=0,this._lastPoll=0,this.setMapping(Bv.defaultMapping)}static probeGamepadCount(){let e=0,t=navigator.getGamepads();for(let n=0;n<t.length;n++)t[n]&&e++;return e}init(){if(!navigator.getGamepads)throw new Error("gamepad API not available");this.probeGamepads(),window.addEventListener("gamepadconnected",this._onGamepadConnect),window.addEventListener("gamepaddisconnected",this._onGamepadDisconnect)}deinit(){this.unbind(),window.removeEventListener("gamepadconnected",this._onGamepadConnect),window.removeEventListener("gamepaddisconnected",this._onGamepadDisconnect)}bind(e=[],t={}){this._bound||(this._bound=!0,this._joysticks=e,this._auxSwitches=t,this._bound=!0,this._shadows=new WeakMap,this._controlledSwitches().forEach(n=>{let s=new yP.default;this._shadows.set(n,s),s.setState(n.read()),n.beforeRead.addHandler(i._onBeforeSwitchRead,this)}))}unbind(){this._bound&&(this._controlledSwitches().forEach(e=>e.beforeRead.removeHandler(i._onBeforeSwitchRead,this)),this._shadows=null,this._auxSwitches={},this._joysticks=[],this._bound=!1)}getGamepadCount(){return this._gamepadCount}setMapping(e,t){typeof t<"u"&&this._mappings.set(t,e);let n=new Map,s=[];for(let r of e)s.indexOf(r.target)&&(s.push(r.target),n.set(r.target,!1));this._mappingStates.set(e,n),this._mappingTargets.set(e,s)}clearMapping(e){this._mappings.delete(e)}poll(){this._readGamepads()}static _onBeforeSwitchRead(e,t){t.poll()}probeGamepads(){let e=i.probeGamepadCount();e!==this._gamepadCount&&(this._gamepadCount=e,this.gamepadCountChanged.dispatch(this._gamepadCount))}_getSwitchForTarget(e,t=null){if(this._auxSwitches[e])return this._auxSwitches[e];if(!t)return null;switch(e){case"up":return t.getUp();case"down":return t.getDown();case"left":return t.getLeft();case"right":return t.getRight();case"fire":return t.getFire();default:return null}}_controlledSwitches(){let e=[...Object.keys(this._auxSwitches).map(t=>this._auxSwitches[t])];for(let t of this._joysticks)e.push(t.getLeft(),t.getRight(),t.getUp(),t.getDown(),t.getFire());return e}_readGamepads(){let e=Date.now();if(this._gamepadCount===0||e-this._lastPoll<vP)return;this._lastPoll=e;let t=navigator.getGamepads(),n=0;for(let s=0;s<t.length;s++){let r=t[s];if(!r)continue;let a=this._mappings.get(r.id)||Bv.defaultMapping,o=this._mappingStates.get(a),c=this._mappingTargets.get(a);for(let l of c)o.set(l,!1);for(let l of a)switch(l.type){case"button":let h=r.buttons[l.index];typeof h<"u"&&bP(h)&&o.set(l.target,!0);break;case"axis":let u=r.axes[l.index];typeof u<"u"&&(l.sign==="positive"?u>.5:u<-.5)&&o.set(l.target,!0);break}for(let l of c){let h=this._getSwitchForTarget(l,this._joysticks[n]);if(!h)continue;let u=this._shadows.get(h);u.toggle(o.get(l)),u.sync(h)}n++}}};ba.default=zm});var Gv={};wd(Gv,{default:()=>SP});var Hv,er,Vv,In,SP,Wv=__(()=>{Hv=[["requestFullscreen","exitFullscreen","fullscreenElement","fullscreenEnabled","fullscreenchange","fullscreenerror"],["webkitRequestFullscreen","webkitExitFullscreen","webkitFullscreenElement","webkitFullscreenEnabled","webkitfullscreenchange","webkitfullscreenerror"],["webkitRequestFullScreen","webkitCancelFullScreen","webkitCurrentFullScreenElement","webkitCancelFullScreen","webkitfullscreenchange","webkitfullscreenerror"],["mozRequestFullScreen","mozCancelFullScreen","mozFullScreenElement","mozFullScreenEnabled","mozfullscreenchange","mozfullscreenerror"],["msRequestFullscreen","msExitFullscreen","msFullscreenElement","msFullscreenEnabled","MSFullscreenChange","MSFullscreenError"]],er=(()=>{if(typeof document>"u")return!1;let i=Hv[0],e={};for(let t of Hv)if(t?.[1]in document){for(let[s,r]of t.entries())e[i[s]]=r;return e}return!1})(),Vv={change:er.fullscreenchange,error:er.fullscreenerror},In={request(i=document.documentElement,e){return new Promise((t,n)=>{let s=()=>{In.off("change",s),t()};In.on("change",s);let r=i[er.requestFullscreen](e);r instanceof Promise&&r.then(s).catch(n)})},exit(){return new Promise((i,e)=>{if(!In.isFullscreen){i();return}let t=()=>{In.off("change",t),i()};In.on("change",t);let n=document[er.exitFullscreen]();n instanceof Promise&&n.then(t).catch(e)})},toggle(i,e){return In.isFullscreen?In.exit():In.request(i,e)},onchange(i){In.on("change",i)},onerror(i){In.on("error",i)},on(i,e){let t=Vv[i];t&&document.addEventListener(t,e,!1)},off(i,e){let t=Vv[i];t&&document.removeEventListener(t,e,!1)},raw:er};Object.defineProperties(In,{isFullscreen:{get:()=>!!document[er.fullscreenElement]},element:{enumerable:!0,get:()=>document[er.fullscreenElement]??void 0},isEnabled:{enumerable:!0,get:()=>!!document[er.fullscreenEnabled]}});er||(In={isEnabled:!1});SP=In});var qv=Se(Fo=>{"use strict";Object.defineProperty(Fo,"__esModule",{value:!0});Fo.isIOS=Fo.isSafari=void 0;Fo.isSafari="safari"in window;Fo.isIOS=!!navigator.platform.match(/iPhone|iPad|iPod/)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1});var Xv=Se(Vm=>{"use strict";Object.defineProperty(Vm,"__esModule",{value:!0});var wP=(at(),st(rt)),zr=wP.__importDefault((Wv(),st(Gv))),MP=qv(),fd=MP.isIOS,Hm=class{constructor(e,t=1e5,n="stellerator-fullscreen"){this._videoDriver=e,this._zIndex=t,this._fullscreenClass=n,this._resizeListener=()=>{this._resizeHandle||(this._resizeHandle=setTimeout(()=>{this._resizeHandle=null,this._adjustSizeForFullscreen()},100))},this._resizeHandle=null,this._changeListener=this._onChange.bind(this),this._engaged=!1}engage(){this._engaged||(this._engaged=!0,fd||!zr.default?(this._adjustSizeForFullscreen(),window.addEventListener("resize",this._resizeListener),this._engaged=!0):(zr.default.on("change",this._changeListener),zr.default.request(this._videoDriver.getCanvas())))}disengage(){this._engaged&&(fd||!zr.default?(this._resetSize(),window.removeEventListener("resize",this._resizeListener),this._engaged=!1):zr.default.exit())}toggle(){this._engaged?this.disengage():this.engage()}isEngaged(){return this._engaged}_onChange(){zr.default&&(zr.default.isFullscreen?(window.addEventListener("resize",this._resizeListener),this._adjustSizeForFullscreen()):(this._resetSize(),window.removeEventListener("resize",this._resizeListener),zr.default.off("change",this._changeListener),this._engaged=!1))}_resetSize(){let e=this._videoDriver.getCanvas();this._resizeHandle&&(clearTimeout(this._resizeHandle),this._resizeHandle=null),e.style.width="",e.style.height="",e.style.maxWidth="",e.style.maxHeight="",fd&&(e.style.position="",e.style.top="",e.style.left="",e.style.zIndex=""),document.body.classList.remove(this._fullscreenClass),setTimeout(()=>this._videoDriver.resize(),0)}_adjustSizeForFullscreen(){let e=this._videoDriver.getCanvas();this._videoDriver.resize(window.innerWidth,window.innerHeight),e.style.width=window.innerWidth+"px",e.style.height=window.innerHeight+"px",e.style.maxWidth=window.innerWidth+"px",e.style.maxHeight=window.innerHeight+"px",fd&&(e.style.position="fixed",e.style.top="0",e.style.left="0",e.style.zIndex=""+this._zIndex),document.body.classList.add(this._fullscreenClass)}};Vm.default=Hm});var Yv=Se(pd=>{"use strict";Object.defineProperty(pd,"__esModule",{value:!0});pd.default=void 0;var Gm;(function(i){let e;(function(s){s.vanilla_2k="vanilla_2k",s.vanilla_4k="vanilla_4k",s.bankswitch_2k_cv="bankswitch_2k_cv",s.bankswitch_8k_F8="bankswitch_8k_F8",s.bankswitch_8k_E0="bankswitch_8k_E0",s.bankswitch_8k_3F="bankswitch_8k_3F",s.bankswitch_8k_FE="bankswitch_8k_FE",s.bankswitch_8k_UA="bankswitch_8k_UA",s.bankswitch_8k_DPC="bankswitch_8k_DPC",s.bankswitch_8k_econobanking="bankswitch_8k_econobanking",s.bankswitch_8k_pp="bankswitch_8k_pp",s.bankswitch_12k_FA="bankswitch_12k_FA",s.bankswitch_16k_F6="bankswitch_16k_F6",s.bankswitch_16k_E7="bankswitch_16k_E7",s.bankswitch_FA2="bankswitch_FA2",s.bankswitch_32k_F4="bankswitch_32k_F4",s.bankswitch_64k_F0="bankswitch_64k_F0",s.bankswitch_64k_EF="bankswitch_64k_EF",s.bankswitch_3E="bankswitch_3E",s.bankswitch_supercharger="bankswitch_supercharger",s.bankswitch_dpc_plus="bankswitch_dpc_plus",s.bankswitch_cdf="bankswitch_cdf",s.unknown="unknown"})(e=i.CartridgeType||(i.CartridgeType={}));function t(){return[e.vanilla_2k,e.vanilla_4k,e.bankswitch_2k_cv,e.bankswitch_8k_F8,e.bankswitch_8k_E0,e.bankswitch_8k_3F,e.bankswitch_8k_FE,e.bankswitch_8k_UA,e.bankswitch_8k_econobanking,e.bankswitch_8k_pp,e.bankswitch_12k_FA,e.bankswitch_8k_DPC,e.bankswitch_16k_F6,e.bankswitch_16k_E7,e.bankswitch_FA2,e.bankswitch_32k_F4,e.bankswitch_3E,e.bankswitch_64k_F0,e.bankswitch_64k_EF,e.bankswitch_supercharger,e.bankswitch_dpc_plus,e.bankswitch_cdf,e.unknown]}i.getAllTypes=t;function n(s){switch(s){case e.vanilla_2k:return"plain 2k";case e.vanilla_4k:return"plain 4k";case e.bankswitch_2k_cv:return"2k CommaVideo scheme";case e.bankswitch_8k_F8:return"bankswitched 8k, F8 (Atari) scheme";case e.bankswitch_8k_E0:return"bankswitched 8k, E0 (Parker Bros.) scheme";case e.bankswitch_8k_3F:return"bankswitched 8k, 3F (Tigervision) scheme";case e.bankswitch_8k_FE:return"bankswitched 8k, FE (Activision) scheme";case e.bankswitch_8k_UA:return"bankswitched 8k, UA (Pleiades) scheme";case e.bankswitch_8k_pp:return"bankswitched 8k, Pink Panther scheme";case e.bankswitch_12k_FA:return"bankswitched 12k, FA (CBS) scheme";case e.bankswitch_8k_DPC:return"bankswitched 8k + DPC";case e.bankswitch_8k_econobanking:return"bankswitched 8k, econobanking scheme";case e.bankswitch_16k_F6:return"bankswitched 16k, F6 (Atari) scheme";case e.bankswitch_16k_E7:return"bankswitched 16k, E7 (M-Network) scheme";case e.bankswitch_FA2:return"bankswitched 28k/29k, FA2 (modified CBS) scheme";case e.bankswitch_32k_F4:return"bankswitched 32k, F4 (Atari) scheme";case e.bankswitch_3E:return"bankswitched 3E (Tigervision + RAM) scheme";case e.bankswitch_64k_F0:return"bankswitched 64k, F0 (Megaboy) scheme";case e.bankswitch_64k_EF:return"bankswitched 64k, EFSC (Homestar Runner) scheme";case e.bankswitch_supercharger:return"bankswitched supercharger";case e.bankswitch_dpc_plus:return"bankswitched DPC+";case e.bankswitch_cdf:return"bankswitched CDF";case e.unknown:return"unknown"}}i.describeCartridgeType=n})(Gm||(Gm={}));pd.default=Gm});var jv=Se(md=>{"use strict";Object.defineProperty(md,"__esModule",{value:!0});md.default=void 0;var EP=Ci(),Wm=class i{constructor(){this.stateChange=new EP.Event,this._state=!1,this._boundSwitch=null}bind(e){this.unbind(),this._boundSwitch=e,this._boundSwitch.toggle(this._state),this._boundSwitch.stateChanged.addHandler(i._onBoundStateChange,this),this._setState(this._boundSwitch.read())}unbind(){this._boundSwitch&&(this._boundSwitch.stateChanged.removeHandler(i._onBoundStateChange,this),this._boundSwitch=null)}toggle(e){return this._boundSwitch?this._boundSwitch.toggle(e):this._setState(e),this}read(){return this._state}static _onBoundStateChange(e,t){t._setState(e)}_setState(e){e!==this._state&&(this._state=e,this.stateChange.dispatch(this._state))}};md.default=Wm});var $v=Se(_d=>{"use strict";Object.defineProperty(_d,"__esModule",{value:!0});_d.default=void 0;var TP=(at(),st(rt)),Zl=TP.__importDefault(jv()),qm=class{constructor(){this._reset=new Zl.default,this._select=new Zl.default,this._difficultyPlayer1=new Zl.default,this._difficultyPlayer2=new Zl.default,this._color=new Zl.default,this._boundControlPanel=null}bind(e){this.unbind(),this._boundControlPanel=e,this._reset.bind(this._boundControlPanel.getResetButton()),this._select.bind(this._boundControlPanel.getSelectSwitch()),this._difficultyPlayer1.bind(this._boundControlPanel.getDifficultySwitchP0()),this._difficultyPlayer2.bind(this._boundControlPanel.getDifficultySwitchP1()),this._color.bind(this._boundControlPanel.getColorSwitch()),this._difficultyPlayer1.toggle(!0),this._difficultyPlayer2.toggle(!0)}unbind(){this._boundControlPanel&&(this._reset.unbind(),this._select.unbind(),this._difficultyPlayer1.unbind(),this._difficultyPlayer2.unbind(),this._color.unbind(),this._boundControlPanel=null)}reset(){return this._reset}select(){return this._select}difficultyPlayer1(){return this._difficultyPlayer1}difficultyPlayer2(){return this._difficultyPlayer2}color(){return this._color}};_d.default=qm});var Jv=Se(Ym=>{"use strict";Object.defineProperty(Ym,"__esModule",{value:!0});var AP=Ci(),Xm=class i{constructor(){this.message=new AP.Event,this._io=null}bind(e){this._io||(e&&e.message.addHandler(i._onAsyncIOMessage,this),this._io=e)}unbind(){this._io&&(this._io.message.removeHandler(i._onAsyncIOMessage,this),this._io=null)}send(e){this._io&&this._io.send(e)}static _onAsyncIOMessage(e,t){t.message.dispatch(e)}};Ym.default=Xm});var Kv=Se(ir=>{"use strict";Object.defineProperty(ir,"__esModule",{value:!0});ir.default=ir.Stellerator=void 0;var Zt=(at(),st(rt)),CP=xu(),RP=Ci(),Sa=Zt.__importDefault(vu()),PP=Zt.__importDefault(rv()),IP=Zt.__importDefault(ov()),DP=Zt.__importDefault(bv()),LP=Zt.__importDefault(Iv()),FP=Zt.__importDefault(Dv()),UP=Zt.__importDefault(Fv()),NP=Zt.__importDefault(Uv()),OP=Zt.__importDefault(zv()),kP=Zt.__importDefault(Xv()),jm=Zt.__importDefault(Yv()),BP=Zt.__importDefault(Zp()),zP=Qp(),HP=Zt.__importDefault($v()),Zv=Zt.__importDefault($p()),VP=Zt.__importDefault(Jv());function GP(i=tr.CpuAccuracy.cycle){switch(i){case tr.CpuAccuracy.cycle:return Zv.default.Type.stateMachine;case tr.CpuAccuracy.instruction:return Zv.default.Type.batchedAccess;default:throw new Error(`invalid CPU Accuracy: ${i}`)}}var tr=class i{constructor(e=null,t,n={}){this._pauseHandler=()=>{switch(this._emulationService.getState()){case Sa.default.State.paused:this.resume();break;case Sa.default.State.running:this.pause();break}},this._canvasElt=null,this._config=null,this._emulationService=null,this._serviceInitialized=null,this._videoDriver=null,this._fullscreenVideo=null,this._audioDriver=null,this._keyboardIO=null,this._asyncIO=null,this._touchIO=null,this._paddle=null,this._gamepad=null,this._controlPanel=new HP.default,this._state=i.State.stopped,this._driverManager=new IP.default,this._mutex=new CP.Mutex,this._canvasElt=e,this._config=Object.assign({gamma:1,scalingMode:i.ScalingMode.qis,tvEmulation:i.TvEmulation.svideo,phosphorLevel:.5,scanlineLevel:.2,audio:!0,volume:.5,enableKeyboard:!0,enableTouch:!0,touchLeftHanded:!1,touchJoystickSensitivity:15,keyboardTarget:document,fullscreenViaKeyboard:!0,paddleViaMouse:!0,pauseViaKeyboard:!0,pauseViaTouch:!0,fullscreenViaTouch:!0,enableGamepad:!0,resetViaKeyboard:!0},n),this._emulationService=new PP.default(t),this.frequencyUpdate=this._emulationService.frequencyUpdate;let s=new RP.Event;this._emulationService.stateChanged.addHandler(r=>s.dispatch(this._mapState(r))),this.stateChange=s,this._createDrivers(),this._driverManager.addDriver(this._controlPanel,r=>this._controlPanel.bind(r.getControlPanel())),this._driverManager.bind(this._emulationService),this._serviceInitialized=this._emulationService.init().then(void 0,r=>{throw console.log(r),r})}setGamma(e){return this._config.gamma=e,this._createVideoDriver(),this}getGamma(){return this._config.gamma}setScalingMode(e){return this._config.scalingMode=e,this._createVideoDriver(),this}getScalingMode(){return this._config.scalingMode}setTvEmulation(e){return this._config.tvEmulation=e,this._createVideoDriver(),this}getTvEmulation(){return this._config.tvEmulation}setPhosphorLevel(e){return this._config.phosphorLevel=e,this._createVideoDriver(),this}getPhosphorLevel(){return this._config.phosphorLevel}setScanlineLevel(e){return this._config.scanlineLevel=e,this._createVideoDriver(),this}getScanlineLevel(){return this._config.scanlineLevel}toggleFullscreen(e){return this._fullscreenVideo?(typeof e>"u"?this._fullscreenVideo.toggle():e?this._fullscreenVideo.engage():this._fullscreenVideo.disengage(),this):this}isFullscreen(){return this._fullscreenVideo?this._fullscreenVideo.isEngaged():!1}setVolume(e){return this._audioDriver&&this._audioDriver.setMasterVolume(Math.max(Math.min(e,1),0)),this}audioEnabled(){return!!this._audioDriver}getVolume(){return this._audioDriver?this._audioDriver.getMasterVolume():0}resize(){return this._videoDriver&&this._videoDriver.resize(),this}getState(){return this._state}getControlPanel(){return this._controlPanel}setCanvas(e){return this._canvasElt=e,this._createVideoDriver(),this._createTouchDriver(),this}releaseCanvas(){return this._removeVideoDriver(),this._removeTouchDriver(),this._canvasElt=null,this}start(e,t,n={}){return this._mutex.runExclusive(()=>Zt.__awaiter(this,void 0,void 0,function*(){typeof e=="string"&&(e=(0,zP.decode)(e));let s=BP.default.create({tvMode:this._convertTvMode(t),pcmAudio:!0});return typeof n.randomSeed<"u"&&n.randomSeed>0&&(s.randomSeed=n.randomSeed),typeof n.emulatePaddles<"u"&&(s.emulatePaddles=n.emulatePaddles),typeof n.frameStart<"u"&&(s.frameStart=n.frameStart),s.cpuType=GP(n.cpuAccuracy),yield this._serviceInitialized,this._state=this._mapState(yield this._emulationService.start(e,Object.assign(Object.assign({},s),{asyncIO:n.asyncIO}),n.cartridgeType))}))}run(e,t,n={}){return Zt.__awaiter(this,void 0,void 0,function*(){if((yield this.start(e,t,n))===i.State.paused)return this.resume()})}pause(){return Zt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Zt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.pause())}))})}resume(){return Zt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Zt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.resume())}))})}stop(){return Zt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Zt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.stop())}))})}reset(){return Zt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Zt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.reset())}))})}lastError(){return this._emulationService.getLastError()}asyncIOSend(e){return this._asyncIO.send(e),this}_convertTvMode(e){switch(e){case i.TvMode.ntsc:return 0;case i.TvMode.pal:return 1;case i.TvMode.secam:return 2;default:throw new Error(`invalid TV mode '${e}'`)}}_createDrivers(){if(this._createVideoDriver(),this._config.audio)try{this._audioDriver=new LP.default,this._audioDriver.init(),this._audioDriver.setMasterVolume(this._config.volume),this._driverManager.addDriver(this._audioDriver,e=>this._audioDriver.bind(!0,[e.getPCMChannel()])),this._emulationService.stateChanged.addHandler(e=>{switch(e){case Sa.default.State.running:this._audioDriver.resume();break;default:this._audioDriver.pause();break}})}catch(e){console.error(`failed to initialize audio: ${e&&e.message}`)}this._createTouchDriver(),this._config.enableKeyboard&&(this._keyboardIO=new FP.default(this._config.keyboardTarget),this._driverManager.addDriver(this._keyboardIO,e=>this._keyboardIO.bind(e.getJoystick(0),e.getJoystick(1),e.getControlPanel())),this._config.fullscreenViaKeyboard&&this._keyboardIO.toggleFullscreen.addHandler(()=>this._fullscreenVideo&&this._fullscreenVideo.toggle()),this._config.pauseViaKeyboard&&this._keyboardIO.togglePause.addHandler(this._pauseHandler),this._config.resetViaKeyboard&&this._keyboardIO.hardReset.addHandler(()=>this.reset())),this._config.enableGamepad&&(this._gamepad=new OP.default,this._gamepad.init(),this._driverManager.addDriver(this._gamepad,e=>this._gamepad.bind([e.getJoystick(0),e.getJoystick(1)],{start:e.getControlPanel().getResetButton(),select:e.getControlPanel().getSelectSwitch()}))),this._config.paddleViaMouse&&(this._paddle=new NP.default,this._driverManager.addDriver(this._paddle,e=>this._paddle.bind(e.getPaddle(0)))),this._asyncIO=new VP.default,this.asyncIOMessage=this._asyncIO.message,this._driverManager.addDriver(this._asyncIO,(e,t)=>t.bind(e.getAsyncIO()))}_removeVideoDriver(){this._videoDriver&&(this._videoDriver.unbind(),this._driverManager.removeDriver(this._videoDriver),this._fullscreenVideo.disengage(),this._fullscreenVideo=null,this._videoDriver=null)}_createVideoDriver(){this._videoDriver&&this._removeVideoDriver(),this._canvasElt&&(this._videoDriver=new DP.default(this._canvasElt,{gamma:this._config.gamma,scalingMode:this._config.scalingMode,tvEmulation:this._config.tvEmulation,phosphorLevel:this._config.phosphorLevel,scanlineLevel:this._config.scanlineLevel}).init(),this._driverManager.addDriver(this._videoDriver,e=>this._videoDriver.bind(e.getVideo())),this._fullscreenVideo=new kP.default(this._videoDriver))}_removeTouchDriver(){this._touchIO&&(this._touchIO.unbind(),this._driverManager.removeDriver(this._touchIO),this._touchIO=null)}_createTouchDriver(){this._touchIO&&this._removeTouchDriver(),this._config.enableTouch&&(this._touchIO=new UP.default(this._canvasElt,this._config.touchJoystickSensitivity,this._config.touchLeftHanded),this._driverManager.addDriver(this._touchIO,e=>this._touchIO.bind(e.getJoystick(0),e.getControlPanel())),this._config.pauseViaTouch&&this._touchIO.togglePause.addHandler(this._pauseHandler),this._config.fullscreenViaTouch&&this._touchIO.toggleFullscreen.addHandler(()=>this._fullscreenVideo&&this._fullscreenVideo.toggle()))}_mapState(e){switch(e){case Sa.default.State.stopped:return i.State.stopped;case Sa.default.State.running:return i.State.running;case Sa.default.State.paused:return i.State.paused;case Sa.default.State.error:return i.State.error;default:throw new Error("cannot happen")}}};ir.Stellerator=tr;ir.default=tr;(function(i){let e;(function(a){a.ntsc="ntsc",a.pal="pal",a.secam="secam"})(e=i.TvMode||(i.TvMode={}));let t;(function(a){a.composite="composite",a.svideo="svideo",a.none="none"})(t=i.TvEmulation||(i.TvEmulation={}));let n;(function(a){a.qis="qis",a.bilinear="bilinear",a.none="none"})(n=i.ScalingMode||(i.ScalingMode={})),i.CartridgeType=jm.default.CartridgeType,i.describeCartridgeType=jm.default.describeCartridgeType,i.allCartridgeTypes=jm.default.getAllTypes;let s;(function(a){a.running="running",a.paused="paused",a.stopped="stopped",a.error="error"})(s=i.State||(i.State={}));let r;(function(a){a.cycle="cycle",a.instruction="instruction"})(r=i.CpuAccuracy||(i.CpuAccuracy={}))})(tr=ir.Stellerator||(ir.Stellerator={}));ir.default=tr});var sh="180";var W_=0,uf=1,q_=2;var df=1,rh=2,_s=3,Bs=0,rn=1,fn=2,Vs=0,$r=1,ff=2,pf=3,mf=4,X_=5,pr=100,Y_=101,j_=102,$_=103,J_=104,Z_=200,K_=201,Q_=202,e0=203,Pc=204,Ic=205,t0=206,i0=207,n0=208,s0=209,r0=210,a0=211,o0=212,l0=213,c0=214,ah=0,oh=1,lh=2,Jr=3,ch=4,hh=5,uh=6,dh=7,_f=0,h0=1,u0=2,Gs=0,d0=1,f0=2,p0=3,fh=4,m0=5,_0=6,g0=7;var gf=300,ea=301,ta=302,ph=303,mh=304,El=306,ka=1e3,fr=1001,Dc=1002,On=1003,x0=1004;var Tl=1005;var un=1006,_h=1007;var br=1008;var ns=1009,xf=1010,yf=1011,io=1012,gh=1013,Sr=1014,gs=1015,no=1016,xh=1017,yh=1018,so=1020,vf=35902,bf=35899,Sf=1021,wf=1022,zn=1023,Ba=1026,ro=1027,Mf=1028,vh=1029,Ef=1030,bh=1031;var Sh=1033,Al=33776,Cl=33777,Rl=33778,Pl=33779,wh=35840,Mh=35841,Eh=35842,Th=35843,Ah=36196,Ch=37492,Rh=37496,Ph=37808,Ih=37809,Dh=37810,Lh=37811,Fh=37812,Uh=37813,Nh=37814,Oh=37815,kh=37816,Bh=37817,zh=37818,Hh=37819,Vh=37820,Gh=37821,Wh=36492,qh=36494,Xh=36495,Yh=36283,jh=36284,$h=36285,Jh=36286;var Jo=2300,Lc=2301,Rc=2302,Kd=2400,Qd=2401,ef=2402;var y0=3200,v0=3201;var Tf=0,b0=1,Ws="",Ni="srgb",Zr="srgb-linear",Zo="linear",zt="srgb";var jr=7680;var tf=519,S0=512,w0=513,M0=514,Af=515,E0=516,T0=517,A0=518,C0=519,nf=35044;var Cf="300 es",is=2e3,Ko=2001;var zs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Md=Math.PI/180,Qo=180/Math.PI;function ao(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hi[i&255]+Hi[i>>8&255]+Hi[i>>16&255]+Hi[i>>24&255]+"-"+Hi[e&255]+Hi[e>>8&255]+"-"+Hi[e>>16&15|64]+Hi[e>>24&255]+"-"+Hi[t&63|128]+Hi[t>>8&255]+"-"+Hi[t>>16&255]+Hi[t>>24&255]+Hi[n&255]+Hi[n>>8&255]+Hi[n>>16&255]+Hi[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function Pb(i,e){return(i%e+e)%e}function Ed(i,e,t){return(1-t)*i+t*e}function Ho(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let _=1-o,p=c*f+l*d+h*g+u*x,A=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let I=Math.sqrt(w),P=Math.atan2(I,p*A);_=Math.sin(_*P)/I,o=Math.sin(o*P)/I}let v=o*A;if(c=c*_+f*v,l=l*_+d*v,h=h*_+g*v,u=u*_+x*v,_===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-o*d,e[t+2]=l*g+h*d+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(x_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(x_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Td.copy(this).projectOnVector(e),this.sub(Td)}reflect(e){return this.sub(Td.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Td=new N,x_=new kn,wt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],_=s[3],p=s[6],A=s[1],w=s[4],v=s[7],I=s[2],P=s[5],F=s[8];return r[0]=a*x+o*A+c*I,r[3]=a*_+o*w+c*P,r[6]=a*p+o*v+c*F,r[1]=l*x+h*A+u*I,r[4]=l*_+h*w+u*P,r[7]=l*p+h*v+u*F,r[2]=f*x+d*A+g*I,r[5]=f*_+d*w+g*P,r[8]=f*p+d*v+g*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ad.makeScale(e,t)),this}rotate(e){return this.premultiply(Ad.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ad.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ad=new wt;function Rf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function el(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function R0(){let i=el("canvas");return i.style.display="block",i}var y_={};function za(i){i in y_||(y_[i]=!0,console.warn(i))}function P0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var v_=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b_=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ib(){let i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(s.r=Oa(s.r),s.g=Oa(s.g),s.b=Oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ws?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return za("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return za("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:e,whitePoint:n,transfer:Zo,toXYZ:v_,fromXYZ:b_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ni},outputColorSpaceConfig:{drawingBufferColorSpace:Ni}},[Ni]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:v_,fromXYZ:b_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ni}}}),i}var Ut=Ib();function ks(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ea,Fc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ea===void 0&&(Ea=el("canvas")),Ea.width=e.width,Ea.height=e.height;let s=Ea.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ea}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=el("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ks(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ks(t[n]/255)*255):t[n]=ks(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Db=0,Ha=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=ao(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cd(s[a].image)):r.push(Cd(s[a]))}else r=Cd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lb=0,Rd=new N,dn=class i extends zs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fr,s=fr,r=un,a=br,o=zn,c=ns,l=i.DEFAULT_ANISOTROPY,h=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=ao(),this.name="",this.source=new Ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rd).x}get height(){return this.source.getSize(Rd).y}get depth(){return this.source.getSize(Rd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ka:e.x=e.x-Math.floor(e.x);break;case fr:e.x=e.x<0?0:1;break;case Dc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ka:e.y=e.y-Math.floor(e.y);break;case fr:e.y=e.y<0?0:1;break;case Dc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=gf;dn.DEFAULT_ANISOTROPY=1;var Bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],_=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+_)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,v=(d+1)/2,I=(p+1)/2,P=(h+f)/4,F=(u+x)/4,O=(g+_)/4;return w>v&&w>I?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=P/n,r=F/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=P/s,r=O/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=F/r,s=O/r),this.set(n,s,r,t),this}let A=Math.sqrt((_-g)*(_-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(_-g)/A,this.y=(u-x)/A,this.z=(f-h)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends zs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new dn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ha(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ms=class extends Uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tl=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lc.copy(n.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),cc.subVectors(this.max,Vo),Ta.subVectors(e.a,Vo),Aa.subVectors(e.b,Vo),Ca.subVectors(e.c,Vo),ar.subVectors(Aa,Ta),or.subVectors(Ca,Aa),Wr.subVectors(Ta,Ca);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-Wr.z,Wr.y,ar.z,0,-ar.x,or.z,0,-or.x,Wr.z,0,-Wr.x,-ar.y,ar.x,0,-or.y,or.x,0,-Wr.y,Wr.x,0];return!Pd(t,Ta,Aa,Ca,cc)||(t=[1,0,0,0,1,0,0,0,1],!Pd(t,Ta,Aa,Ca,cc))?!1:(hc.crossVectors(ar,or),t=[hc.x,hc.y,hc.z],Pd(t,Ta,Aa,Ca,cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ls=[new N,new N,new N,new N,new N,new N,new N,new N],Qn=new N,lc=new mr,Ta=new N,Aa=new N,Ca=new N,ar=new N,or=new N,Wr=new N,Vo=new N,cc=new N,hc=new N,qr=new N;function Pd(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qr.fromArray(i,r);let o=s.x*Math.abs(qr.x)+s.y*Math.abs(qr.y)+s.z*Math.abs(qr.z),c=e.dot(qr),l=t.dot(qr),h=n.dot(qr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Fb=new mr,Go=new N,Id=new N,Va=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Id)),this.expandByPoint(Go.copy(e.center).sub(Id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fs=new N,Dd=new N,uc=new N,lr=new N,Ld=new N,dc=new N,Fd=new N,il=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fs.copy(this.origin).addScaledVector(this.direction,t),Fs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dd.copy(e).add(t).multiplyScalar(.5),uc.copy(t).sub(e).normalize(),lr.copy(this.origin).sub(Dd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(uc),o=lr.dot(this.direction),c=-lr.dot(uc),l=lr.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dd).addScaledVector(uc,f),d}intersectSphere(e,t){Fs.subVectors(e.center,this.origin);let n=Fs.dot(this.direction),s=Fs.dot(Fs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fs)!==null}intersectTriangle(e,t,n,s,r){Ld.subVectors(t,e),dc.subVectors(n,e),Fd.crossVectors(Ld,dc);let a=this.direction.dot(Fd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;lr.subVectors(this.origin,e);let c=o*this.direction.dot(dc.crossVectors(lr,dc));if(c<0)return null;let l=o*this.direction.dot(Ld.cross(lr));if(l<0||c+l>a)return null;let h=-o*lr.dot(Fd);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,g,x,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,g,x,_)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,g,x,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ra.setFromMatrixColumn(e,0).length(),r=1/Ra.setFromMatrixColumn(e,1).length(),a=1/Ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ub,e,Nb)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),cr.crossVectors(n,bn),cr.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),cr.crossVectors(n,bn)),cr.normalize(),fc.crossVectors(bn,cr),s[0]=cr.x,s[4]=fc.x,s[8]=bn.x,s[1]=cr.y,s[5]=fc.y,s[9]=bn.y,s[2]=cr.z,s[6]=fc.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],_=n[10],p=n[14],A=n[3],w=n[7],v=n[11],I=n[15],P=s[0],F=s[4],O=s[8],M=s[12],S=s[1],L=s[5],z=s[9],H=s[13],J=s[2],$=s[6],q=s[10],de=s[14],Q=s[3],we=s[7],Ce=s[11],Ne=s[15];return r[0]=a*P+o*S+c*J+l*Q,r[4]=a*F+o*L+c*$+l*we,r[8]=a*O+o*z+c*q+l*Ce,r[12]=a*M+o*H+c*de+l*Ne,r[1]=h*P+u*S+f*J+d*Q,r[5]=h*F+u*L+f*$+d*we,r[9]=h*O+u*z+f*q+d*Ce,r[13]=h*M+u*H+f*de+d*Ne,r[2]=g*P+x*S+_*J+p*Q,r[6]=g*F+x*L+_*$+p*we,r[10]=g*O+x*z+_*q+p*Ce,r[14]=g*M+x*H+_*de+p*Ne,r[3]=A*P+w*S+v*J+I*Q,r[7]=A*F+w*L+v*$+I*we,r[11]=A*O+w*z+v*q+I*Ce,r[15]=A*M+w*H+v*de+I*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],_=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+x*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+_*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],_=e[14],p=e[15],A=u*_*l-x*f*l+x*c*d-o*_*d-u*c*p+o*f*p,w=g*f*l-h*_*l-g*c*d+a*_*d+h*c*p-a*f*p,v=h*x*l-g*u*l+g*o*d-a*x*d-h*o*p+a*u*p,I=g*u*c-h*x*c-g*o*f+a*x*f+h*o*_-a*u*_,P=t*A+n*w+s*v+r*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return e[0]=A*F,e[1]=(x*f*r-u*_*r-x*s*d+n*_*d+u*s*p-n*f*p)*F,e[2]=(o*_*r-x*c*r+x*s*l-n*_*l-o*s*p+n*c*p)*F,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*F,e[4]=w*F,e[5]=(h*_*r-g*f*r+g*s*d-t*_*d-h*s*p+t*f*p)*F,e[6]=(g*c*r-a*_*r-g*s*l+t*_*l+a*s*p-t*c*p)*F,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*d+t*c*d)*F,e[8]=v*F,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*F,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*p+t*o*p)*F,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*F,e[12]=I*F,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*_+t*u*_)*F,e[14]=(g*o*s-a*x*s-g*n*c+t*x*c+a*n*_-t*o*_)*F,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,x=a*h,_=a*u,p=o*u,A=c*l,w=c*h,v=c*u,I=n.x,P=n.y,F=n.z;return s[0]=(1-(x+p))*I,s[1]=(d+v)*I,s[2]=(g-w)*I,s[3]=0,s[4]=(d-v)*P,s[5]=(1-(f+p))*P,s[6]=(_+A)*P,s[7]=0,s[8]=(g+w)*F,s[9]=(_-A)*F,s[10]=(1-(f+x))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ra.set(s[0],s[1],s[2]).length(),a=Ra.set(s[4],s[5],s[6]).length(),o=Ra.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],es.copy(this);let l=1/r,h=1/a,u=1/o;return es.elements[0]*=l,es.elements[1]*=l,es.elements[2]*=l,es.elements[4]*=h,es.elements[5]*=h,es.elements[6]*=h,es.elements[8]*=u,es.elements[9]*=u,es.elements[10]*=u,t.setFromRotationMatrix(es),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=is,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===is)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ko)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=is,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===is)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ko)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ra=new N,es=new Kt,Ub=new N(0,0,0),Nb=new N(1,1,1),cr=new N,fc=new N,bn=new N,S_=new Kt,w_=new kn,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return S_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return w_.setFromEuler(this),this.setFromQuaternion(w_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ob=0,M_=new N,Pa=new kn,Us=new Kt,pc=new N,Wo=new N,kb=new N,Bb=new kn,E_=new N(1,0,0),T_=new N(0,1,0),A_=new N(0,0,1),C_={type:"added"},zb={type:"removed"},Ia={type:"childadded",child:null},Ud={type:"childremoved",child:null},Gi=class i extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ob++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Mn,n=new kn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new wt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pa.setFromAxisAngle(e,t),this.quaternion.multiply(Pa),this}rotateOnWorldAxis(e,t){return Pa.setFromAxisAngle(e,t),this.quaternion.premultiply(Pa),this}rotateX(e){return this.rotateOnAxis(E_,e)}rotateY(e){return this.rotateOnAxis(T_,e)}rotateZ(e){return this.rotateOnAxis(A_,e)}translateOnAxis(e,t){return M_.copy(e).applyQuaternion(this.quaternion),this.position.add(M_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(E_,e)}translateY(e){return this.translateOnAxis(T_,e)}translateZ(e){return this.translateOnAxis(A_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Us.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pc.copy(e):pc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Us.lookAt(Wo,pc,this.up):Us.lookAt(pc,Wo,this.up),this.quaternion.setFromRotationMatrix(Us),s&&(Us.extractRotation(s.matrixWorld),Pa.setFromRotationMatrix(Us),this.quaternion.premultiply(Pa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(C_),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zb),Ud.child=e,this.dispatchEvent(Ud),Ud.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Us.multiply(e.parent.matrixWorld)),e.applyMatrix4(Us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(C_),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,kb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,Bb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Gi.DEFAULT_UP=new N(0,1,0);Gi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ts=new N,Ns=new N,Nd=new N,Os=new N,Da=new N,La=new N,R_=new N,Od=new N,kd=new N,Bd=new N,zd=new Bt,Hd=new Bt,Vd=new Bt,dr=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ts.subVectors(e,t),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ts.subVectors(s,t),Ns.subVectors(n,t),Nd.subVectors(e,t);let a=ts.dot(ts),o=ts.dot(Ns),c=ts.dot(Nd),l=Ns.dot(Ns),h=Ns.dot(Nd),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Os)===null?!1:Os.x>=0&&Os.y>=0&&Os.x+Os.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Os.x),c.addScaledVector(a,Os.y),c.addScaledVector(o,Os.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return zd.setScalar(0),Hd.setScalar(0),Vd.setScalar(0),zd.fromBufferAttribute(e,t),Hd.fromBufferAttribute(e,n),Vd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zd,r.x),a.addScaledVector(Hd,r.y),a.addScaledVector(Vd,r.z),a}static isFrontFacing(e,t,n,s){return ts.subVectors(n,t),Ns.subVectors(e,t),ts.cross(Ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ts.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),ts.cross(Ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Da.subVectors(s,n),La.subVectors(r,n),Od.subVectors(e,n);let c=Da.dot(Od),l=La.dot(Od);if(c<=0&&l<=0)return t.copy(n);kd.subVectors(e,s);let h=Da.dot(kd),u=La.dot(kd);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Da,a);Bd.subVectors(e,r);let d=Da.dot(Bd),g=La.dot(Bd);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(La,o);let _=h*g-d*u;if(_<=0&&u-h>=0&&d-g>=0)return R_.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(R_,o);let p=1/(_+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Da,a).addScaledVector(La,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},mc={h:0,s:0,l:0};function Gd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var At=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ut.workingColorSpace){if(e=Pb(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gd(a,r,e+1/3),this.g=Gd(a,r,e),this.b=Gd(a,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Ni){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ni){let n=I0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ni){return Ut.workingToColorSpace(Vi.copy(this),e),Math.round(Pt(Vi.r*255,0,255))*65536+Math.round(Pt(Vi.g*255,0,255))*256+Math.round(Pt(Vi.b*255,0,255))}getHexString(e=Ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Vi.copy(this),t);let n=Vi.r,s=Vi.g,r=Vi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Vi.copy(this),t),e.r=Vi.r,e.g=Vi.g,e.b=Vi.b,e}getStyle(e=Ni){Ut.workingToColorSpace(Vi.copy(this),e);let t=Vi.r,n=Vi.g,s=Vi.b;return e!==Ni?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+t,hr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hr),e.getHSL(mc);let n=Ed(hr.h,mc.h,t),s=Ed(hr.s,mc.s,t),r=Ed(hr.l,mc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vi=new At;At.NAMES=I0;var Hb=0,_r=class extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hb++}),this.uuid=ao(),this.name="",this.type="Material",this.blending=$r,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(n.blending=this.blending),this.side!==Bs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==pr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nn=class extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=_f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xi=new N,_c=new De,Vb=0,wn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nf,this.updateRanges=[],this.gpuType=gs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXY(t,_c.x,_c.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix3(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ho(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=hn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ho(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ho(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ho(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ho(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nf&&(e.usage=this.usage),e}};var nl=class extends wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sl=class extends wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var kt=class extends wn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gb=0,Nn=new Kt,Wd=new Gi,Fa=new N,Sn=new mr,qo=new mr,Ei=new N,sn=class i extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rf(e)?sl:nl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return Wd.lookAt(e),Wd.updateMatrix(),this.applyMatrix4(Wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fa).negate(),this.translate(Fa.x,Fa.y,Fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ei.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ei),Ei.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ei)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Va);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qo.setFromBufferAttribute(o),this.morphTargetsRelative?(Ei.addVectors(Sn.min,qo.min),Sn.expandByPoint(Ei),Ei.addVectors(Sn.max,qo.max),Sn.expandByPoint(Ei)):(Sn.expandByPoint(qo.min),Sn.expandByPoint(qo.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ei));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ei.fromBufferAttribute(o,l),c&&(Fa.fromBufferAttribute(e,l),Ei.add(Fa)),s=Math.max(s,n.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let O=0;O<n.count;O++)o[O]=new N,c[O]=new N;let l=new N,h=new N,u=new N,f=new De,d=new De,g=new De,x=new N,_=new N;function p(O,M,S){l.fromBufferAttribute(n,O),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,O),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),_.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[O].add(x),o[M].add(x),o[S].add(x),c[O].add(_),c[M].add(_),c[S].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let O=0,M=A.length;O<M;++O){let S=A[O],L=S.start,z=S.count;for(let H=L,J=L+z;H<J;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new N,v=new N,I=new N,P=new N;function F(O){I.fromBufferAttribute(s,O),P.copy(I);let M=o[O];w.copy(M),w.sub(I.multiplyScalar(I.dot(M))).normalize(),v.crossVectors(P,M);let L=v.dot(c[O])<0?-1:1;a.setXYZW(O,w.x,w.y,w.z,L)}for(let O=0,M=A.length;O<M;++O){let S=A[O],L=S.start,z=S.count;for(let H=L,J=L+z;H<J;H+=3)F(e.getX(H+0)),F(e.getX(H+1)),F(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,_),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ei.fromBufferAttribute(e,t),Ei.normalize(),e.setXYZ(t,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,_=c.length;x<_;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new wn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},P_=new Kt,Xr=new il,gc=new Va,I_=new N,xc=new N,yc=new N,vc=new N,qd=new N,bc=new N,D_=new N,Sc=new N,Oi=class extends Gi{constructor(e=new sn,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){bc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(qd.fromBufferAttribute(u,e),a?bc.addScaledVector(qd,h):bc.addScaledVector(qd.sub(t),h))}t.add(bc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),Xr.copy(e.ray).recast(e.near),!(gc.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(gc,I_)===null||Xr.origin.distanceToSquared(I_)>(e.far-e.near)**2))&&(P_.copy(r).invert(),Xr.copy(e.ray).applyMatrix4(P_),!(n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let _=f[g],p=a[_.materialIndex],A=Math.max(_.start,d.start),w=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let v=A,I=w;v<I;v+=3){let P=o.getX(v),F=o.getX(v+1),O=o.getX(v+2);s=wc(this,p,e,n,l,h,u,P,F,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let _=g,p=x;_<p;_+=3){let A=o.getX(_),w=o.getX(_+1),v=o.getX(_+2);s=wc(this,a,e,n,l,h,u,A,w,v),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let _=f[g],p=a[_.materialIndex],A=Math.max(_.start,d.start),w=Math.min(c.count,Math.min(_.start+_.count,d.start+d.count));for(let v=A,I=w;v<I;v+=3){let P=v,F=v+1,O=v+2;s=wc(this,p,e,n,l,h,u,P,F,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let _=g,p=x;_<p;_+=3){let A=_,w=_+1,v=_+2;s=wc(this,a,e,n,l,h,u,A,w,v),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function Wb(i,e,t,n,s,r,a,o){let c;if(e.side===rn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Bs,o),c===null)return null;Sc.copy(o),Sc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sc);return l<t.near||l>t.far?null:{distance:l,point:Sc.clone(),object:i}}function wc(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,xc),i.getVertexPosition(c,yc),i.getVertexPosition(l,vc);let h=Wb(i,e,t,n,xc,yc,vc,D_);if(h){let u=new N;dr.getBarycoord(D_,xc,yc,vc,u),s&&(h.uv=dr.getInterpolatedAttribute(s,o,c,l,u,new De)),r&&(h.uv1=dr.getInterpolatedAttribute(r,o,c,l,u,new De)),a&&(h.normal=dr.getInterpolatedAttribute(a,o,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new N,materialIndex:0};dr.getNormal(xc,yc,vc,f.normal),h.face=f,h.barycoord=u}return h}var Bn=class i extends sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function g(x,_,p,A,w,v,I,P,F,O,M){let S=v/F,L=I/O,z=v/2,H=I/2,J=P/2,$=F+1,q=O+1,de=0,Q=0,we=new N;for(let Ce=0;Ce<q;Ce++){let Ne=Ce*L-H;for(let ot=0;ot<$;ot++){let xt=ot*S-z;we[x]=xt*A,we[_]=Ne*w,we[p]=J,l.push(we.x,we.y,we.z),we[x]=0,we[_]=0,we[p]=P>0?1:-1,h.push(we.x,we.y,we.z),u.push(ot/F),u.push(1-Ce/O),de+=1}}for(let Ce=0;Ce<O;Ce++)for(let Ne=0;Ne<F;Ne++){let ot=f+Ne+$*Ce,xt=f+Ne+$*(Ce+1),ke=f+(Ne+1)+$*(Ce+1),Ve=f+(Ne+1)+$*Ce;c.push(ot,xt,Ve),c.push(xt,ke,Ve),Q+=6}o.addGroup(d,Q,M),d+=Q,f+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ia(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Wi(i){let e={};for(let t=0;t<i.length;t++){let n=ia(i[t]);for(let s in n)e[s]=n[s]}return e}function qb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var D0={clone:ia,merge:Wi},Xb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xb,this.fragmentShader=Yb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=qb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},rl=class extends Gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=is,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ur=new N,L_=new De,F_=new De,Ti=class extends rl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Md*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Md*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,L_,F_),t.subVectors(F_,L_)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Md*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ua=-90,Na=1,Oc=class extends Gi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ti(Ua,Na,e,t);s.layers=this.layers,this.add(s);let r=new Ti(Ua,Na,e,t);r.layers=this.layers,this.add(r);let a=new Ti(Ua,Na,e,t);a.layers=this.layers,this.add(a);let o=new Ti(Ua,Na,e,t);o.layers=this.layers,this.add(o);let c=new Ti(Ua,Na,e,t);c.layers=this.layers,this.add(c);let l=new Ti(Ua,Na,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===is)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},al=class extends dn{constructor(e=[],t=ea,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kc=class extends ms{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new al(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:ia(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Vs});r.uniforms.tEquirect.value=t;let a=new Oi(s,r),o=t.minFilter;return t.minFilter===br&&(t.minFilter=un),new Oc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Gt=class extends Gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},jb={type:"move"},Wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let _=t.getJointPose(x,n),p=this._getHandJoint(l,x);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ol=class extends Gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Xd=new N,$b=new N,Jb=new wt,fs=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xd.subVectors(n,t).cross($b.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jb.getNormalMatrix(e),s=this.coplanarPoint(Xd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yr=new Va,Zb=new De(.5,.5),Mc=new N,qa=class{constructor(e=new fs,t=new fs,n=new fs,s=new fs,r=new fs,a=new fs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=is,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],_=r[10],p=r[11],A=r[12],w=r[13],v=r[14],I=r[15];if(s[0].setComponents(l-a,d-h,p-g,I-A).normalize(),s[1].setComponents(l+a,d+h,p+g,I+A).normalize(),s[2].setComponents(l+o,d+u,p+x,I+w).normalize(),s[3].setComponents(l-o,d-u,p-x,I-w).normalize(),n)s[4].setComponents(c,f,_,v).normalize(),s[5].setComponents(l-c,d-f,p-_,I-v).normalize();else if(s[4].setComponents(l-c,d-f,p-_,I-v).normalize(),t===is)s[5].setComponents(l+c,d+f,p+_,I+v).normalize();else if(t===Ko)s[5].setComponents(c,f,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);let t=Zb.distanceTo(e.center);return Yr.radius=.7071067811865476+t,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mc.x=s.normal.x>0?e.max.x:e.min.x,Mc.y=s.normal.y>0?e.max.y:e.min.y,Mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ll=class extends dn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cl=class extends dn{constructor(e,t,n=Sr,s,r,a,o=On,c=On,l,h=Ba,u=1){if(h!==Ba&&h!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hl=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Xa=class i extends sn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new N,h=new De;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(o,3)),this.setAttribute("uv",new kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ya=class i extends sn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],_=n/2,p=0;A(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function A(){let v=new N,I=new N,P=0,F=(t-e)/n;for(let O=0;O<=r;O++){let M=[],S=O/r,L=S*(t-e)+e;for(let z=0;z<=s;z++){let H=z/s,J=H*c+o,$=Math.sin(J),q=Math.cos(J);I.x=L*$,I.y=-S*n+_,I.z=L*q,u.push(I.x,I.y,I.z),v.set($,F,q).normalize(),f.push(v.x,v.y,v.z),d.push(H,1-S),M.push(g++)}x.push(M)}for(let O=0;O<s;O++)for(let M=0;M<r;M++){let S=x[M][O],L=x[M+1][O],z=x[M+1][O+1],H=x[M][O+1];(e>0||M!==0)&&(h.push(S,L,H),P+=3),(t>0||M!==r-1)&&(h.push(L,z,H),P+=3)}l.addGroup(p,P,0),p+=P}function w(v){let I=g,P=new De,F=new N,O=0,M=v===!0?e:t,S=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,_*S,0),f.push(0,S,0),d.push(.5,.5),g++;let L=g;for(let z=0;z<=s;z++){let J=z/s*c+o,$=Math.cos(J),q=Math.sin(J);F.x=M*q,F.y=_*S,F.z=M*$,u.push(F.x,F.y,F.z),f.push(0,S,0),P.x=$*.5+.5,P.y=q*.5*S+.5,d.push(P.x,P.y),g++}for(let z=0;z<s;z++){let H=I+z,J=L+z;v===!0?h.push(J,J+1,H):h.push(J+1,J,H),O+=3}l.addGroup(p,O,v===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new De:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new Kt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ja=class extends Tn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bc=class extends ja{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function If(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ec=new N,Yd=new If,jd=new If,$d=new If,$a=class extends Tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ec.subVectors(s[0],s[1]).add(s[0]),l=Ec);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ec.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ec),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),_<1e-4&&(_=x),Yd.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,_),jd.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,_),$d.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,_)}else this.curveType==="catmullrom"&&(Yd.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),jd.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),$d.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Yd.calc(c),jd.calc(c),$d.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function U_(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Kb(i,e){let t=1-i;return t*t*e}function Qb(i,e){return 2*(1-i)*i*e}function e1(i,e){return i*i*e}function jo(i,e,t,n){return Kb(i,e)+Qb(i,t)+e1(i,n)}function t1(i,e){let t=1-i;return t*t*t*e}function i1(i,e){let t=1-i;return 3*t*t*i*e}function n1(i,e){return 3*(1-i)*i*i*e}function s1(i,e){return i*i*i*e}function $o(i,e,t,n,s){return t1(i,e)+i1(i,t)+n1(i,n)+s1(i,s)}var ul=class extends Tn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($o(e,s.x,r.x,a.x,o.x),$o(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zc=class extends Tn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($o(e,s.x,r.x,a.x,o.x),$o(e,s.y,r.y,a.y,o.y),$o(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends Tn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends Tn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Tn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(jo(e,s.x,r.x,a.x),jo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Tn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(jo(e,s.x,r.x,a.x),jo(e,s.y,r.y,a.y),jo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(U_(o,c.x,l.x,h.x,u.x),U_(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},Vc=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:$a,CubicBezierCurve:ul,CubicBezierCurve3:zc,EllipseCurve:ja,LineCurve:dl,LineCurve3:Hc,QuadraticBezierCurve:fl,QuadraticBezierCurve3:pl,SplineCurve:ml}),Gc=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Vc[s.type]().fromJSON(s))}return this}},_l=class extends Gc{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dl(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new fl(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ul(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ml(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ja(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hs=class extends _l{constructor(e){super(e),this.uuid=ao(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _l().fromJSON(s))}return this}};function r1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=L0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=h1(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return gl(r,a,t,o,c,l,0),a}function L0(i,e,t,n,s){let r;if(s===b1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=N_(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=N_(a/n|0,i[a],i[a+1],r);return r&&Ja(r,r.next)&&(yl(r),r=r.next),r}function Kr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ja(t,t.next)||si(t.prev,t,t.next)===0)){if(yl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&m1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?o1(i,n,s,r):a1(i)){e.push(c.i,i.i,l.i),yl(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=l1(Kr(i),e),gl(i,e,t,n,s,r,2)):a===2&&c1(i,e,t,n,s,r):gl(Kr(i),e,t,n,s,r,1);break}}}function a1(i){let e=i.prev,t=i,n=i.next;if(si(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Yo(s,o,r,c,a,l,g.x,g.y)&&si(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function o1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(si(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(h,u,f),x=Math.max(o,c,l),_=Math.max(h,u,f),p=sf(d,g,e,t,n),A=sf(x,_,e,t,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=p&&v&&v.z<=A;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=_&&w!==s&&w!==a&&Yo(o,h,c,u,l,f,w.x,w.y)&&si(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=_&&v!==s&&v!==a&&Yo(o,h,c,u,l,f,v.x,v.y)&&si(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=_&&w!==s&&w!==a&&Yo(o,h,c,u,l,f,w.x,w.y)&&si(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=A;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=_&&v!==s&&v!==a&&Yo(o,h,c,u,l,f,v.x,v.y)&&si(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function l1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ja(n,s)&&U0(n,t,t.next,s)&&xl(n,s)&&xl(s,n)&&(e.push(n.i,t.i,s.i),yl(t),yl(t.next),t=i=s),t=t.next}while(t!==i);return Kr(t)}function c1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&x1(a,o)){let c=N0(a,o);a=Kr(a,a.next),c=Kr(c,c.next),gl(a,e,t,n,s,r,0),gl(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function h1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=L0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(g1(l))}s.sort(u1);for(let r=0;r<s.length;r++)t=d1(s[r],t);return t}function u1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function d1(i,e){let t=f1(i,e);if(!t)return e;let n=N0(t,i);return Kr(n,n.next),Kr(t,t.next)}function f1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ja(i,t))return t;do{if(Ja(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&F0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);xl(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&p1(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function p1(i,e){return si(i.prev,i,e.prev)<0&&si(e.next,i,i.next)<0}function m1(i,e,t,n){let s=i;do s.z===0&&(s.z=sf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_1(s)}function _1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function sf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function g1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function F0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Yo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&F0(i,e,t,n,s,r,a,o)}function x1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!y1(i,e)&&(xl(i,e)&&xl(e,i)&&v1(i,e)&&(si(i.prev,i,e.prev)||si(i,e.prev,e))||Ja(i,e)&&si(i.prev,i,i.next)>0&&si(e.prev,e,e.next)>0)}function si(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ja(i,e){return i.x===e.x&&i.y===e.y}function U0(i,e,t,n){let s=Ac(si(i,e,t)),r=Ac(si(i,e,n)),a=Ac(si(t,n,i)),o=Ac(si(t,n,e));return!!(s!==r&&a!==o||s===0&&Tc(i,t,e)||r===0&&Tc(i,n,e)||a===0&&Tc(t,i,n)||o===0&&Tc(t,e,n))}function Tc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ac(i){return i>0?1:i<0?-1:0}function y1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&U0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xl(i,e){return si(i.prev,i,i.next)<0?si(i,e,i.next)>=0&&si(i,i.prev,e)>=0:si(i,e,i.prev)<0||si(i,i.next,e)<0}function v1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function N0(i,e){let t=rf(i.i,i.x,i.y),n=rf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function N_(i,e,t,n){let s=rf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var af=class{static triangulate(e,t,n=2){return r1(e,t,n)}},ps=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];O_(e),k_(n,e);let a=e.length;t.forEach(O_);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,k_(n,t[c]);let o=af.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function O_(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function k_(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Za=class i extends sn{constructor(e=new Hs([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:S1,w,v=!1,I,P,F,O;p&&(w=p.getSpacedPoints(h),v=!0,f=!1,I=p.computeFrenetFrames(h,!1),P=new N,F=new N,O=new N),f||(_=0,d=0,g=0,x=0);let M=o.extractPoints(l),S=M.shape,L=M.holes;if(!ps.isClockWise(S)){S=S.reverse();for(let K=0,se=L.length;K<se;K++){let ee=L[K];ps.isClockWise(ee)&&(L[K]=ee.reverse())}}function H(K){let ee=10000000000000001e-36,oe=K[0];for(let Ae=1;Ae<=K.length;Ae++){let fe=Ae%K.length,Me=K[fe],pt=Me.x-oe.x,$e=Me.y-oe.y,E=pt*pt+$e*$e,y=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(oe.x),Math.abs(oe.y)),V=ee*y*y;if(E<=V){K.splice(fe,1),Ae--;continue}oe=Me}}H(S),L.forEach(H);let J=L.length,$=S;for(let K=0;K<J;K++){let se=L[K];S=S.concat(se)}function q(K,se,ee){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(se,ee)}let de=S.length;function Q(K,se,ee){let oe,Ae,fe,Me=K.x-se.x,pt=K.y-se.y,$e=ee.x-K.x,E=ee.y-K.y,y=Me*Me+pt*pt,V=Me*E-pt*$e;if(Math.abs(V)>Number.EPSILON){let Y=Math.sqrt(y),he=Math.sqrt($e*$e+E*E),te=se.x-pt/Y,ue=se.y+Me/Y,ge=ee.x-E/he,me=ee.y+$e/he,qe=((ge-te)*E-(me-ue)*$e)/(Me*E-pt*$e);oe=te+Me*qe-K.x,Ae=ue+pt*qe-K.y;let _e=oe*oe+Ae*Ae;if(_e<=2)return new De(oe,Ae);fe=Math.sqrt(_e/2)}else{let Y=!1;Me>Number.EPSILON?$e>Number.EPSILON&&(Y=!0):Me<-Number.EPSILON?$e<-Number.EPSILON&&(Y=!0):Math.sign(pt)===Math.sign(E)&&(Y=!0),Y?(oe=-pt,Ae=Me,fe=Math.sqrt(y)):(oe=Me,Ae=pt,fe=Math.sqrt(y/2))}return new De(oe/fe,Ae/fe)}let we=[];for(let K=0,se=$.length,ee=se-1,oe=K+1;K<se;K++,ee++,oe++)ee===se&&(ee=0),oe===se&&(oe=0),we[K]=Q($[K],$[ee],$[oe]);let Ce=[],Ne,ot=we.concat();for(let K=0,se=J;K<se;K++){let ee=L[K];Ne=[];for(let oe=0,Ae=ee.length,fe=Ae-1,Me=oe+1;oe<Ae;oe++,fe++,Me++)fe===Ae&&(fe=0),Me===Ae&&(Me=0),Ne[oe]=Q(ee[oe],ee[fe],ee[Me]);Ce.push(Ne),ot=ot.concat(Ne)}let xt;if(_===0)xt=ps.triangulateShape($,L);else{let K=[],se=[];for(let ee=0;ee<_;ee++){let oe=ee/_,Ae=d*Math.cos(oe*Math.PI/2),fe=g*Math.sin(oe*Math.PI/2)+x;for(let Me=0,pt=$.length;Me<pt;Me++){let $e=q($[Me],we[Me],fe);Re($e.x,$e.y,-Ae),oe===0&&K.push($e)}for(let Me=0,pt=J;Me<pt;Me++){let $e=L[Me];Ne=Ce[Me];let E=[];for(let y=0,V=$e.length;y<V;y++){let Y=q($e[y],Ne[y],fe);Re(Y.x,Y.y,-Ae),oe===0&&E.push(Y)}oe===0&&se.push(E)}}xt=ps.triangulateShape(K,se)}let ke=xt.length,Ve=g+x;for(let K=0;K<de;K++){let se=f?q(S[K],ot[K],Ve):S[K];v?(F.copy(I.normals[0]).multiplyScalar(se.x),P.copy(I.binormals[0]).multiplyScalar(se.y),O.copy(w[0]).add(F).add(P),Re(O.x,O.y,O.z)):Re(se.x,se.y,0)}for(let K=1;K<=h;K++)for(let se=0;se<de;se++){let ee=f?q(S[se],ot[se],Ve):S[se];v?(F.copy(I.normals[K]).multiplyScalar(ee.x),P.copy(I.binormals[K]).multiplyScalar(ee.y),O.copy(w[K]).add(F).add(P),Re(O.x,O.y,O.z)):Re(ee.x,ee.y,u/h*K)}for(let K=_-1;K>=0;K--){let se=K/_,ee=d*Math.cos(se*Math.PI/2),oe=g*Math.sin(se*Math.PI/2)+x;for(let Ae=0,fe=$.length;Ae<fe;Ae++){let Me=q($[Ae],we[Ae],oe);Re(Me.x,Me.y,u+ee)}for(let Ae=0,fe=L.length;Ae<fe;Ae++){let Me=L[Ae];Ne=Ce[Ae];for(let pt=0,$e=Me.length;pt<$e;pt++){let E=q(Me[pt],Ne[pt],oe);v?Re(E.x,E.y+w[h-1].y,w[h-1].x+ee):Re(E.x,E.y,u+ee)}}}W(),le();function W(){let K=s.length/3;if(f){let se=0,ee=de*se;for(let oe=0;oe<ke;oe++){let Ae=xt[oe];Be(Ae[2]+ee,Ae[1]+ee,Ae[0]+ee)}se=h+_*2,ee=de*se;for(let oe=0;oe<ke;oe++){let Ae=xt[oe];Be(Ae[0]+ee,Ae[1]+ee,Ae[2]+ee)}}else{for(let se=0;se<ke;se++){let ee=xt[se];Be(ee[2],ee[1],ee[0])}for(let se=0;se<ke;se++){let ee=xt[se];Be(ee[0]+de*h,ee[1]+de*h,ee[2]+de*h)}}n.addGroup(K,s.length/3-K,0)}function le(){let K=s.length/3,se=0;Pe($,se),se+=$.length;for(let ee=0,oe=L.length;ee<oe;ee++){let Ae=L[ee];Pe(Ae,se),se+=Ae.length}n.addGroup(K,s.length/3-K,1)}function Pe(K,se){let ee=K.length;for(;--ee>=0;){let oe=ee,Ae=ee-1;Ae<0&&(Ae=K.length-1);for(let fe=0,Me=h+_*2;fe<Me;fe++){let pt=de*fe,$e=de*(fe+1),E=se+oe+pt,y=se+Ae+pt,V=se+Ae+$e,Y=se+oe+$e;gt(E,y,V,Y)}}}function Re(K,se,ee){c.push(K),c.push(se),c.push(ee)}function Be(K,se,ee){dt(K),dt(se),dt(ee);let oe=s.length/3,Ae=A.generateTopUV(n,s,oe-3,oe-2,oe-1);C(Ae[0]),C(Ae[1]),C(Ae[2])}function gt(K,se,ee,oe){dt(K),dt(se),dt(oe),dt(se),dt(ee),dt(oe);let Ae=s.length/3,fe=A.generateSideWallUV(n,s,Ae-6,Ae-3,Ae-2,Ae-1);C(fe[0]),C(fe[1]),C(fe[3]),C(fe[1]),C(fe[2]),C(fe[3])}function dt(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function C(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return w1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vc[s.type]().fromJSON(s)),new i(n,e.options)}},S1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new De(r,a),new De(o,c),new De(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],_=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new De(a,1-c),new De(l,1-u),new De(f,1-g),new De(x,1-p)]:[new De(o,1-c),new De(h,1-u),new De(d,1-g),new De(_,1-p)]}};function w1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ai=class i extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],g=[],x=[],_=[];for(let p=0;p<h;p++){let A=p*f-a;for(let w=0;w<l;w++){let v=w*u-r;g.push(v,-A,0),x.push(0,0,1),_.push(w/o),_.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<o;A++){let w=A+l*p,v=A+l*(p+1),I=A+1+l*(p+1),P=A+1+l*p;d.push(w,v,P),d.push(v,I,P)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var vl=class i extends sn{constructor(e=new Hs([new De(0,.5),new De(-.5,-.5),new De(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(a,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;ps.isClockWise(d)===!1&&(d=d.reverse());for(let _=0,p=g.length;_<p;_++){let A=g[_];ps.isClockWise(A)===!0&&(g[_]=A.reverse())}let x=ps.triangulateShape(d,g);for(let _=0,p=g.length;_<p;_++){let A=g[_];d=d.concat(A)}for(let _=0,p=d.length;_<p;_++){let A=d[_];s.push(A.x,A.y,0),r.push(0,0,1),a.push(A.x,A.y)}for(let _=0,p=x.length;_<p;_++){let A=x[_],w=A[0]+u,v=A[1]+u,I=A[2]+u;n.push(w,v,I),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return M1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function M1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var gr=class i extends sn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new N,f=new N,d=[],g=[],x=[],_=[];for(let p=0;p<=n;p++){let A=[],w=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let I=0;I<=t;I++){let P=I/t;u.x=-e*Math.cos(s+P*r)*Math.sin(a+w*o),u.y=e*Math.cos(a+w*o),u.z=e*Math.sin(s+P*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),_.push(P+v,1-w),A.push(l++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<t;A++){let w=h[p][A+1],v=h[p][A],I=h[p+1][A],P=h[p+1][A+1];(p!==0||a>0)&&d.push(w,v,P),(p!==n-1||c<Math.PI)&&d.push(v,I,P)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ka=class i extends sn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,_=d/n*Math.PI*2;u.x=(e+t*Math.cos(_))*Math.cos(x),u.y=(e+t*Math.cos(_))*Math.sin(x),u.z=t*Math.sin(_),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,_=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,A=(s+1)*d+g;a.push(x,_,A),a.push(_,p,A)}this.setIndex(a),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var bl=class i extends sn{constructor(e=new pl(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new De,h=new N,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function x(){for(let w=0;w<t;w++)_(w);_(r===!1?t:0),A(),p()}function _(w){h=e.getPointAt(w/t,h);let v=a.normals[w],I=a.binormals[w];for(let P=0;P<=s;P++){let F=P/s*Math.PI*2,O=Math.sin(F),M=-Math.cos(F);c.x=M*v.x+O*I.x,c.y=M*v.y+O*I.y,c.z=M*v.z+O*I.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=t;w++)for(let v=1;v<=s;v++){let I=(s+1)*(w-1)+(v-1),P=(s+1)*w+(v-1),F=(s+1)*w+v,O=(s+1)*(w-1)+v;g.push(I,P,O),g.push(P,F,O)}}function A(){for(let w=0;w<=t;w++)for(let v=0;v<=s;v++)l.x=w/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qa=class extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tf,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wc=class extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qc=class extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function E1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break i}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends Qr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kd,endingEnd:Kd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qd:r=e,o=2*t-n;break;case ef:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qd:a=e,c=2*n-t;break;case ef:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,_=x*g,p=-f*_+2*f*x-f*g,A=(1+f)*_+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-d)*_+(1.5+d)*x+.5*g,v=d*_-d*x;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+A*a[l+I]+w*a[c+I]+v*a[u+I];return r}},Yc=class extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},jc=class extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cc(t,this.TimeBufferType),this.values=Cc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cc(e.times,Array),values:Cc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Jo:t=this.InterpolantFactoryMethodDiscrete;break;case Lc:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return Lc;case this.InterpolantFactoryMethodSmooth:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&E1(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Lc;var xr=class extends An{constructor(e,t,n){super(e,t,n)}};xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=Jo;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};$c.prototype.ValueTypeName="color";var Jc=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Jc.prototype.ValueTypeName="number";var Zc=class extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)kn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Sl=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends An{constructor(e,t,n){super(e,t,n)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=Jo;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Kc.prototype.ValueTypeName="vector";var Qc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},O0=new Qc,eh=class{constructor(e){this.manager=e!==void 0?e:O0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends Gi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wl=class extends eo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jd=new Kt,B_=new N,z_=new N,th=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=ns,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;B_.setFromMatrixPosition(e.matrixWorld),t.position.copy(B_),z_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(z_),t.updateMatrixWorld(),Jd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},of=class extends th{constructor(){super(new Ti(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Qo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},to=class extends eo{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gi.DEFAULT_UP),this.updateMatrix(),this.target=new Gi,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new of}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},H_=new Kt,Xo=new N,Zd=new N,lf=class extends th{constructor(){super(new Ti(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new Bt(2,1,1,1),new Bt(0,1,1,1),new Bt(3,1,1,1),new Bt(1,1,1,1),new Bt(3,0,1,1),new Bt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xo),Zd.copy(n.position),Zd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zd),n.updateMatrixWorld(),s.makeTranslation(-Xo.x,-Xo.y,-Xo.z),H_.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(H_,n.coordinateSystem,n.reversedDepth)}},vr=class extends eo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ih=class extends rl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var nh=class extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Df="\\[\\]\\.:\\/",T1=new RegExp("["+Df+"]","g"),Lf="[^"+Df+"]",A1="[^"+Df.replace("\\.","")+"]",C1=/((?:WC+[\/:])*)/.source.replace("WC",Lf),R1=/(WCOD+)?/.source.replace("WCOD",A1),P1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),I1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),D1=new RegExp("^"+C1+R1+P1+I1+"$"),L1=["material","materials","bones","map"],cf=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T1,"")}static parseTrackName(e){let t=D1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=cf;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oI=new Float32Array(1);var V_=new Kt,Ml=class{constructor(e,t,n=0,s=1/0){this.ray=new il(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return V_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(V_),this}intersectObject(e,t=!0,n=[]){return hf(e,this,n,t),n.sort(G_),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)hf(e[s],this,n,t);return n.sort(G_),n}};function G_(i,e){return i.distance-e.distance}function hf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)hf(r[a],e,t,!0)}}function Ff(i,e,t,n){let s=F1(n);switch(t){case Sf:return i*e;case Mf:return i*e/s.components*s.byteLength;case vh:return i*e/s.components*s.byteLength;case Ef:return i*e*2/s.components*s.byteLength;case bh:return i*e*2/s.components*s.byteLength;case wf:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Sh:return i*e*4/s.components*s.byteLength;case Al:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mh:case Th:return Math.max(i,16)*Math.max(e,8)/4;case wh:case Eh:return Math.max(i,8)*Math.max(e,8)/2;case Ah:case Ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wh:case qh:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yh:case jh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $h:case Jh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F1(i){switch(i){case ns:case xf:return{byteLength:1,components:1};case io:case yf:case no:return{byteLength:2,components:1};case xh:case yh:return{byteLength:2,components:4};case Sr:case gh:case gs:return{byteLength:4,components:1};case vf:case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sh);function og(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function U1(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var N1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O1=`#ifdef USE_ALPHAHASH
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
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V1=`#ifdef USE_AOMAP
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
#endif`,G1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W1=`#ifdef USE_BATCHING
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
#endif`,q1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$1=`#ifdef USE_IRIDESCENCE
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
#endif`,J1=`#ifdef USE_BUMPMAP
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rS=`#define PI 3.141592653589793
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
} // validated`,aS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,oS=`vec3 transformedNormal = objectNormal;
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
#endif`,lS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dS="gl_FragColor = linearToOutputTexel( gl_FragColor );",fS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pS=`#ifdef USE_ENVMAP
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
#endif`,mS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_S=`#ifdef USE_ENVMAP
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
#endif`,gS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xS=`#ifdef USE_ENVMAP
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
#endif`,yS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wS=`#ifdef USE_GRADIENTMAP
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
}`,MS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ES=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,TS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AS=`uniform bool receiveShadow;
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
#endif`,CS=`#ifdef USE_ENVMAP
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
#endif`,RS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,IS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,DS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LS=`PhysicalMaterial material;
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
#endif`,FS=`struct PhysicalMaterial {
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
}`,US=`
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
#endif`,NS=`#if defined( RE_IndirectDiffuse )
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
#endif`,OS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,GS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,WS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qS=`#if defined( USE_POINTS_UV )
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
#endif`,XS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,YS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$S=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,JS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZS=`#ifdef USE_MORPHTARGETS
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
#endif`,KS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ew=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sw=`#ifdef USE_NORMALMAP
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
#endif`,rw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ow=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_w=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vw=`float getShadowMask() {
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
}`,bw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sw=`#ifdef USE_SKINNING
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
#endif`,ww=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mw=`#ifdef USE_SKINNING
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
#endif`,Ew=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Aw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rw=`#ifdef USE_TRANSMISSION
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
#endif`,Pw=`#ifdef USE_TRANSMISSION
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
#endif`,Iw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nw=`uniform sampler2D t2D;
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
}`,Ow=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hw=`#include <common>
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
}`,Vw=`#if DEPTH_PACKING == 3200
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
}`,Gw=`#define DISTANCE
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
}`,Ww=`#define DISTANCE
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
}`,qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yw=`uniform float scale;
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
}`,jw=`uniform vec3 diffuse;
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
}`,$w=`#include <common>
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
}`,Jw=`uniform vec3 diffuse;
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
}`,Zw=`#define LAMBERT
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
}`,Kw=`#define LAMBERT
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
}`,Qw=`#define MATCAP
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
}`,eM=`#define MATCAP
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
}`,tM=`#define NORMAL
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
}`,iM=`#define NORMAL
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
}`,nM=`#define PHONG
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
}`,sM=`#define PHONG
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
}`,rM=`#define STANDARD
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
}`,aM=`#define STANDARD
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
}`,oM=`#define TOON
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
}`,lM=`#define TOON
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
}`,cM=`uniform float size;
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
}`,hM=`uniform vec3 diffuse;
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
}`,uM=`#include <common>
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
}`,dM=`uniform vec3 color;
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
}`,fM=`uniform float rotation;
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
}`,pM=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:N1,alphahash_pars_fragment:O1,alphamap_fragment:k1,alphamap_pars_fragment:B1,alphatest_fragment:z1,alphatest_pars_fragment:H1,aomap_fragment:V1,aomap_pars_fragment:G1,batching_pars_vertex:W1,batching_vertex:q1,begin_vertex:X1,beginnormal_vertex:Y1,bsdfs:j1,iridescence_fragment:$1,bumpmap_pars_fragment:J1,clipping_planes_fragment:Z1,clipping_planes_pars_fragment:K1,clipping_planes_pars_vertex:Q1,clipping_planes_vertex:eS,color_fragment:tS,color_pars_fragment:iS,color_pars_vertex:nS,color_vertex:sS,common:rS,cube_uv_reflection_fragment:aS,defaultnormal_vertex:oS,displacementmap_pars_vertex:lS,displacementmap_vertex:cS,emissivemap_fragment:hS,emissivemap_pars_fragment:uS,colorspace_fragment:dS,colorspace_pars_fragment:fS,envmap_fragment:pS,envmap_common_pars_fragment:mS,envmap_pars_fragment:_S,envmap_pars_vertex:gS,envmap_physical_pars_fragment:CS,envmap_vertex:xS,fog_vertex:yS,fog_pars_vertex:vS,fog_fragment:bS,fog_pars_fragment:SS,gradientmap_pars_fragment:wS,lightmap_pars_fragment:MS,lights_lambert_fragment:ES,lights_lambert_pars_fragment:TS,lights_pars_begin:AS,lights_toon_fragment:RS,lights_toon_pars_fragment:PS,lights_phong_fragment:IS,lights_phong_pars_fragment:DS,lights_physical_fragment:LS,lights_physical_pars_fragment:FS,lights_fragment_begin:US,lights_fragment_maps:NS,lights_fragment_end:OS,logdepthbuf_fragment:kS,logdepthbuf_pars_fragment:BS,logdepthbuf_pars_vertex:zS,logdepthbuf_vertex:HS,map_fragment:VS,map_pars_fragment:GS,map_particle_fragment:WS,map_particle_pars_fragment:qS,metalnessmap_fragment:XS,metalnessmap_pars_fragment:YS,morphinstance_vertex:jS,morphcolor_vertex:$S,morphnormal_vertex:JS,morphtarget_pars_vertex:ZS,morphtarget_vertex:KS,normal_fragment_begin:QS,normal_fragment_maps:ew,normal_pars_fragment:tw,normal_pars_vertex:iw,normal_vertex:nw,normalmap_pars_fragment:sw,clearcoat_normal_fragment_begin:rw,clearcoat_normal_fragment_maps:aw,clearcoat_pars_fragment:ow,iridescence_pars_fragment:lw,opaque_fragment:cw,packing:hw,premultiplied_alpha_fragment:uw,project_vertex:dw,dithering_fragment:fw,dithering_pars_fragment:pw,roughnessmap_fragment:mw,roughnessmap_pars_fragment:_w,shadowmap_pars_fragment:gw,shadowmap_pars_vertex:xw,shadowmap_vertex:yw,shadowmask_pars_fragment:vw,skinbase_vertex:bw,skinning_pars_vertex:Sw,skinning_vertex:ww,skinnormal_vertex:Mw,specularmap_fragment:Ew,specularmap_pars_fragment:Tw,tonemapping_fragment:Aw,tonemapping_pars_fragment:Cw,transmission_fragment:Rw,transmission_pars_fragment:Pw,uv_pars_fragment:Iw,uv_pars_vertex:Dw,uv_vertex:Lw,worldpos_vertex:Fw,background_vert:Uw,background_frag:Nw,backgroundCube_vert:Ow,backgroundCube_frag:kw,cube_vert:Bw,cube_frag:zw,depth_vert:Hw,depth_frag:Vw,distanceRGBA_vert:Gw,distanceRGBA_frag:Ww,equirect_vert:qw,equirect_frag:Xw,linedashed_vert:Yw,linedashed_frag:jw,meshbasic_vert:$w,meshbasic_frag:Jw,meshlambert_vert:Zw,meshlambert_frag:Kw,meshmatcap_vert:Qw,meshmatcap_frag:eM,meshnormal_vert:tM,meshnormal_frag:iM,meshphong_vert:nM,meshphong_frag:sM,meshphysical_vert:rM,meshphysical_frag:aM,meshtoon_vert:oM,meshtoon_frag:lM,points_vert:cM,points_frag:hM,shadow_vert:uM,shadow_frag:dM,sprite_vert:fM,sprite_frag:pM},He={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},xs={basic:{uniforms:Wi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Wi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new At(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Wi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Wi([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Wi([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new At(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Wi([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Wi([He.points,He.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Wi([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Wi([He.common,He.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Wi([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Wi([He.sprite,He.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Wi([He.common,He.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Wi([He.lights,He.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};xs.physical={uniforms:Wi([xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Zh={r:0,b:0,g:0},na=new Mn,mM=new Kt;function _M(i,e,t,n,s,r,a){let o=new At(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?t:e).get(v)),v}function x(w){let v=!1,I=g(w);I===null?p(o,c):I&&I.isColor&&(p(I,1),v=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,v){let I=g(v);I&&(I.isCubeTexture||I.mapping===El)?(h===void 0&&(h=new Oi(new Bn(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:ia(xs.backgroundCube.uniforms),vertexShader:xs.backgroundCube.vertexShader,fragmentShader:xs.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,F,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),na.copy(v.backgroundRotation),na.x*=-1,na.y*=-1,na.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(na.y*=-1,na.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mM.makeRotationFromEuler(na)),h.material.toneMapped=Ut.getTransfer(I.colorSpace)!==zt,(u!==I||f!==I.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Oi(new Ai(2,2),new En({name:"BackgroundMaterial",uniforms:ia(xs.background.uniforms),vertexShader:xs.background.vertexShader,fragmentShader:xs.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(I.colorSpace)!==zt,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||f!==I.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,v){w.getRGB(Zh,Pf(i)),n.buffers.color.setClear(Zh.r,Zh.g,Zh.b,v,a)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(o,c)},render:x,addToRenderList:_,dispose:A}}function gM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(S,L,z,H,J){let $=!1,q=u(H,z,L);r!==q&&(r=q,l(r.object)),$=d(S,H,z,J),$&&g(S,H,z,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(S,L,z,H),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,L,z){let H=z.wireframe===!0,J=n[S.id];J===void 0&&(J={},n[S.id]=J);let $=J[L.id];$===void 0&&($={},J[L.id]=$);let q=$[H];return q===void 0&&(q=f(c()),$[H]=q),q}function f(S){let L=[],z=[],H=[];for(let J=0;J<t;J++)L[J]=0,z[J]=0,H[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:H,object:S,attributes:{},index:null}}function d(S,L,z,H){let J=r.attributes,$=L.attributes,q=0,de=z.getAttributes();for(let Q in de)if(de[Q].location>=0){let Ce=J[Q],Ne=$[Q];if(Ne===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(Ne=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(Ne=S.instanceColor)),Ce===void 0||Ce.attribute!==Ne||Ne&&Ce.data!==Ne.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function g(S,L,z,H){let J={},$=L.attributes,q=0,de=z.getAttributes();for(let Q in de)if(de[Q].location>=0){let Ce=$[Q];Ce===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(Ce=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(Ce=S.instanceColor));let Ne={};Ne.attribute=Ce,Ce&&Ce.data&&(Ne.data=Ce.data),J[Q]=Ne,q++}r.attributes=J,r.attributesNum=q,r.index=H}function x(){let S=r.newAttributes;for(let L=0,z=S.length;L<z;L++)S[L]=0}function _(S){p(S,0)}function p(S,L){let z=r.newAttributes,H=r.enabledAttributes,J=r.attributeDivisors;z[S]=1,H[S]===0&&(i.enableVertexAttribArray(S),H[S]=1),J[S]!==L&&(i.vertexAttribDivisor(S,L),J[S]=L)}function A(){let S=r.newAttributes,L=r.enabledAttributes;for(let z=0,H=L.length;z<H;z++)L[z]!==S[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function w(S,L,z,H,J,$,q){q===!0?i.vertexAttribIPointer(S,L,z,J,$):i.vertexAttribPointer(S,L,z,H,J,$)}function v(S,L,z,H){x();let J=H.attributes,$=z.getAttributes(),q=L.defaultAttributeValues;for(let de in $){let Q=$[de];if(Q.location>=0){let we=J[de];if(we===void 0&&(de==="instanceMatrix"&&S.instanceMatrix&&(we=S.instanceMatrix),de==="instanceColor"&&S.instanceColor&&(we=S.instanceColor)),we!==void 0){let Ce=we.normalized,Ne=we.itemSize,ot=e.get(we);if(ot===void 0)continue;let xt=ot.buffer,ke=ot.type,Ve=ot.bytesPerElement,W=ke===i.INT||ke===i.UNSIGNED_INT||we.gpuType===gh;if(we.isInterleavedBufferAttribute){let le=we.data,Pe=le.stride,Re=we.offset;if(le.isInstancedInterleavedBuffer){for(let Be=0;Be<Q.locationSize;Be++)p(Q.location+Be,le.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Be=0;Be<Q.locationSize;Be++)_(Q.location+Be);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Be=0;Be<Q.locationSize;Be++)w(Q.location+Be,Ne/Q.locationSize,ke,Ce,Pe*Ve,(Re+Ne/Q.locationSize*Be)*Ve,W)}else{if(we.isInstancedBufferAttribute){for(let le=0;le<Q.locationSize;le++)p(Q.location+le,we.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let le=0;le<Q.locationSize;le++)_(Q.location+le);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let le=0;le<Q.locationSize;le++)w(Q.location+le,Ne/Q.locationSize,ke,Ce,Ne*Ve,Ne/Q.locationSize*le*Ve,W)}}else if(q!==void 0){let Ce=q[de];if(Ce!==void 0)switch(Ce.length){case 2:i.vertexAttrib2fv(Q.location,Ce);break;case 3:i.vertexAttrib3fv(Q.location,Ce);break;case 4:i.vertexAttrib4fv(Q.location,Ce);break;default:i.vertexAttrib1fv(Q.location,Ce)}}}}A()}function I(){O();for(let S in n){let L=n[S];for(let z in L){let H=L[z];for(let J in H)h(H[J].object),delete H[J];delete L[z]}delete n[S]}}function P(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let z in L){let H=L[z];for(let J in H)h(H[J].object),delete H[J];delete L[z]}delete n[S.id]}function F(S){for(let L in n){let z=n[L];if(z[S.id]===void 0)continue;let H=z[S.id];for(let J in H)h(H[J].object),delete H[J];delete z[S.id]}}function O(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:_,disableUnusedAttributes:A}}function xM(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function yM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==zn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let O=F===no&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==ns&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==gs&&!O)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:I,maxSamples:P}}function vM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new fs,o=new wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,_=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!_)r?h(null):l();else{let A=r?0:n,w=A*4,v=p.clippingState||null;c.value=v,v=h(g,f,w,d);for(let I=0;I!==w;++I)v[I]=t[I];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,_=null;if(x!==0){if(_=c.value,g!==!0||_===null){let p=d+x*4,A=f.matrixWorldInverse;o.getNormalMatrix(A),(_===null||_.length<p)&&(_=new Float32Array(p));for(let w=0,v=d;w!==x;++w,v+=4)a.copy(u[w]).applyMatrix4(A,o),a.normal.toArray(_,v),_[v+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}function bM(i){let e=new WeakMap;function t(a,o){return o===ph?a.mapping=ea:o===mh&&(a.mapping=ta),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ph||o===mh)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new kc(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var lo=4,k0=[.125,.215,.35,.446,.526,.582],aa=20,Uf=new ih,B0=new At,Nf=null,Of=0,kf=0,Bf=!1,ra=(1+Math.sqrt(5))/2,oo=1/ra,z0=[new N(-ra,oo,0),new N(ra,oo,0),new N(-oo,0,ra),new N(oo,0,ra),new N(0,ra,-oo),new N(0,ra,oo),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],SM=new N,eu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=SM}=r;Nf=this._renderer.getRenderTarget(),Of=this._renderer.getActiveCubeFace(),kf=this._renderer.getActiveMipmapLevel(),Bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nf,Of,kf),this._renderer.xr.enabled=Bf,e.scissorTest=!1,Kh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ea||e.mapping===ta?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nf=this._renderer.getRenderTarget(),Of=this._renderer.getActiveCubeFace(),kf=this._renderer.getActiveMipmapLevel(),Bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:no,format:zn,colorSpace:Zr,depthBuffer:!1},s=H0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wM(r)),this._blurMaterial=MM(r,e,t)}return s}_compileMaterial(e){let t=new Oi(this._lodPlanes[0],e);this._renderer.compile(t,Uf)}_sceneToCubeUV(e,t,n,s,r){let c=new Ti(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(B0),u.toneMapping=Gs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new nn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),_=new Oi(new Bn,x),p=!1,A=e.background;A?A.isColor&&(x.color.copy(A),e.background=null,p=!0):(x.color.copy(B0),p=!0);for(let w=0;w<6;w++){let v=w%3;v===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[w],r.y,r.z)):v===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[w]));let I=this._cubeSize;Kh(s,v*I,w>2?I:0,I,I),u.setRenderTarget(s),p&&u.render(_,c),u.render(e,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ea||e.mapping===ta;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=G0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=V0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Oi(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Kh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Uf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=z0[(s-r-1)%z0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Oi(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*aa-1),x=r/g,_=isFinite(r)?1+Math.floor(h*x):aa;_>aa&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${aa}`);let p=[],A=0;for(let F=0;F<aa;++F){let O=F/x,M=Math.exp(-O*O/2);p.push(M),F===0?A+=M:F<_&&(A+=2*M)}for(let F=0;F<p.length;F++)p[F]=p[F]/A;f.envMap.value=e.texture,f.samples.value=_,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let v=this._sizeLods[s],I=3*v*(s>w-lo?s-w+lo:0),P=4*(this._cubeSize-v);Kh(t,I,P,3*v,2*v),c.setRenderTarget(t),c.render(u,Uf)}};function wM(i){let e=[],t=[],n=[],s=i,r=i-lo+1+k0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-lo?c=k0[a-i+lo-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,_=2,p=1,A=new Float32Array(x*g*d),w=new Float32Array(_*g*d),v=new Float32Array(p*g*d);for(let P=0;P<d;P++){let F=P%3*2/3-1,O=P>2?0:-1,M=[F,O,0,F+2/3,O,0,F+2/3,O+1,0,F,O,0,F+2/3,O+1,0,F,O+1,0];A.set(M,x*g*P),w.set(f,_*g*P);let S=[P,P,P,P,P,P];v.set(S,p*g*P)}let I=new sn;I.setAttribute("position",new wn(A,x)),I.setAttribute("uv",new wn(w,_)),I.setAttribute("faceIndex",new wn(v,p)),e.push(I),s>lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function H0(i,e,t){let n=new ms(i,e,t);return n.texture.mapping=El,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function MM(i,e,t){let n=new Float32Array(aa),s=new N(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:aa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$f(),fragmentShader:`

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
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function V0(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$f(),fragmentShader:`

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
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function G0(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function $f(){return`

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
	`}function EM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ph||c===mh,h=c===ea||c===ta;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new eu(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new eu(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function TM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&za("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function AM(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let A=d.array;x=d.version;for(let w=0,v=A.length;w<v;w+=3){let I=A[w+0],P=A[w+1],F=A[w+2];f.push(I,P,P,F,F,I)}}else if(g!==void 0){let A=g.array;x=g.version;for(let w=0,v=A.length/3-1;w<v;w+=3){let I=w+0,P=w+1,F=w+2;f.push(I,P,P,F,F,I)}}else return;let _=new(Rf(f)?sl:nl)(f,1);_.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,_)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function CM(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let _=0;for(let p=0;p<g;p++)_+=d[p];t.update(_,n,1)}function u(f,d,g,x){if(g===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{_.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let A=0;A<g;A++)p+=d[A]*x[A];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function RM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function PM(i,e,t){let n=new WeakMap,s=new Bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let v=o.attributes.position.count*w,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let P=new Float32Array(v*I*4*u),F=new tl(P,v,I,u);F.type=gs,F.needsUpdate=!0;let O=w*4;for(let S=0;S<u;S++){let L=_[S],z=p[S],H=A[S],J=v*I*4*S;for(let $=0;$<L.count;$++){let q=$*O;d===!0&&(s.fromBufferAttribute(L,$),P[J+q+0]=s.x,P[J+q+1]=s.y,P[J+q+2]=s.z,P[J+q+3]=0),g===!0&&(s.fromBufferAttribute(z,$),P[J+q+4]=s.x,P[J+q+5]=s.y,P[J+q+6]=s.z,P[J+q+7]=0),x===!0&&(s.fromBufferAttribute(H,$),P[J+q+8]=s.x,P[J+q+9]=s.y,P[J+q+10]=s.z,P[J+q+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:F,size:new De(v,I)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function IM(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var lg=new dn,W0=new cl(1,1),cg=new tl,hg=new Nc,ug=new al,q0=[],X0=[],Y0=new Float32Array(16),j0=new Float32Array(9),$0=new Float32Array(4);function ho(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=q0[s];if(r===void 0&&(r=new Float32Array(s),q0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Si(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function iu(i,e){let t=X0[e];t===void 0&&(t=new Int32Array(e),X0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function DM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function LM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Si(t,e))return;i.uniform2fv(this.addr,e),wi(t,e)}}function FM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Si(t,e))return;i.uniform3fv(this.addr,e),wi(t,e)}}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Si(t,e))return;i.uniform4fv(this.addr,e),wi(t,e)}}function NM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Si(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wi(t,e)}else{if(Si(t,n))return;$0.set(n),i.uniformMatrix2fv(this.addr,!1,$0),wi(t,n)}}function OM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Si(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wi(t,e)}else{if(Si(t,n))return;j0.set(n),i.uniformMatrix3fv(this.addr,!1,j0),wi(t,n)}}function kM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Si(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wi(t,e)}else{if(Si(t,n))return;Y0.set(n),i.uniformMatrix4fv(this.addr,!1,Y0),wi(t,n)}}function BM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Si(t,e))return;i.uniform2iv(this.addr,e),wi(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Si(t,e))return;i.uniform3iv(this.addr,e),wi(t,e)}}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Si(t,e))return;i.uniform4iv(this.addr,e),wi(t,e)}}function GM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function WM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Si(t,e))return;i.uniform2uiv(this.addr,e),wi(t,e)}}function qM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Si(t,e))return;i.uniform3uiv(this.addr,e),wi(t,e)}}function XM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Si(t,e))return;i.uniform4uiv(this.addr,e),wi(t,e)}}function YM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(W0.compareFunction=Af,r=W0):r=lg,t.setTexture2D(e||r,s)}function jM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hg,s)}function $M(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ug,s)}function JM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cg,s)}function ZM(i){switch(i){case 5126:return DM;case 35664:return LM;case 35665:return FM;case 35666:return UM;case 35674:return NM;case 35675:return OM;case 35676:return kM;case 5124:case 35670:return BM;case 35667:case 35671:return zM;case 35668:case 35672:return HM;case 35669:case 35673:return VM;case 5125:return GM;case 36294:return WM;case 36295:return qM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return YM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return JM}}function KM(i,e){i.uniform1fv(this.addr,e)}function QM(i,e){let t=ho(e,this.size,2);i.uniform2fv(this.addr,t)}function eE(i,e){let t=ho(e,this.size,3);i.uniform3fv(this.addr,t)}function tE(i,e){let t=ho(e,this.size,4);i.uniform4fv(this.addr,t)}function iE(i,e){let t=ho(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nE(i,e){let t=ho(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sE(i,e){let t=ho(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rE(i,e){i.uniform1iv(this.addr,e)}function aE(i,e){i.uniform2iv(this.addr,e)}function oE(i,e){i.uniform3iv(this.addr,e)}function lE(i,e){i.uniform4iv(this.addr,e)}function cE(i,e){i.uniform1uiv(this.addr,e)}function hE(i,e){i.uniform2uiv(this.addr,e)}function uE(i,e){i.uniform3uiv(this.addr,e)}function dE(i,e){i.uniform4uiv(this.addr,e)}function fE(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);Si(n,r)||(i.uniform1iv(this.addr,r),wi(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||lg,r[a])}function pE(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);Si(n,r)||(i.uniform1iv(this.addr,r),wi(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hg,r[a])}function mE(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);Si(n,r)||(i.uniform1iv(this.addr,r),wi(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ug,r[a])}function _E(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);Si(n,r)||(i.uniform1iv(this.addr,r),wi(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cg,r[a])}function gE(i){switch(i){case 5126:return KM;case 35664:return QM;case 35665:return eE;case 35666:return tE;case 35674:return iE;case 35675:return nE;case 35676:return sE;case 5124:case 35670:return rE;case 35667:case 35671:return aE;case 35668:case 35672:return oE;case 35669:case 35673:return lE;case 5125:return cE;case 36294:return hE;case 36295:return uE;case 36296:return dE;case 35678:case 36198:case 36298:case 36306:case 35682:return fE;case 35679:case 36299:case 36307:return pE;case 35680:case 36300:case 36308:case 36293:return mE;case 36289:case 36303:case 36311:case 36292:return _E}}var Hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ZM(t.type)}},Vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gE(t.type)}},Gf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},zf=/(\w+)(\])?(\[|\.)?/g;function J0(i,e){i.seq.push(e),i.map[e.id]=e}function xE(i,e,t){let n=i.name,s=n.length;for(zf.lastIndex=0;;){let r=zf.exec(n),a=zf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){J0(t,l===void 0?new Hf(o,i,e):new Vf(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Gf(o),J0(t,u)),t=u}}}var co=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);xE(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Z0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yE=37297,vE=0;function bE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var K0=new wt;function SE(i){Ut._getMatrix(K0,Ut.workingColorSpace,i);let e=`mat3( ${K0.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case Zo:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Q0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bE(i.getShaderSource(e),o)}else return r}function wE(i,e){let t=SE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ME(i,e){let t;switch(e){case d0:t="Linear";break;case f0:t="Reinhard";break;case p0:t="Cineon";break;case fh:t="ACESFilmic";break;case _0:t="AgX";break;case g0:t="Neutral";break;case m0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qh=new N;function EE(){Ut.getLuminanceCoefficients(Qh);let i=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function AE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function CE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Il(i){return i!==""}function eg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var RE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wf(i){return i.replace(RE,IE)}var PE=new Map;function IE(i,e){let t=Tt[e];if(t===void 0){let n=PE.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wf(t)}var DE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ig(i){return i.replace(DE,LE)}function LE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ng(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function FE(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===df?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_s&&(e="SHADOWMAP_TYPE_VSM"),e}function UE(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ea:case ta:e="ENVMAP_TYPE_CUBE";break;case El:e="ENVMAP_TYPE_CUBE_UV";break}return e}function NE(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ta:e="ENVMAP_MODE_REFRACTION";break}return e}function OE(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _f:e="ENVMAP_BLENDING_MULTIPLY";break;case h0:e="ENVMAP_BLENDING_MIX";break;case u0:e="ENVMAP_BLENDING_ADD";break}return e}function kE(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function BE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=FE(t),l=UE(t),h=NE(t),u=OE(t),f=kE(t),d=TE(t),g=AE(r),x=s.createProgram(),_,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Il).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Il).join(`
`),p.length>0&&(p+=`
`)):(_=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),p=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gs?"#define TONE_MAPPING":"",t.toneMapping!==Gs?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Gs?ME("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,wE("linearToOutputTexel",t.outputColorSpace),EE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Il).join(`
`)),a=Wf(a),a=eg(a,t),a=tg(a,t),o=Wf(o),o=eg(o,t),o=tg(o,t),a=ig(a),o=ig(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=A+_+a,v=A+p+o,I=Z0(s,s.VERTEX_SHADER,w),P=Z0(s,s.FRAGMENT_SHADER,v);s.attachShader(x,I),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function F(L){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(I)||"",J=s.getShaderInfoLog(P)||"",$=z.trim(),q=H.trim(),de=J.trim(),Q=!0,we=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,P);else{let Ce=Q0(s,I,"vertex"),Ne=Q0(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+Ce+`
`+Ne)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(q===""||de==="")&&(we=!1);we&&(L.diagnostics={runnable:Q,programLog:$,vertexShader:{log:q,prefix:_},fragmentShader:{log:de,prefix:p}})}s.deleteShader(I),s.deleteShader(P),O=new co(s,x),M=CE(s,x)}let O;this.getUniforms=function(){return O===void 0&&F(this),O};let M;this.getAttributes=function(){return M===void 0&&F(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,yE)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vE++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=P,this}var zE=0,qf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xf(e),t.set(e,n)),n}},Xf=class{constructor(e){this.id=zE++,this.code=e,this.usedTimes=0}};function HE(i,e,t,n,s,r,a){let o=new Ga,c=new qf,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function _(M,S,L,z,H){let J=z.fog,$=H.geometry,q=M.isMeshStandardMaterial?z.environment:null,de=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),Q=de&&de.mapping===El?de.image.height:null,we=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let Ce=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ne=Ce!==void 0?Ce.length:0,ot=0;$.morphAttributes.position!==void 0&&(ot=1),$.morphAttributes.normal!==void 0&&(ot=2),$.morphAttributes.color!==void 0&&(ot=3);let xt,ke,Ve,W;if(we){let mt=xs[we];xt=mt.vertexShader,ke=mt.fragmentShader}else xt=M.vertexShader,ke=M.fragmentShader,c.update(M),Ve=c.getVertexShaderID(M),W=c.getFragmentShaderID(M);let le=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Re=H.isInstancedMesh===!0,Be=H.isBatchedMesh===!0,gt=!!M.map,dt=!!M.matcap,C=!!de,K=!!M.aoMap,se=!!M.lightMap,ee=!!M.bumpMap,oe=!!M.normalMap,Ae=!!M.displacementMap,fe=!!M.emissiveMap,Me=!!M.metalnessMap,pt=!!M.roughnessMap,$e=M.anisotropy>0,E=M.clearcoat>0,y=M.dispersion>0,V=M.iridescence>0,Y=M.sheen>0,he=M.transmission>0,te=$e&&!!M.anisotropyMap,ue=E&&!!M.clearcoatMap,ge=E&&!!M.clearcoatNormalMap,me=E&&!!M.clearcoatRoughnessMap,qe=V&&!!M.iridescenceMap,_e=V&&!!M.iridescenceThicknessMap,ze=Y&&!!M.sheenColorMap,Je=Y&&!!M.sheenRoughnessMap,Xe=!!M.specularMap,Ie=!!M.specularColorMap,lt=!!M.specularIntensityMap,U=he&&!!M.transmissionMap,be=he&&!!M.thicknessMap,ve=!!M.gradientMap,Ge=!!M.alphaMap,xe=M.alphaTest>0,ce=!!M.alphaHash,Ye=!!M.extensions,Qe=Gs;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let Rt={shaderID:we,shaderType:M.type,shaderName:M.name,vertexShader:xt,fragmentShader:ke,defines:M.defines,customVertexShaderID:Ve,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Be,batchingColor:Be&&H._colorsTexture!==null,instancing:Re,instancingColor:Re&&H.instanceColor!==null,instancingMorph:Re&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Zr,alphaToCoverage:!!M.alphaToCoverage,map:gt,matcap:dt,envMap:C,envMapMode:C&&de.mapping,envMapCubeUVHeight:Q,aoMap:K,lightMap:se,bumpMap:ee,normalMap:oe,displacementMap:f&&Ae,emissiveMap:fe,normalMapObjectSpace:oe&&M.normalMapType===b0,normalMapTangentSpace:oe&&M.normalMapType===Tf,metalnessMap:Me,roughnessMap:pt,anisotropy:$e,anisotropyMap:te,clearcoat:E,clearcoatMap:ue,clearcoatNormalMap:ge,clearcoatRoughnessMap:me,dispersion:y,iridescence:V,iridescenceMap:qe,iridescenceThicknessMap:_e,sheen:Y,sheenColorMap:ze,sheenRoughnessMap:Je,specularMap:Xe,specularColorMap:Ie,specularIntensityMap:lt,transmission:he,transmissionMap:U,thicknessMap:be,gradientMap:ve,opaque:M.transparent===!1&&M.blending===$r&&M.alphaToCoverage===!1,alphaMap:Ge,alphaTest:xe,alphaHash:ce,combine:M.combine,mapUv:gt&&x(M.map.channel),aoMapUv:K&&x(M.aoMap.channel),lightMapUv:se&&x(M.lightMap.channel),bumpMapUv:ee&&x(M.bumpMap.channel),normalMapUv:oe&&x(M.normalMap.channel),displacementMapUv:Ae&&x(M.displacementMap.channel),emissiveMapUv:fe&&x(M.emissiveMap.channel),metalnessMapUv:Me&&x(M.metalnessMap.channel),roughnessMapUv:pt&&x(M.roughnessMap.channel),anisotropyMapUv:te&&x(M.anisotropyMap.channel),clearcoatMapUv:ue&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Je&&x(M.sheenRoughnessMap.channel),specularMapUv:Xe&&x(M.specularMap.channel),specularColorMapUv:Ie&&x(M.specularColorMap.channel),specularIntensityMapUv:lt&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:be&&x(M.thicknessMap.channel),alphaMapUv:Ge&&x(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(oe||$e),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(gt||Ge),fog:!!J,useFog:M.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pe,skinning:H.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:gt&&M.map.isVideoTexture===!0&&Ut.getTransfer(M.map.colorSpace)===zt,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(M.emissiveMap.colorSpace)===zt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fn,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ye&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&M.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)S.push(L),S.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(A(S,M),w(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function A(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function w(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let S=g[M.type],L;if(S){let z=xs[S];L=D0.clone(z.uniforms)}else L=M.uniforms;return L}function I(M,S){let L;for(let z=0,H=h.length;z<H;z++){let J=h[z];if(J.cacheKey===S){L=J,++L.usedTimes;break}}return L===void 0&&(L=new BE(i,S,M,r),h.push(L)),L}function P(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function F(M){c.remove(M)}function O(){c.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:v,acquireProgram:I,releaseProgram:P,releaseShaderCache:F,programs:h,dispose:O}}function VE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function GE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,g,x,_){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:_},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=_),e++,p}function o(u,f,d,g,x,_){let p=a(u,f,d,g,x,_);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,_){let p=a(u,f,d,g,x,_);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||GE),n.length>1&&n.sort(f||sg),s.length>1&&s.sort(f||sg)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function WE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new rg,i.set(n,[a])):s>=r.length?(a=new rg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function qE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new At};break;case"SpotLight":t={position:new N,direction:new N,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new At,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new At,groundColor:new At};break;case"RectAreaLight":t={color:new At,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function XE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var YE=0;function jE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $E(i){let e=new qE,t=XE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Kt,a=new Kt;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,_=0,p=0,A=0,w=0,v=0,I=0,P=0,F=0;l.sort(jE);for(let M=0,S=l.length;M<S;M++){let L=l[M],z=L.color,H=L.intensity,J=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*H,u+=z.g*H,f+=z.b*H;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],H);F++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let de=L.shadow,Q=t.get(L);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=L.shadow.matrix,A++}n.directional[d]=q,d++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(z).multiplyScalar(H),q.distance=J,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[x]=q;let de=L.shadow;if(L.map&&(n.spotLightMap[I]=L.map,I++,de.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[x]=de.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=$,v++}x++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(z).multiplyScalar(H),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[_]=q,_++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let de=L.shadow,Q=t.get(L);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,Q.shadowCameraNear=de.camera.near,Q.shadowCameraFar=de.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=q,g++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(H),q.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[p]=q,p++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let O=n.hash;(O.directionalLength!==d||O.pointLength!==g||O.spotLength!==x||O.rectAreaLength!==_||O.hemiLength!==p||O.numDirectionalShadows!==A||O.numPointShadows!==w||O.numSpotShadows!==v||O.numSpotMaps!==I||O.numLightProbes!==F)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=_,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+I-P,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=F,O.directionalLength=d,O.pointLength=g,O.spotLength=x,O.rectAreaLength=_,O.hemiLength=p,O.numDirectionalShadows=A,O.numPointShadows=w,O.numSpotShadows=v,O.numSpotMaps=I,O.numLightProbes=F,n.version=YE++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,_=h.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let w=l[p];if(w.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),u++}else if(w.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),d++}else if(w.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(_),a.identity(),r.copy(w.matrixWorld),r.premultiply(_),a.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(_),f++}else if(w.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(_),x++}}}return{setup:o,setupView:c,state:n}}function ag(i){let e=new $E(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function JE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ag(i),e.set(s,[o])):r>=a.length?(o=new ag(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ZE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KE=`uniform sampler2D shadow_pass;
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
}`;function QE(i,e,t){let n=new qa,s=new De,r=new De,a=new Bt,o=new Wc({depthPacking:v0}),c=new qc,l={},h=t.maxTextureSize,u={[Bs]:rn,[rn]:Bs,[fn]:fn},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:ZE,fragmentShader:KE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oi(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=df;let p=this.type;this.render=function(P,F,O){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||P.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Vs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let H=p!==_s&&this.type===_s,J=p===_s&&this.type!==_s;for(let $=0,q=P.length;$<q;$++){let de=P[$],Q=de.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let we=Q.getFrameExtents();if(s.multiply(we),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/we.x),s.x=r.x*we.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/we.y),s.y=r.y*we.y,Q.mapSize.y=r.y)),Q.map===null||H===!0||J===!0){let Ne=this.type!==_s?{minFilter:On,magFilter:On}:{};Q.map!==null&&Q.map.dispose(),Q.map=new ms(s.x,s.y,Ne),Q.map.texture.name=de.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let Ce=Q.getViewportCount();for(let Ne=0;Ne<Ce;Ne++){let ot=Q.getViewport(Ne);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),z.viewport(a),Q.updateMatrices(de,Ne),n=Q.getFrustum(),v(F,O,Q.camera,de,this.type)}Q.isPointLightShadow!==!0&&this.type===_s&&A(Q,O),Q.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(M,S,L)};function A(P,F){let O=e.update(x);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ms(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(F,null,O,f,x,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(F,null,O,d,x,null)}function w(P,F,O,M){let S=null,L=O.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)S=L;else if(S=O.isPointLight===!0?c:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let z=S.uuid,H=F.uuid,J=l[z];J===void 0&&(J={},l[z]=J);let $=J[H];$===void 0&&($=S.clone(),J[H]=$,F.addEventListener("dispose",I)),S=$}if(S.visible=F.visible,S.wireframe=F.wireframe,M===_s?S.side=F.shadowSide!==null?F.shadowSide:F.side:S.side=F.shadowSide!==null?F.shadowSide:u[F.side],S.alphaMap=F.alphaMap,S.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,S.map=F.map,S.clipShadows=F.clipShadows,S.clippingPlanes=F.clippingPlanes,S.clipIntersection=F.clipIntersection,S.displacementMap=F.displacementMap,S.displacementScale=F.displacementScale,S.displacementBias=F.displacementBias,S.wireframeLinewidth=F.wireframeLinewidth,S.linewidth=F.linewidth,O.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=i.properties.get(S);z.light=O}return S}function v(P,F,O,M,S){if(P.visible===!1)return;if(P.layers.test(F.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===_s)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,P.matrixWorld);let H=e.update(P),J=P.material;if(Array.isArray(J)){let $=H.groups;for(let q=0,de=$.length;q<de;q++){let Q=$[q],we=J[Q.materialIndex];if(we&&we.visible){let Ce=w(P,we,M,S);P.onBeforeShadow(i,P,F,O,H,Ce,Q),i.renderBufferDirect(O,null,H,Ce,P,Q),P.onAfterShadow(i,P,F,O,H,Ce,Q)}}}else if(J.visible){let $=w(P,J,M,S);P.onBeforeShadow(i,P,F,O,H,$,null),i.renderBufferDirect(O,null,H,$,P,null),P.onAfterShadow(i,P,F,O,H,$,null)}}let z=P.children;for(let H=0,J=z.length;H<J;H++)v(z[H],F,O,M,S)}function I(P){P.target.removeEventListener("dispose",I);for(let O in l){let M=l[O],S=P.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var eT={[ah]:oh,[lh]:uh,[ch]:dh,[Jr]:hh,[oh]:ah,[uh]:lh,[dh]:ch,[hh]:Jr};function tT(i,e){function t(){let U=!1,be=new Bt,ve=null,Ge=new Bt(0,0,0,0);return{setMask:function(xe){ve!==xe&&!U&&(i.colorMask(xe,xe,xe,xe),ve=xe)},setLocked:function(xe){U=xe},setClear:function(xe,ce,Ye,Qe,Rt){Rt===!0&&(xe*=Qe,ce*=Qe,Ye*=Qe),be.set(xe,ce,Ye,Qe),Ge.equals(be)===!1&&(i.clearColor(xe,ce,Ye,Qe),Ge.copy(be))},reset:function(){U=!1,ve=null,Ge.set(-1,0,0,0)}}}function n(){let U=!1,be=!1,ve=null,Ge=null,xe=null;return{setReversed:function(ce){if(be!==ce){let Ye=e.get("EXT_clip_control");ce?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),be=ce;let Qe=xe;xe=null,this.setClear(Qe)}},getReversed:function(){return be},setTest:function(ce){ce?le(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(ce){ve!==ce&&!U&&(i.depthMask(ce),ve=ce)},setFunc:function(ce){if(be&&(ce=eT[ce]),Ge!==ce){switch(ce){case ah:i.depthFunc(i.NEVER);break;case oh:i.depthFunc(i.ALWAYS);break;case lh:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case ch:i.depthFunc(i.EQUAL);break;case hh:i.depthFunc(i.GEQUAL);break;case uh:i.depthFunc(i.GREATER);break;case dh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ge=ce}},setLocked:function(ce){U=ce},setClear:function(ce){xe!==ce&&(be&&(ce=1-ce),i.clearDepth(ce),xe=ce)},reset:function(){U=!1,ve=null,Ge=null,xe=null,be=!1}}}function s(){let U=!1,be=null,ve=null,Ge=null,xe=null,ce=null,Ye=null,Qe=null,Rt=null;return{setTest:function(mt){U||(mt?le(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(mt){be!==mt&&!U&&(i.stencilMask(mt),be=mt)},setFunc:function(mt,en,on){(ve!==mt||Ge!==en||xe!==on)&&(i.stencilFunc(mt,en,on),ve=mt,Ge=en,xe=on)},setOp:function(mt,en,on){(ce!==mt||Ye!==en||Qe!==on)&&(i.stencilOp(mt,en,on),ce=mt,Ye=en,Qe=on)},setLocked:function(mt){U=mt},setClear:function(mt){Rt!==mt&&(i.clearStencil(mt),Rt=mt)},reset:function(){U=!1,be=null,ve=null,Ge=null,xe=null,ce=null,Ye=null,Qe=null,Rt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,_=null,p=null,A=null,w=null,v=null,I=null,P=null,F=new At(0,0,0),O=0,M=!1,S=null,L=null,z=null,H=null,J=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,de=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=de>=1):Q.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=de>=2);let we=null,Ce={},Ne=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),xt=new Bt().fromArray(Ne),ke=new Bt().fromArray(ot);function Ve(U,be,ve,Ge){let xe=new Uint8Array(4),ce=i.createTexture();i.bindTexture(U,ce),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ve;Ye++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,Ge,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(be+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ce}let W={};W[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(Jr),ee(!1),oe(uf),le(i.CULL_FACE),K(Vs);function le(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Pe(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Re(U,be){return u[U]!==be?(i.bindFramebuffer(U,be),u[U]=be,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=be),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=be),!0):!1}function Be(U,be){let ve=d,Ge=!1;if(U){ve=f.get(be),ve===void 0&&(ve=[],f.set(be,ve));let xe=U.textures;if(ve.length!==xe.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ye=xe.length;ce<Ye;ce++)ve[ce]=i.COLOR_ATTACHMENT0+ce;ve.length=xe.length,Ge=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ge=!0);Ge&&i.drawBuffers(ve)}function gt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let dt={[pr]:i.FUNC_ADD,[Y_]:i.FUNC_SUBTRACT,[j_]:i.FUNC_REVERSE_SUBTRACT};dt[$_]=i.MIN,dt[J_]=i.MAX;let C={[Z_]:i.ZERO,[K_]:i.ONE,[Q_]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[r0]:i.SRC_ALPHA_SATURATE,[n0]:i.DST_COLOR,[t0]:i.DST_ALPHA,[e0]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[s0]:i.ONE_MINUS_DST_COLOR,[i0]:i.ONE_MINUS_DST_ALPHA,[a0]:i.CONSTANT_COLOR,[o0]:i.ONE_MINUS_CONSTANT_COLOR,[l0]:i.CONSTANT_ALPHA,[c0]:i.ONE_MINUS_CONSTANT_ALPHA};function K(U,be,ve,Ge,xe,ce,Ye,Qe,Rt,mt){if(U===Vs){x===!0&&(Pe(i.BLEND),x=!1);return}if(x===!1&&(le(i.BLEND),x=!0),U!==X_){if(U!==_||mt!==M){if((p!==pr||v!==pr)&&(i.blendEquation(i.FUNC_ADD),p=pr,v=pr),mt)switch(U){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ff:i.blendFunc(i.ONE,i.ONE);break;case pf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ff:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}A=null,w=null,I=null,P=null,F.set(0,0,0),O=0,_=U,M=mt}return}xe=xe||be,ce=ce||ve,Ye=Ye||Ge,(be!==p||xe!==v)&&(i.blendEquationSeparate(dt[be],dt[xe]),p=be,v=xe),(ve!==A||Ge!==w||ce!==I||Ye!==P)&&(i.blendFuncSeparate(C[ve],C[Ge],C[ce],C[Ye]),A=ve,w=Ge,I=ce,P=Ye),(Qe.equals(F)===!1||Rt!==O)&&(i.blendColor(Qe.r,Qe.g,Qe.b,Rt),F.copy(Qe),O=Rt),_=U,M=!1}function se(U,be){U.side===fn?Pe(i.CULL_FACE):le(i.CULL_FACE);let ve=U.side===rn;be&&(ve=!ve),ee(ve),U.blending===$r&&U.transparent===!1?K(Vs):K(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ge=U.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function oe(U){U!==W_?(le(i.CULL_FACE),U!==L&&(U===uf?i.cullFace(i.BACK):U===q_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),L=U}function Ae(U){U!==z&&(q&&i.lineWidth(U),z=U)}function fe(U,be,ve){U?(le(i.POLYGON_OFFSET_FILL),(H!==be||J!==ve)&&(i.polygonOffset(be,ve),H=be,J=ve)):Pe(i.POLYGON_OFFSET_FILL)}function Me(U){U?le(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function pt(U){U===void 0&&(U=i.TEXTURE0+$-1),we!==U&&(i.activeTexture(U),we=U)}function $e(U,be,ve){ve===void 0&&(we===null?ve=i.TEXTURE0+$-1:ve=we);let Ge=Ce[ve];Ge===void 0&&(Ge={type:void 0,texture:void 0},Ce[ve]=Ge),(Ge.type!==U||Ge.texture!==be)&&(we!==ve&&(i.activeTexture(ve),we=ve),i.bindTexture(U,be||W[U]),Ge.type=U,Ge.texture=be)}function E(){let U=Ce[we];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(U){xt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),xt.copy(U))}function Je(U){ke.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ke.copy(U))}function Xe(U,be){let ve=l.get(be);ve===void 0&&(ve=new WeakMap,l.set(be,ve));let Ge=ve.get(U);Ge===void 0&&(Ge=i.getUniformBlockIndex(be,U.name),ve.set(U,Ge))}function Ie(U,be){let Ge=l.get(be).get(U);c.get(be)!==Ge&&(i.uniformBlockBinding(be,Ge,U.__bindingPointIndex),c.set(be,Ge))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},we=null,Ce={},u={},f=new WeakMap,d=[],g=null,x=!1,_=null,p=null,A=null,w=null,v=null,I=null,P=null,F=new At(0,0,0),O=0,M=!1,S=null,L=null,z=null,H=null,J=null,xt.set(0,0,i.canvas.width,i.canvas.height),ke.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Pe,bindFramebuffer:Re,drawBuffers:Be,useProgram:gt,setBlending:K,setMaterial:se,setFlipSided:ee,setCullFace:oe,setLineWidth:Ae,setPolygonOffset:fe,setScissorTest:Me,activeTexture:pt,bindTexture:$e,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:qe,texImage3D:_e,updateUBOMapping:Xe,uniformBlockBinding:Ie,texStorage2D:ge,texStorage3D:me,texSubImage2D:Y,texSubImage3D:he,compressedTexSubImage2D:te,compressedTexSubImage3D:ue,scissor:ze,viewport:Je,reset:lt}}function iT(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return d?new OffscreenCanvas(E,y):el("canvas")}function x(E,y,V){let Y=1,he=$e(E);if((he.width>V||he.height>V)&&(Y=V/Math.max(he.width,he.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let te=Math.floor(Y*he.width),ue=Math.floor(Y*he.height);u===void 0&&(u=g(te,ue));let ge=y?g(te,ue):u;return ge.width=te,ge.height=ue,ge.getContext("2d").drawImage(E,0,0,te,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+te+"x"+ue+")."),ge}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),E;return E}function _(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,y,V,Y,he=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let te=y;if(y===i.RED&&(V===i.FLOAT&&(te=i.R32F),V===i.HALF_FLOAT&&(te=i.R16F),V===i.UNSIGNED_BYTE&&(te=i.R8)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.R8UI),V===i.UNSIGNED_SHORT&&(te=i.R16UI),V===i.UNSIGNED_INT&&(te=i.R32UI),V===i.BYTE&&(te=i.R8I),V===i.SHORT&&(te=i.R16I),V===i.INT&&(te=i.R32I)),y===i.RG&&(V===i.FLOAT&&(te=i.RG32F),V===i.HALF_FLOAT&&(te=i.RG16F),V===i.UNSIGNED_BYTE&&(te=i.RG8)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RG8UI),V===i.UNSIGNED_SHORT&&(te=i.RG16UI),V===i.UNSIGNED_INT&&(te=i.RG32UI),V===i.BYTE&&(te=i.RG8I),V===i.SHORT&&(te=i.RG16I),V===i.INT&&(te=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGB8UI),V===i.UNSIGNED_SHORT&&(te=i.RGB16UI),V===i.UNSIGNED_INT&&(te=i.RGB32UI),V===i.BYTE&&(te=i.RGB8I),V===i.SHORT&&(te=i.RGB16I),V===i.INT&&(te=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),V===i.UNSIGNED_INT&&(te=i.RGBA32UI),V===i.BYTE&&(te=i.RGBA8I),V===i.SHORT&&(te=i.RGBA16I),V===i.INT&&(te=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),y===i.RGBA){let ue=he?Zo:Ut.getTransfer(Y);V===i.FLOAT&&(te=i.RGBA32F),V===i.HALF_FLOAT&&(te=i.RGBA16F),V===i.UNSIGNED_BYTE&&(te=ue===zt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(E,y){let V;return E?y===null||y===Sr||y===so?V=i.DEPTH24_STENCIL8:y===gs?V=i.DEPTH32F_STENCIL8:y===io&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Sr||y===so?V=i.DEPTH_COMPONENT24:y===gs?V=i.DEPTH_COMPONENT32F:y===io&&(V=i.DEPTH_COMPONENT16),V}function I(E,y){return _(E)===!0||E.isFramebufferTexture&&E.minFilter!==On&&E.minFilter!==un?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function P(E){let y=E.target;y.removeEventListener("dispose",P),O(y),y.isVideoTexture&&h.delete(y)}function F(E){let y=E.target;y.removeEventListener("dispose",F),S(y)}function O(E){let y=n.get(E);if(y.__webglInit===void 0)return;let V=E.source,Y=f.get(V);if(Y){let he=Y[y.__cacheKey];he.usedTimes--,he.usedTimes===0&&M(E),Object.keys(Y).length===0&&f.delete(V)}n.remove(E)}function M(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let V=E.source,Y=f.get(V);delete Y[y.__cacheKey],a.memory.textures--}function S(E){let y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let he=0;he<y.__webglFramebuffer[Y].length;he++)i.deleteFramebuffer(y.__webglFramebuffer[Y][he]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=E.textures;for(let Y=0,he=V.length;Y<he;Y++){let te=n.get(V[Y]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(V[Y])}n.remove(E)}let L=0;function z(){L=0}function H(){let E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function J(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function $(E,y){let V=n.get(E);if(E.isVideoTexture&&Me(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(V,E,y);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function q(E,y){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){W(V,E,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function de(E,y){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){W(V,E,y);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function Q(E,y){let V=n.get(E);if(E.version>0&&V.__version!==E.version){le(V,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}let we={[ka]:i.REPEAT,[fr]:i.CLAMP_TO_EDGE,[Dc]:i.MIRRORED_REPEAT},Ce={[On]:i.NEAREST,[x0]:i.NEAREST_MIPMAP_NEAREST,[Tl]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[_h]:i.LINEAR_MIPMAP_NEAREST,[br]:i.LINEAR_MIPMAP_LINEAR},Ne={[S0]:i.NEVER,[C0]:i.ALWAYS,[w0]:i.LESS,[Af]:i.LEQUAL,[M0]:i.EQUAL,[A0]:i.GEQUAL,[E0]:i.GREATER,[T0]:i.NOTEQUAL};function ot(E,y){if(y.type===gs&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===un||y.magFilter===_h||y.magFilter===Tl||y.magFilter===br||y.minFilter===un||y.minFilter===_h||y.minFilter===Tl||y.minFilter===br)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,we[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,we[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,we[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ce[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ce[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ne[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===On||y.minFilter!==Tl&&y.minFilter!==br||y.type===gs&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function xt(E,y){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",P));let Y=y.source,he=f.get(Y);he===void 0&&(he={},f.set(Y,he));let te=J(y);if(te!==E.__cacheKey){he[te]===void 0&&(he[te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),he[te].usedTimes++;let ue=he[E.__cacheKey];ue!==void 0&&(he[E.__cacheKey].usedTimes--,ue.usedTimes===0&&M(y)),E.__cacheKey=te,E.__webglTexture=he[te].texture}return V}function ke(E,y,V){return Math.floor(Math.floor(E/V)/y)}function Ve(E,y,V,Y){let te=E.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,Y,y.data);else{te.sort((_e,ze)=>_e.start-ze.start);let ue=0;for(let _e=1;_e<te.length;_e++){let ze=te[ue],Je=te[_e],Xe=ze.start+ze.count,Ie=ke(Je.start,y.width,4),lt=ke(ze.start,y.width,4);Je.start<=Xe+1&&Ie===lt&&ke(Je.start+Je.count-1,y.width,4)===Ie?ze.count=Math.max(ze.count,Je.start+Je.count-ze.start):(++ue,te[ue]=Je)}te.length=ue+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),me=i.getParameter(i.UNPACK_SKIP_PIXELS),qe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let _e=0,ze=te.length;_e<ze;_e++){let Je=te[_e],Xe=Math.floor(Je.start/4),Ie=Math.ceil(Je.count/4),lt=Xe%y.width,U=Math.floor(Xe/y.width),be=Ie,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,lt,U,be,ve,V,Y,y.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,me),i.pixelStorei(i.UNPACK_SKIP_ROWS,qe)}}function W(E,y,V){let Y=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=i.TEXTURE_3D);let he=xt(E,y),te=y.source;t.bindTexture(Y,E.__webglTexture,i.TEXTURE0+V);let ue=n.get(te);if(te.version!==ue.__version||he===!0){t.activeTexture(i.TEXTURE0+V);let ge=Ut.getPrimaries(Ut.workingColorSpace),me=y.colorSpace===Ws?null:Ut.getPrimaries(y.colorSpace),qe=y.colorSpace===Ws||ge===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let _e=x(y.image,!1,s.maxTextureSize);_e=pt(y,_e);let ze=r.convert(y.format,y.colorSpace),Je=r.convert(y.type),Xe=w(y.internalFormat,ze,Je,y.colorSpace,y.isVideoTexture);ot(Y,y);let Ie,lt=y.mipmaps,U=y.isVideoTexture!==!0,be=ue.__version===void 0||he===!0,ve=te.dataReady,Ge=I(y,_e);if(y.isDepthTexture)Xe=v(y.format===ro,y.type),be&&(U?t.texStorage2D(i.TEXTURE_2D,1,Xe,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,Xe,_e.width,_e.height,0,ze,Je,null));else if(y.isDataTexture)if(lt.length>0){U&&be&&t.texStorage2D(i.TEXTURE_2D,Ge,Xe,lt[0].width,lt[0].height);for(let xe=0,ce=lt.length;xe<ce;xe++)Ie=lt[xe],U?ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ie.width,Ie.height,ze,Je,Ie.data):t.texImage2D(i.TEXTURE_2D,xe,Xe,Ie.width,Ie.height,0,ze,Je,Ie.data);y.generateMipmaps=!1}else U?(be&&t.texStorage2D(i.TEXTURE_2D,Ge,Xe,_e.width,_e.height),ve&&Ve(y,_e,ze,Je)):t.texImage2D(i.TEXTURE_2D,0,Xe,_e.width,_e.height,0,ze,Je,_e.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,Xe,lt[0].width,lt[0].height,_e.depth);for(let xe=0,ce=lt.length;xe<ce;xe++)if(Ie=lt[xe],y.format!==zn)if(ze!==null)if(U){if(ve)if(y.layerUpdates.size>0){let Ye=Ff(Ie.width,Ie.height,y.format,y.type);for(let Qe of y.layerUpdates){let Rt=Ie.data.subarray(Qe*Ye/Ie.data.BYTES_PER_ELEMENT,(Qe+1)*Ye/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Qe,Ie.width,Ie.height,1,ze,Rt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Ie.width,Ie.height,_e.depth,ze,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Xe,Ie.width,Ie.height,_e.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Ie.width,Ie.height,_e.depth,ze,Je,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Xe,Ie.width,Ie.height,_e.depth,0,ze,Je,Ie.data)}else{U&&be&&t.texStorage2D(i.TEXTURE_2D,Ge,Xe,lt[0].width,lt[0].height);for(let xe=0,ce=lt.length;xe<ce;xe++)Ie=lt[xe],y.format!==zn?ze!==null?U?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Ie.width,Ie.height,ze,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Xe,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ie.width,Ie.height,ze,Je,Ie.data):t.texImage2D(i.TEXTURE_2D,xe,Xe,Ie.width,Ie.height,0,ze,Je,Ie.data)}else if(y.isDataArrayTexture)if(U){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,Xe,_e.width,_e.height,_e.depth),ve)if(y.layerUpdates.size>0){let xe=Ff(_e.width,_e.height,y.format,y.type);for(let ce of y.layerUpdates){let Ye=_e.data.subarray(ce*xe/_e.data.BYTES_PER_ELEMENT,(ce+1)*xe/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,_e.width,_e.height,1,ze,Je,Ye)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,ze,Je,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,_e.width,_e.height,_e.depth,0,ze,Je,_e.data);else if(y.isData3DTexture)U?(be&&t.texStorage3D(i.TEXTURE_3D,Ge,Xe,_e.width,_e.height,_e.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,ze,Je,_e.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,_e.width,_e.height,_e.depth,0,ze,Je,_e.data);else if(y.isFramebufferTexture){if(be)if(U)t.texStorage2D(i.TEXTURE_2D,Ge,Xe,_e.width,_e.height);else{let xe=_e.width,ce=_e.height;for(let Ye=0;Ye<Ge;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,Xe,xe,ce,0,ze,Je,null),xe>>=1,ce>>=1}}else if(lt.length>0){if(U&&be){let xe=$e(lt[0]);t.texStorage2D(i.TEXTURE_2D,Ge,Xe,xe.width,xe.height)}for(let xe=0,ce=lt.length;xe<ce;xe++)Ie=lt[xe],U?ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ze,Je,Ie):t.texImage2D(i.TEXTURE_2D,xe,Xe,ze,Je,Ie);y.generateMipmaps=!1}else if(U){if(be){let xe=$e(_e);t.texStorage2D(i.TEXTURE_2D,Ge,Xe,xe.width,xe.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ze,Je,_e)}else t.texImage2D(i.TEXTURE_2D,0,Xe,ze,Je,_e);_(y)&&p(Y),ue.__version=te.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function le(E,y,V){if(y.image.length!==6)return;let Y=xt(E,y),he=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let te=n.get(he);if(he.version!==te.__version||Y===!0){t.activeTexture(i.TEXTURE0+V);let ue=Ut.getPrimaries(Ut.workingColorSpace),ge=y.colorSpace===Ws?null:Ut.getPrimaries(y.colorSpace),me=y.colorSpace===Ws||ue===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let qe=y.isCompressedTexture||y.image[0].isCompressedTexture,_e=y.image[0]&&y.image[0].isDataTexture,ze=[];for(let ce=0;ce<6;ce++)!qe&&!_e?ze[ce]=x(y.image[ce],!0,s.maxCubemapSize):ze[ce]=_e?y.image[ce].image:y.image[ce],ze[ce]=pt(y,ze[ce]);let Je=ze[0],Xe=r.convert(y.format,y.colorSpace),Ie=r.convert(y.type),lt=w(y.internalFormat,Xe,Ie,y.colorSpace),U=y.isVideoTexture!==!0,be=te.__version===void 0||Y===!0,ve=he.dataReady,Ge=I(y,Je);ot(i.TEXTURE_CUBE_MAP,y);let xe;if(qe){U&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,lt,Je.width,Je.height);for(let ce=0;ce<6;ce++){xe=ze[ce].mipmaps;for(let Ye=0;Ye<xe.length;Ye++){let Qe=xe[Ye];y.format!==zn?Xe!==null?U?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye,0,0,Qe.width,Qe.height,Xe,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye,lt,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye,0,0,Qe.width,Qe.height,Xe,Ie,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye,lt,Qe.width,Qe.height,0,Xe,Ie,Qe.data)}}}else{if(xe=y.mipmaps,U&&be){xe.length>0&&Ge++;let ce=$e(ze[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,lt,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(_e){U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ze[ce].width,ze[ce].height,Xe,Ie,ze[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,lt,ze[ce].width,ze[ce].height,0,Xe,Ie,ze[ce].data);for(let Ye=0;Ye<xe.length;Ye++){let Rt=xe[Ye].image[ce].image;U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye+1,0,0,Rt.width,Rt.height,Xe,Ie,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye+1,lt,Rt.width,Rt.height,0,Xe,Ie,Rt.data)}}else{U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Xe,Ie,ze[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,lt,Xe,Ie,ze[ce]);for(let Ye=0;Ye<xe.length;Ye++){let Qe=xe[Ye];U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye+1,0,0,Xe,Ie,Qe.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye+1,lt,Xe,Ie,Qe.image[ce])}}}_(y)&&p(i.TEXTURE_CUBE_MAP),te.__version=he.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Pe(E,y,V,Y,he,te){let ue=r.convert(V.format,V.colorSpace),ge=r.convert(V.type),me=w(V.internalFormat,ue,ge,V.colorSpace),qe=n.get(y),_e=n.get(V);if(_e.__renderTarget=y,!qe.__hasExternalTextures){let ze=Math.max(1,y.width>>te),Je=Math.max(1,y.height>>te);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,te,me,ze,Je,y.depth,0,ue,ge,null):t.texImage2D(he,te,me,ze,Je,0,ue,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,he,_e.__webglTexture,0,Ae(y)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,he,_e.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(E,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let Y=y.depthTexture,he=Y&&Y.isDepthTexture?Y.type:null,te=v(y.stencilBuffer,he),ue=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=Ae(y);fe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,te,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,te,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,te,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,E)}else{let Y=y.textures;for(let he=0;he<Y.length;he++){let te=Y[he],ue=r.convert(te.format,te.colorSpace),ge=r.convert(te.type),me=w(te.internalFormat,ue,ge,te.colorSpace),qe=Ae(y);V&&fe(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,me,y.width,y.height):fe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,me,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,me,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);let he=Y.__webglTexture,te=Ae(y);if(y.depthTexture.format===Ba)fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(y.depthTexture.format===ro)fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function gt(E){let y=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){let he=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",he)};Y.addEventListener("dispose",he),y.__depthDisposeCallback=he}y.__boundDepthTexture=Y}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Y=E.texture.mipmaps;Y&&Y.length>0?Be(y.__webglFramebuffer[0],E):Be(y.__webglFramebuffer,E)}else if(V){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=i.createRenderbuffer(),Re(y.__webglDepthbuffer[Y],E,!1);else{let he=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=y.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,te)}}else{let Y=E.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Re(y.__webglDepthbuffer,E,!1);else{let he=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(E,y,V){let Y=n.get(E);y!==void 0&&Pe(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&gt(E)}function C(E){let y=E.texture,V=n.get(E),Y=n.get(y);E.addEventListener("dispose",F);let he=E.textures,te=E.isWebGLCubeRenderTarget===!0,ue=he.length>1;if(ue||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=y.version,a.memory.textures++),te){V.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[ge]=[];for(let me=0;me<y.mipmaps.length;me++)V.__webglFramebuffer[ge][me]=i.createFramebuffer()}else V.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let ge=0;ge<y.mipmaps.length;ge++)V.__webglFramebuffer[ge]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ue)for(let ge=0,me=he.length;ge<me;ge++){let qe=n.get(he[ge]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&fe(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ge=0;ge<he.length;ge++){let me=he[ge];V.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ge]);let qe=r.convert(me.format,me.colorSpace),_e=r.convert(me.type),ze=w(me.internalFormat,qe,_e,me.colorSpace,E.isXRRenderTarget===!0),Je=Ae(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,ze,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,V.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ot(i.TEXTURE_CUBE_MAP,y);for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)Pe(V.__webglFramebuffer[ge][me],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,me);else Pe(V.__webglFramebuffer[ge],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);_(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let ge=0,me=he.length;ge<me;ge++){let qe=he[ge],_e=n.get(qe),ze=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ze=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ze,_e.__webglTexture),ot(ze,qe),Pe(V.__webglFramebuffer,E,qe,i.COLOR_ATTACHMENT0+ge,ze,0),_(qe)&&p(ze)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ge=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Y.__webglTexture),ot(ge,y),y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)Pe(V.__webglFramebuffer[me],E,y,i.COLOR_ATTACHMENT0,ge,me);else Pe(V.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,ge,0);_(y)&&p(ge),t.unbindTexture()}E.depthBuffer&&gt(E)}function K(E){let y=E.textures;for(let V=0,Y=y.length;V<Y;V++){let he=y[V];if(_(he)){let te=A(E),ue=n.get(he).__webglTexture;t.bindTexture(te,ue),p(te),t.unbindTexture()}}}let se=[],ee=[];function oe(E){if(E.samples>0){if(fe(E)===!1){let y=E.textures,V=E.width,Y=E.height,he=i.COLOR_BUFFER_BIT,te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(E),ge=y.length>1;if(ge)for(let qe=0;qe<y.length;qe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let me=E.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let qe=0;qe<y.length;qe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[qe]);let _e=n.get(y[qe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,he,i.NEAREST),c===!0&&(se.length=0,ee.length=0,se.push(i.COLOR_ATTACHMENT0+qe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(se.push(te),ee.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let qe=0;qe<y.length;qe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[qe]);let _e=n.get(y[qe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ae(E){return Math.min(s.maxSamples,E.samples)}function fe(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Me(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function pt(E,y){let V=E.colorSpace,Y=E.format,he=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Zr&&V!==Ws&&(Ut.getTransfer(V)===zt?(Y!==zn||he!==ns)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function $e(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=$,this.setTexture2DArray=q,this.setTexture3D=de,this.setTextureCube=Q,this.rebindTextures=dt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=fe}function nT(i,e){function t(n,s=Ws){let r,a=Ut.getTransfer(s);if(n===ns)return i.UNSIGNED_BYTE;if(n===xh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return i.BYTE;if(n===yf)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===gh)return i.INT;if(n===Sr)return i.UNSIGNED_INT;if(n===gs)return i.FLOAT;if(n===no)return i.HALF_FLOAT;if(n===Sf)return i.ALPHA;if(n===wf)return i.RGB;if(n===zn)return i.RGBA;if(n===Ba)return i.DEPTH_COMPONENT;if(n===ro)return i.DEPTH_STENCIL;if(n===Mf)return i.RED;if(n===vh)return i.RED_INTEGER;if(n===Ef)return i.RG;if(n===bh)return i.RG_INTEGER;if(n===Sh)return i.RGBA_INTEGER;if(n===Al||n===Cl||n===Rl||n===Pl)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wh||n===Mh||n===Eh||n===Th)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ah||n===Ch||n===Rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ah||n===Ch)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ph||n===Ih||n===Dh||n===Lh||n===Fh||n===Uh||n===Nh||n===Oh||n===kh||n===Bh||n===zh||n===Hh||n===Vh||n===Gh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ph)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ih)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wh||n===qh||n===Xh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wh)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yh||n===jh||n===$h||n===Jh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$h)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===so?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rT=`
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

}`,Yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:sT,fragmentShader:rT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oi(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jf=class extends zs{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",_=new Yf,p={},A=t.getContextAttributes(),w=null,v=null,I=[],P=[],F=new De,O=null,M=new Ti;M.viewport=new Bt;let S=new Ti;S.viewport=new Bt;let L=[M,S],z=new nh,H=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let le=I[W];return le===void 0&&(le=new Wa,I[W]=le),le.getTargetRaySpace()},this.getControllerGrip=function(W){let le=I[W];return le===void 0&&(le=new Wa,I[W]=le),le.getGripSpace()},this.getHand=function(W){let le=I[W];return le===void 0&&(le=new Wa,I[W]=le),le.getHandSpace()};function $(W){let le=P.indexOf(W.inputSource);if(le===-1)return;let Pe=I[le];Pe!==void 0&&(Pe.update(W.inputSource,W.frame,l||a),Pe.dispatchEvent({type:W.type,data:W.inputSource}))}function q(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",de);for(let W=0;W<I.length;W++){let le=P[W];le!==null&&(P[W]=null,I[W].disconnect(le))}H=null,J=null,_.reset();for(let W in p)delete p[W];e.setRenderTarget(w),d=null,f=null,u=null,s=null,v=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",q),s.addEventListener("inputsourceschange",de),A.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(F),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Re=null,Be=null;A.depth&&(Be=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=A.stencil?ro:Ba,Re=A.stencil?so:Sr);let gt={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(gt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ms(f.textureWidth,f.textureHeight,{format:zn,type:ns,depthTexture:new cl(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Pe={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ms(d.framebufferWidth,d.framebufferHeight,{format:zn,type:ns,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function de(W){for(let le=0;le<W.removed.length;le++){let Pe=W.removed[le],Re=P.indexOf(Pe);Re>=0&&(P[Re]=null,I[Re].disconnect(Pe))}for(let le=0;le<W.added.length;le++){let Pe=W.added[le],Re=P.indexOf(Pe);if(Re===-1){for(let gt=0;gt<I.length;gt++)if(gt>=P.length){P.push(Pe),Re=gt;break}else if(P[gt]===null){P[gt]=Pe,Re=gt;break}if(Re===-1)break}let Be=I[Re];Be&&Be.connect(Pe)}}let Q=new N,we=new N;function Ce(W,le,Pe){Q.setFromMatrixPosition(le.matrixWorld),we.setFromMatrixPosition(Pe.matrixWorld);let Re=Q.distanceTo(we),Be=le.projectionMatrix.elements,gt=Pe.projectionMatrix.elements,dt=Be[14]/(Be[10]-1),C=Be[14]/(Be[10]+1),K=(Be[9]+1)/Be[5],se=(Be[9]-1)/Be[5],ee=(Be[8]-1)/Be[0],oe=(gt[8]+1)/gt[0],Ae=dt*ee,fe=dt*oe,Me=Re/(-ee+oe),pt=Me*-ee;if(le.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(pt),W.translateZ(Me),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Be[10]===-1)W.projectionMatrix.copy(le.projectionMatrix),W.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let $e=dt+Me,E=C+Me,y=Ae-pt,V=fe+(Re-pt),Y=K*C/E*$e,he=se*C/E*$e;W.projectionMatrix.makePerspective(y,V,Y,he,$e,E),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Ne(W,le){le===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(le.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let le=W.near,Pe=W.far;_.texture!==null&&(_.depthNear>0&&(le=_.depthNear),_.depthFar>0&&(Pe=_.depthFar)),z.near=S.near=M.near=le,z.far=S.far=M.far=Pe,(H!==z.near||J!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,J=z.far),z.layers.mask=W.layers.mask|6,M.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;let Re=W.parent,Be=z.cameras;Ne(z,Re);for(let gt=0;gt<Be.length;gt++)Ne(Be[gt],Re);Be.length===2?Ce(z,M,S):z.projectionMatrix.copy(M.projectionMatrix),ot(W,z,Re)};function ot(W,le,Pe){Pe===null?W.matrix.copy(le.matrixWorld):(W.matrix.copy(Pe.matrixWorld),W.matrix.invert(),W.matrix.multiply(le.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(le.projectionMatrix),W.projectionMatrixInverse.copy(le.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Qo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(W){return p[W]};let xt=null;function ke(W,le){if(h=le.getViewerPose(l||a),g=le,h!==null){let Pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Re=!1;Pe.length!==z.cameras.length&&(z.cameras.length=0,Re=!0);for(let C=0;C<Pe.length;C++){let K=Pe[C],se=null;if(d!==null)se=d.getViewport(K);else{let oe=u.getViewSubImage(f,K);se=oe.viewport,C===0&&(e.setRenderTargetTextures(v,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(v))}let ee=L[C];ee===void 0&&(ee=new Ti,ee.layers.enable(C),ee.viewport=new Bt,L[C]=ee),ee.matrix.fromArray(K.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(K.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(se.x,se.y,se.width,se.height),C===0&&(z.matrix.copy(ee.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Re===!0&&z.cameras.push(ee)}let Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let C=u.getDepthInformation(Pe[0]);C&&C.isValid&&C.texture&&_.init(C,s.renderState)}if(Be&&Be.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<Pe.length;C++){let K=Pe[C].camera;if(K){let se=p[K];se||(se=new hl,p[K]=se);let ee=u.getCameraImage(K);se.sourceTexture=ee}}}}for(let Pe=0;Pe<I.length;Pe++){let Re=P[Pe],Be=I[Pe];Re!==null&&Be!==void 0&&Be.update(Re,le,l||a)}xt&&xt(W,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}let Ve=new og;Ve.setAnimationLoop(ke),this.setAnimationLoop=function(W){xt=W},this.dispose=function(){}}},sa=new Mn,aT=new Kt;function oT(i,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,Pf(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,A,w,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(_,p):p.isMeshToonMaterial?(r(_,p),u(_,p)):p.isMeshPhongMaterial?(r(_,p),h(_,p)):p.isMeshStandardMaterial?(r(_,p),f(_,p),p.isMeshPhysicalMaterial&&d(_,p,v)):p.isMeshMatcapMaterial?(r(_,p),g(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),x(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?c(_,p,A,w):p.isSpriteMaterial?l(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===rn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===rn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let A=e.get(p),w=A.envMap,v=A.envMapRotation;w&&(_.envMap.value=w,sa.copy(v),sa.x*=-1,sa.y*=-1,sa.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(sa.y*=-1,sa.z*=-1),_.envMapRotation.value.setFromMatrix4(aT.makeRotationFromEuler(sa)),_.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function c(_,p,A,w){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*A,_.scale.value=w*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function l(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function u(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function d(_,p,A){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=A.texture,_.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function x(_,p){let A=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(A.matrixWorld),_.nearDistance.value=A.shadow.camera.near,_.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lT(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,w){let v=w.program;n.uniformBlockBinding(A,v)}function l(A,w){let v=s[A.id];v===void 0&&(g(A),v=h(A),s[A.id]=v,A.addEventListener("dispose",_));let I=w.program;n.updateUBOMapping(A,I);let P=e.render.frame;r[A.id]!==P&&(f(A),r[A.id]=P)}function h(A){let w=u();A.__bindingPointIndex=w;let v=i.createBuffer(),I=A.__size,P=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let w=s[A.id],v=A.uniforms,I=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let P=0,F=v.length;P<F;P++){let O=Array.isArray(v[P])?v[P]:[v[P]];for(let M=0,S=O.length;M<S;M++){let L=O[M];if(d(L,P,M,I)===!0){let z=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],J=0;for(let $=0;$<H.length;$++){let q=H[$],de=x(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,z+J,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,J),J+=de.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,w,v,I){let P=A.value,F=w+"_"+v;if(I[F]===void 0)return typeof P=="number"||typeof P=="boolean"?I[F]=P:I[F]=P.clone(),!0;{let O=I[F];if(typeof P=="number"||typeof P=="boolean"){if(O!==P)return I[F]=P,!0}else if(O.equals(P)===!1)return O.copy(P),!0}return!1}function g(A){let w=A.uniforms,v=0,I=16;for(let F=0,O=w.length;F<O;F++){let M=Array.isArray(w[F])?w[F]:[w[F]];for(let S=0,L=M.length;S<L;S++){let z=M[S],H=Array.isArray(z.value)?z.value:[z.value];for(let J=0,$=H.length;J<$;J++){let q=H[J],de=x(q),Q=v%I,we=Q%de.boundary,Ce=Q+we;v+=we,Ce!==0&&I-Ce<de.storage&&(v+=I-Ce),z.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=de.storage}}}let P=v%I;return P>0&&(v+=I-P),A.__size=v,A.__cache={},this}function x(A){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function _(A){let w=A.target;w.removeEventListener("dispose",_);let v=a.indexOf(w.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var tu=class{constructor(e={}){let{canvas:t=R0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),_=null,p=null,A=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,I=!1;this._outputColorSpace=Ni;let P=0,F=0,O=null,M=-1,S=null,L=new Bt,z=new Bt,H=null,J=new At(0),$=0,q=t.width,de=t.height,Q=1,we=null,Ce=null,Ne=new Bt(0,0,q,de),ot=new Bt(0,0,q,de),xt=!1,ke=new qa,Ve=!1,W=!1,le=new Kt,Pe=new N,Re=new Bt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function dt(){return O===null?Q:1}let C=n;function K(b,k){return t.getContext(b,k)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sh}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",xe,!1),C===null){let k="webgl2";if(C=K(k,b),C===null)throw K(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let se,ee,oe,Ae,fe,Me,pt,$e,E,y,V,Y,he,te,ue,ge,me,qe,_e,ze,Je,Xe,Ie,lt;function U(){se=new TM(C),se.init(),Xe=new nT(C,se),ee=new yM(C,se,e,Xe),oe=new tT(C,se),ee.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),Ae=new RM(C),fe=new VE,Me=new iT(C,se,oe,fe,ee,Xe,Ae),pt=new bM(v),$e=new EM(v),E=new U1(C),Ie=new gM(C,E),y=new AM(C,E,Ae,Ie),V=new IM(C,y,E,Ae),_e=new PM(C,ee,Me),ge=new vM(fe),Y=new HE(v,pt,$e,se,ee,Ie,ge),he=new oT(v,fe),te=new WE,ue=new JE(se),qe=new _M(v,pt,$e,oe,V,d,c),me=new QE(v,V,ee),lt=new lT(C,Ae,ee,oe),ze=new xM(C,se,Ae),Je=new CM(C,se,Ae),Ae.programs=Y.programs,v.capabilities=ee,v.extensions=se,v.properties=fe,v.renderLists=te,v.shadowMap=me,v.state=oe,v.info=Ae}U();let be=new jf(v,C);this.xr=be,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(b){b!==void 0&&(Q=b,this.setSize(q,de,!1))},this.getSize=function(b){return b.set(q,de)},this.setSize=function(b,k,X=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,de=k,t.width=Math.floor(b*Q),t.height=Math.floor(k*Q),X===!0&&(t.style.width=b+"px",t.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(q*Q,de*Q).floor()},this.setDrawingBufferSize=function(b,k,X){q=b,de=k,Q=X,t.width=Math.floor(b*X),t.height=Math.floor(k*X),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Ne)},this.setViewport=function(b,k,X,j){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,k,X,j),oe.viewport(L.copy(Ne).multiplyScalar(Q).round())},this.getScissor=function(b){return b.copy(ot)},this.setScissor=function(b,k,X,j){b.isVector4?ot.set(b.x,b.y,b.z,b.w):ot.set(b,k,X,j),oe.scissor(z.copy(ot).multiplyScalar(Q).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(b){oe.setScissorTest(xt=b)},this.setOpaqueSort=function(b){we=b},this.setTransparentSort=function(b){Ce=b},this.getClearColor=function(b){return b.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,X=!0){let j=0;if(b){let B=!1;if(O!==null){let ye=O.texture.format;B=ye===Sh||ye===bh||ye===vh}if(B){let ye=O.texture.type,Fe=ye===ns||ye===Sr||ye===io||ye===so||ye===xh||ye===yh,We=qe.getClearColor(),Oe=qe.getClearAlpha(),nt=We.r,it=We.g,tt=We.b;Fe?(g[0]=nt,g[1]=it,g[2]=tt,g[3]=Oe,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=nt,x[1]=it,x[2]=tt,x[3]=Oe,C.clearBufferiv(C.COLOR,0,x))}else j|=C.COLOR_BUFFER_BIT}k&&(j|=C.DEPTH_BUFFER_BIT),X&&(j|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),qe.dispose(),te.dispose(),ue.dispose(),fe.dispose(),pt.dispose(),$e.dispose(),V.dispose(),Ie.dispose(),lt.dispose(),Y.dispose(),be.dispose(),be.removeEventListener("sessionstart",on),be.removeEventListener("sessionend",wa),Ht.stop()};function ve(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let b=Ae.autoReset,k=me.enabled,X=me.autoUpdate,j=me.needsUpdate,B=me.type;U(),Ae.autoReset=b,me.enabled=k,me.autoUpdate=X,me.needsUpdate=j,me.type=B}function xe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ce(b){let k=b.target;k.removeEventListener("dispose",ce),Ye(k)}function Ye(b){Qe(b),fe.remove(b)}function Qe(b){let k=fe.get(b).programs;k!==void 0&&(k.forEach(function(X){Y.releaseProgram(X)}),b.isShaderMaterial&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,X,j,B,ye){k===null&&(k=Be);let Fe=B.isMesh&&B.matrixWorld.determinant()<0,We=nr(b,k,X,j,B);oe.setMaterial(j,Fe);let Oe=X.index,nt=1;if(j.wireframe===!0){if(Oe=y.getWireframeAttribute(X),Oe===void 0)return;nt=2}let it=X.drawRange,tt=X.attributes.position,_t=it.start*nt,It=(it.start+it.count)*nt;ye!==null&&(_t=Math.max(_t,ye.start*nt),It=Math.min(It,(ye.start+ye.count)*nt)),Oe!==null?(_t=Math.max(_t,0),It=Math.min(It,Oe.count)):tt!=null&&(_t=Math.max(_t,0),It=Math.min(It,tt.count));let Dt=It-_t;if(Dt<0||Dt===1/0)return;Ie.setup(B,j,We,X,Oe);let Lt,Et=ze;if(Oe!==null&&(Lt=E.get(Oe),Et=Je,Et.setIndex(Lt)),B.isMesh)j.wireframe===!0?(oe.setLineWidth(j.wireframeLinewidth*dt()),Et.setMode(C.LINES)):Et.setMode(C.TRIANGLES);else if(B.isLine){let Ze=j.linewidth;Ze===void 0&&(Ze=1),oe.setLineWidth(Ze*dt()),B.isLineSegments?Et.setMode(C.LINES):B.isLineLoop?Et.setMode(C.LINE_LOOP):Et.setMode(C.LINE_STRIP)}else B.isPoints?Et.setMode(C.POINTS):B.isSprite&&Et.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)za("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Et.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ze=B._multiDrawStarts,qt=B._multiDrawCounts,vt=B._multiDrawCount,Nt=Oe?E.get(Oe).bytesPerElement:1,yn=fe.get(j).currentProgram.getUniforms();for(let ti=0;ti<vt;ti++)yn.setValue(C,"_gl_DrawID",ti),Et.render(Ze[ti]/Nt,qt[ti])}else if(B.isInstancedMesh)Et.renderInstances(_t,Dt,B.count);else if(X.isInstancedBufferGeometry){let Ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,qt=Math.min(X.instanceCount,Ze);Et.renderInstances(_t,Dt,qt)}else Et.render(_t,Dt)};function Rt(b,k,X){b.transparent===!0&&b.side===fn&&b.forceSinglePass===!1?(b.side=rn,b.needsUpdate=!0,ai(b,k,X),b.side=Bs,b.needsUpdate=!0,ai(b,k,X),b.side=fn):ai(b,k,X)}this.compile=function(b,k,X=null){X===null&&(X=b),p=ue.get(X),p.init(k),w.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),b!==X&&b.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let j=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ye=B.material;if(ye)if(Array.isArray(ye))for(let Fe=0;Fe<ye.length;Fe++){let We=ye[Fe];Rt(We,X,B),j.add(We)}else Rt(ye,X,B),j.add(ye)}),p=w.pop(),j},this.compileAsync=function(b,k,X=null){let j=this.compile(b,k,X);return new Promise(B=>{function ye(){if(j.forEach(function(Fe){fe.get(Fe).currentProgram.isReady()&&j.delete(Fe)}),j.size===0){B(b);return}setTimeout(ye,10)}se.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let mt=null;function en(b){mt&&mt(b)}function on(){Ht.stop()}function wa(){Ht.start()}let Ht=new og;Ht.setAnimationLoop(en),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(b){mt=b,be.setAnimationLoop(b),b===null?Ht.stop():Ht.start()},be.addEventListener("sessionstart",on),be.addEventListener("sessionend",wa),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(k),k=be.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,k,O),p=ue.get(b,w.length),p.init(k),w.push(p),le.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ke.setFromProjectionMatrix(le,is,k.reversedDepth),W=this.localClippingEnabled,Ve=ge.init(this.clippingPlanes,W),_=te.get(b,A.length),_.init(),A.push(_),be.enabled===!0&&be.isPresenting===!0){let ye=v.xr.getDepthSensingMesh();ye!==null&&gn(ye,k,-1/0,v.sortObjects)}gn(b,k,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(we,Ce),gt=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,gt&&qe.addToRenderList(_,b),this.info.render.frame++,Ve===!0&&ge.beginShadows();let X=p.state.shadowsArray;me.render(X,b,k),Ve===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=_.opaque,B=_.transmissive;if(p.setupLights(),k.isArrayCamera){let ye=k.cameras;if(B.length>0)for(let Fe=0,We=ye.length;Fe<We;Fe++){let Oe=ye[Fe];us(j,B,b,Oe)}gt&&qe.render(b);for(let Fe=0,We=ye.length;Fe<We;Fe++){let Oe=ye[Fe];Ln(_,b,Oe,Oe.viewport)}}else B.length>0&&us(j,B,b,k),gt&&qe.render(b),Ln(_,b,k);O!==null&&F===0&&(Me.updateMultisampleRenderTarget(O),Me.updateRenderTargetMipmap(O)),b.isScene===!0&&b.onAfterRender(v,b,k),Ie.resetDefaultState(),M=-1,S=null,w.pop(),w.length>0?(p=w[w.length-1],Ve===!0&&ge.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?_=A[A.length-1]:_=null};function gn(b,k,X,j){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ke.intersectsSprite(b)){j&&Re.setFromMatrixPosition(b.matrixWorld).applyMatrix4(le);let Fe=V.update(b),We=b.material;We.visible&&_.push(b,Fe,We,X,Re.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ke.intersectsObject(b))){let Fe=V.update(b),We=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Re.copy(b.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Re.copy(Fe.boundingSphere.center)),Re.applyMatrix4(b.matrixWorld).applyMatrix4(le)),Array.isArray(We)){let Oe=Fe.groups;for(let nt=0,it=Oe.length;nt<it;nt++){let tt=Oe[nt],_t=We[tt.materialIndex];_t&&_t.visible&&_.push(b,Fe,_t,X,Re.z,tt)}}else We.visible&&_.push(b,Fe,We,X,Re.z,null)}}let ye=b.children;for(let Fe=0,We=ye.length;Fe<We;Fe++)gn(ye[Fe],k,X,j)}function Ln(b,k,X,j){let B=b.opaque,ye=b.transmissive,Fe=b.transparent;p.setupLightsView(X),Ve===!0&&ge.setGlobalState(v.clippingPlanes,X),j&&oe.viewport(L.copy(j)),B.length>0&&hi(B,k,X),ye.length>0&&hi(ye,k,X),Fe.length>0&&hi(Fe,k,X),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function us(b,k,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new ms(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?no:ns,minFilter:br,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));let ye=p.state.transmissionRenderTarget[j.id],Fe=j.viewport||L;ye.setSize(Fe.z*v.transmissionResolutionScale,Fe.w*v.transmissionResolutionScale);let We=v.getRenderTarget(),Oe=v.getActiveCubeFace(),nt=v.getActiveMipmapLevel();v.setRenderTarget(ye),v.getClearColor(J),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),gt&&qe.render(X);let it=v.toneMapping;v.toneMapping=Gs;let tt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Ve===!0&&ge.setGlobalState(v.clippingPlanes,j),hi(b,X,j),Me.updateMultisampleRenderTarget(ye),Me.updateRenderTargetMipmap(ye),se.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let It=0,Dt=k.length;It<Dt;It++){let Lt=k[It],Et=Lt.object,Ze=Lt.geometry,qt=Lt.material,vt=Lt.group;if(qt.side===fn&&Et.layers.test(j.layers)){let Nt=qt.side;qt.side=rn,qt.needsUpdate=!0,ln(Et,X,j,Ze,qt,vt),qt.side=Nt,qt.needsUpdate=!0,_t=!0}}_t===!0&&(Me.updateMultisampleRenderTarget(ye),Me.updateRenderTargetMipmap(ye))}v.setRenderTarget(We,Oe,nt),v.setClearColor(J,$),tt!==void 0&&(j.viewport=tt),v.toneMapping=it}function hi(b,k,X){let j=k.isScene===!0?k.overrideMaterial:null;for(let B=0,ye=b.length;B<ye;B++){let Fe=b[B],We=Fe.object,Oe=Fe.geometry,nt=Fe.group,it=Fe.material;it.allowOverride===!0&&j!==null&&(it=j),We.layers.test(X.layers)&&ln(We,k,X,Oe,it,nt)}}function ln(b,k,X,j,B,ye){b.onBeforeRender(v,k,X,j,B,ye),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(v,k,X,j,b,ye),B.transparent===!0&&B.side===fn&&B.forceSinglePass===!1?(B.side=rn,B.needsUpdate=!0,v.renderBufferDirect(X,k,j,B,b,ye),B.side=Bs,B.needsUpdate=!0,v.renderBufferDirect(X,k,j,B,b,ye),B.side=fn):v.renderBufferDirect(X,k,j,B,b,ye),b.onAfterRender(v,k,X,j,B,ye)}function ai(b,k,X){k.isScene!==!0&&(k=Be);let j=fe.get(b),B=p.state.lights,ye=p.state.shadowsArray,Fe=B.state.version,We=Y.getParameters(b,B.state,ye,k,X),Oe=Y.getProgramCacheKey(We),nt=j.programs;j.environment=b.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(b.isMeshStandardMaterial?$e:pt).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,nt===void 0&&(b.addEventListener("dispose",ce),nt=new Map,j.programs=nt);let it=nt.get(Oe);if(it!==void 0){if(j.currentProgram===it&&j.lightsStateVersion===Fe)return Fi(b,We),it}else We.uniforms=Y.getUniforms(b),b.onBeforeCompile(We,v),it=Y.acquireProgram(We,Oe),nt.set(Oe,it),j.uniforms=We.uniforms;let tt=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(tt.clippingPlanes=ge.uniform),Fi(b,We),j.needsLights=xn(b),j.lightsStateVersion=Fe,j.needsLights&&(tt.ambientLightColor.value=B.state.ambient,tt.lightProbe.value=B.state.probe,tt.directionalLights.value=B.state.directional,tt.directionalLightShadows.value=B.state.directionalShadow,tt.spotLights.value=B.state.spot,tt.spotLightShadows.value=B.state.spotShadow,tt.rectAreaLights.value=B.state.rectArea,tt.ltc_1.value=B.state.rectAreaLTC1,tt.ltc_2.value=B.state.rectAreaLTC2,tt.pointLights.value=B.state.point,tt.pointLightShadows.value=B.state.pointShadow,tt.hemisphereLights.value=B.state.hemi,tt.directionalShadowMap.value=B.state.directionalShadowMap,tt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,tt.spotShadowMap.value=B.state.spotShadowMap,tt.spotLightMatrix.value=B.state.spotLightMatrix,tt.spotLightMap.value=B.state.spotLightMap,tt.pointShadowMap.value=B.state.pointShadowMap,tt.pointShadowMatrix.value=B.state.pointShadowMatrix),j.currentProgram=it,j.uniformsList=null,it}function Fn(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=co.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Fi(b,k){let X=fe.get(b);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function nr(b,k,X,j,B){k.isScene!==!0&&(k=Be),Me.resetTextureUnits();let ye=k.fog,Fe=j.isMeshStandardMaterial?k.environment:null,We=O===null?v.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Zr,Oe=(j.isMeshStandardMaterial?$e:pt).get(j.envMap||Fe),nt=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,it=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),tt=!!X.morphAttributes.position,_t=!!X.morphAttributes.normal,It=!!X.morphAttributes.color,Dt=Gs;j.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Dt=v.toneMapping);let Lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Et=Lt!==void 0?Lt.length:0,Ze=fe.get(j),qt=p.state.lights;if(Ve===!0&&(W===!0||b!==S)){let ii=b===S&&j.id===M;ge.setState(j,b,ii)}let vt=!1;j.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==qt.state.version||Ze.outputColorSpace!==We||B.isBatchedMesh&&Ze.batching===!1||!B.isBatchedMesh&&Ze.batching===!0||B.isBatchedMesh&&Ze.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ze.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ze.instancing===!1||!B.isInstancedMesh&&Ze.instancing===!0||B.isSkinnedMesh&&Ze.skinning===!1||!B.isSkinnedMesh&&Ze.skinning===!0||B.isInstancedMesh&&Ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ze.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ze.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ze.instancingMorph===!1&&B.morphTexture!==null||Ze.envMap!==Oe||j.fog===!0&&Ze.fog!==ye||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ge.numPlanes||Ze.numIntersection!==ge.numIntersection)||Ze.vertexAlphas!==nt||Ze.vertexTangents!==it||Ze.morphTargets!==tt||Ze.morphNormals!==_t||Ze.morphColors!==It||Ze.toneMapping!==Dt||Ze.morphTargetsCount!==Et)&&(vt=!0):(vt=!0,Ze.__version=j.version);let Nt=Ze.currentProgram;vt===!0&&(Nt=ai(j,k,B));let yn=!1,ti=!1,Bi=!1,Ft=Nt.getUniforms(),_i=Ze.uniforms;if(oe.useProgram(Nt.program)&&(yn=!0,ti=!0,Bi=!0),j.id!==M&&(M=j.id,ti=!0),yn||S!==b){oe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ft.setValue(C,"projectionMatrix",b.projectionMatrix),Ft.setValue(C,"viewMatrix",b.matrixWorldInverse);let oi=Ft.map.cameraPosition;oi!==void 0&&oi.setValue(C,Pe.setFromMatrixPosition(b.matrixWorld)),ee.logarithmicDepthBuffer&&Ft.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ft.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,ti=!0,Bi=!0)}if(B.isSkinnedMesh){Ft.setOptional(C,B,"bindMatrix"),Ft.setOptional(C,B,"bindMatrixInverse");let ii=B.skeleton;ii&&(ii.boneTexture===null&&ii.computeBoneTexture(),Ft.setValue(C,"boneTexture",ii.boneTexture,Me))}B.isBatchedMesh&&(Ft.setOptional(C,B,"batchingTexture"),Ft.setValue(C,"batchingTexture",B._matricesTexture,Me),Ft.setOptional(C,B,"batchingIdTexture"),Ft.setValue(C,"batchingIdTexture",B._indirectTexture,Me),Ft.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&Ft.setValue(C,"batchingColorTexture",B._colorsTexture,Me));let Ui=X.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&_e.update(B,X,Nt),(ti||Ze.receiveShadow!==B.receiveShadow)&&(Ze.receiveShadow=B.receiveShadow,Ft.setValue(C,"receiveShadow",B.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(_i.envMap.value=Oe,_i.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(_i.envMapIntensity.value=k.environmentIntensity),ti&&(Ft.setValue(C,"toneMappingExposure",v.toneMappingExposure),Ze.needsLights&&ko(_i,Bi),ye&&j.fog===!0&&he.refreshFogUniforms(_i,ye),he.refreshMaterialUniforms(_i,j,Q,de,p.state.transmissionRenderTarget[b.id]),co.upload(C,Fn(Ze),_i,Me)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(co.upload(C,Fn(Ze),_i,Me),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ft.setValue(C,"center",B.center),Ft.setValue(C,"modelViewMatrix",B.modelViewMatrix),Ft.setValue(C,"normalMatrix",B.normalMatrix),Ft.setValue(C,"modelMatrix",B.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ii=j.uniformsGroups;for(let oi=0,tn=ii.length;oi<tn;oi++){let Mi=ii[oi];lt.update(Mi,Nt),lt.bind(Mi,Nt)}}return Nt}function ko(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function xn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,k,X){let j=fe.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),fe.get(b.texture).__webglTexture=k,fe.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:X,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let X=fe.get(b);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};let ds=C.createFramebuffer();this.setRenderTarget=function(b,k=0,X=0){O=b,P=k,F=X;let j=!0,B=null,ye=!1,Fe=!1;if(b){let Oe=fe.get(b);if(Oe.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(C.FRAMEBUFFER,null),j=!1;else if(Oe.__webglFramebuffer===void 0)Me.setupRenderTarget(b);else if(Oe.__hasExternalTextures)Me.rebindTextures(b,fe.get(b.texture).__webglTexture,fe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let tt=b.depthTexture;if(Oe.__boundDepthTexture!==tt){if(tt!==null&&fe.has(tt)&&(b.width!==tt.image.width||b.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(b)}}let nt=b.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Fe=!0);let it=fe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(it[k])?B=it[k][X]:B=it[k],ye=!0):b.samples>0&&Me.useMultisampledRTT(b)===!1?B=fe.get(b).__webglMultisampledFramebuffer:Array.isArray(it)?B=it[X]:B=it,L.copy(b.viewport),z.copy(b.scissor),H=b.scissorTest}else L.copy(Ne).multiplyScalar(Q).floor(),z.copy(ot).multiplyScalar(Q).floor(),H=xt;if(X!==0&&(B=ds),oe.bindFramebuffer(C.FRAMEBUFFER,B)&&j&&oe.drawBuffers(b,B),oe.viewport(L),oe.scissor(z),oe.setScissorTest(H),ye){let Oe=fe.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,Oe.__webglTexture,X)}else if(Fe){let Oe=k;for(let nt=0;nt<b.textures.length;nt++){let it=fe.get(b.textures[nt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+nt,it.__webglTexture,X,Oe)}}else if(b!==null&&X!==0){let Oe=fe.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Oe.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(b,k,X,j,B,ye,Fe,We=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Oe=Oe[Fe]),Oe){oe.bindFramebuffer(C.FRAMEBUFFER,Oe);try{let nt=b.textures[We],it=nt.format,tt=nt.type;if(!ee.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-j&&X>=0&&X<=b.height-B&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+We),C.readPixels(k,X,j,B,Xe.convert(it),Xe.convert(tt),ye))}finally{let nt=O!==null?fe.get(O).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(b,k,X,j,B,ye,Fe,We=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Oe=Oe[Fe]),Oe)if(k>=0&&k<=b.width-j&&X>=0&&X<=b.height-B){oe.bindFramebuffer(C.FRAMEBUFFER,Oe);let nt=b.textures[We],it=nt.format,tt=nt.type;if(!ee.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,_t),C.bufferData(C.PIXEL_PACK_BUFFER,ye.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+We),C.readPixels(k,X,j,B,Xe.convert(it),Xe.convert(tt),0);let It=O!==null?fe.get(O).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,It);let Dt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await P0(C,Dt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,_t),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ye),C.deleteBuffer(_t),C.deleteSync(Dt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,X=0){let j=Math.pow(2,-X),B=Math.floor(b.image.width*j),ye=Math.floor(b.image.height*j),Fe=k!==null?k.x:0,We=k!==null?k.y:0;Me.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,X,0,0,Fe,We,B,ye),oe.unbindTexture()};let Kn=C.createFramebuffer(),Is=C.createFramebuffer();this.copyTextureToTexture=function(b,k,X=null,j=null,B=0,ye=null){ye===null&&(B!==0?(za("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=B,B=0):ye=0);let Fe,We,Oe,nt,it,tt,_t,It,Dt,Lt=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(X!==null)Fe=X.max.x-X.min.x,We=X.max.y-X.min.y,Oe=X.isBox3?X.max.z-X.min.z:1,nt=X.min.x,it=X.min.y,tt=X.isBox3?X.min.z:0;else{let Ui=Math.pow(2,-B);Fe=Math.floor(Lt.width*Ui),We=Math.floor(Lt.height*Ui),b.isDataArrayTexture?Oe=Lt.depth:b.isData3DTexture?Oe=Math.floor(Lt.depth*Ui):Oe=1,nt=0,it=0,tt=0}j!==null?(_t=j.x,It=j.y,Dt=j.z):(_t=0,It=0,Dt=0);let Et=Xe.convert(k.format),Ze=Xe.convert(k.type),qt;k.isData3DTexture?(Me.setTexture3D(k,0),qt=C.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Me.setTexture2DArray(k,0),qt=C.TEXTURE_2D_ARRAY):(Me.setTexture2D(k,0),qt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,k.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,k.unpackAlignment);let vt=C.getParameter(C.UNPACK_ROW_LENGTH),Nt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),yn=C.getParameter(C.UNPACK_SKIP_PIXELS),ti=C.getParameter(C.UNPACK_SKIP_ROWS),Bi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Lt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Lt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,nt),C.pixelStorei(C.UNPACK_SKIP_ROWS,it),C.pixelStorei(C.UNPACK_SKIP_IMAGES,tt);let Ft=b.isDataArrayTexture||b.isData3DTexture,_i=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let Ui=fe.get(b),ii=fe.get(k),oi=fe.get(Ui.__renderTarget),tn=fe.get(ii.__renderTarget);oe.bindFramebuffer(C.READ_FRAMEBUFFER,oi.__webglFramebuffer),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let Mi=0;Mi<Oe;Mi++)Ft&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fe.get(b).__webglTexture,B,tt+Mi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fe.get(k).__webglTexture,ye,Dt+Mi)),C.blitFramebuffer(nt,it,Fe,We,_t,It,Fe,We,C.DEPTH_BUFFER_BIT,C.NEAREST);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||fe.has(b)){let Ui=fe.get(b),ii=fe.get(k);oe.bindFramebuffer(C.READ_FRAMEBUFFER,Kn),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Is);for(let oi=0;oi<Oe;oi++)Ft?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ui.__webglTexture,B,tt+oi):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ui.__webglTexture,B),_i?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ii.__webglTexture,ye,Dt+oi):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ii.__webglTexture,ye),B!==0?C.blitFramebuffer(nt,it,Fe,We,_t,It,Fe,We,C.COLOR_BUFFER_BIT,C.NEAREST):_i?C.copyTexSubImage3D(qt,ye,_t,It,Dt+oi,nt,it,Fe,We):C.copyTexSubImage2D(qt,ye,_t,It,nt,it,Fe,We);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else _i?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(qt,ye,_t,It,Dt,Fe,We,Oe,Et,Ze,Lt.data):k.isCompressedArrayTexture?C.compressedTexSubImage3D(qt,ye,_t,It,Dt,Fe,We,Oe,Et,Lt.data):C.texSubImage3D(qt,ye,_t,It,Dt,Fe,We,Oe,Et,Ze,Lt):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ye,_t,It,Fe,We,Et,Ze,Lt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ye,_t,It,Lt.width,Lt.height,Et,Lt.data):C.texSubImage2D(C.TEXTURE_2D,ye,_t,It,Fe,We,Et,Ze,Lt);C.pixelStorei(C.UNPACK_ROW_LENGTH,vt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Nt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,yn),C.pixelStorei(C.UNPACK_SKIP_ROWS,ti),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Bi),ye===0&&k.generateMipmaps&&C.generateMipmap(qt),oe.unbindTexture()},this.initRenderTarget=function(b){fe.get(b).__webglFramebuffer===void 0&&Me.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Me.setTextureCube(b,0):b.isData3DTexture?Me.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Me.setTexture2DArray(b,0):Me.setTexture2D(b,0),oe.unbindTexture()},this.resetState=function(){P=0,F=0,O=null,oe.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var di=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]};function fi(i,e=0,t=e){let n=new ll(i);return n.colorSpace=Ni,n.anisotropy=8,e&&(n.wrapS=n.wrapT=ka,n.repeat.set(e,t)),n}var fg=7,Hn=()=>(fg=fg*16807%2147483647)/2147483647;function pg(){let[i,e]=di(256,256);e.fillStyle="#76552c",e.fillRect(0,0,256,256);let t=(n,s)=>{for(let[r,a]of[[62,"#40281a"],[50,"#94642e"],[36,"#b39763"],[22,"#6a3a20"],[9,"#b39763"]])e.fillStyle=a,e.beginPath(),e.roundRect(n-r,s-r,r*2,r*2,r*.82),e.fill()};for(let[n,s]of[[64,64],[192,192],[64,320],[64,192],[192,64]])t(n,s);return i}function oa(i="#7a4a26",e="#4d2a12",t=0){let[n,s]=di(512,512);s.fillStyle=i,s.fillRect(0,0,512,512),s.strokeStyle=e;for(let r=0;r<150;r++){let a=Hn()*512,o=Hn()*14;s.globalAlpha=.05+Hn()*.2,s.lineWidth=.6+Hn()*2.4,s.beginPath(),s.moveTo(0,a),s.bezierCurveTo(170,a+o,340,a-o,512,a),s.stroke()}s.globalAlpha=.75,s.fillStyle="#1c0d05";for(let r=0;r<t;r++)s.fillRect(0,r*512/t,512,4);return n}function mg(){let[i,e]=di(512,512);e.fillStyle="#7c3f17",e.fillRect(0,0,512,512);let t=["#a9581f","#c6752b","#5d2c10","#8d4a1c","#d08a3e"];e.lineWidth=2;for(let n=0;n<9e3;n++){let s=Hn()*512,r=Hn()*512,a=Hn()*6.3;e.strokeStyle=t[n%5],e.globalAlpha=.55,e.beginPath(),e.moveTo(s,r),e.lineTo(s+Math.cos(a)*8,r+Math.sin(a)*8),e.stroke()}return i}function _g(){let[i,e]=di(512,512);[[256,"#3a1d0e"],[236,"#d9812a"],[196,"#f0d9a8"],[160,"#8e3b16"],[118,"#e3a63f"],[74,"#3a1d0e"],[36,"#d9812a"]].forEach(([t,n])=>{e.fillStyle=n,e.beginPath(),e.arc(256,256,t,0,7),e.fill()}),e.globalAlpha=.12;for(let t=0;t<5e3;t++)e.fillStyle=t%2?"#000":"#fff",e.fillRect(Hn()*512,Hn()*512,2,5);return i}function gg(i){let[e,t]=di(256,320),n=t.createLinearGradient(0,0,0,320),s=i<5||i>=20?["#050a1c","#16244a"]:i<7?["#33406e","#f0a26a"]:i<17?["#4b93d1","#c9e4f2"]:i<19?["#46558f","#f28a4a"]:["#141c40","#7a4a62"];if(n.addColorStop(0,s[0]),n.addColorStop(1,s[1]),t.fillStyle=n,t.fillRect(0,0,256,320),i<5||i>=19)for(let r=0;r<60;r++)t.fillStyle=`rgba(255,255,255,${.3+Hn()*.7})`,t.fillRect(Hn()*256,Hn()*210,1.6,1.6);t.fillStyle=i<6||i>=19?"#04070f":"#2f4a2c",t.beginPath(),t.moveTo(0,320);for(let r=0;r<=256;r+=8)t.lineTo(r,262+Math.sin(r/17)*9+Math.sin(r/7)*5);return t.lineTo(256,320),t.fill(),e}function xg(i,e){let[t,n]=di(380,500);n.fillStyle="#f0e4c4",n.fillRect(0,0,380,500),n.textAlign="center",n.fillStyle="#2c1a0f";let s=50;do n.font=`800 ${--s}px "Avenir Next Condensed", Arial, sans-serif`;while(s>20&&n.measureText(i.name.toUpperCase()).width>340);return n.fillText(i.name.toUpperCase(),190,70,340),nu.forEach((r,a)=>{n.fillStyle=r,n.fillRect(0,96+a*8,380,6)}),e&&!i.own?n.drawImage(e,i.at%6*360,Math.floor(i.at/6)*270,360,270,20,146,340,255):(n.fillStyle="#c8452b",n.fillRect(20,146,340,255)),n.fillStyle="#2c1a0f",n.font='700 32px "Avenir Next Condensed", Arial, sans-serif',n.fillText(i.manual?"GAME MANUAL":"CONTROLS",190,458),t}function yg(i,e){let[t,n]=di(256,256);n.textAlign="center",n.textBaseline="middle";for(let{n:s,label:r,turn:a}of i){let o=128-Math.sin(a)*104,c=128-Math.cos(a)*104;s===e&&(n.fillStyle="#ffb43c",n.beginPath(),n.arc(o,c,23,0,7),n.fill()),n.fillStyle=s===e?"#241006":"#f3e6c8",n.font=`800 ${r?25:34}px "Avenir Next", Arial, sans-serif`,n.fillText(r??s,o,c+1)}return t}function vg(){let[i,e]=di(360,480);e.fillStyle="#c8452b",e.fillRect(0,0,360,480),e.textAlign="center",e.fillStyle="#fff1cf",e.font='900 78px "Avenir Next Condensed", Arial, sans-serif',e.fillText("WHAT'S ON",180,92,325),e.fillStyle="#17120f",e.beginPath(),e.roundRect(50,140,260,200,34),e.fill(),e.fillStyle="#b9d9cf",e.beginPath(),e.roundRect(68,158,176,164,28),e.fill(),e.fillStyle="#ffb43c";for(let t of[190,235])e.beginPath(),e.arc(277,t,15,0,7),e.fill();return e.fillStyle="#17120f",e.font="800 70px Georgia, serif",e.fillText("4-9",156,264),e.fillStyle="#fff1cf",e.font='700 34px "Avenir Next Condensed", Arial, sans-serif',e.fillText("FILMS AND CHANNELS",180,415,325),i}function bg(i,e,t){let[n,s]=di(360,480),r=t?'900 74px "Avenir Next Condensed", Arial, sans-serif':"700 60px Georgia, serif";if(s.fillStyle=t?"#1f6f6a":"#e6dcc0",s.fillRect(0,0,360,480),s.textAlign="center",s.fillStyle=t?"#ffd891":"#221a14",s.font=r,s.fillText(i,180,78,330),t)["#c8452b","#e38b2c","#f0c04a"].forEach((a,o)=>{s.fillStyle=a,s.beginPath(),s.arc(180,320,130-o*34,0,7),s.fill()}),s.fillStyle="#17120f",s.fillRect(166,215,28,120),s.beginPath(),s.roundRect(100,325,160,80,12),s.fill(),s.fillStyle="#d6301a",s.beginPath(),s.arc(128,350,14,0,7),s.fill(),s.fillStyle="#ffd891",s.font='700 24px "Avenir Next Condensed", Arial, sans-serif',s.fillText(e,180,455,330);else{s.fillRect(20,100,320,3),s.font="700 36px Georgia, serif",s.fillText("WHO TAPS ON",180,148,320),s.fillText("A DEAD WIRE?",180,188,320),s.fillStyle="#8b8068",s.fillRect(20,210,205,130);for(let a=0;a<22;a++)for(let[o,c,l]of[[20,97,12],[128,97,12],[238,102,0]])a>=l&&s.fillRect(o,216+a*11,c-a*13%17,4)}return n}var nu=["#c8452b","#e38b2c","#f0c04a","#3f8f86"];function Sg({name:i,count:e}){let[t,n]=di(360,384);n.drawImage(oa("#9a5f30","#542c10"),0,0,360,384),n.strokeStyle="#3a1d0a",n.lineWidth=6,n.strokeRect(12,12,336,360),n.fillStyle="#b99a52",n.fillRect(24,44,312,200),n.fillStyle="#f3e6c8",n.fillRect(36,56,288,176),n.fillStyle="#2c1a0f",n.textAlign="center";let s=c=>`800 ${c}px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif`,r=i.toUpperCase().split(" "),a=[""];n.font=s(62);for(let c of r){let l=(a.at(-1)+" "+c).trim();n.measureText(l).width>268&&a.at(-1)?a.push(c):a[a.length-1]=l}let o=a.length>2?[a[0],a.slice(1).join(" ")]:a;return o.forEach((c,l)=>n.fillText(c,180,132+(l-(o.length-1)/2)*56,268)),n.font='600 32px "Avenir Next Condensed", Arial, sans-serif',n.fillText(e===1?"1 cartridge":`${e} cartridges`,180,218,268),t}function wg(i,e){let[t,n]=di(864,120);if(n.fillStyle="#f3e6c8",n.fillRect(0,0,864,120),n.strokeStyle="#c8452b",n.lineWidth=6,n.strokeRect(9,9,846,102),n.fillStyle="#2c1a0f",n.textAlign="center",n.textBaseline="middle",n.font='800 62px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif',n.fillText(i.toUpperCase(),432,64,e?600:800),e){n.fillStyle="#c8452b";for(let s of[-1,1])n.beginPath(),n.moveTo(432+s*385,60),n.lineTo(432+s*345,34),n.lineTo(432+s*345,86),n.fill()}return t}function Mg(i,e){if(i.blank){let[a,o]=di(360,384);return o.fillStyle="#f7f1e1",o.fillRect(0,0,360,384),o.strokeStyle="#b9ac8f",o.lineWidth=3,o.setLineDash([14,10]),o.strokeRect(16,16,328,352),o.setLineDash([]),o.fillStyle="#23409a",o.textAlign="center",o.font='700 66px "Marker Felt", "Comic Sans MS", "Segoe Print", cursive',o.fillText("LOAD",180,102,300),o.fillText("YOUR OWN",180,176,300),o.strokeStyle="#c8452b",o.lineWidth=20,o.lineCap="round",o.beginPath(),o.moveTo(180,222),o.lineTo(180,332),o.moveTo(125,277),o.lineTo(235,277),o.stroke(),a}let[t,n]=di(360,384);n.fillStyle="#14100d",n.fillRect(0,0,360,384),n.fillStyle="#f3e6c8";let s=38,r=(i.short??i.name).toUpperCase();do n.font=`800 ${--s}px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif`;while(s>17&&n.measureText(r).width>332);if(n.textBaseline="middle",n.fillText(r,14,42,332),nu.forEach((a,o)=>{n.fillStyle=a,n.fillRect(0,78+o*7,360,5)}),e&&!i.own)n.drawImage(e,i.at%6*360,Math.floor(i.at/6)*270,360,270,0,110,360,270);else{let a=parseInt(i.id.slice(-2),16)||0;n.fillStyle=["#e9d9b4","#d9e0c4","#e6cdb8","#cddcdc"][a>>6],n.fillRect(0,110,360,270),nu.map((o,c)=>nu[(c+a)%4]).forEach((o,c)=>{n.strokeStyle=o,n.lineWidth=17,n.beginPath(),n.arc(180,390,190-c*24,Math.PI,0),n.stroke()}),n.fillStyle="#4a2a14",n.font='700 24px "Avenir Next Condensed", Arial, sans-serif',n.textAlign="center",n.fillText("YOUR OWN CARTRIDGE",180,150)}return t}var pn=matchMedia("(prefers-reduced-motion: reduce)"),Ct=(i,e,t)=>new N(i,e,t),Eg=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,su={couch:{at:Ct(.26,.93,0),wide:4.3,high:2.12,from:Ct(0,.2,1),tall:{at:Ct(0,.95,0),wide:1.5,high:1.9}},tv:{at:Ct(-.07,.905,.1),wide:1,high:.8,from:Ct(0,0,1),still:!0,tall:{at:Ct(-.09,.905,.1),wide:.86,high:.7}},full:{at:Ct(-.1,.905,.06),wide:.75,high:.59,from:Ct(0,0,1),still:!0},radio:{at:Ct(-.04,1.44,.05),wide:.95,high:.52,from:Ct(0,.05,1)},shelf:{at:Ct(1.7,1.17,-.3),wide:1.42,high:1.68,from:Ct(-.06,.02,1)},console:{at:Ct(0,.6,.75),wide:1.25,high:.95,from:Ct(0,.55,1),tall:{wide:.95}}},ru=6,Cn={w:.185,h:.205,d:.036};function Tg(i,e,t,n){n.forEach((D,G)=>{D.turn=2.2-G*4.4/(n.length-1)});let s=new tu({canvas:i,antialias:!0,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=rh,s.toneMapping=fh,s.toneMappingExposure=1.15;let r=new ol;r.background=new At("#0d0705");let a=new Ti(34,1,.05,20),o=[],c=[],l=D=>new Qa({roughness:.75,...D}),h=(D,G,re,je,Ke,ae=r)=>{let et=new Oi(D,G);return et.position.set(re,je,Ke),et.castShadow=et.receiveShadow=!0,ae.add(et),et},u=(D,G,re,je,Ke,ae,et,m)=>h(new Bn(D,G,re),je,Ke,ae,et,m),f=(D,G,re,je,Ke,ae,et,m=D)=>h(new Ya(D,m,G,24),re,je,Ke,ae,et),d=(D,G,re,je,Ke,ae,et,m,T=r)=>{let R=new Hs,Z=D/2,pe=G/2;R.moveTo(-Z+je,-pe),R.lineTo(Z-je,-pe),R.quadraticCurveTo(Z,-pe,Z,-pe+je),R.lineTo(Z,pe-je),R.quadraticCurveTo(Z,pe,Z-je,pe),R.lineTo(-Z+je,pe),R.quadraticCurveTo(-Z,pe,-Z,pe-je),R.lineTo(-Z,-pe+je),R.quadraticCurveTo(-Z,-pe,-Z+je,-pe);let Ue=new Za(R,{depth:re-.02,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:3});return Ue.translate(0,0,-(re-.02)/2),h(Ue,Ke,ae,et,m,T)},g=(D,G,re,je,Ke,ae,et,m,T=r)=>{let R=new Oi(new Bn(re,je,Ke),new nn({visible:!1}));return R.position.set(ae,et,m),R.userData={act:D,name:G},T.add(R),c.push(R),R},x=fi(oa()),_=l({map:x,roughness:.5}),p=l({color:"#17120f",roughness:.55}),A=l({color:"#d9ccb0",roughness:.6}),w=l({color:"#c9c4bb",roughness:.28,metalness:.85}),v=l({map:fi(oa("#5a3217","#2c1406",8),1,1)});h(new Ai(9,3.4),l({map:fi(pg(),15,5.7),roughness:.95}),0,1.7,-.55);let I=u(9,.62,.03,l({map:fi(oa("#5a3217","#2c1406",0),5,1),roughness:.6}),0,.31,-.53);I.castShadow=!1,u(9,.035,.06,_,0,.635,-.52);let P=h(new Ai(9,6),l({map:fi(mg(),7,5),roughness:1}),0,0,2.3);P.rotation.x=-Math.PI/2;let F=h(new Xa(1.15,60),l({map:fi(_g()),roughness:1}),0,.006,1.1);F.rotation.x=-Math.PI/2;let O=new nn;h(new Ai(.72,.9),O,-1.72,1.55,-.535).castShadow=!1;for(let[D,G,re,je]of[[.8,.05,0,.46],[.8,.05,0,-.46],[.05,.96,-.38,0],[.05,.96,.38,0],[.03,.9,0,0],[.72,.03,0,.08]])u(D,G,.05,A,-1.72+re,1.55+je,-.52);let M=l({color:"#c2621d",roughness:1,side:fn}),S=[];for(let D of[-1,1]){let G=new Ai(.34,1.3,40,1),re=G.attributes.position;for(let Ke=0;Ke<re.count;Ke++)re.setZ(Ke,Math.sin(re.getX(Ke)*95)*.022);G.computeVertexNormals();let je=h(G,M,-1.72+D*.52,1.46,-.46);je.userData.s=D,S.push(je)}g("curtains","The curtains",1.4,1.3,.04,-1.72,1.46,-.44);let L=new vr("#cfe2ff",0,3.2,1.5);L.position.set(-1.72,1.5,.1),r.add(L);let z=0,H=1;f(.012,1.5,w,-1.72,2.12,-.45).rotation.z=Math.PI/2;let J=()=>{let D=(Date.now()/36e5+8)%24,G=fi(gg(D));H=D>=6&&D<18.5?1:.06,O.map?.dispose(),O.map=G,O.needsUpdate=!0};J(),setInterval(J,6e5),u(2.3,.4,.5,_,0,.3,-.24);for(let D of[-.75,0,.75])u(.7,.3,.02,v,D,.3,.015),f(.014,.03,w,D+.28,.3,.035).rotation.x=Math.PI/2;for(let D of[-1,1])for(let G of[-.4,-.06])f(.022,.12,p,D,.05,G,r,.013);let $=new Gt;$.position.set(0,.905,-.2),r.add($),d(1.12,.76,.46,.05,_,0,0,0,$),d(.82,.66,.03,.06,p,-.1,0,.235,$),d(.2,.64,.03,.02,l({color:"#2a211b",roughness:.4}),.425,0,.235,$);for(let D of[-.4,.4])f(.02,.05,p,D,-.39,.1,$);let q=[.205,.035].map((D,G)=>{let re=new Gt;return re.position.set(.425,D,.27),$.add(re),f(.047,.04,A,0,0,0,re).rotation.x=Math.PI/2,u(.014,.082,.02,w,0,0,.026,re),u(.012,.02,.006,l({color:"#d6301a"}),0,.029,.037,re),g(G?"louder":"channel",G?"Volume":"Next channel",.09,.09,.1,0,0,0,re),re}),de=new nn({transparent:!0}),Q=h(new Ai(.19,.19),de,.425,.205,.262,$);Q.castShadow=Q.receiveShadow=!1;for(let D of n)g("tune:"+D.n,`Channel ${D.label??D.n}: ${D.name}`,.044,.044,.03,.425-Math.sin(D.turn)*.077,.205+Math.cos(D.turn)*.077,.27,$);let we=0;for(let D=0;D<8;D++)u(.14,.007,.01,p,.425,-.075-D*.02,.255,$);let Ce=(D,G,re,je,Ke,ae,et)=>{let[m,T]=di(64,64);T.fillStyle="#ffd891",T.beginPath(),T.arc(32,32,31,0,7),T.fill(),T.fillStyle="#241006",T.font="italic 800 50px Georgia, serif",T.textAlign="center",T.textBaseline="middle",T.fillText("i",30,34);let R=h(new Xa(re,32),new nn({map:fi(m),transparent:!0}),je,Ke,ae,et);R.castShadow=!1,g(D,G,re*2.6,re*2.6,.03,je,Ke,ae,et)};Ce("info:tv","About what is on",.03,.425,-.27,.262,$);let Ne=new Ai(.76,.6,32,24),ot=Ne.attributes.position;for(let D=0;D<ot.count;D++){let G=ot.getX(D)/.38,re=ot.getY(D)/.3;ot.setZ(D,.022*(1-(G*G+re*re)/2))}let xt=fi(e);xt.generateMipmaps=!1,xt.minFilter=un;let ke=new En({uniforms:{map:{value:xt},power:{value:0},snow:{value:0},time:{value:0},bar:{value:0},noise:{value:0},grey:{value:0}},vertexShader:"varying vec2 at; void main(){ at=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
    uniform sampler2D map; uniform float power, snow, time, bar, noise, grey; varying vec2 at; float grit(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){ vec2 c=at*2.-1.; vec2 q=abs(c); float edge=1.-smoothstep(.93,1.,pow(pow(q.x,7.)+pow(q.y,7.),1./7.));
      float tall=smoothstep(.35,1.,power), wide=smoothstep(0.,.4,power); vec2 p=vec2(c.x/max(wide,.004), c.y/max(tall,.008)); vec3 col=vec3(0.);
      if(power>.001 && abs(p.x)<1. && abs(p.y)<1.){ vec2 uv=p*.5+.5; float beat=floor(time*24.), tear=smoothstep(.06,0.,abs(fract(at.y*.9+time*.21)-.5));
        uv.x+=noise*((grit(vec2(floor(at.y*240.),beat))-.5)*.007+tear*.014*sin(at.y*90.+time*31.)); col=texture2D(map,uv).rgb;
        col=mix(col,col*.72+texture2D(map,uv-vec2(.022,0.)).rgb*.3,noise); col=mix(col,vec3(dot(col,vec3(.2126,.7152,.0722))),grey); col=mix(col,vec3(grit(floor(at*vec2(320.,240.))+beat*1.7)),noise*.11); col=mix(col,vec3(1.),(1.-tall)*.85); float n=grit(floor(at*vec2(220.,170.))+floor(time*24.)); col=mix(col,vec3(n*n*.7),snow); }
      float roll=fract(at.y+time*.11); col*=1.-bar*.5*smoothstep(0.,.1,roll)*(1.-smoothstep(.26,.4,roll)); col+=bar*.05*smoothstep(.03,0.,abs(roll-.42))*step(.99,tall);
      col*=1.-.13*(1.-smoothstep(.12,.3,fwidth(at.y)*240.))*(.5-.5*sin(at.y*480.*3.1416)); col*=1.-.32*dot(c,c)*.5; vec3 g=vec3(.012,.014,.013)+.05*smoothstep(.7,0.,length(c-vec2(-.55,.62)));
      gl_FragColor=vec4((col*1.25+g)*edge,1.);
      #include <colorspace_fragment>
    }`});h(Ne,ke,-.1,0,.253,$).castShadow=!1,g("screen","The television",.76,.6,.03,-.1,0,.26,$);let Ve=new vr("#fff",0,5,1.6);Ve.position.set(-.1,.9,.55),r.add(Ve);let W=new Gt;W.position.set(-.05,1.415,-.2),r.add(W),d(.66,.24,.2,.035,l({color:"#a8431c",roughness:.38}),0,0,0,W),d(.6,.19,.01,.02,A,0,0,.1,W);for(let D of[-.24,.24])f(.012,.025,p,D,-.12,0,W);let le=fi(t);le.generateMipmaps=!1,le.minFilter=un;let Pe=new nn({map:le,toneMapped:!1});h(new Ai(.42,.158),Pe,-.075,0,.1165,W).castShadow=!1,u(.436,.172,.008,p,-.075,0,.111,W);let Re=new Gt;Re.position.set(.22,.035,.125),W.add(Re),f(.042,.03,p,0,0,0,Re).rotation.x=Math.PI/2,u(.008,.035,.01,A,0,.018,.016,Re);for(let D=0;D<5;D++)u(.1,.006,.008,p,.22,-.035-D*.012,.113,W);Ce("info:radio","About this song",.015,.277,.073,.118,W);let Be=f(.004,.5,w,.24,.33,-.06,W);Be.rotation.z=-.4,Be.position.x=.35,h(new gr(.011),w,.448,.56,-.06,W),g("radio","The radio",.66,.24,.24,0,0,0,W);let gt=[0,1,2].flatMap(D=>[-1,1].map(G=>{let re=new Oi(new Ka(.4+D*.1,.005,8,40,.75),new nn({color:"#ffc45a",transparent:!0,opacity:0,toneMapped:!1}));return re.rotation.z=(G<0?Math.PI:0)-.375,re.position.z=.02,re.userData.i=D,W.add(re),re})),dt=new vr("#ffae4a",0,1.6,1.8);dt.position.set(0,.05,.35),W.add(dt);let C=new Gt;C.position.set(0,.36,1.02),r.add(C),d(2.14,.045,.62,.02,_,-.02,0,0,C);for(let D of[-.98,.94])for(let G of[-.24,.24])f(.022,.36,_,D,-.18,G,C,.014);let K=new Gt;K.position.set(-.04,.03,-.02),C.add(K);let se=new Hs;[[-.19,0],[.2,0],[.2,.055],[.05,.075],[-.04,.125],[-.19,.125]].forEach(([D,G],re)=>re?se.lineTo(D,G):se.moveTo(D,G));let ee=new Za(se,{depth:.68,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2});ee.translate(0,0,-.34),ee.rotateY(-Math.PI/2),h(ee,p,0,0,0,K),u(.68,.045,.012,l({map:fi(oa("#9a5f30","#542c10"),2,.3),roughness:.4}),0,.03,.208,K);for(let D=0;D<9;D++)u(.66,.004,.006,l({color:"#2b2420"}),0,.077-D*.0019,.065+D*.0145,K);u(.24,.006,.06,l({color:"#050403"}),0,.13,-.085,K);let oe=["power","color","left","right","select","reset"],Ae={power:"Power",color:"Colour or black and white",left:"Left difficulty",right:"Right difficulty",select:"Game select",reset:"Game reset"},fe=["POWER","COLOUR","LEFT","RIGHT","SELECT","RESET"],Me={};oe.forEach((D,G)=>{let re=[-.29,-.23,-.165,.165,.23,.29][G],je=new Gt;je.position.set(re,.128,-.105),K.add(je),f(.016,.008,w,0,0,0,je);let Ke=new Gt;je.add(Ke),f(.0065,.05,w,0,.026,0,Ke,.0045),Ke.rotation.x=-.42,Me[D]={lever:Ke,to:-.42},g("switch:"+D,Ae[D],.06,.09,.13,0,.03,.02,je);let[ae,et]=di(128,32);et.fillStyle="#e8dcc0",et.font="700 23px Arial",et.textAlign="center",et.fillText(fe[G],64,24);let m=h(new Ai(.058,.0145),new nn({map:fi(ae),transparent:!0}),re,.1275,-.062,K);m.rotation.x=-Math.PI/2,m.castShadow=!1});let pt=h(new gr(.006),new nn({color:"#3a0a06",toneMapped:!1}),-.29,.13,-.15,K);g("console","The console",.68,.1,.25,0,.05,.11,K);let $e=new Gt;$e.position.set(-.56,.03,.08),C.add($e),d(.17,.17,.05,.012,p,0,.025,0,$e).rotation.x=-Math.PI/2,h(new Ka(.055,.005,8,32),l({color:"#b5371d"}),0,.052,.005,$e).rotation.x=Math.PI/2;let E=f(.017,.016,l({color:"#d6301a",roughness:.35}),-.06,.056,-.06,$e),y=new Gt;y.position.y=.05,$e.add(y),f(.012,.14,p,0,.07,0,y,.019),h(new gr(.014),p,0,.14,0,y);for(let[D,G,re,je,Ke,ae,et,m]of[["up","Push forward",.05,.14,.05,0,.13,0],["up","Push forward",.08,.05,.07,0,.06,-.085],["left","Left",.075,.06,.12,-.072,.045,.022],["right","Right",.075,.06,.16,.072,.045,0],["down","Pull back",.08,.075,.08,0,.035,.08],["fire","Fire",.056,.05,.056,-.062,.062,-.062]])g("joy:"+D,G,re,je,Ke,ae,et,m,$e);let V=[["up",0,-1,0],["down",0,1,Math.PI],["left",-1,0,Math.PI/2],["right",1,0,-Math.PI/2]].map(([D,G,re,je])=>{let Ke=new Hs;Ke.moveTo(0,.024),Ke.lineTo(.022,-.012),Ke.lineTo(-.022,-.012);let ae=new Oi(new vl(Ke),new nn({color:"#ffd891",transparent:!0,opacity:0,toneMapped:!1}));return ae.rotation.set(-Math.PI/2,0,je),ae.position.set(G*.118,re<0?.075:.03,re*.118),ae.userData.id=D,$e.add(ae),ae}),Y={x:0,z:0,vx:0,vz:0},he=new Gt;he.position.set(-.84,.095,.03),he.rotation.set(-1,.1,.06),he.visible=!1,C.add(he);let te=l({roughness:.5}),ue=l({color:"#e9dfc4"});h(new Bn(.19,.25,.008),[ue,ue,ue,ue,te,ue],0,0,0,he),g("manual","Read the manual",.2,.26,.03,0,0,0,he);let ge=null,me=new Gt;me.position.set(.87,.085,.05),me.rotation.set(-1.05,-.08,-.08),C.add(me),h(new Bn(.17,.227,.008),[ue,ue,ue,ue,l({map:fi(vg()),roughness:.4}),ue],0,0,0,me),g("guide","The TV guide",.18,.24,.03,0,0,0,me);let qe=(...D)=>h(new bl(new $a(D),40,.006,6),p,0,0,0);qe(Ct(-.5,.41,1.02),Ct(-.42,.395,.86),Ct(-.3,.39,.8),Ct(-.22,.42,.82)),qe(Ct(.2,.44,.82),Ct(.3,.4,.74),Ct(.42,.392,.8),Ct(.52,.41,.95)),qe(Ct(.6,.41,.95),Ct(.66,.39,.74),Ct(.72,.1,.62),Ct(.8,.02,.4),Ct(.98,.06,.1),Ct(1,.5,-.3));let _e=new Gt;_e.position.set(.555,.05,.05),_e.rotation.x=.25,C.add(_e),d(.3,.17,.05,.015,A,0,.012,0,_e).rotation.x=-Math.PI/2;let[ze,Je]=di(512,256);Je.fillStyle="#d9ccb0",Je.fillRect(0,0,512,256),Je.fillStyle="#241a14",Je.font='800 50px "Avenir Next Condensed", Arial, sans-serif',Je.textAlign="center",["RADIO","TV","GAMES"].forEach((D,G)=>Je.fillText(D,92+G*164,50,150)),Je.font="700 24px Arial",Je.fillText("SWITCHBOX",256,234),Je.beginPath(),Je.roundRect(50,126,412,44,14),Je.fill();let Xe=h(new Ai(.28,.14),l({map:fi(ze)}),0,.0385,0,_e);Xe.rotation.x=-Math.PI/2;let Ie=u(.03,.03,.034,l({color:"#d6301a",roughness:.35}),0,.05,.012,_e),lt={radio:-.09,tv:0,games:.09};for(let[D,G]of Object.entries(lt))g("turn:"+D,{radio:"Turn the switch to Radio",tv:"Turn the switch to TV",games:"Turn the switch to Games"}[D],.09,.07,.16,G,.04,0,_e);let U=new Gt;U.position.set(-1.12,0,.12),r.add(U),f(.15,.03,w,0,.015,0,U),f(.012,1.3,w,0,.65,0,U);let be=l({color:"#e0892f",emissive:"#e07a1e",emissiveIntensity:.9,side:fn});h(new Ya(.13,.22,.27,40,1,!0),be,0,1.36,0,U).castShadow=!1,g("lamp","The lamp",.36,.28,.3,0,1.36,0,U);let ve=new to("#ffd3a0",9,7,1.15,.8,1.4);ve.position.set(-1,2.25,1.5),ve.target.position.set(.35,.5,-.1),ve.castShadow=!0,ve.shadow.mapSize.set(2048,2048),ve.shadow.bias=-4e-4,ve.shadow.normalBias=.02,r.add(ve,ve.target);let Ge=new vr("#ffb970",1.6,3,1.7);Ge.position.set(-1.12,1.4,.2),r.add(Ge);let xe=new wl("#ffd9a8","#3a1c0c",.55);r.add(xe);let ce=new Gt;ce.position.set(.86,.5,-.2),r.add(ce),f(.075,.13,l({color:"#d98a2b"}),0,.065,0,ce,.055);let Ye=l({color:"#3f6b2c",side:fn,roughness:.9});for(let D=0;D<15;D++){let G=new Ai(.035,.32,1,8),re=G.attributes.position;for(let Ke=0;Ke<re.count;Ke++){let ae=(re.getY(Ke)+.16)/.32;re.setX(Ke,re.getX(Ke)*Math.sin(ae*2.7+.35)),re.setZ(Ke,ae*ae*.15),re.setY(Ke,ae*.3)}G.computeVertexNormals();let je=h(G,Ye,0,.12,0,ce);je.rotation.y=D*2.4,je.scale.setScalar(.5+D*7%5*.11)}[["paper","The Daily Switch","All the news from every year at once",.3,.4,-.84,-.4],["magazine","Fire Button","MAKE YOUR OWN ATARI THINGS",.22,.293,-.76,-.1]].forEach(([D,G,re,je,Ke,ae,et],m)=>{let T=new Gt;T.position.set(ae,.5+Ke/2,et),T.rotation.set(-.2,.12-m*.05,0),r.add(T);let R=l({map:fi(bg(G,re,!!m)),roughness:m?.4:.95}),Z=l({color:"#cfc4a6"});h(new Bn(je,Ke,m?.006:.014),[Z,Z,Z,Z,R,Z],0,0,0,T),g("read:"+D,G,je,Ke,.03,0,0,0,T)});let Qe=new Gt;Qe.position.set(1.7,1.12,-.42),r.add(Qe);let Rt=new to("#ffe2b4",7,4,.75,.9,1.5);Rt.position.set(1.7,2.35,1.25),Rt.target=Qe,r.add(Rt);let mt=new Map,en=l({color:"#1d1916",roughness:.6}),on=l({color:"#cfc4ab",roughness:.6}),wa=l({color:"#23493f",roughness:1}),Ht=l({map:fi(oa("#9a5f30","#542c10")),roughness:.45}),gn=Cn.w+.025,Ln=Cn.h+.036,us=ru*gn+.05,hi=D=>D*Ln+.03,ln=0,ai=[],Fn=null,Fi=null,nr=(D,G)=>{G.remove(D),D.traverse(re=>re.geometry?.dispose())};function ko(D){if(D===ln)return;ai.forEach(re=>nr(re,Qe)),ai=[],ln=D;let G=hi(D);for(let re of[-1,1])ai.push(u(.025,G,.17,_,re*us/2,0,0,Qe));for(let re=0;re<=ln;re++)ai.push(u(us,.018,.17,_,0,G/2-re*Ln-.008,0,Qe));ai.push(u(us,G,.01,v,0,0,-.08,Qe)),xn.position.y=G/2+.055,Is.scale.y=G,su.shelf.high=G+.2}let xn=new Gt,ds=l({roughness:.5});Qe.add(xn),u(.62,.1,.02,Ht,0,0,.03,xn),h(new Ai(.6,.0833),ds,0,0,.0412,xn).castShadow=!1;let Kn=[-1,1].map(D=>g("shelf:"+D,D<0?"The shelf before":"The next shelf",.12,.11,.04,D*.25,0,.04,xn)),Is=g("closed:","Close the drawer",us,1,.02,0,0,.13,Qe);Is.userData.off=!0;let b=(D,G,re,je)=>Ct((D%re-(re-1)/2)*gn,je/2-.02-(Math.floor(D/re)+1)*Ln+.018+Cn.h/2,.015),k=D=>{D.art.map?.dispose(),D.art.map=D.art.emissiveMap=fi(D.cart.drawer?Sg(D.cart):Mg(D.cart,ge)),D.art.needsUpdate=!0,D.painted=D.cart.name+"|"+(D.cart.count??""),D.hit.userData.name=D.cart.drawer?`${D.cart.name}: ${D.cart.count===1?"1 cartridge":D.cart.count+" cartridges"}. Open the drawer`:D.cart.name};function X(D){let G=mt.get(D.id);if(G)return G.cart=D,G.painted!==D.name+"|"+(D.count??"")&&k(G),G;let re=new Gt,je=new Qa({roughness:.45,emissive:"#ffffff",emissiveIntensity:.1}),Ke=D.drawer?.1:Cn.d;return r.add(re),D.drawer?(u(Cn.w+.012,Cn.h+.008,Ke,Ht,0,0,0,re),h(new gr(.013,20,14),w,0,-.068,Ke/2+.014,re)):d(Cn.w-.02,Cn.h-.02,Cn.d,.008,D.blank?on:en,0,0,0,re),h(new Ai(Cn.w-.022,Cn.h-.03),je,0,0,Ke/2+.0012,re).castShadow=!1,re.position.copy(Qe.position),G={cart:D,g:re,art:je,hit:g("cart:"+D.id,D.name,Cn.w,Cn.h,Ke+.02,0,0,0,re),state:"shelf",home:null,t:1,match:!0,up:0,size:1},G.hit.userData.off=!0,mt.set(D.id,G),k(G),G}function j({name:D,items:G,drawer:re,many:je}){ko(Math.max(6,Math.ceil(G.length/ru)));let Ke=hi(ln),ae=new Map([...mt].map(([T,R])=>[T,R.home])),et=Fn;ds.map?.dispose(),ds.map=fi(wg(D,je>1)),ds.needsUpdate=!0;for(let T of Kn)T.userData.off=je<2;for(let T of mt.values())T.home=null,T.deep=!1;G.forEach((T,R)=>{X(T).home=b(R,G.length,ru,Ke).add(Qe.position)});let m=re&&mt.get(re.id)?.home;if(Fn=re?.id??null,Is.userData.off=!re,Fi&&(nr(Fi,r),Fi=null),re){let T=re.items.length,R=T>15?ru:Math.max(3,Math.min(5,T)),Z=Math.max(1,Math.ceil(T/R)),pe=R*gn+.05,Ue=hi(Z);Fi=new Gt,Fi.position.copy(Qe.position),Fi.position.z+=.24,r.add(Fi),u(pe,Ue,.012,wa,0,0,-.03,Fi);for(let $t of[-1,1])u(.02,Ue+.04,.07,Ht,$t*(pe+.02)/2,0,0,Fi),u(pe+.04,.02,.07,Ht,0,$t*(Ue+.02)/2,0,Fi);re.items.forEach(($t,Ot)=>{let gi=X($t);gi.home=b(Ot,T,R,Ue).add(Fi.position),gi.deep=!0})}for(let[T,R]of mt){if(R.hit.userData.off=R.state==="shelf"&&(!R.home||!!re&&!R.deep),R.state!=="shelf")continue;let Z=ae.get(T);if(R.home&&!Z)R.deep&&m&&Fn!==et?(R.path=[m.clone(),null],R.t=pn.matches?1:0):(R.t=1,R.size=pn.matches?1:.7);else if(R.home&&Z&&Z.distanceTo(R.home)>.001)R.path=[R.g.position.clone(),null],R.t=pn.matches?1:0;else if(!R.home&&Z){let pe=!re&&et&&R.wasDeep&&mt.get(et)?.home;pe&&!pn.matches?(R.path=[R.g.position.clone(),pe.clone()],R.t=0):(R.t=1,R.art.map?.dispose())}}for(let T of mt.values())T.wasDeep=T.deep}function B(D){let G=mt.get(D);G&&(nr(G.g,r),G.art.map?.dispose(),G.art.dispose(),c.splice(c.indexOf(G.hit),1),mt.delete(D))}let ye=Ct(-.04,.36+.03+.18,1.02-.02-.085),Fe=ye.clone().add(Ct(0,.3,0)),We=new kn,Oe=new kn().setFromEuler(new Mn(-.12,0,0));function nt(D,G){let re=mt.get(D);!re||re.state===G||(re.path=[re.g.position.clone(),...G==="slot"?[Fe,ye]:re.state==="slot"?[Fe,null]:[null]],re.state=G,re.t=pn.matches?1:0,re.hit.userData.off=G==="shelf"&&(!re.home||!!Fn&&!re.deep))}let it=D=>D.state==="held"?tt():D.state==="slot"?ye:D.home??Qe.position,tt=()=>{let D=Ft("shelf");return D.eye.clone().lerp(D.at,.5)},_t=1,It=1,Dt=0,Lt=0,Et="couch",Ze=null,qt=null,vt=1,Nt=Ct(0,0,0),yn=Ct(0,0,0),ti=Ct(0,1,4),Bi=Ct(0,1,0);function Ft(D){let G=(_t-Lt)/Math.max(1,It-Dt),re={...su[D],...G<.95?su[D].tall:{}},je=Math.tan(a.fov*Math.PI/360),Ke=Math.max(re.high/2/je,re.wide/2/(je*G));return{at:re.at,eye:re.at.clone().add(re.from.clone().normalize().multiplyScalar(Ke)),still:re.still}}function _i(){let D=Dt,G=innerWidth,re=innerHeight;_t=G,It=re,s.setPixelRatio(Math.min(devicePixelRatio,2)),s.setSize(G,re,!1);let je=Math.max(120,re-D);if(a.aspect=(G-Lt)/je,a.setViewOffset(G-Lt,je,0,0,G,re),vt>=1){let Ke=Ft(Et);ti.copy(Ke.eye),Bi.copy(Ke.at)}}function Ui(D){D!==Et&&(Et=D,Ze={eye:ti.clone(),aim:Bi.clone()},vt=pn.matches?1:0)}addEventListener("resize",_i),_i();let ii=new Ml,oi=new De,tn=null,Mi=()=>{},jt=()=>{},Ma=D=>(oi.set(D.clientX/innerWidth*2-1,1-D.clientY/innerHeight*2),ii.setFromCamera(oi,a),ii.intersectObjects(c.filter(G=>!G.userData.off),!1)[0]?.object.userData??null);i.addEventListener("pointermove",D=>{Nt.set(D.clientX/innerWidth*2-1,1-D.clientY/innerHeight*2,0),D.pointerType==="mouse"&&(tn=Ma(D),i.style.cursor=tn?"pointer":"",jt(tn,D.clientX,D.clientY))}),i.addEventListener("pointerleave",()=>{tn=null,jt(null)});let zi=D=>/^(switch|joy):/.test(D?.act??""),Ds=()=>{let D=$e.localToWorld(Ct(0,.07,0)).project(a);return[(D.x+1)/2*innerWidth,(1-D.y)/2*innerHeight]};addEventListener("pointermove",D=>{let G=cn?.hit?.act??"";if(!G.startsWith("joy:")||G==="joy:fire"||Math.hypot(D.clientX-cn.x,D.clientY-cn.y)<14)return;let[re,je]=Ds(),Ke=D.clientX-re,ae=D.clientY-je,et="joy:"+(Math.abs(Ke)>Math.abs(ae)?Ke<0?"left":"right":ae<0?"up":"down");et!==G&&(Mi(G,!1),cn.hit={act:et},Mi(et,!0))}),addEventListener("pointercancel",()=>{zi(cn?.hit)&&Mi(cn.hit.act,!1),cn=null});let cn=null;i.addEventListener("pointerdown",D=>{cn={x:D.clientX,y:D.clientY,hit:Ma(D)},zi(cn.hit)&&Mi(cn.hit.act,!0)}),addEventListener("pointerup",D=>{let G=cn;cn=null,G?.hit&&(zi(G.hit)?Mi(G.hit.act,!1):Math.hypot(D.clientX-G.x,D.clientY-G.y)<12&&Mi(G.hit.act))});let St={on:"tv",channel:4,volume:.7,power:0,wanted:1,snow:0,sound:0,night:!1,play:!1,joy:{x:0,y:0,fire:!1}},rc=di(4,3)[0].getContext("2d",{willReadFrequently:!0}),ac=new At("#888"),Un=new At,Bo=performance.now(),zo=0,sr=.4,Vt=(D,G,re)=>D+(G-D)*Math.min(1,re);return s.setAnimationLoop(D=>{if(St.rest)return;let G=Math.min(.1,(D-Bo)/1e3);Bo=D;for(let ae of o)ae(G);if(St.power=pn.matches?St.wanted:St.wanted>St.power?Math.min(1,St.power+G*2.2):Math.max(0,St.power-G*2.4),St.snow=Math.max(0,St.snow-G*1.6),ke.uniforms.power.value=St.power,ke.uniforms.snow.value=pn.matches?0:Math.min(1,St.snow),ke.uniforms.time.value=D/1e3%100,ke.uniforms.bar.value=Vt(ke.uniforms.bar.value,St.bar?1:0,G*4),ke.uniforms.noise.value=Vt(ke.uniforms.noise.value,St.noise?1:0,G*4),ke.uniforms.grey.value=Vt(ke.uniforms.grey.value,St.grey?1:0,G*6),St.power>0&&(xt.needsUpdate=!0),le.needsUpdate=!0,D-zo>90&&St.power>0){zo=D,rc.drawImage(e,0,0,4,3);let ae=rc.getImageData(0,0,4,3).data,et=0,m=0,T=0;for(let R=0;R<48;R+=4)et+=ae[R],m+=ae[R+1],T+=ae[R+2];Un.setRGB(et/3060,m/3060,T/3060,Ni),St.grey&&Un.setScalar(Un.r*.2126+Un.g*.7152+Un.b*.0722),sr=Math.max(Un.r,Un.g,Un.b),sr>.001&&Un.multiplyScalar(1/sr)}ac.lerp(Un,Math.min(1,G*5)),Ve.color.copy(ac),Ve.intensity=Vt(Ve.intensity,St.power*(.35+Math.sqrt(sr)*(St.night?4.6:3)),G*5);let re=St.night?.05:1;ve.intensity=Vt(ve.intensity,9*re,G*4),Rt.intensity=Vt(Rt.intensity,Et==="shelf"?9:5*re,G*4),Ge.intensity=Vt(Ge.intensity,1.6*(St.night?0:1),G*4),xe.intensity=Vt(xe.intensity,St.night?.13:.55,G*4),be.emissiveIntensity=Vt(be.emissiveIntensity,St.night?.02:.9,G*5);let je=St.on==="radio"||St.play;dt.intensity=Vt(dt.intensity,je?.7+St.sound*1.4:.05,G*6),Re.rotation.z=Vt(Re.rotation.z,je?-1.2:.9,G*5),St.channel!==we&&(we=St.channel,de.map?.dispose(),de.map=fi(yg(n,we)),de.needsUpdate=!0),q[0].rotation.z=Vt(q[0].rotation.z,n.find(ae=>ae.n===we)?.turn??0,G*10),q[1].rotation.z=Vt(q[1].rotation.z,2.2-St.volume*4.4,G*10),Ie.position.x=Vt(Ie.position.x,lt[St.on],G*14);for(let ae of gt){let et=(D/1500+ae.userData.i/3)%1;ae.scale.setScalar(.85+et*.35),ae.material.opacity=St.play&&je&&!pn.matches?Math.sin(et*Math.PI)*(.3+Math.min(.7,St.sound*3)):0}for(let ae of Object.values(Me))ae.lever.rotation.x=Vt(ae.lever.rotation.x,ae.to,G*25);let Ke={z:-St.joy.x*.34,x:-St.joy.y*.34};for(let ae of["x","z"]){if(pn.matches)Y[ae]=Ke[ae];else for(let et=0;et<4;et++)Y["v"+ae]+=((Ke[ae]-Y[ae])*900-Y["v"+ae]*(Ke[ae]?30:9))*(G/4),Y[ae]+=Y["v"+ae]*(G/4);Y[ae]=Math.max(-.5,Math.min(.5,Y[ae])),y.rotation[ae]=Y[ae]}E.position.y=St.joy.fire?.049:.056;for(let ae of V){let{x:et,y:m}=St.joy,T={up:m>0,down:m<0,left:et<0,right:et>0}[ae.userData.id],R=tn?.act.startsWith("joy:");ae.material.opacity=Vt(ae.material.opacity,T||tn?.act==="joy:"+ae.userData.id?1:R?.45:0,G*14),ae.material.color.set(T?"#ff6a3c":"#ffd891")}z=pn.matches?+!!St.shut:Vt(z,St.shut?1:0,G*3.2);for(let ae of S){let et=ae.userData.s,m=.34+z*.37;ae.scale.x=m/.34,ae.position.x=-1.72+et*(.69-m/2)}L.intensity=Vt(L.intensity,H*(1-z)*(St.night?1.5:.7),G*4),he.visible&&he.scale.setScalar(Vt(he.scale.x,1,G*5));for(let ae of mt.values()){if(ae.g.visible=ae.state!=="shelf"||!!ae.home||ae.t<1,!ae.g.visible)continue;ae.size=Vt(ae.size,1,G*9),ae.g.scale.setScalar(ae.size);let et=it(ae);if(ae.t<1){ae.t=Math.min(1,ae.t+G/(ae.path.length>2?1.5:.65));let m=ae.path.length-1,T=ae.t*m,R=Math.min(m-1,Math.floor(T));ae.g.position.lerpVectors(ae.path[R]??et,ae.path[R+1]??et,Eg(T-R))}else{let m=ae.state==="shelf"&&(tn?.act==="cart:"+ae.cart.id||ae.pick)?.09:0;ae.up=Vt(ae.up,m,G*12),ae.g.position.copy(et),ae.g.position.z+=ae.up}ae.state==="held"&&!pn.matches?ae.g.rotation.y=Math.sin(D/1100)*.13:ae.g.quaternion.slerp(ae.state==="slot"?Oe:We,Math.min(1,G*8)),ae.dim=Vt(ae.dim??1,ae.state!=="shelf"?1:ae.match?Fn&&!ae.deep?.22:1:.13,G*8),ae.art.color.setScalar(ae.dim),ae.art.emissiveIntensity=Vt(ae.art.emissiveIntensity,ae.state==="held"?.6:.1*ae.dim,G*6)}if(vt<1){vt=Math.min(1,vt+G/1.1);let ae=Ft(Et),et=Eg(vt);ti.lerpVectors(Ze.eye,ae.eye,et),Bi.lerpVectors(Ze.aim,ae.at,et)}else{let ae=Ft(Et);ti.copy(ae.eye),Bi.copy(ae.at)}yn.lerp(pn.matches||su[Et].still?Ct(0,0,0):Nt,Math.min(1,G*3)),a.position.copy(ti),a.position.x+=yn.x*.1,a.position.y+=yn.y*.05,a.lookAt(Bi),s.render(r,a)}),{state:St,look:Ui,arrange:j,made:X,forget:B,send:nt,get view(){return Et},act:D=>Mi=D,over:D=>jt=D,foot:D=>{Math.abs(D-Dt)>2&&(Dt=D,_i())},every:D=>o.push(D),flip:(D,G)=>Me[D].to=G?.42:-.42,power:D=>pt.material.color.set(D?"#ff3b22":"#3a0a06"),side:D=>{D!==Lt&&(Lt=D,Ze={eye:ti.clone(),aim:Bi.clone()},_i(),vt=pn.matches?1:.35)},booklet:D=>{he.visible=!!D,D&&(te.map?.dispose(),te.map=fi(xg(D,ge)),te.needsUpdate=!0,he.scale.setScalar(.01))},dress:D=>{ge=D;for(let G of mt.values())!G.cart.own&&!G.cart.drawer&&k(G)},show:D=>{for(let[G,re]of mt)re.match=!D||D.has(G)},point:D=>{for(let[G,re]of mt)re.pick=G===D},where:D=>{let G=c.find(je=>je.userData.act===D),re=G.getWorldPosition(Ct(0,0,0)).project(a);return[(re.x+1)/2*innerWidth,(1-re.y)/2*innerHeight]},info:()=>s.info.render}}var au=(i,e,t,n,s,r=1)=>{let a=n+s+t*i/8;return{wide:i,lines:e,tall:t,paper:n,inks:s,turns:r,row:a,size:a*e/t*r}},Ag={"two-tone":au(96,116,2,1,1),"four-own":au(96,116,2,1,1,2),"fine-cells":au(80,96,1,0,10),"fine-four":au(80,96,1,0,10,2)},Jf=3579545/3/152;function Cg(i,e,t,n,s){let r=0,a=Math.floor(s/i.tall)*i.row,o=s%i.tall*i.wide+n;for(let c=0;c<2;c++){let l=t+c%i.turns*(i.size/i.turns)+a,h=i.paper?e[l]>>1:0,u=e[l+i.paper+i.inks+(o>>3)]>>7-(o&7)&1;r=r*16384+(u?e[l+i.paper+(n>>3)%i.inks]>>1:h)*128+h}return r}var cT=i=>[i>>21,i>>14&127,i>>7&127,i&127];function Rg(i){let e=i.map(n=>n.map(s=>(s/255)**2.2)),t=new Map;return n=>{let s=t.get(n);if(!s){let r=cT(n);t.size>1e5&&t.clear(),t.set(n,s=[0,1,2].map(a=>Math.round(255*(r.reduce((o,c)=>o+e[c][a],0)/4)**(1/2.2))))}return s}}var Dl=864e5,Ll=36e5;function ou({rate:i,zone:e,sessions:t,films:n},s){let r=((s+e*Ll)%Dl+Dl)%Dl,a=t.length-1;t.forEach((d,g)=>{r>=d.from*Ll&&(a=g)}),r<t[0].from*Ll&&(a=t.length-1);let o=t[a],c=(r-o.from*Ll+Dl)%Dl,l=s-c+((t[(a+1)%t.length].from-o.from+24)%24||24)*Ll,h=o.films.reduce((d,g)=>d+n[g].pictures,0),u=Math.floor(c/1e3*i),f=u%h;for(let d=0;d<o.films.length;d++){let g=o.films[d];if(f<n[g].pictures)return{film:g,picture:f,place:d,session:a,ends:l,next:o.films[(d+1)%o.films.length],turn:`${a}:${u-f}`};f-=n[g].pictures}}var Pg=[[0,0,0],[74,74,74],[111,111,111],[142,142,142],[170,170,170],[192,192,192],[214,214,214],[236,236,236],[72,72,0],[105,105,15],[134,134,29],[162,162,42],[187,187,53],[210,210,64],[232,232,74],[252,252,84],[124,44,0],[144,72,17],[162,98,33],[180,122,48],[195,144,61],[210,164,74],[223,183,85],[236,200,96],[144,28,0],[163,57,21],[181,83,40],[198,108,58],[213,130,74],[227,151,89],[240,170,103],[252,188,116],[148,0,0],[167,26,26],[184,50,50],[200,72,72],[214,92,92],[228,111,111],[240,128,128],[252,144,144],[132,0,100],[151,25,122],[168,48,143],[184,70,162],[198,89,179],[212,108,195],[224,124,210],[236,140,224],[80,0,132],[104,25,154],[125,48,173],[146,70,192],[164,89,208],[181,108,224],[197,124,238],[212,140,252],[20,0,144],[51,26,163],[78,50,181],[104,72,198],[127,92,213],[149,111,227],[169,128,240],[188,144,252],[0,0,148],[24,26,167],[45,50,184],[66,72,200],[84,92,214],[101,111,228],[117,128,240],[132,144,252],[0,28,136],[24,59,157],[45,87,176],[66,114,194],[84,138,210],[101,160,225],[117,181,239],[132,200,252],[0,48,100],[24,80,128],[45,109,152],[66,136,176],[84,160,197],[101,183,217],[117,204,235],[132,224,252],[0,64,48],[24,98,78],[45,129,105],[66,158,130],[84,184,153],[101,209,174],[117,231,194],[132,252,212],[0,68,0],[26,102,26],[50,132,50],[72,160,72],[92,186,92],[111,210,111],[128,232,128],[144,252,144],[20,60,0],[53,95,24],[82,126,45],[110,156,66],[135,183,84],[158,208,101],[180,231,117],[200,252,132],[48,56,0],[80,89,22],[109,118,43],[136,146,62],[160,171,79],[183,194,95],[204,216,110],[224,236,124],[72,44,0],[105,77,20],[134,106,38],[162,134,56],[187,159,71],[210,182,86],[232,204,99],[252,224,112]];function Ig(){let i=document.createElement("video");i.playsInline=i.muted=!0,i.crossOrigin="anonymous",i.preload="auto";let e="",t=0,n=0,s=!1;return{video:i,keep(r,a,o){let c=performance.now();if((r!==e||i.error&&c-t>3e3)&&(e=r,t=c,n=0,i.src=r),i.error||(o&&(i.volume=o),i.muted===!!o&&(i.muted=!o),i.paused&&!i.ended&&!s&&(s=!0,i.play().catch(()=>{i.muted=!0}).finally(()=>{setTimeout(()=>s=!1,300)})),i.readyState<1))return!1;let l=a-i.currentTime;if(Math.abs(l)>.6)!i.seeking&&c-n>1500&&a<i.duration-.1&&(n=c,i.currentTime=Math.max(0,a+.1));else{let h=Math.abs(l)>.05?1+Math.max(-.06,Math.min(.06,l/3)):1;i.playbackRate!==h&&(i.playbackRate=h)}return i.readyState>1&&!i.seeking},stop(){e&&(e="",i.pause(),i.removeAttribute("src"),i.load())}}}var fo="https://picture-house.retroverse.studio",ys=[{n:3,label:"2/3",name:"Games"},{n:4,look:"two-tone",name:"Two-tone"},{n:5,look:"four-own",name:"Four-tone"},{n:6,look:"fine-cells",name:"Fine cells"},{n:7,look:"fine-four",name:"Fine cells, four tones"},{n:8,look:"test-card",name:"Test card"},{n:9,look:"film",name:"Original"}],cu=new Image;cu.src="testcard.png";var fa=()=>ua==="test-card",hu=Ig(),ep=i=>ua==="film"&&!!i?.original,Ug=()=>kg(ua==="film"?"fine-cells":ua),Ng=0,Og=i=>!Yt?.screens?.length||Yt.screens.some(e=>e.id===i),hT={"four-own":"two-tone","fine-four":"fine-cells"},kg=i=>Og(i)?i:hT[i]??i,Bg=i=>i==="fine-cells"&&!Og(i)?"moviecart":i,zg=()=>{let i=Er();return!i||!ep(i.film)?(hu.stop(),!1):hu.keep(`${fo}/originals/${i.film.id}.mp4?v=${da}`,(i.picture+Fl()%864e5/1e3*Yt.rate%1)/Yt.rate,Ng)},Hg=(i,e)=>{Ng=e,i?zg():hu.stop()},ua="two-tone",tp=i=>{ua=i},Vg=()=>ua,Gg=i=>i==="test-card"?"Colour bars, greys and a circle, for setting up your television. Drawn by an Atari 2600.":i==="film"?"The film itself, as it was made, at the same moment as the other channels.":Yt?.screens?.find(e=>e.id===Bg(kg(i)))?.about??"",Qf=4,Wg=240,uT=Rg(Pg),Yt=null,qg=0,Mr=null,da=null,lu="",la=null,wr=new Map,uo=document.createElement("canvas"),Dg=uo.getContext("2d"),ca=new Map,Fl=()=>Date.now()+qg;async function Xg(){let i=async s=>{let r=await fetch(fo+s,{cache:"no-store"});if(!r.ok)throw new Error(s+" "+r.status);return r.json()},e=Date.now(),t=await i("/now"),n=Date.now();if(qg=t.time-(e+n)/2,da!==t.version){let s=await i("/programme.json");Yt={...s,zone:s.zone.hours},da=t.version,ca.clear(),wr.clear(),ha()}}function Yg(i){if(!wr.has(i)){let e={data:null};wr.set(i,e),wr.size>10&&wr.delete(wr.keys().next().value),fetch(fo+i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).then(t=>{e.data=new Uint8Array(t)}).catch(()=>setTimeout(()=>wr.delete(i),3e3))}return wr.get(i).data}var Zf=(i,e)=>Yg(`/reels/${Bg(Ug())}/${i.id}.reel?from=${e-e%Wg}&v=${da}`),Lg=i=>Yg(`/reels/sound/${i.id}.snd?v=${da}`),uu=i=>i.title+(i.year&&!i.guide?`, ${i.year}`:"");function Er(){if(!Yt)return null;let i=ou(Yt,Fl()),e=Yt.films[i.film];return{film:e,next:Yt.films[i.next],picture:i.picture,left:(e.pictures-i.picture)/Yt.rate,show:Yt.sessions[i.session].name}}var Kf=null,Fg=null;async function jg(){if(!Kf||Fg!==da){let i=da,e=await fetch(fo+"/stories.json",{cache:"no-store"});if(!e.ok)throw new Error("stories "+e.status);Kf=await e.json(),Fg=i}return Kf}function $g(i=14){if(!Yt)return[];let e=[],t=Fl();for(let n=0;n<i*3&&e.length<i;n++){let s=ou(Yt,t),r=Yt.films[s.film],a=t-s.picture/Yt.rate*1e3,o=Math.min(s.ends,a+r.pictures/Yt.rate*1e3);(!r.guide||!e.length)&&e.push({film:r,starts:a,stops:o,show:Yt.sessions[s.session].name}),t=o+40}return e}function Jg(i,e,t){if(fa())return!cu.complete||!cu.naturalWidth?!1:(i.imageSmoothingEnabled=!1,i.fillStyle="#000",i.fillRect(0,0,e,t),i.drawImage(cu,0,t*.045,e,t*.91),!0);let n=Er(),s=Ag[Ug()];if(!n)return!1;if(ep(n.film))return zg()?(i.imageSmoothingEnabled=!0,i.drawImage(hu.video,0,0,e,t),lu="",!0):!1;let r=Zf(n.film,n.picture),a=n.picture+8*Yt.rate;a<n.film.pictures?Zf(n.film,a):Zf(n.next,0);let o=ua+n.film.id+":"+n.picture;if(r&&o!==lu){lu=o,(!la||uo.width!==s.wide||uo.height!==s.lines)&&(uo.width=s.wide,uo.height=s.lines,la=Dg.createImageData(s.wide,s.lines));for(let c=0,l=0;c<s.lines;c++)for(let h=0;h<s.wide;h++,l+=4){let u=uT(Cg(s,r,n.picture%Wg*s.size,h,c));la.data[l]=u[0],la.data[l+1]=u[1],la.data[l+2]=u[2],la.data[l+3]=255}Dg.putImageData(la,0,0)}return lu?(i.imageSmoothingEnabled=!1,i.drawImage(uo,0,0,e,t),!0):!1}function ha(){Mr&&(Mr.node.stop(),Mr=null)}function dT(i,e,t){if(ca.has(e))return ca.get(e);let n=Math.floor((e.pictures/Yt.rate-Qf)*Jf),s=Jf/i.sampleRate,r=i.createBuffer(1,Math.floor(n/s),i.sampleRate),a=r.getChannelData(0);for(let o=0;o<a.length;o++){let c=Math.floor(o*s);a[o]=((t[c>>1]>>(c&1?0:4)&15)-7.5)/7.5}return ca.size>3&&ca.delete(ca.keys().next().value),ca.set(e,r),r}function Zg(i,e){if(!Yt||i?.state!=="running")return ha();let t=ou(Yt,Fl()),n=Yt.films[t.film],s=Yt.films[t.next];if(ep(n))return ha();s.sound&&Lg(s);let r=(t.picture+Fl()%864e5/1e3*Yt.rate%1)/Yt.rate-Qf;Mr&&(Mr.film!==n||Math.abs(i.currentTime-Mr.from-r)>.12)&&ha();let a=n.sound&&Lg(n);if(Mr||!a||r>n.pictures/Yt.rate-Qf-.1)return;let o=i.createBufferSource();o.buffer=dT(i,n,a),o.connect(e),o.start(i.currentTime+Math.max(0,-r),Math.max(0,r)),Mr={film:n,from:i.currentTime-r,node:o}}var Ul=["Swirl","Silk","Julia","Mandala","Ribbons","Deep dive","Lava lamp"];var Kg=[0,.7,.8,.45,0,.8,.35],Nl=512,pT=`#version 300 es
in vec2 at; out vec2 uv; void main() { uv = at * .5 + .5; gl_Position = vec4(at, 0., 1.); }`,Qg=`#version 300 es
precision highp float; in vec2 uv; out vec4 ink; uniform sampler2D before, sound; uniform vec2 size; uniform float t, bass, mid, high, beat, soft, drift, melt, k, folds; uniform int a, b;
#define TAU 6.2831853
float wave(float x) { return texture(sound, vec2(x, .5)).r; }
float ends(float x) { return smoothstep(0., .12, x) * smoothstep(1., .88, x); }
mat2 turn(float x) { float c = cos(x), s = sin(x); return mat2(c, -s, s, c); }
vec3 pal(float x) { return mix(vec3(.5), vec3(.76, .72, .78), soft) + mix(.5, .24, soft) * cos(TAU * (x + vec3(0., .33, .67) + drift)); }`,mT=`${Qg}
vec3 swirl(vec2 p) {
  float r = length(p), way = atan(p.y, p.x), asp = size.x / size.y; vec2 q = turn((.010 * sin(t * .21) + .022 * sin(r * 2.6 - t * .5) + .01 * mid) * k) * p * (1. - (.009 + .016 * bass) * k);
  vec3 was = texture(before, q / vec2(asp, 1.) * .5 + .5).rgb; was = mix(was, was.gbr, .0015 * k) * pow(.991, k); float grey = dot(was, vec3(.333)); was = max(vec3(0.), mix(vec3(grey), was, 1. + .006 * k)); // keeps the colour in
  float d = abs(r - .34 - .1 * bass - .3 * wave(abs(way) / 3.1416)), e = abs(r - .75 - .2 * wave(1. - abs(way) / 3.1416));
  was = max(was, pal(t * .09 - r * 1.6 + .08 * sin(way * 3. + t)) * smoothstep(.42 + .1 * bass, .05, r) * .8);
  return max(was, pal(t * .06 + way / TAU) * smoothstep(.035, 0., d)) + pal(t * .06 + .5 - way / TAU) * smoothstep(.02, 0., e) * .1 * k;
}
vec3 silk(vec2 p) {
  vec2 q = p * 1.2; for (float i = 1.; i < 7.; i++) q += .62 / i * sin(i * q.yx * 1.15 + t * vec2(.31, .23) + vec2(1.7, .9) * i + bass * .5);
  float v = sin(q.x * 1.4 + q.y); return pal(v * .28 + q.y * .09 + t * .025) * (.82 + .18 * sin(q.x * 3. - q.y * 2. + t * .4));
}
vec3 julia(vec2 p) {
  float w = t * .055 + 2.2, n = 0., trap = 9.; vec2 c = (.7885 - .01 * beat) * vec2(cos(w), sin(w)), z = turn(t * .04) * p * (1.12 - .1 * bass); bool out1 = false;
  for (int i = 0; i < 90; i++) { z = vec2(z.x * z.x - z.y * z.y, 2. * z.x * z.y) + c; trap = min(trap, abs(z.x + z.y)); if (dot(z, z) > 64.) { out1 = true; break; } n++; }
  if (!out1) return pal(trap * 1.5 + t * .05) * .8; n -= log2(log2(dot(z, z))) - 2.; return pal(sqrt(max(n, 0.)) * .17 + t * .04 + high * .1) * smoothstep(-1., 7., n);
}
vec3 mandala(vec2 p) {
  p = turn(t * .07) * p; float r = length(p) + 1e-4, seg = TAU / folds, way = abs(mod(atan(p.y, p.x), seg) - seg * .5); vec2 q = r * vec2(cos(way), sin(way)) * (2.1 - .3 * bass) - vec2(1. + .3 * sin(t * .17), .2 * cos(t * .13));
  for (float i = 1.; i < 5.; i++) q = abs(turn(.5 + t * .03) * q) - .36 / i + .12 * sin(q.yx * 2.4 + t * .4);
  float ring = sin(9. * log(r + .06) - t * 1.3 + 2.4 * wave(way / seg * 2.)); return pal(length(q) * .55 + ring * .1 - t * .05) * (.74 + .2 * ring + .1 * cos(q.x * 9.));
}
vec3 ribbons(vec2 p) {
  vec3 c = pal(uv.y * .3 + t * .02 + .5) * mix(.1, .26, uv.y); for (float i = 0.; i < 9.; i++) { float s = wave(fract(uv.x * .5 + i * .055)) * ends(uv.x), y = sin(p.x * (.62 + .11 * i) + t * (.35 + .06 * i) + i * .8) * .36 + (i - 4.) * .09 + s * (.18 + .05 * i), d = abs(p.y - y); c += pal(i * .1 + uv.x * .3 + t * .035) * (.011 / (d + .011) * .8 + smoothstep(.2, 0., d) * .13); }
  return 1. - exp(-c * 1.25);
}
vec3 dive(vec2 p) {
  float s = exp(mix(.1, -6.3, .5 - .5 * cos(t * .045 + .6))) * (1. - .06 * bass), n = 0.; vec2 c = mix(vec2(-.6, 0.), vec2(-.743643887, .131825904), smoothstep(1., .25, s)) + turn(t * .035) * p * s, z = vec2(0.); bool out1 = false;
  for (int i = 0; i < 190; i++) { z = vec2(z.x * z.x - z.y * z.y, 2. * z.x * z.y) + c; if (dot(z, z) > 64.) { out1 = true; break; } n++; }
  if (!out1) return pal(t * .05 + .5) * .16; n -= log2(log2(dot(z, z))) - 2.; return pal(sqrt(max(n, 0.)) * .22 - t * .06) * smoothstep(-1., 5., n);
}
vec3 lava(vec2 p) {
  float f = 0., asp = size.x / size.y; for (float i = 0.; i < 10.; i++) { vec2 at = vec2(sin(i * 2.4 + t * .11) * asp * .72, sin(t * (.15 + .021 * i) + i * 1.9) * 1.05); float r = .17 + .07 * sin(i * 3.1) + .05 * bass; vec2 d = p - at + .05 * sin(p.yx * 4. + t * .5); f += r * r / (dot(d, d) + .002); }
  float in1 = smoothstep(.93, 1.07, f); return mix(pal(uv.y * .3 + .55 + t * .02) * (.2 + .3 * min(f, 1.)), pal(min(f, 4.) * .09 + uv.y * .4 + t * .03), in1);
}
vec3 one(int n, vec2 p) { return n == 0 ? swirl(p) : n == 1 ? silk(p) : n == 2 ? julia(p) : n == 3 ? mandala(p) : n == 4 ? ribbons(p) : n == 5 ? dive(p) : lava(p); }
void main() { vec2 p = (uv * 2. - 1.) * vec2(size.x / size.y, 1.); vec3 c = one(a, p); if (melt > 0.) c = mix(c, one(b, p), melt); ink = vec4(clamp(c, 0., 1.), 1.); }`,_T=`${Qg} uniform float scope;
void main() {
  vec3 c = texture(before, uv).rgb; float y = wave(uv.x) * .42 * ends(uv.x), rise = (wave(uv.x + .004) * ends(uv.x + .004) - wave(uv.x - .004) * ends(uv.x - .004)) * .42 / (.016 * size.x / size.y), d = abs(uv.y * 2. - 1. - y) / sqrt(1. + rise * rise);
  c = mix(c, vec3(1., .98, .94), clamp(smoothstep(.009, .003, d) * .95 + .008 / (d + .012) * .55, 0., 1.) * scope); c *= 1. - .3 * dot(uv - .5, uv - .5) * 2.;
  ink = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + fract(t)) * 43758.5453) - .5) / 160., 1.);
}`;function ex(i,e){let t=i.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!t)return null;let n=matchMedia("(prefers-reduced-motion: reduce)"),s=!!t.getExtension("EXT_color_buffer_float")||!!t.getExtension("EXT_color_buffer_half_float"),r=ke=>{let Ve=t.createProgram();for(let[le,Pe]of[[t.VERTEX_SHADER,pT],[t.FRAGMENT_SHADER,ke]]){let Re=t.createShader(le);if(t.shaderSource(Re,Pe),t.compileShader(Re),!t.getShaderParameter(Re,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(Re));t.attachShader(Ve,Re)}t.bindAttribLocation(Ve,0,"at"),t.linkProgram(Ve);let W={};return{p:Ve,at:le=>W[le]??=t.getUniformLocation(Ve,le)}},a=r(mT),o=r(_T);t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let c=()=>{let ke=t.createTexture();t.bindTexture(t.TEXTURE_2D,ke);for(let[Ve,W]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,Ve,W);return ke},l=new Float32Array(Nl),h=c(),u=[0,1].map(()=>({x:c(),f:t.createFramebuffer()})),f=new Uint8Array(1024),d=new Uint8Array(512),g=1,x=0,_=0,p=0,A=0,w=Math.random()*200,v=Math.random(),I=0,P=0,F=0,O=.3,M=0,S=1.5,L=0,z=0,H=0,J=0,$=6,q=0,de=()=>{};function Q(){let ke=Math.min(devicePixelRatio||1,2),Ve=Math.round(innerWidth*ke),W=Math.round(innerHeight*ke);(i.width!==Ve||i.height!==W)&&(i.width=Ve,i.height=W);let le=Math.min(1,1500/Math.max(Ve,W))*g,Pe=Math.max(2,Math.round(Ve*le)),Re=Math.max(2,Math.round(W*le));if(!(Pe===x&&Re===_)){x=Pe,_=Re;for(let{x:Be,f:gt}of u)t.bindTexture(t.TEXTURE_2D,Be),s?t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,x,_,0,t.RGBA,t.HALF_FLOAT,null):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,x,_,0,t.RGBA,t.UNSIGNED_BYTE,null),t.bindFramebuffer(t.FRAMEBUFFER,gt),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Be,0),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT)}}function we(ke,Ve){let W=e(),le=(K,se,ee,oe)=>K+(se-K)*(1-Math.exp(-ke*(se>K?ee:oe))),Pe=.25+.15*Math.sin(Ve*.9),Re=.25+.1*Math.sin(Ve*.61),Be=.15;if(W){W.getByteTimeDomainData(f),W.getByteFrequencyData(d);let K=(se,ee)=>{let oe=0;for(let Ae=se;Ae<ee;Ae++)oe+=d[Ae];return oe/(ee-se)/255};Pe=K(1,6),Re=K(6,60),Be=K(60,220)}let gt=0,dt=.02;if(W){for(let K=1;K<480;K++)if(f[K-1]<128&&f[K]>=128){gt=K;break}for(let K of f)dt=Math.max(dt,Math.abs(K-128)/128);S+=(Math.min(7,.8/dt)-S)*Math.min(1,ke*3)}let C=Array.from({length:Nl},(K,se)=>W?(f[gt+se]-128)/128*S:.35*Math.sin(se*.05+Ve*1.4)*Math.sin(se*.011-Ve*.5));for(let K=0;K<Nl;K++){let se=0,ee=0;for(let oe=Math.max(0,K-11);oe<=Math.min(Nl-1,K+11);oe++)se+=C[oe],ee++;l[K]+=(se/ee-l[K])*(1-Math.exp(-ke*16))}O=le(O,Pe,.8,.8),M=le(M,Math.max(0,Math.min(1,(Pe-O)*5)),9,2.5),I=le(I,Pe,8,3),P=le(P,Re,6,3),F=le(F,Be,6,3)}function Ce(ke,Ve,W){t.useProgram(ke.p),t.bindFramebuffer(t.FRAMEBUFFER,Ve?.f??null);let[le,Pe]=Ve?[x,_]:[i.width,i.height];t.viewport(0,0,le,Pe),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,h),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,W.x),t.uniform1i(ke.at("before"),0),t.uniform1i(ke.at("sound"),1),t.uniform2f(ke.at("size"),le,Pe);let Re=H*H*(3-2*H),Be={t:w,bass:I,mid:P,high:F,beat:M,drift:v,folds:$,melt:Re,k:Math.min(3,Ne*60),soft:.5+.5*Math.sin(w*.045),scope:Kg[L]*(1-Re)+Kg[z]*Re};for(let gt in Be)t.uniform1f(ke.at(gt),Be[gt]);t.uniform1i(ke.at("a"),L),t.uniform1i(ke.at("b"),z),t.drawArrays(t.TRIANGLES,0,3)}let Ne=1/60;function ot(ke){p=requestAnimationFrame(ot);let Ve=(ke-A)/1e3;A=ke,Ne=Math.min(.1,Math.max(.001,Ve)),Q(),we(Ne,ke/1e3);let W=n.matches?.3:1;w+=Ne*W*(.55+1.1*P+.5*M),v+=Ne*W*(.008+.02*M),q=Ve>.024&&Ve<.5?q+1:Math.max(0,q-.5),q>40&&g>.35&&(g*=.75,q=0),J+=Ne,H>0||z!==L?(H=Math.min(1,H+Ne/4),H>=1&&(L=z,H=0,J=0)):J>26&&xt(0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,h),t.texImage2D(t.TEXTURE_2D,0,t.R16F,Nl,1,0,t.RED,t.FLOAT,l),Ce(a,u[1],u[0]),u.reverse(),Ce(o,null,u[0])}function xt(ke){H>.5&&(L=z);let Ve=Ul.length;if(z=ke?(z+ke+Ve)%Ve:(L+1+Math.floor(Math.random()*(Ve-1)))%Ve,z===L){H=0;return}H=.001,z===3&&($=[5,6,8,10][Math.floor(Math.random()*4)]),de(Ul[z])}return{next:xt,start(ke){de=ke,!p&&(A=performance.now(),J=0,q=0,p=requestAnimationFrame(ot),de(Ul[z]))},stop(){cancelAnimationFrame(p),p=0},set(ke){L=z=ke,H=0,J=0,de(Ul[ke])},state:()=>({name:Ul[z],running:!!p,fine:g,wide:x,bass:I,mid:P,beat:M,melt:H})}}var ix="https://radio.retroverse.studio",nx="https://switchbox-radio.retroverse.studio/",gT=[[2,"Test Pattern"],[6,"Breakfast"],[10,"Music"],[12,"Afternoon"],[18,"Cartridge Classics"],[21,"Late Night"]],ip=36e5,Rn=new Audio;Rn.crossOrigin="anonymous";Rn.preload="none";var an=null,pa=null,po=null,kl=0,Bl=!1;async function sx(){try{let i=await fetch(ix+"/np/now-playing.json",{cache:"no-store"});if(!i.ok)throw 0;let e=await i.json();an=e.now&&Date.now()/1e3-e.now.started<1200?e:null}catch{an=null}return an}function rx(i,e){return pa||(pa=i.createAnalyser(),pa.fftSize=1024,po=new Uint8Array(pa.fftSize),i.createMediaElementSource(Rn).connect(pa).connect(e)),Bl=!0,Rn.src=ix+"/live",Rn.play().catch(()=>{Bl=!1})}function zl(){Bl=!1,Rn.src&&(Rn.pause(),Rn.removeAttribute("src"),Rn.load())}var Tr=()=>Bl&&!Rn.paused&&Rn.readyState>2,sp=()=>Bl&&!Tr(),ax=()=>Tr()?pa:null,rp=()=>kl;function ox(){let i=Math.floor((Date.now()+8*ip)/864e5)*864e5-8*ip,e=[0,1].flatMap(n=>gT.map(([s,r])=>({name:r,starts:i+(n*24+s)*ip}))),t=e.findIndex(n=>n.starts>Date.now());return e.slice(t,t+3)}var tx='"Avenir Next Condensed", "Arial Narrow", Arial, sans-serif',Ol=0,np=1.5;function lx(i,e,t,n,s){if(i.fillStyle=s?"#1b0d02":"#0b0602",i.fillRect(0,0,e,t),i.textBaseline="middle",i.fillStyle=s?"#ffb43c":"#5b3510",i.font=`700 25px ${tx}`,i.fillText("SWITCHBOX RADIO",18,26),i.textAlign="right",i.fillText(s?Tr()?(an?.show??"ON AIR").toUpperCase():sp()?"TUNING IN":"READY":"OFF",e-18,26),i.textAlign="left",!s){kl=0;return}let r=an?.now,a=r?[r.title,r.game].filter(Boolean).join("   \xB7   "):"The station is not answering";i.font=`800 42px ${tx}`,i.fillStyle="#ffd891";let o=i.measureText(a).width,c=e-36;i.save(),i.beginPath(),i.rect(18,44,c,56),i.clip(),o<=c?(Ol=0,i.fillText(a,18,73)):(Ol=(Ol+n*42)%(o+90),i.fillText(a,18-Ol,73),i.fillText(a,18-Ol+o+90,73)),i.restore(),i.strokeStyle="rgba(255,180,60,.16)",i.lineWidth=1,i.beginPath();for(let u=18;u<e;u+=43)i.moveTo(u,106),i.lineTo(u,t-10);for(let u of[106,142,t-14])i.moveTo(18,u),i.lineTo(e-18,u);i.stroke();let l=142,h=0;if(i.strokeStyle="#ffb43c",i.shadowColor="#ff8a1c",i.shadowBlur=9,i.lineWidth=3,i.beginPath(),Tr()){pa.getByteTimeDomainData(po);let u=0;for(let g=1;g<400;g++)if(po[g-1]<128&&po[g]>=128){u=g;break}let f=560,d=.02;for(let g of po)d=Math.max(d,Math.abs(g-128)/128);np+=(Math.min(9,.85/d)-np)*.06;for(let g=0;g<f;g++){let x=(po[u+g]-128)/128;h+=x*x;let _=18+g/(f-1)*c,p=l-Math.max(-1,Math.min(1,x*np))*33;g?i.lineTo(_,p):i.moveTo(_,p)}kl=Math.max(Math.sqrt(h/f),kl*.9)}else kl=0,i.moveTo(18,l),i.lineTo(e-18,l);i.stroke(),i.shadowBlur=0}var Qm={};wd(Qm,{flip:()=>ic,isRunning:()=>$m,pause:()=>Uo,press:()=>Jm,resume:()=>tc,screen:()=>xd,start:()=>Zm,stop:()=>ec,volume:()=>Km});var WP=Rb(Kv(),1),qP=i=>{let e=i;for(;e&&typeof e!="function";)e=e.Stellerator??e.default;return e},XP=qP(WP),Kl=document.getElementById("tube"),YP=Kl.getContext.bind(Kl);Kl.getContext=(i,e)=>YP(i,{...e,preserveDrawingBuffer:!0});var eb=new EventTarget,jP={left:37,right:39,up:38,down:40,fire:32,left2:74,right2:76,up2:73,down2:75,fire2:66},Rs=null,Ql=!1,Qv=Promise.resolve(),gd=i=>Qv=Qv.catch(()=>{}).then(i),xd=Kl,$m=()=>Ql,Jm=(i,e)=>{let t=new Event(e?"keydown":"keyup");Object.assign(t,{keyCode:jP[i],shiftKey:!1,ctrlKey:!1,altKey:!1}),eb.dispatchEvent(t)},Zm=(i,e,t,n,s="ntsc",r=!1,a=!0)=>gd(async()=>{if(Rs??=new XP(Kl,"emulator-worker.js",{keyboardTarget:eb,fullscreenViaKeyboard:!1,pauseViaKeyboard:!1,resetViaKeyboard:!1,enableGamepad:!0,enableTouch:!1,tvEmulation:"composite",scalingMode:"qis",phosphorLevel:.5,scanlineLevel:0}),Rs.setVolume(t),await Rs.run(i,s,{...e&&{cartridgeType:e},...r&&s!=="ntsc"&&{frameStart:20},...a||{emulatePaddles:!1}})==="error")throw Rs.lastError()??new Error("The cartridge would not start.");Ql=!0,Rs.resize();for(let c of["color","left","right"])ic(c,n[c])}),ec=()=>gd(async()=>{Ql=!1,await Rs?.stop()}),Uo=()=>gd(()=>Ql&&Rs.pause()),tc=()=>gd(()=>Ql&&Rs.resume()),Km=i=>Rs?.setVolume(i);function ic(i,e){let t=Rs?.getControlPanel();t&&{color:()=>t.color().toggle(!e),left:()=>t.difficultyPlayer1().toggle(!e),right:()=>t.difficultyPlayer2().toggle(!e),select:()=>t.select().toggle(e),reset:()=>t.reset().toggle(e)}[i]?.()}var Vr="retroverse",e_="yours";var $P={"two-voices":"Two Voices","deep-six":"The Deep Six",labs:"Hands-on Labs",keepers:"Keepers",fortune:"The Fortune Machines"},JP=i=>"drawer-"+i,Li=i=>i.startsWith("drawer-"),nc=i=>i.startsWith("own-"),No=(i,e)=>typeof i=="string"&&i.trim()?i.trim().slice(0,40):e,tb=(i,e)=>{let t=1;for(;e(i+t);)t++;return i+t},Ki=(i,e)=>i.shelves.find(t=>t.id===e);function Zn(i,e){let t=r=>i.shelves.find(a=>a.items.includes(r)),n=t(e);if(n)return{shelf:n.id,drawer:null};let s=Object.keys(i.drawers).find(r=>i.drawers[r].items.includes(e));return s?{shelf:t(s)?.id,drawer:s}:null}var sc=(i,e)=>e.drawer?i.drawers[e.drawer]:Ki(i,e.shelf),ib=i=>i.shelves.flatMap(e=>e.items.flatMap(t=>Li(t)?i.drawers[t].items:[t]));function Hr(i,e){for(let t of[...i.shelves,...Object.values(i.drawers)])t.items=t.items.filter(n=>n!==e);i.hidden=i.hidden.filter(t=>t!==e)}function Oo(i,e){let t={id:tb("shelf-",n=>Ki(i,n)),name:No(e,"Shelf "+(i.shelves.length+1)),items:[]};return i.shelves.push(t),t}function Gr(i,e,t){let n=e.name.replace(/ \d+$/,""),s=+(e.name.match(/ (\d+)$/)?.[1]??1),r=e,a=s;for(;r.items.length>=47;){let o=`${n} ${++a}`;r=i.shelves.find(c=>c.name===o)??Oo(i,o)}return r.items.push(t),r}function yd(i,e,t){Hr(i,e);let n=nc(e)?e_:Vr,s=nc(e)?"Your cartridges":"RetroVerse",r=t[e],a=r&&JP(r),o=()=>Ki(i,n)??i.shelves.find(c=>c.items.length<47)??Oo(i,s);if(a&&(i.drawers[a]||(i.drawers[a]={name:$P[r]??r,items:[]},Gr(i,o(),a)),i.drawers[a].items.length<48)){i.drawers[a].items.push(e);return}Gr(i,o(),e)}var t_=i=>Object.fromEntries(i.filter(e=>e.set).map(e=>[e.id,e.set])),i_=(i,e=[])=>vd({shelves:[{id:Vr,name:"RetroVerse",items:[]},{id:e_,name:"Your cartridges",items:[]}],drawers:{},hidden:[]},i,e);function vd(i,e,t=[]){let n=new Set([...e.map(u=>u.id),...t]),s=new Set,r=t_(e),a=u=>Array.isArray(u)?u:[],o=u=>a(u).filter(f=>n.has(f)&&!s.has(f)&&s.add(f)),c={shelves:[],drawers:{},hidden:o(i?.hidden)},l=i?.drawers&&typeof i.drawers=="object"?i.drawers:{},h=[];for(let u of a(i?.shelves)){if(!u||typeof u.id!="string"||Ki(c,u.id))continue;let f=[];for(let x of a(u.items))typeof x=="string"&&(Li(x)?Object.hasOwn(l,x)&&l[x]&&!c.drawers[x]&&(c.drawers[x]={name:No(l[x].name,"Drawer"),items:o(l[x].items)},h.push(...c.drawers[x].items.splice(48)),f.push(x)):f.push(...o([x])));let d=f.splice(47),g={id:u.id,name:No(u.name,"Shelf"),items:f};c.shelves.push(g),d.length&&h.push(...d.map(x=>[x,g]))}c.shelves.length||c.shelves.push({id:Vr,name:"RetroVerse",items:[]});for(let u of h)Array.isArray(u)?Gr(c,u[1],u[0]):yd(c,u,r);for(let u of n)s.has(u)||yd(c,u,r);return c}var nb=(i,e)=>e.shelf!==Vr&&Ki(i,e.shelf)||Ki(i,e_)||i.shelves.find(t=>t.id!==Vr)||Oo(i,"Your cartridges");function sb(i,e,t){return Hr(i,e),Gr(i,t,e)}function n_(i,e,t){let n=tb("drawer-own-",s=>i.drawers[s]);return i.drawers[n]={name:No(t,"Drawer"),items:[]},Gr(i,e,n),n}function rb(i,e,t){let n=0;if(!Li(t)){let r=Ki(i,t);if(!r)return e.length;for(let a of e)r.items.includes(a)||(Hr(i,a),Gr(i,r,a));return 0}let s=i.drawers[t];if(!s)return e.length;for(let r of e.filter(a=>a!==t)){let a=Li(r)?[...i.drawers[r].items]:[r];for(let o of a)s.items.includes(o)||(s.items.length>=48?n++:(Hr(i,o),s.items.push(o)));Li(r)&&!i.drawers[r].items.length&&(Hr(i,r),delete i.drawers[r])}return n}function ab(i,e,t){let n=sc(i,t);n.items=[...n.items.filter(s=>e.includes(s)),...n.items.filter(s=>!e.includes(s))]}function ob(i,e,t){let n=sc(i,e);n.items=[...n.items].sort((s,r)=>t(s).localeCompare(t(r),void 0,{numeric:!0,sensitivity:"base"}))}function lb(i,e){for(let t of e){let n=Li(t)?[...i.drawers[t].items]:[t];Hr(i,t),Li(t)&&delete i.drawers[t];for(let s of n)Hr(i,s),i.hidden.push(s)}}var s_=(i,e,t)=>{for(let n of e)yd(i,n,t_(t))},cb=(i,e)=>Hr(i,e);function hb(i,e,t){let n=Li(e)?i.drawers[e]:Ki(i,e);n&&(n.name=No(t,n.name))}function ub(i,e,t){if(Li(e)){let r=Ki(i,Zn(i,e).shelf),a=r.items.indexOf(e),o=i.drawers[e].items;r.items.splice(a,1,...o),delete i.drawers[e];for(let c of r.items.splice(47))Gr(i,r,c);return!0}if(i.shelves.length<2)return!1;let n=Ki(i,e);i.shelves=i.shelves.filter(r=>r!==n);let s=t_(t);for(let r of n.items)Li(r)?Gr(i,i.shelves[0],r):yd(i,r,s);return!0}var ZP=i=>{let e="";for(let t=0;t<i.length;t+=32768)e+=String.fromCharCode(...i.subarray(t,t+32768));return btoa(e)},KP=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),r_=i=>i>=1024&&i<=1<<20;async function a_(i){return"own-"+[...new Uint8Array(await crypto.subtle.digest("SHA-256",i)).subarray(0,8)].map(t=>t.toString(16).padStart(2,"0")).join("")}var db=(i,e)=>JSON.stringify({switchbox:1,saved:new Date().toISOString(),layout:i,roms:e.map(({id:t,name:n,bytes:s})=>({id:t,name:n,data:ZP(s)}))});async function fb(i){let e;try{e=JSON.parse(i)}catch{throw new Error("not a shelf")}if(e?.switchbox!==1||!Array.isArray(e.layout?.shelves))throw new Error("not a shelf");let t=[],n=new Map;for(let a of Array.isArray(e.roms)?e.roms:[])try{let o=KP(a.data);if(!r_(o.length))continue;let c=await a_(o);typeof a.id=="string"&&n.set(a.id,c),t.push({id:c,name:No(a.name,"My cartridge"),bytes:o})}catch{}let s=a=>Array.isArray(a)?a.map(o=>n.get(o)??o):[];return{layout:{shelves:e.layout.shelves.map(a=>({...a,items:s(a?.items)})),drawers:Object.fromEntries(Object.entries(e.layout.drawers??{}).map(([a,o])=>[a,{...o,items:s(o?.items)}])),hidden:s(e.layout.hidden)},roms:t}}function pb(i){let e=i.replace(/\.[^.]*$/,"").replace(/_+/g," ").replace(/\s*[([].*$/,"");return/\s/.test(e.trim())||(e=e.replace(/-+/g," ")),e=e.replace(/^(.*), (The|A|An)$/i,"$2 $1").replace(/\s+/g," ").trim(),e.slice(0,40).trim()||"My cartridge"}var _b=null,gb=!1,mb=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)}),eI=()=>new Promise((i,e)=>{let t=indexedDB.open("switchbox",1);t.onupgradeneeded=()=>{t.result.createObjectStore("roms",{keyPath:"id"}),t.result.createObjectStore("things")},t.onsuccess=()=>i(t.result),t.onerror=t.onblocked=()=>e(t.error)}),o_=(i,e)=>new Promise((t,n)=>{if(!gb)return n(new Error("nothing is kept"));let s=_b.transaction(i,"readwrite");e(s.objectStore(i)),s.oncomplete=()=>t(),s.onerror=s.onabort=()=>n(s.error)});async function xb(){let i=new Promise((e,t)=>setTimeout(()=>t(new Error("too slow")),4e3));try{return await Promise.race([i,(async()=>{let e=await eI(),t=e.transaction(["roms","things"]),[n,s]=await Promise.all([mb(t.objectStore("roms").getAll()),mb(t.objectStore("things").get("layout"))]);return _b=e,{roms:n,layout:s}})()]).then(e=>(gb=!0,e))}catch(e){return console.warn("keep",e),{roms:[],layout:null}}}var yb=i=>o_("things",e=>e.put(i,"layout")),bd=({id:i,name:e,bytes:t})=>o_("roms",n=>n.put({id:i,name:e,bytes:t})),vb=i=>o_("roms",e=>e.delete(i)),l_=()=>navigator.storage?.persist?.().catch(()=>{});var Te=i=>document.getElementById(i),ie=(i,e="",t={},...n)=>{let s=Object.assign(document.createElement(i),{textContent:e},t);return n.length&&s.append(...n),s},Ps=i=>/^https:\/\//.test(i??"")?i:null,Qi=(i,e)=>ie("a",i,{href:e,target:"_blank",rel:"noopener"}),Mt=(i,e,t)=>ie("button",i,{type:"button",onclick:e,className:t?"main":""}),c_=i=>new Date(i).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),[iI,bi]=di(640,480),[nI,sI]=di(512,192),Dn=Te("stage"),Ee;try{Ee=Tg(Dn,iI,nI,ys)}catch(i){console.warn(i),document.body.classList.add("plain"),Te("flat").hidden=!1}Ee&&rI();function rI(){let i="tv",e=!1,t=.7,n=.7,s=!1,r=null,a=null,o=[],c=null,l=null,h=!1,u="",f=0,d=!1,g=!0,x=null,_="couch",p={color:!0,left:!1,right:!1};function A(){if(!r){r=new AudioContext,a={tv:r.createGain(),radio:r.createGain(),tone:r.createGain()};let m=r.createBiquadFilter();m.frequency.value=5e3,a.tv.connect(m).connect(r.destination),a.radio.connect(r.destination),a.tone.connect(r.destination),v()}r.resume()}let w=(m=t)=>x==="trailer"||x==="tune"?0:m;function v(){Ee.state.volume=i==="radio"?n:t,a&&(a.tv.gain.value=e?w()*.6:0,a.radio.gain.value=w(n),a.tone.gain.value=w()),Km(w()*.7)}let I=null;function P(m){if(m&&!I){A();let T=r.createOscillator(),R=r.createGain();T.type="square",T.frequency.value=3579545/114/32,R.gain.value=.08,T.connect(R).connect(a.tone),T.start(),I=T}else!m&&I&&(I.stop(),I=null)}setInterval(()=>{I&&!(i==="tv"&&fa()&&g)&&(P(!1),H()),i==="tv"&&e&&g&&!fa()?Zg(r,a?.tv):ha(),Hg(i==="tv"&&g,e?w()*.6:0)},200);let F=()=>Tr()||sp(),O=()=>{A(),F()||rx(r,a.radio)};function M(m){s=m,Te("along").querySelector("input").checked=m,i!=="radio"&&(m?(O(),Me("radio")):(zl(),x==="song"&&Nt())),H()}Te("along").querySelector("input").onchange=m=>M(m.target.checked),Te("onair").onclick=()=>jt("song");function S(m,T,R){Te("title").textContent!==m&&(Te("title").textContent=m),Te("about").textContent!==T&&(Te("about").textContent=T);let Z=R.map(Ue=>Ue.textContent+(Ue.href??"")).join("|");if(Te("do").dataset.key===Z)return;let pe=[...Te("do").children].indexOf(document.activeElement);Te("do").dataset.key=Z,Te("do").replaceChildren(...R),pe>=0&&Te("do").children[Math.min(pe,R.length-1)]?.focus()}let L=()=>["tv","radio","console"].includes(Ee.view)?Mt("Sit back",()=>dt("couch")):Mt("Move closer",()=>dt(i==="radio"?"radio":"tv")),z=m=>{let T=R=>(R??"").replace(/[?#].*$/,"").replace(/\/$/,"");return/^https:\/\/two-voices\./.test(m?.link??"")?o.find(R=>R.set==="two-voices"&&R.tags.includes(m.title))??o.find(R=>R.set==="two-voices"):o.find(R=>R.name===m?.game)??o.find(R=>R.page&&T(R.page)===T(m?.link))};function H(){(x==="info"||x==="song")&&Mi()!==Ft&&zi(),document.body.dataset.on=i,document.body.dataset.view=Ee.view,Te("finder").hidden=!d||!!c,Te("now").hidden=Te("do").hidden=d&&!c,Te("switches").hidden=!(i==="games"&&l&&!d),Te("mix").hidden=d,Te("volume").hidden=i==="radio",Te("air").hidden=i!=="radio"&&!s;let m=s&&i!=="radio"&&an?.now?.title;Te("onair").hidden=!m,m&&Te("onair").textContent!=="\u266A "+m&&(Te("onair").textContent="\u266A "+m,Te("onair").setAttribute("aria-label","On the radio: "+m)),Te("channels").hidden=i!=="tv"||d||!!c;for(let T of Te("channels").children)T.setAttribute("aria-pressed",+T.dataset.n===Ee.state.channel);if(Te("pad").hidden=!(i==="games"&&l&&!d&&g&&!x&&matchMedia("(pointer: coarse)").matches),c)return S(c.name,c.warn?`${c.warn} ${c.line}`:c.line,[Mt("Plug it in",()=>Y(c),!0),Mt(c.manual?"Read the manual":"Controls",()=>jt(c.manual?"manual":"controls")),...c.page?[Qi(c.go??"The game\u2019s page",c.page)]:[],Mt(c.own?"Rename or move":"Move or hide",()=>{let T=c.id;y(),us(T)}),Mt("Put it back",y)]);if(!d){if(i==="radio"){let T=an?.now,R=z(T),Z=F();return S(T?.title??"Switchbox Radio",T?[`${an.show}.`,T.about].filter(Boolean).join(" "):"The station is not answering just now.",[Mt(Z?"Radio off":"Radio on",()=>{Z?zl():O(),H()},!Z),...R?[Mt(`Play ${R.name}`,()=>E(R.id),Z)]:[],...T?[Mt("About this song",()=>jt("info"))]:[],Mt("What\u2019s on",()=>jt("radio")),Mt("Full screen",W),L()])}if(i==="tv"&&g&&fa())return S("Test card",`Channel ${ee().n}. Colour bars, greys and a circle, drawn by an Atari 2600.`,[Mt(I?"Tone off":"Tone on",()=>{P(!I),H()}),Mt("About this card",()=>jt("info")),Mt("TV guide",()=>jt("tv")),Mt("Picture",()=>jt("picture")),Mt("Full screen",W),L()]);if(i==="tv"){let T=g&&Er();if(!T)return S(g?"Switchbox TV":"The television is off",u||(g?"Warming up\u2026":""),g?[]:[Mt("Turn it on",()=>pt(!0),!0)]);let R=Math.ceil(T.left);return S(uu(T.film),`Channel ${ee().n}, ${ee().name}. ${T.show}. Next: ${T.next.title}, in ${Math.floor(R/60)}:${String(R%60).padStart(2,"0")}`,[Mt(e?"Sound off":"Sound on",()=>{A(),e=!e,v(),H()},!e),...T.film.guide?[]:[Mt("About this film",()=>jt("info"))],Mt("TV guide",()=>jt("tv")),Mt("Picture",()=>jt("picture")),Mt("Full screen",W),...Ps(T.film.page)?[Qi("Watch the original",T.film.page)]:[],L()])}if(!l)return S("No cartridge",u||"Take one off the shelf.",[Mt("Find a cartridge",()=>C(),!0)]);S(l.name,u||(g?h?"Loading\u2026":matchMedia("(pointer: coarse)").matches?l.line:`${l.how??"Arrow keys move, Space fires."} ${l.line}`:"The console is off."),[Mt("Another cartridge",()=>C(),!!u),...l.manual?[Mt("Manual",()=>jt("manual"))]:[],Mt("Controls",()=>jt("controls")),Mt("Picture",()=>jt("picture")),Mt("Full screen",W),...Ee.view==="console"?[]:[Mt("See the console",()=>dt("console"))],L(),Mt("Take it out",V),...l.page?[Qi(l.go??"The game\u2019s page",l.page)]:[]])}}let J=!1;function $(m){J=m,document.body.classList.toggle("bare",m),Te("fold").textContent=m?"Show the bar":"Hide the bar",Te("fold").setAttribute("aria-expanded",!m),le()}Te("fold").onclick=m=>{$(!J),m.detail&&Dn.focus({preventScroll:!0})};let q=!1,de=!1,Q=0;function we(m){m!=="shelf"&&ve(),q&&m!=="full"&&(q=!1,document.body.classList.remove("full","lit"),Ee.state.rest&&(Ee.state.rest=!1,Ce?.stop()),document.fullscreenElement&&document.exitFullscreen(),de=!1),Ee.look(m)}let Ce=null,Ne=0,ot="",xt=()=>dt(i==="radio"?"radio":"tv");function ke(){if(!q||i!=="radio")return;let m=an?.now;Te("song").textContent=m?.title??"Switchbox Radio",Te("song-from").textContent=[m?.game,ot].filter(Boolean).join("  \xB7  "),Te("sleeve").classList.add("up"),clearTimeout(Ne),Ne=setTimeout(()=>Te("sleeve").classList.remove("up"),6e3)}function Ve(){O();try{Ce??=ex(Te("lights"),ax)}catch(m){console.warn("patterns",m)}return Ce?(Ee.state.rest=!0,document.body.classList.add("lit"),Ce.start(m=>{ot=m,ke()}),!0):!1}Te("lights").addEventListener("click",()=>Ce?.next(1)),Te("next").onclick=()=>Ce?.next(1);async function W(){if(Nt(),q=!0,i!=="radio")we("full");else if(!Ve()){q=!1;return}document.body.classList.add("full"),le(),H(),Dn.focus({preventScroll:!0});try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),de=!0,q||document.exitFullscreen()}catch{de=!1}}document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&de&&q&&xt()});function le(){document.body.classList.remove("idle"),clearTimeout(Q),(q||J)&&(Q=setTimeout(()=>(q||J)&&document.body.classList.add("idle"),2500))}addEventListener("pointermove",le),addEventListener("pointerdown",le),Te("leave").onclick=xt;let Pe={ntsc:["NTSC","America and Japan. Our games are made for it."],pal:["PAL","Australia and most of Europe. The same game in other colours."],secam:["SECAM","France. The console could show only eight colours."]},Re="ntsc";try{let m=JSON.parse(localStorage.getItem("picture")??"{}");Ee.state.bar=!!m.bar,Ee.state.noise=!!m.noise,Ee.state.grey=!!m.grey,Pe[m.standard]&&(Re=m.standard)}catch{}function Be(){try{localStorage.setItem("picture",JSON.stringify({bar:Ee.state.bar,noise:Ee.state.noise,grey:Ee.state.grey,standard:Re}))}catch{}}function gt(){let m=(R,Z,pe)=>{let Ue=ie("input","",{type:"checkbox",checked:!!Ee.state[R],onchange:()=>{Ee.state[R]=Ue.checked,Be()}});return ie("label","",{className:"pick"},Ue,ie("span","",{},ie("b",Z),ie("small",pe)))},T=([R,[Z,pe]])=>{let Ue=ie("input","",{type:"radio",name:"standard",checked:Re===R,onchange:()=>{Re=R,Be(),i==="games"&&l&&g&&(Ee.state.snow=1.2,te(l))}});return ie("label","",{className:"pick"},Ue,ie("span","",{},ie("b",Z),ie("small",pe)))};return[m("grey","Black and white","As on a set from before colour, for the films and the games."),m("bar","Rolling bar","The dark band you see when a camera films an old television."),m("noise","Noisy picture","Snow, ghosts and wobble, as from a poor aerial."),ie("h3","The kind of television, for games"),...Object.entries(Pe).map(T),ie("p","Changing this starts the game again. If a ROM of your own has odd colours, try PAL.",{className:"note"}),ie("p","",{className:"links"},Mt("Full screen",W))]}function dt(m){we(m),m!=="shelf"&&(_=m),H()}function C(m=!0){d=!0,Te("note").textContent="",Nt(),we("shelf"),H(),B(),m&&matchMedia("(pointer: fine)").matches&&Te("find").focus({preventScroll:!0})}function K(){d=!1,c&&(Ee.send(c.id,"shelf"),c=null),Ee.point(null),dt(i==="radio"?"couch":_)}function se(m){if(m===3){i!=="games"&&fe("games",!0);return}let T=ys.find(R=>R.n===m);if(tp(T.look),Ee.state.channel=m,i!=="tv")return fe("tv",!0);A(),g||pt(!0),Ee.state.snow=1.2,f=performance.now(),oe(),x==="tv"&&zi(),H()}let ee=()=>ys.find(m=>m.look===Vg()),oe=()=>history.replaceState(null,"",i==="tv"&&ee().n!==4?"#tv/"+ee().look:"#"+i),Ae=m=>{let T=ys.findIndex(Z=>Z.n===(i==="games"?3:ee().n)),R=ys.length;se(i==="radio"?ee().n:ys[(T+m+R)%R].n)};Te("channels").append(...ys.map(m=>{let T=Mt("",()=>se(m.n));return T.dataset.n=m.n,T.append(ie("b",m.label??String(m.n))," "+m.name),T}));function fe(m,T){T&&(A(),m==="tv"&&(e=!0)),(c||d)&&(c&&Ee.send(c.id,"shelf"),c=null,d=!1,Ee.point(null)),i=m,g=!0,u="",Ee.state.on=m,document.querySelector(`input[value=${m}]`).checked=!0,Ee.state.wanted=m==="radio"?0:1,Ee.state.snow=1.5,f=performance.now(),x!=="help"&&Nt(),m==="radio"?(Me("radio"),T&&O()):s?T&&O():zl(),m==="games"?(Ee.power(!!l),l&&tc()):(Uo(),Ee.power(!1)),m==="tv"&&Me("tv"),v(),m==="games"&&!l?C(!1):dt(m==="radio"?T?"radio":"couch":m==="games"||Ee.view==="tv"?"tv":"couch"),m!=="radio"&&(Ee.state.channel=m==="games"?3:ee().n),oe(),H()}async function Me(m){if(m==="radio"){let T=an?.now?.title;await sx(),an?.now?.title!==T&&ke()}else try{await Xg(),u=""}catch{!Er()&&i==="tv"&&(u="No signal. The picture house is not answering just now.")}H()}function pt(m){g=m,Ee.state.wanted=m?1:0,i==="games"&&(Ee.power(m&&!!l),m&&l?te(l):ec()),H()}let $e={id:"blank",name:"Load your own ROM",own:!0,blank:!0};function E(m){if(m===$e.id){if(!d)return C();Te("own").querySelector("input").click();return}if(Li(m))return be(m);let T=o.find(R=>R.id===m);if(T){if(T===l){d=!1,i!=="games"?fe("games",!0):dt("tv");return}c&&c!==T&&Ee.send(c.id,"shelf"),c=T,d=!0,Nt(),Ee.point(null),Ee.made(T),we("shelf"),U(m),Ee.send(m,"held"),H(),Te("do").querySelector("button")?.focus({preventScroll:!0})}}function y(){Ee.send(c.id,"shelf"),c=null,H(),B()}function V(){let{id:m}=l;ec(),Ee.power(!1),Ee.send(m,"shelf"),Ee.booklet(null),l=null,u="",C(!1),U(m)}async function Y(m){A(),c&&c!==m&&Ee.send(c.id,"shelf"),c=null,d=!1,l&&l!==m&&Ee.send(l.id,"shelf"),i==="tv"&&ha(),s?O():zl(),ec(),Nt(),Ee.booklet(null),i="games",Ee.state.on="games",Ee.state.channel=3,document.querySelector("input[value=games]").checked=!0,Ee.state.wanted=0,Ee.power(!1),l=m,v(),g=!0,h=!0,u="",Ee.send(m.id,"slot"),dt("console"),m.own||history.replaceState(null,"","#play/"+m.id),Dn.focus({preventScroll:!0}),await Promise.all([he(m).catch(()=>{}),new Promise(T=>setTimeout(T,1650))]),!(l!==m||i!=="games")&&(Ee.power(!0),Ee.booklet(m),Ee.state.wanted=1,Ee.state.snow=1.3,await te(m),l===m&&i==="games"&&!d&&(await new Promise(T=>setTimeout(T,500)),l===m&&i==="games"&&!d&&dt("tv")))}async function he(m){if(m.bytes)return m.bytes;let T=await fetch(m.rom);if(!T.ok)throw new Error(`${m.rom} ${T.status}`);return m.bytes=new Uint8Array(await T.arrayBuffer())}async function te(m){h=!0,u="",H();try{let T=await he(m);if(l!==m)return;await Zm(T,m.type,t*.7,p,Re,!m.own,m.id!=="pick-and-mix"),i!=="games"&&Uo()}catch(T){console.warn(m.id,T),l===m&&(u=m.own?"The console could not run this file. Is it an Atari 2600 ROM?":"This cartridge would not start here. Try the game\u2019s page.")}l===m&&(h=!1),H()}let ue=null,ge=[],me={shelf:Vr,drawer:null},qe=!1,_e=()=>{},ze=new Promise(m=>_e=m),Je="They are kept in this browser, on this device, and go if you clear its data. To be safe, save your shelves to a file: Tidy, then Save shelves.",Xe=m=>m===$e.id?$e:Li(m)?{id:m,drawer:!0,name:ue.drawers[m].name,count:ue.drawers[m].items.length}:o.find(T=>T.id===m);function Ie(){if(!ue)return;Ki(ue,me.shelf)||(me={shelf:ue.shelves[0].id,drawer:null}),me.drawer&&Zn(ue,me.drawer)?.shelf!==me.shelf&&(me={...me,drawer:null});let m=Ki(ue,me.shelf);Ee.arrange({name:m.name,items:[$e,...m.items.map(Xe)],drawer:me.drawer?{...Xe(me.drawer),items:ue.drawers[me.drawer].items.map(Xe)}:null,many:ue.shelves.length}),B(),x==="tidy"&&zi()}function lt(m){me=m,Ee.point(null),Te("note").textContent="",Ie(),Te("names").scrollLeft=0}function U(m){let T=ue&&Zn(ue,m);T&&(T.shelf!==me.shelf||T.drawer!==me.drawer)&&lt(T)}function be(m){let T=ue&&Zn(ue,m);T&&(c&&(Ee.send(c.id,"shelf"),c=null),d||C(!1),lt(me.drawer===m?T:{shelf:T.shelf,drawer:m}),H())}function ve(){me.drawer&&lt({shelf:me.shelf,drawer:null})}function Ge(m){if(!ue)return;c&&y();let T=ue.shelves.findIndex(Z=>Z.id===me.shelf),R=ue.shelves.length;d||C(!1),lt({shelf:ue.shelves[(T+m+R)%R].id,drawer:null})}let xe="This browser would not keep that, so it will be gone when you close the page. Save your shelves to a file: Tidy, then Save shelves.",ce=m=>Te("note").textContent=m;async function Ye(){if(!qe)try{await yb(ue)}catch(m){console.warn("keep",m),ce(xe)}}let Qe=({id:m,name:T,bytes:R})=>({id:m,name:T,bytes:R,line:"Your own cartridge. It is kept in this browser, and sent nowhere.",own:!0,genre:[],players:"12",tags:""}),Rt=()=>o.filter(m=>m.own),mt=m=>m.then(()=>!0,()=>!1);async function en(m){if(m=[...m],!m.length)return;await ze;let T=m.find(bt=>/\.json$/i.test(bt.name));if(T)return on(T);let R=nb(ue,me),Z=[],pe=[],Ue=0,$t=0;for(let bt of m){if(!r_(bt.size)){Ue++;continue}let ut=new Uint8Array(await bt.arrayBuffer()),Xt=await a_(ut),ni=o.find(vn=>vn.id===Xt);ni||(ni=Qe({id:Xt,name:pb(bt.name),bytes:ut}),o.push(ni),pe.push(mt(bd(ni))),$t++),Zn(ue,Xt)||sb(ue,Xt,R),Z.includes(ni)||Z.push(ni)}let Ot="An Atari 2600 ROM is 1K to 1024K.";if(!Z.length)return C(!1),ce(`${Ue===1?"That is not a cartridge.":"Those are not cartridges."} ${Ot}`);$t&&l_();let gi=(await Promise.all(pe)).every(Boolean);if(Ie(),Ye(),Z.length===1&&!Ue)return U(Z[0].id),Nt(),Y(Z[0]);c&&y(),C(!1),U(Z[0].id),ce(`${Z.length===1?"1 cartridge is":Z.length+" cartridges are"} on ${Ki(ue,Zn(ue,Z[0].id).shelf).name}${new Set(Z.map(bt=>Zn(ue,bt.id).shelf)).size>1?" and the shelves after it":""}${Ue?`, and ${Ue} could not be used. ${Ot}`:"."} ${gi?Je:xe}`)}async function on(m){let T;try{T=await fb(await m.text())}catch{return C(!1),ce("That file does not hold saved shelves.")}let R=[];for(let pe of T.roms){let Ue=o.find($t=>$t.id===pe.id);Ue?Ue.name=pe.name:o.push(Qe(pe)),R.push(mt(bd(pe)))}R.length&&l_(),ue=vd(T.layout,ge,Rt().map(pe=>pe.id));let Z=(await Promise.all(R)).every(Boolean);c&&y(),C(!1),lt({shelf:ue.shelves[0].id,drawer:null}),Ye(),ce(Z?`Your shelves are back: ${ue.shelves.length} of them${T.roms.length?`, with ${T.roms.length} of your own ROMs`:""}.`:xe)}function wa(){let m=ie("a","",{href:URL.createObjectURL(new Blob([db(ue,Rt())],{type:"application/json"})),download:`switchbox-shelves-${new Date().toLocaleDateString("sv")}.json`});m.click(),setTimeout(()=>URL.revokeObjectURL(m.href),6e4)}let Ht=new Set,gn="",Ln="";function us(m){d||C(!1),c&&y(),Ht.clear(),Ln="",m&&(U(m),Ht.add(m),nc(m)&&(Ln=m)),x!=="tidy"?jt("tidy"):zi()}let hi=m=>{m(),gn="",Ie(),Ye()},ln=(m,T)=>(m.dataset.f=T,m),ai=(m,T,R)=>ln(Mt(T,R),m),Fn=(m,T,R,Z)=>ai(m,gn===m?R:T,()=>{gn===m?Z():(gn=m,zi())}),Fi=(m,T,R,Z)=>{let pe=ln(ie("input","",{type:"text",value:R,maxLength:40}),m);return pe.onchange=()=>Z(pe.value),pe.onkeydown=Ue=>{Ue.key==="Enter"&&pe.blur()},ie("label","",{className:"field"},ie("span",T),pe)},nr=(m,T,R,Z)=>{let pe=ln(ie("select","",{},...R.map(([Ue,$t])=>ie("option",$t,{value:Ue,selected:Ue===Z}))),m);return[ie("label","",{className:"field"},ie("span",T),pe),pe]};function ko(){let m=ue,T=sc(m,me),R=!!me.drawer,Z=me.drawer??me.shelf,pe=R?"drawer":"shelf",Ue=m.shelves.flatMap(ft=>[[ft.id,ft.name],...ft.items.filter(Li).map(ui=>[ui,`${ft.name}: ${m.drawers[ui].name} drawer`])]);for(let ft of Ht)T.items.includes(ft)||Ht.delete(ft);let[$t,Ot]=nr("look","Looking at",Ue,Z);Ot.onchange=()=>lt(Li(Ot.value)?{shelf:Zn(m,Ot.value).shelf,drawer:Ot.value}:{shelf:Ot.value,drawer:null});let gi=ft=>{let ui=Xe(ft),m_=ln(ie("input","",{type:"checkbox",checked:Ht.has(ft),onchange:()=>{m_.checked?Ht.add(ft):Ht.delete(ft),gn="",zi()}}),"tick "+ft);return Ln===ft?ie("li","",{},Fi("name "+ft,"New name",ui.name,wb=>{Ln="";let Sd=wb.trim().slice(0,40);Sd&&Sd!==ui.name&&(ui.name=Sd,bd(ui).catch(()=>ce(xe))),Ie(),zi()})):ie("li","",{},ie("label","",{},m_,ie("span",ui.name+(ui.drawer?` (drawer, ${ui.count})`:""))),...ui.own?[ai("rename "+ft,"Rename",()=>{Ln=ft,zi(),Te("panel").querySelector(`[data-f="name ${ft}"]`)?.select()})]:[])},bt=[...Ht],ut=bt.filter(nc),Xt=bt.length>0,ni=ln(ie("input","",{type:"checkbox",checked:Xt&&bt.length===T.items.length,onchange:()=>{ni.checked?T.items.forEach(ft=>Ht.add(ft)):Ht.clear(),zi()}}),"all"),[vn,rr]=nr("dest",`Move ${Xt?bt.length:"the ticked ones"} to`,[...Ue.filter(([ft])=>ft!==Z&&!Ht.has(ft)).sort(([ft],[ui])=>Li(ft)-Li(ui)),["+shelf","A new shelf"],["+drawer","A new drawer on this shelf"]]),h_=ai("move","Move",()=>{let ft=0;hi(()=>{let ui=rr.value==="+shelf"?Oo(m).id:rr.value==="+drawer"?n_(m,Ki(m,me.shelf)):rr.value;ft=rb(m,bt,ui),Ht.clear(),rr.value[0]==="+"&&(me=Li(ui)?{shelf:Zn(m,ui).shelf,drawer:ui}:{shelf:ui,drawer:null})}),ft&&ce(`The drawer is full, so ${ft} stayed where they were.`)}),bb=l&&ut.includes(l.id),u_=ut.filter(ft=>ft!==l?.id),Sb=Fn("delete",`Delete ${ut.length===1?"your ROM":ut.length+" of your ROMs"}`,"Delete for good? Press again",()=>{hi(()=>{for(let ft of u_)cb(m,ft),o=o.filter(ui=>ui.id!==ft),Ht.delete(ft),vb(ft).catch(()=>{})});for(let ft of u_)Ee.forget(ft);bb&&ce(`${l.name} is in the console. Take it out first.`)}),d_=ai("hide","Hide",()=>hi(()=>{lb(m,bt),Ht.clear()})),f_=ai("front","Put first",()=>hi(()=>ab(m,bt,me)));for(let ft of[h_,d_,f_,rr])ft.disabled=!Xt;let p_=ln(ie("input","",{type:"file",accept:".json,application/json",onchange:()=>en(p_.files)}),"load");return[$t,Fi("box name",`Name of this ${pe}`,T.name,ft=>hi(()=>hb(m,Z,ft))),ie("p","",{className:"links"},ai("new shelf","Add a shelf",()=>hi(()=>{me={shelf:Oo(m).id,drawer:null}})),ai("new drawer","Add a drawer",()=>hi(()=>{n_(m,Ki(m,me.shelf))})),ai("sort","Sort by name",()=>hi(()=>ob(m,me,ft=>Xe(ft).name))),...R||m.shelves.length>1?[Fn("away",`Remove this ${pe}`,T.items.length?R?"Put its cartridges on the shelf? Press again":"Its cartridges go to the other shelves. Press again":"Remove it? Press again",()=>hi(()=>ub(m,Z,ge)))]:[]),...T.items.length?[ie("ul","",{className:"ticks"},ie("li","",{},ie("label","",{},ni,ie("b","All of them"))),...T.items.map(gi)),vn,ie("p","",{className:"links"},h_,f_,d_,...ut.length?[Sb]:[])]:[ie("p",`This ${pe} is empty.`)],...m.hidden.length?[ie("h3","Hidden"),ie("ul","",{className:"ticks"},...m.hidden.map(ft=>ie("li","",{},ie("span",Xe(ft).name),ai("show "+ft,"Bring back",()=>hi(()=>s_(m,[ft],ge)))))),...m.hidden.length>1?[ie("p","",{className:"links"},ai("show all","Bring them all back",()=>hi(()=>s_(m,[...m.hidden],ge))))]:[]]:[],ie("h3","Keep a copy"),ie("p","Your shelves and your own ROMs are kept in this browser, on this device. They are sent nowhere. If you clear the browser\u2019s data they go, and some browsers clear away pages you have not visited for a while. Save shelves puts it all in one file, ROMs included, that you can load here or on another device."),ie("p","",{className:"links"},ai("save","Save shelves",wa),ie("label","Load shelves",{className:"button file"},p_),Fn("reset","Start again","Put it all back as it came? Press again",()=>hi(()=>{ue=i_(ge,Rt().map(ft=>ft.id)),me={shelf:Vr,drawer:null},Ht.clear()}))),ie("p","Start again brings back every RetroVerse cartridge and removes the shelves and drawers you made. It keeps your ROMs, on Your cartridges.",{className:"note"})]}let xn=(m,...T)=>T.some(R=>m.genre.includes(R)),ds=[["Something quick",m=>xn(m,"arcade")],["Somewhere to go",m=>xn(m,"adventure","open-world")],["Something to build",m=>xn(m,"building","management","strategy")],["Something to work out",m=>xn(m,"puzzle","lab","life")],["Two players",m=>/2/.test(m.players)],["Sing along",m=>xn(m,"music")]],Kn=new Set;function Is(){let m=Te("find").value.toLowerCase().split(/\s+/).filter(Boolean),T=R=>m.length>0&&m.every(Z=>R.name.toLowerCase().includes(Z));return ib(ue).map(Xe).filter(R=>{let Z=`${R.name} ${R.line} ${R.tags} ${R.genre.join(" ")}`.toLowerCase(),pe=[...Kn].filter(Ue=>Ue!==4);return m.every(Ue=>Z.includes(Ue))&&(!pe.length||pe.some(Ue=>ds[Ue][1](R)))&&(!Kn.has(4)||ds[4][1](R))}).sort((R,Z)=>T(Z)-T(R))}let b=()=>!!Te("find").value.trim()||Kn.size>0,k=()=>sc(ue,me).items.map(Xe),X=()=>b()?Is():k().filter(m=>!m.drawer),j=m=>{let T=Zn(ue,m);return T?.drawer&&T.drawer!==me.drawer?T.drawer:m};function B(){if(!ue)return;let m=b()?Is():null;Ee.show(m&&d?new Set([$e.id,...m.flatMap(R=>[R.id,j(R.id)])]):null),Te("lucky").disabled=!X().length,Te("tabs").replaceChildren(...ue.shelves.map(R=>{let Z=m?.filter(Ue=>Zn(ue,Ue.id).shelf===R.id).length,pe=Mt(R.name+(m?` (${Z})`:""),()=>lt({shelf:R.id,drawer:null}));return pe.setAttribute("aria-pressed",R.id===me.shelf),pe}));let T=R=>{let Z=Mt(R.drawer?`${R.name} drawer (${R.count})`:me.drawer&&!m?R.short??R.name:R.name,()=>E(R.id));Z.onpointerenter=Z.onfocus=()=>Ee.point(j(R.id)),Z.onpointerleave=Z.onblur=()=>Ee.point(null);let pe=ie("li","",{},Z);return pe.dataset.id=R.id,pe};Te("names").replaceChildren(...m?m.map(T):[...me.drawer?[ie("li","",{},Mt("Close the drawer",ve))]:[T($e)],...k().map(T)]),Te("names").dataset.none=m&&!m.length?"Nothing on your shelves matches that.":""}Te("moods").append(...ds.map(([m],T)=>{let R=Mt(m,()=>{Kn.has(T)?Kn.delete(T):Kn.add(T),R.setAttribute("aria-pressed",Kn.has(T)),B()});return R.setAttribute("aria-pressed","false"),R})),Te("lucky").disabled=!0;let ye=null;Te("lucky").onclick=async()=>{let m=X().filter(Z=>Z!==ye&&Z!==l),T=m.length?m:X(),R=T[Math.floor(Math.random()*T.length)];if(R){if(ye=R,Te("lucky").disabled=!0,!matchMedia("(prefers-reduced-motion: reduce)").matches)for(let Z=0;Z<9&&(Ee.point(j(T[Math.floor(Math.random()*T.length)].id)),await new Promise(pe=>setTimeout(pe,60+Z*14)),!(!d||c));Z++);Te("lucky").disabled=!1,d&&!c&&E(R.id)}},Te("find").oninput=B,Te("finder").onsubmit=m=>{m.preventDefault();let T=ue&&b()?Is():[];T.length&&E(T[0].id)};let Fe=Te("own").querySelector("input");Fe.onchange=()=>{en(Fe.files),Fe.value=""},Te("tidy").onclick=()=>x==="tidy"?Nt():us(),addEventListener("dragover",m=>{m.preventDefault(),document.body.classList.add("drop")}),addEventListener("dragleave",m=>{m.relatedTarget||document.body.classList.remove("drop")}),addEventListener("drop",m=>{m.preventDefault(),document.body.classList.remove("drop"),en(m.dataTransfer.files)});let We={};function Oe(m,T){if(m==="power"){if(T){if(i!=="games")return fe("games",!0);if(!l)return C();pt(!g)}}else if(m==="select"||m==="reset"){Ee.flip(m,T),ic(m,T);return}else T&&(p[m]=!p[m],ic(m,p[m]));nt()}function nt(){Ee.flip("power",i==="games"&&g&&!!l);for(let m of["color","left","right"])Ee.flip(m,p[m]);We.power&&(We.power.textContent=g?"Power on":"Power off",We.color.textContent=p.color?"Colour":"Black and white",We.left.textContent="Left "+(p.left?"A":"B"),We.right.textContent="Right "+(p.right?"A":"B"))}for(let m of["power","color","left","right","select","reset"]){let T=We[m]=ie("button",{select:"Select",reset:"Reset"}[m]??"",{type:"button"});(m==="left"||m==="right")&&(T.title="Difficulty: A is harder"),m==="select"||m==="reset"?(T.onpointerdown=()=>Oe(m,!0),T.onpointerup=T.onpointerleave=T.onpointercancel=()=>Oe(m,!1),T.onclick=R=>{R.detail?Dn.focus({preventScroll:!0}):(Oe(m,!0),setTimeout(()=>Oe(m,!1),120))}):T.onclick=R=>{Oe(m,!0),R.detail&&Dn.focus({preventScroll:!0})},Te("switches").append(T)}nt();let it={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",Space:"fire",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",KeyJ:"left2",KeyL:"right2",KeyI:"up2",KeyK:"down2",KeyB:"fire2"},tt=Ee.state.joy,_t={};function It(m,T){for(let R of document.querySelectorAll(`#panel [data-k="${m}"]`))R.classList.toggle("down",T)}function Dt(m,T){_t[m]=T,It(m,T),tt.x=(_t.right?1:0)-(_t.left?1:0),tt.y=(_t.up?1:0)-(_t.down?1:0),tt.fire=!!_t.fire,Jm(m,T)}let Lt=()=>i==="games"&&l&&!d&&(!x||oi(x))&&[Dn,document.body].includes(document.activeElement);addEventListener("keydown",m=>{if(m.key==="Escape"){x?Nt():c?y():d&&me.drawer?ve():d?K():q?xt():dt("couch");return}if(q&&i==="radio"&&["ArrowRight","ArrowLeft","Space"].includes(m.code)&&m.target.tagName!=="BUTTON"){m.preventDefault(),m.repeat||Ce?.next(m.code==="ArrowLeft"?-1:1);return}if(m.code==="KeyF"&&!d&&!m.metaKey&&!m.ctrlKey&&!m.altKey&&[Dn,document.body].includes(document.activeElement))return q?xt():W();if(m.code==="KeyH"&&!q&&!m.repeat&&!m.metaKey&&!m.ctrlKey&&!m.altKey&&[Dn,document.body].includes(document.activeElement))return $(!J);if(m.code==="KeyR"&&i!=="radio"&&!d&&!m.repeat&&!m.metaKey&&!m.ctrlKey&&!m.altKey&&[Dn,document.body].includes(document.activeElement))return M(!s);if(i!=="radio"&&/^Digit[2-9]$/.test(m.code)&&[Dn,document.body].includes(document.activeElement)&&!d&&!m.metaKey&&!m.ctrlKey&&!m.altKey)return se(Math.max(3,+m.code[5]));if(!Lt()||m.metaKey||m.ctrlKey||m.altKey)return;let T={F1:"select",F2:"reset"}[m.code];(T||it[m.code])&&m.preventDefault(),!m.repeat&&(T?(Oe(T,!0),It(T,!0)):it[m.code]&&Dt(it[m.code],!0))}),addEventListener("keyup",m=>{let T={F1:"select",F2:"reset"}[m.code];T?(It(T,!1),Oe(T,!1)):_t[it[m.code]]&&Dt(it[m.code],!1)}),addEventListener("blur",()=>{for(let m in _t)_t[m]&&Dt(m,!1)});let Et=Te("pad"),Ze=new Map,qt=m=>document.elementFromPoint(m.clientX,m.clientY)?.closest("[data-key]")?.dataset.key,vt=(m,T)=>{let R=Ze.get(m.pointerId);R!==T&&(R&&Dt(R,!1),T?(Ze.set(m.pointerId,T),Dt(T,!0)):Ze.delete(m.pointerId))};Et.addEventListener("pointerdown",m=>{m.preventDefault(),m.target.releasePointerCapture?.(m.pointerId),vt(m,qt(m))}),Et.addEventListener("pointermove",m=>{if(Ze.has(m.pointerId)){let T=qt(m);T&&vt(m,T)}});for(let m of["pointerup","pointercancel"])addEventListener(m,T=>Ze.has(T.pointerId)&&vt(T,null));Et.addEventListener("contextmenu",m=>m.preventDefault());function Nt(){x&&(Bi&&tc(),Bi=!1,(x==="trailer"||x==="tune")&&(Te("panel-body").querySelector("video, audio")?.pause(),Te("panel-body").replaceChildren()),x=null,v(),Ee.side(0),Te("panel").className="",Te("panel").hidden=!0,H())}let yn=()=>Math.ceil(ge.length/6),ti=null,Bi=!1,Ft="",_i=m=>m==="paper"||m==="magazine",Ui=m=>_i(m)||m==="trailer",ii=new Map,oi=m=>innerWidth>1e3&&!Ui(m),tn=()=>c??l,Mi=()=>i==="radio"||x==="song"?"song:"+an?.now?.title:fa()?"card":"film:"+Er()?.film.id;function jt(m){if(x===m)return Nt();x&&Nt(),m==="info"&&i==="games"&&(m=tn()?.manual?"manual":"controls"),x=m,m==="tv"&&!Er()&&Me("tv").then(()=>x==="tv"&&zi()),Te("panel").className=Ui(m)?"read "+m:m==="song"?"info":m,Ee.side(oi(m)?m==="manual"?560:430:0),!oi(m)&&i==="games"&&l&&g&&(Bi=!0,Uo()),Te("panel").hidden=!1,zi(),oi(m)&&i==="games"&&l&&!d&&m==="controls"?Dn.focus({preventScroll:!0}):Te("panel-name").focus({preventScroll:!0}),Te("panel").scrollTop=0,H()}let Ma=(m,T,R,Z=[],pe="")=>ie("li","",{className:pe},ie("time",m),ie("div","",{},ie("b",T),...R?[ie("p",R)]:[],...Z.length?[ie("p","",{className:"links"},...Z)]:[]));function zi(){let m=Te("panel-body"),T=R=>Te("panel-name").textContent=R;if(_i(x)&&rc(x,m,T),x==="picture"&&(T("Picture"),m.replaceChildren(...gt())),(x==="info"||x==="song")&&St(m,T),x==="manual"){let R=tn();if(!R?.manual)return Nt();T(R.name);let Z=ie("iframe","",{src:R.manual,title:`${R.name}: the manual`,sandbox:"allow-popups"+(R.manual.startsWith("https:")?" allow-scripts allow-same-origin":"")});m.replaceChildren(Z)}if(x==="controls"){let R=tn();T("Controls"),m.replaceChildren(...cn(R))}if(x==="tidy"){T("Tidy the shelves");let R=document.activeElement?.dataset?.f;m.replaceChildren(...ko()),R&&[...m.querySelectorAll("[data-f]")].find(Z=>Z.dataset.f===R)?.focus({preventScroll:!0})}if(x==="trailer"&&(T("The trailer"),ac(m),v()),x==="tune"&&(T("One at a Time"),Un(m),v()),x==="help"&&(T("About Switchbox"),m.replaceChildren(Te("help-text").content.cloneNode(!0))),x==="tv"){T("TV guide");let R="",Z=ie("ul","",{className:"chans"},...ys.map(Ot=>{let gi=Mt("",()=>se(Ot.n));return gi.append(ie("b",Ot.label??String(Ot.n)),ie("span",Ot.name)),gi.setAttribute("aria-pressed",Ot.n===Ee.state.channel&&i!=="radio"),ie("li","",{},gi,ie("p",Ot.look?Gg(Ot.look):"The console. Put a cartridge in and play."))})),pe=$g().flatMap((Ot,gi)=>{let bt=Ot.show!==R?[ie("li",Ot.show,{className:"show"})]:[];return R=Ot.show,[...bt,Ma(gi?c_(Ot.starts):"Now",uu(Ot.film),Ot.film.by??"",Ps(Ot.film.page)?[Qi("Watch the original",Ot.film.page)]:[],gi?"":"live")]}),Ue=!pe.length&&[ie("p",u||"Fetching the programme\u2026")],$t=[ie("h3","Channels"),ie("p","Channels 4 to 7 show the same film at the same moment, on four different screens. An ordinary cartridge can show the first two, and the others need special hardware. Channel 8 is a test card. Channel 9 is the original film, at that same moment."),Z];m.replaceChildren(ie("h3","What\u2019s on"),ie("p","Switchbox TV, showing The All-Day Picture House. Times are yours."),...Ue||[ie("ol","",{className:"list"},...pe)],...$t,ie("p","",{},Qi("The whole programme, and four ways to see it",fo)))}if(x==="radio"){T("Switchbox Radio");let R=an,Z=(pe,Ue)=>{let $t=z(pe);return Ma(Ue?"Now":c_(pe.started*1e3),pe.title,[pe.game,pe.about].filter(Boolean).join(". "),[...$t?[Mt("Play the game",()=>E($t.id))]:[],...Ps(pe.link)?[Qi($t?"Its page":"More about it",pe.link)]:[],...Ps(pe.lyrics)?[Qi("Lyrics",pe.lyrics)]:[]],Ue?"live":"")};m.replaceChildren(ie("ol","",{className:"list"},...R?[Z(R.now,!0)]:[],ie("li","Coming up",{className:"show"}),...ox().map(pe=>Ma(c_(pe.starts),pe.name,"")),ie("li","Just played",{className:"show"}),...(R?.played??[]).map(pe=>Z(pe))),ie("p","",{},Qi("The station\u2019s page",nx)))}}let Ds=(m,T,R="")=>{let Z=ie("kbd",T,{className:"cap "+R});return Z.dataset.k=m,Z};function cn(m){let T=R=>ie("div","",{className:"keys"},ie("div","",{className:"dirs"},Ds("up"+R,R?"I":"\u25B2\uFE0E","u"),Ds("left"+R,R?"J":"\u25C0\uFE0E","l"),Ds("down"+R,R?"K":"\u25BC\uFE0E","d"),Ds("right"+R,R?"L":"\u25B6\uFE0E","r")),ie("div","",{className:"fires"},Ds("fire"+R,R?"B":"Space",R?"":"wide"),ie("span","Fire")));return[ie("p","The joystick",{className:"kind"}),T(""),...m&&/2/.test(m.players)?[ie("p","Second player",{className:"kind"}),T("2")]:[],ie("div","",{className:"keys sw"},Ds("select","F1"),ie("span","Select"),Ds("reset","F2"),ie("span","Reset"),ie("kbd","Esc",{className:"cap"}),ie("span","Sit back")),ie("p","W A S D and a gamepad work too. On a Mac laptop, hold Fn for F1 and F2.",{className:"note"}),...m?.keys?.length?[ie("h3",m.name),ie("dl","",{className:"does"},...m.keys.flatMap(([R,Z])=>[ie("dt",R),ie("dd",Z)]))]:[],...m?.id==="spell-caster"?[ie("p","You can also speak your spells, on the game\u2019s own page.")]:[],ie("p","",{className:"links"},...m?.manual?[Mt("Read the manual",()=>jt("manual"))]:[],...m?.page?[Qi(m.go??"The game\u2019s page",m.page)]:[])]}async function St(m,T){Ft=Mi();let R=Ft,Z=i==="tv"&&x!=="song",pe=()=>(x==="info"||x==="song")&&Ft===R;if(Z&&fa()){T("Test card");let ut=(Xt,ni)=>[ie("h3",Xt),ie("p",ni)];return m.replaceChildren(ie("p","Television stations showed a card like this when there was nothing on, so that people could set up their televisions. This one is a real Atari 2600 cartridge. The console has no memory for a picture, so it draws every line as the beam goes past."),...ut("The colour bars and the greys","The background, changed as the beam crosses. From the left: white, yellow, cyan, green, magenta, red, blue and black. Below them are all eight of the console\u2019s greys, black included."),...ut("The grid and the edge blocks","The playfield, 40 blocks across. The grid shows whether the picture is straight, and the edges whether any of it is lost."),...ut("The circle","The two missiles, one for each side, moved a little on every line. If it looks like an egg, the picture is stretched."),...ut("The centre line","The ball."),...ut("The name and the stripes","The two players, each shown three times and changed in the middle of the line. A poor television runs the finest stripes together."),...ut("The tone","About 1,000 beats a second. On the cartridge, the fire button turns it on and off."),ie("p","",{className:"links"},ie("a","Download the cartridge",{href:"testcard.bin",download:"switchbox-test-card.bin"}),Qi("How it is made","https://github.com/retroverse-studios/switchbox/tree/main/testcard")))}if(Z){let ut=Er()?.film;if(!ut)return T("Nothing is on");if(T(uu(ut)),ut.guide)return m.replaceChildren(ie("p","This is the picture house telling you what is coming up."));let Xt={};try{Xt=await jg()}catch{}if(!pe())return;let ni=Xt[ut.id]??{story:ut.about};m.replaceChildren(ie("p",ut.by?"By "+ut.by:"",{className:"by"}),...[["",ni.story],["The story behind it",ni.back],["What we show",ni.here]].flatMap(([vn,rr])=>rr?[...vn?[ie("h3",vn)]:[],ie("p",rr)]:[]),...ut.sound?[ie("p",`The sound: ${ut.sound}.`,{className:"note"})]:[],ie("p","",{className:"links"},...Ps(ut.page)?[Qi("Watch the original",ut.page)]:[],...(ni.more??[]).filter(vn=>Ps(vn[1])).map(vn=>Qi(vn[0],vn[1]))));return}let Ue=an?.now;if(!Ue)return T("Nothing is on"),m.replaceChildren();let $t=z(Ue);T(Ue.title);let Ot=[...Ps(Ue.image)?[ie("img","",{src:Ue.image,alt:Ue.game?`A picture from ${Ue.game}`:"",className:"art"})]:[],ie("p",[Ue.game,Ue.about].filter(Boolean).join(". ")),ie("p","",{className:"links"},...$t?[Mt(`Play ${$t.name}`,()=>E($t.id))]:[],...Ps(Ue.link)?[Qi($t?"The game\u2019s page":"More about it",Ue.link)]:[])];if(m.replaceChildren(...Ot),!Ps(Ue.lyrics))return;if(!ii.has(Ue.lyrics))try{let ut=new DOMParser().parseFromString(await(await fetch(Ue.lyrics)).text(),"text/html");for(let Xt of ut.querySelectorAll("br"))Xt.replaceWith(`
`);ii.set(Ue.lyrics,[...ut.querySelectorAll(".doc p")].map(Xt=>({head:!!Xt.querySelector("strong")&&Xt.textContent===Xt.querySelector("strong").textContent,text:Xt.textContent.replace(/ *\n+ */g,`
`).trim()})).filter(Xt=>Xt.text&&!/^Listen, or download/.test(Xt.text)))}catch{ii.set(Ue.lyrics,[])}if(!pe())return;let gi=ii.get(Ue.lyrics),bt=gi.findIndex(ut=>ut.head);m.replaceChildren(...Ot,...bt>0?gi.slice(0,bt).map(ut=>ie("p",ut.text)):[],...bt>=0?[ie("h3","The words"),...gi.slice(bt).map(ut=>ie("p",ut.text,{className:ut.head?"kind":"verse"}))]:[],ie("p","",{className:"links"},Qi("The song\u2019s page",Ue.lyrics)))}async function rc(m,T,R){try{ti??=await(await fetch("papers.json")).json()}catch{R("It has not been delivered"),T.replaceChildren();return}if(x!==m)return;let Z=ti[m],pe=bt=>o.find(ut=>ut.id===bt);R(Z.name);let Ue=bt=>{let ut=pe(bt.cart);return ie("p","",{className:"links"},...ut?[Mt(`Play ${ut.name}`,()=>E(ut.id))]:[],...Ps(bt.link)?[Qi(bt.go,bt.link)]:ut?.page?[Qi(ut.go??"The game\u2019s page",ut.page)]:[])},$t=(bt,ut)=>{let Xt=pe(bt.cart),ni=Xt&&ie("div","",{className:"pic"});return ni&&(ni.style.backgroundPosition=`${Xt.at%6*20}% ${Math.floor(Xt.at/6)*100/Math.max(1,yn()-1)}%`),ni&&(ni.style.backgroundSize=`600% ${yn()*100}%`),ie("article","",{className:ut?"":"lead"},ie("p",bt.kind,{className:"kind"}),ie("h3",bt.title),...bt.by?[ie("p",bt.by,{className:"by"})]:[],...ni?[ni]:[],...bt.text.map(vn=>ie("p",vn)),Ue(bt))},Ot=bt=>ie("aside","",{className:"ad"},ie("h3",bt.title),ie("p",bt.text),Ue(bt)),gi=Z.stories.map($t);(Z.ads??[]).forEach((bt,ut)=>gi.splice(2+ut*2+ut,0,Ot(bt))),T.replaceChildren(ie("p",[Z.line,Z.issue,Z.price].filter(Boolean).join("  \xB7  "),{className:"mast"}),ie("div","",{className:"pages"},...gi),ie("p",Z.small,{className:"small"}))}function ac(m){let T=ie("video","",{controls:!0,playsInline:!0,poster:"trailer/switchbox.jpg",src:"trailer/switchbox.mp4",volume:t,onended:Nt});T.append(ie("track","",{kind:"captions",src:"trailer/switchbox.vtt",srclang:"en",label:"English"}));let R=ie("a","All the trailers",{href:"https://2600.retroverse.studio/trailers.html",target:"_blank",rel:"noopener"});m.replaceChildren(T,ie("p","The room was recorded in this page. The song is Pole Ten, by Third Voice. The song, the music and the voice were made with generative AI models. ",{className:"small"},R)),T.play().catch(()=>{})}function Un(m){let T=ie("audio","",{controls:!0,src:"song/one-at-a-time.mp3",volume:t,onended:Nt}),R=(Z,pe)=>ie("a",Z,{href:pe,target:"_blank",rel:"noopener"});m.replaceChildren(ie("p","The room\u2019s own song: the radio, the television and the console, one at a time."),T,ie("p","",{className:"links"},ie("a","Download the MP3",{href:"song/one-at-a-time.mp3",download:""}),R("The words","https://third-voice.retroverse.studio/lyrics-switchbox.html"),R("More songs","https://third-voice.retroverse.studio/workshop.html")),ie("p","The words, the music and the singing were made with generative AI models. It is free to share, under CC BY-NC-SA 4.0.",{className:"note"})),T.play().catch(()=>{})}for(let m of["paper","magazine","trailer","tune"])Te(m).onclick=()=>jt(m);Te("help").onclick=()=>jt("help"),Te("panel").querySelector(".shut").onclick=Nt,Ee.act((m,T)=>{let[R,Z]=m.split(":");if(R==="switch")return Oe(Z,T);if(R==="joy")return Dt(Z,T);if(R==="read")return jt(Z);if(R==="manual")return jt(l?.manual?"manual":"controls");if(R==="curtains"){Ee.state.shut=!Ee.state.shut;return}if(R==="info")return Z==="radio"&&i!=="radio"&&s?jt("song"):(Z==="radio"&&i!=="radio"?fe("radio",!0):Z==="tv"&&i==="radio"&&fe("tv",!0),jt("info"));if(R==="cart")return c?.id===Z?c.warn?Te("do").querySelector("button")?.focus():Y(c):E(Z);if(R==="shelf")return Ge(+Z);if(R==="closed")return ve();if(d)return K();if(R==="turn")return fe(Z,!0);if(R==="channel")return Ae(1);if(R==="tune")return se(+Z);if(R==="guide")return jt("tv");if(R==="lamp"){Ee.state.night=!Ee.state.night;return}if(R==="louder"){A();let pe=Ue=>Ue>.95?0:Math.min(1,Ue+.2);i==="radio"?zo(pe(n)):Bo(pe(t));return}if(R==="radio")return i==="radio"?dt(Ee.view==="radio"?"couch":"radio"):fe("radio",!0);if(R==="screen")return i==="radio"?fe("tv",!0):q?void 0:Ee.view==="tv"?i==="games"&&l?void 0:dt("couch"):dt("tv");if(R==="console")return i==="games"&&l?dt(Ee.view==="console"?"tv":"console"):fe("games",!0)}),Ee.over((m,T,R)=>{let Z=Te("tip"),pe=m?.act.split(":")[0],Ue=m?pe==="screen"?i==="radio"?"Turn the television on":Ee.view==="tv"?"Sit back":"Move closer":pe==="curtains"?Ee.state.shut?"Open the curtains":"Close the curtains":m.name:"";Z.textContent=Ue,Z.classList.toggle("up",!!Ue&&!(pe==="screen"&&["tv","full"].includes(Ee.view))),Ue&&(Z.style.transform=`translate(${Math.min(T+14,innerWidth-Z.offsetWidth-10)}px, ${R+18}px)`)}),Dn.addEventListener("pointerdown",()=>Te("tip").classList.remove("up"));function Bo(m){t=m,Te("volume").querySelector("input").value=Math.round(m*100),v()}Te("volume").querySelector("input").oninput=m=>{A(),Bo(m.target.value/100)};function zo(m){n=m,Te("air").querySelector("input").value=Math.round(m*100),v()}Te("air").querySelector("input").oninput=m=>{A(),zo(m.target.value/100)};for(let m of document.querySelectorAll("input[name=on]"))m.addEventListener("change",()=>fe(m.value,!0));for(let m of["playing","pause","error","waiting"])Rn.addEventListener(m,H);let sr=(m,T)=>{bi.fillStyle="#11235e",bi.fillRect(0,0,640,480),bi.textAlign="center",bi.fillStyle="#f3e6c8",bi.font='800 46px "Avenir Next Condensed", Arial, sans-serif',bi.fillText(m,320,230,560),bi.font='600 27px "Avenir Next Condensed", Arial, sans-serif',bi.fillText(T,320,282,560)},Vt=document.createElement("canvas"),D=Vt.getContext("2d");Vt.width=640,Vt.height=480;let G=null;function re(m){G!==m&&(G=m,D.globalAlpha=1,D.fillStyle="#000",D.fillRect(0,0,640,480)),D.globalAlpha=.15,D.drawImage(xd,0,0,640,480),bi.drawImage(Vt,0,0)}let je=0;Ee.every(m=>{if(Ee.state.play=Tr(),Ee.state.sound=rp(),lx(sI,512,192,m,i==="radio"||F()),i==="tv"){Jg(bi,640,480)||sr("SWITCHBOX TV",u?"NO SIGNAL":"WARMING UP");let T=performance.now()-f;if(T<4200){bi.globalAlpha=Math.min(1,(4200-T)/500),bi.textAlign="left",bi.font="800 34px Menlo, monospace",bi.fillStyle="#000";let R=`${ee().n}  ${ee().name.toUpperCase()}`;bi.fillText(R,43,65),bi.fillStyle="#6dff7c",bi.fillText(R,40,62),bi.globalAlpha=1}}else i==="games"&&(l&&$m()&&!h?(bi.imageSmoothingEnabled=!0,l.smooth?re(l):bi.drawImage(xd,0,0,640,480)):l?sr(l.name.toUpperCase(),u?"WILL NOT START":"LOADING"):sr("NO CARTRIDGE","TAKE ONE OFF THE SHELF"));(je+=m)>.5&&(je=0,H())}),setInterval(()=>{(i==="radio"||s)&&Me("radio"),x==="tv"&&zi()},1e4),setInterval(()=>{i==="tv"&&Me("tv")},6e4),document.addEventListener("visibilitychange",()=>{i==="games"&&l&&g&&(document.hidden?Uo():tc())}),new ResizeObserver(()=>{Ee.foot(Te("bar").offsetHeight),document.body.style.setProperty("--foot",Te("bar").offsetHeight+"px")}).observe(Te("bar")),window.switchbox={room:Ee,play:Qm,get lights(){return Ce},state:()=>({at:me,layout:ue,on:i,view:Ee.view,inserted:l?.id,held:c?.id,starting:h,trouble:u,loud:e,full:q,bare:J,along:s,airVolume:n,gains:a&&{tv:a.tv.gain.value,radio:a.radio.gain.value},lights:Ce?.state(),standard:Re,powered:g,volume:t,shelf:d,sound:rp(),radio:Tr()})};let Ke=location.hash.slice(1).replace("tv/moviecart","tv/fine-cells"),[ae,et]=Ke.split("/");ae==="tv"&&et&&ys.some(m=>m.look===et)&&tp(et),v(),fe(["radio","games"].includes(ae)?ae:"tv",!1),Ee.arrange({name:"RetroVerse",items:[$e],many:1}),Promise.all([fetch("games.json").then(m=>m.json()).catch(m=>(console.warn(m),qe=!0,[])),xb()]).then(([m,T])=>{ge=m.map((pe,Ue)=>({...pe,at:Ue})),o=[...ge,...T.roms.map(Qe)];let R=Rt().map(pe=>pe.id);if(ue=T.layout&&!qe?vd(T.layout,ge,R):i_(ge,R),_e(),Ie(),qe){ce("The shelf would not load. Your own cartridges are here.");return}let Z=new Image;Z.onload=()=>Ee.dress(Z),Z.src="labels.jpg?"+[...m.map(pe=>pe.id).join()].reduce((pe,Ue)=>pe*31+Ue.charCodeAt(0)>>>0,7).toString(36),ae==="play"&&ge.some(pe=>pe.id===et)&&E(et)})}})();
/*! For license information please see app.js.LEGAL.txt */
