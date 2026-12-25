(()=>{var vb=Object.create;var nc=Object.defineProperty;var bb=Object.getOwnPropertyDescriptor;var Sb=Object.getOwnPropertyNames;var wb=Object.getPrototypeOf,Mb=Object.prototype.hasOwnProperty;var d_=(i,e)=>()=>(i&&(e=i(i=0)),e);var Se=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),xd=(i,e)=>{for(var t in e)nc(i,t,{get:e[t],enumerable:!0})},f_=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Sb(e))!Mb.call(i,s)&&s!==t&&nc(i,s,{get:()=>e[s],enumerable:!(n=bb(e,s))||n.enumerable});return i};var Eb=(i,e,t)=>(t=i!=null?vb(wb(i)):{},f_(e||!i||!i.__esModule?nc(t,"default",{value:i,enumerable:!0}):t,i)),nt=i=>f_(nc({},"__esModule",{value:!0}),i);var st={};xd(st,{__addDisposableResource:()=>Rx,__assign:()=>lu,__asyncDelegator:()=>bx,__asyncGenerator:()=>vx,__asyncValues:()=>Sx,__await:()=>ho,__awaiter:()=>px,__classPrivateFieldGet:()=>Tx,__classPrivateFieldIn:()=>Cx,__classPrivateFieldSet:()=>Ax,__createBinding:()=>hu,__decorate:()=>ox,__disposeResources:()=>Px,__esDecorate:()=>cx,__exportStar:()=>_x,__extends:()=>rx,__generator:()=>mx,__importDefault:()=>Ex,__importStar:()=>Mx,__makeTemplateObject:()=>wx,__metadata:()=>fx,__param:()=>lx,__propKey:()=>ux,__read:()=>np,__rest:()=>ax,__rewriteRelativeImportExtension:()=>Ix,__runInitializers:()=>hx,__setFunctionName:()=>dx,__spread:()=>gx,__spreadArray:()=>yx,__spreadArrays:()=>xx,__values:()=>cu,default:()=>gT});function rx(i,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");tp(i,e);function t(){this.constructor=i}i.prototype=e===null?Object.create(e):(t.prototype=e.prototype,new t)}function ax(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t}function ox(i,e,t,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,n);else for(var o=i.length-1;o>=0;o--)(a=i[o])&&(r=(s<3?a(r):s>3?a(e,t,r):a(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r}function lx(i,e){return function(t,n){e(t,n,i)}}function cx(i,e,t,n,s,r){function a(p){if(p!==void 0&&typeof p!="function")throw new TypeError("Function expected");return p}for(var o=n.kind,c=o==="getter"?"get":o==="setter"?"set":"value",l=!e&&i?n.static?i:i.prototype:null,h=e||(l?Object.getOwnPropertyDescriptor(l,n.name):{}),u,f=!1,d=t.length-1;d>=0;d--){var g={};for(var x in n)g[x]=x==="access"?{}:n[x];for(var x in n.access)g.access[x]=n.access[x];g.addInitializer=function(p){if(f)throw new TypeError("Cannot add initializers after decoration has completed");r.push(a(p||null))};var _=(0,t[d])(o==="accessor"?{get:h.get,set:h.set}:h[c],g);if(o==="accessor"){if(_===void 0)continue;if(_===null||typeof _!="object")throw new TypeError("Object expected");(u=a(_.get))&&(h.get=u),(u=a(_.set))&&(h.set=u),(u=a(_.init))&&s.unshift(u)}else(u=a(_))&&(o==="field"?s.unshift(u):h[c]=u)}l&&Object.defineProperty(l,n.name,h),f=!0}function hx(i,e,t){for(var n=arguments.length>2,s=0;s<e.length;s++)t=n?e[s].call(i,t):e[s].call(i);return n?t:void 0}function ux(i){return typeof i=="symbol"?i:"".concat(i)}function dx(i,e,t){return typeof e=="symbol"&&(e=e.description?"[".concat(e.description,"]"):""),Object.defineProperty(i,"name",{configurable:!0,value:t?"".concat(t," ",e):e})}function fx(i,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,e)}function px(i,e,t,n){function s(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(h){try{l(n.next(h))}catch(u){a(u)}}function c(h){try{l(n.throw(h))}catch(u){a(u)}}function l(h){h.done?r(h.value):s(h.value).then(o,c)}l((n=n.apply(i,e||[])).next())})}function mx(i,e){var t={label:0,sent:function(){if(r[0]&1)throw r[1];return r[1]},trys:[],ops:[]},n,s,r,a=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return a.next=o(0),a.throw=o(1),a.return=o(2),typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function o(l){return function(h){return c([l,h])}}function c(l){if(n)throw new TypeError("Generator is already executing.");for(;a&&(a=0,l[0]&&(t=0)),t;)try{if(n=1,s&&(r=l[0]&2?s.return:l[0]?s.throw||((r=s.return)&&r.call(s),0):s.next)&&!(r=r.call(s,l[1])).done)return r;switch(s=0,r&&(l=[l[0]&2,r.value]),l[0]){case 0:case 1:r=l;break;case 4:return t.label++,{value:l[1],done:!1};case 5:t.label++,s=l[1],l=[0];continue;case 7:l=t.ops.pop(),t.trys.pop();continue;default:if(r=t.trys,!(r=r.length>0&&r[r.length-1])&&(l[0]===6||l[0]===2)){t=0;continue}if(l[0]===3&&(!r||l[1]>r[0]&&l[1]<r[3])){t.label=l[1];break}if(l[0]===6&&t.label<r[1]){t.label=r[1],r=l;break}if(r&&t.label<r[2]){t.label=r[2],t.ops.push(l);break}r[2]&&t.ops.pop(),t.trys.pop();continue}l=e.call(i,t)}catch(h){l=[6,h],s=0}finally{n=r=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}}function _x(i,e){for(var t in i)t!=="default"&&!Object.prototype.hasOwnProperty.call(e,t)&&hu(e,i,t)}function cu(i){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&i[e],n=0;if(t)return t.call(i);if(i&&typeof i.length=="number")return{next:function(){return i&&n>=i.length&&(i=void 0),{value:i&&i[n++],done:!i}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function np(i,e){var t=typeof Symbol=="function"&&i[Symbol.iterator];if(!t)return i;var n=t.call(i),s,r=[],a;try{for(;(e===void 0||e-- >0)&&!(s=n.next()).done;)r.push(s.value)}catch(o){a={error:o}}finally{try{s&&!s.done&&(t=n.return)&&t.call(n)}finally{if(a)throw a.error}}return r}function gx(){for(var i=[],e=0;e<arguments.length;e++)i=i.concat(np(arguments[e]));return i}function xx(){for(var i=0,e=0,t=arguments.length;e<t;e++)i+=arguments[e].length;for(var n=Array(i),s=0,e=0;e<t;e++)for(var r=arguments[e],a=0,o=r.length;a<o;a++,s++)n[s]=r[a];return n}function yx(i,e,t){if(t||arguments.length===2)for(var n=0,s=e.length,r;n<s;n++)(r||!(n in e))&&(r||(r=Array.prototype.slice.call(e,0,n)),r[n]=e[n]);return i.concat(r||Array.prototype.slice.call(e))}function ho(i){return this instanceof ho?(this.v=i,this):new ho(i)}function vx(i,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t.apply(i,e||[]),s,r=[];return s=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),o("next"),o("throw"),o("return",a),s[Symbol.asyncIterator]=function(){return this},s;function a(d){return function(g){return Promise.resolve(g).then(d,u)}}function o(d,g){n[d]&&(s[d]=function(x){return new Promise(function(_,p){r.push([d,x,_,p])>1||c(d,x)})},g&&(s[d]=g(s[d])))}function c(d,g){try{l(n[d](g))}catch(x){f(r[0][3],x)}}function l(d){d.value instanceof ho?Promise.resolve(d.value.v).then(h,u):f(r[0][2],d)}function h(d){c("next",d)}function u(d){c("throw",d)}function f(d,g){d(g),r.shift(),r.length&&c(r[0][0],r[0][1])}}function bx(i){var e,t;return e={},n("next"),n("throw",function(s){throw s}),n("return"),e[Symbol.iterator]=function(){return this},e;function n(s,r){e[s]=i[s]?function(a){return(t=!t)?{value:ho(i[s](a)),done:!1}:r?r(a):a}:r}}function Sx(i){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=i[Symbol.asyncIterator],t;return e?e.call(i):(i=typeof cu=="function"?cu(i):i[Symbol.iterator](),t={},n("next"),n("throw"),n("return"),t[Symbol.asyncIterator]=function(){return this},t);function n(r){t[r]=i[r]&&function(a){return new Promise(function(o,c){a=i[r](a),s(o,c,a.done,a.value)})}}function s(r,a,o,c){Promise.resolve(c).then(function(l){r({value:l,done:o})},a)}}function wx(i,e){return Object.defineProperty?Object.defineProperty(i,"raw",{value:e}):i.raw=e,i}function Mx(i){if(i&&i.__esModule)return i;var e={};if(i!=null)for(var t=ip(i),n=0;n<t.length;n++)t[n]!=="default"&&hu(e,i,t[n]);return mT(e,i),e}function Ex(i){return i&&i.__esModule?i:{default:i}}function Tx(i,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?i!==e||!n:!e.has(i))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(i):n?n.value:e.get(i)}function Ax(i,e,t,n,s){if(n==="m")throw new TypeError("Private method is not writable");if(n==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?i!==e||!s:!e.has(i))throw new TypeError("Cannot write private member to an object whose class did not declare it");return n==="a"?s.call(i,t):s?s.value=t:e.set(i,t),t}function Cx(i,e){if(e===null||typeof e!="object"&&typeof e!="function")throw new TypeError("Cannot use 'in' operator on non-object");return typeof i=="function"?e===i:i.has(e)}function Rx(i,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var n,s;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");n=e[Symbol.asyncDispose]}if(n===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");n=e[Symbol.dispose],t&&(s=n)}if(typeof n!="function")throw new TypeError("Object not disposable.");s&&(n=function(){try{s.call(this)}catch(r){return Promise.reject(r)}}),i.stack.push({value:e,dispose:n,async:t})}else t&&i.stack.push({async:!0});return e}function Px(i){function e(r){i.error=i.hasError?new _T(r,i.error,"An error was suppressed during disposal."):r,i.hasError=!0}var t,n=0;function s(){for(;t=i.stack.pop();)try{if(!t.async&&n===1)return n=0,i.stack.push(t),Promise.resolve().then(s);if(t.dispose){var r=t.dispose.call(t.value);if(t.async)return n|=2,Promise.resolve(r).then(s,function(a){return e(a),s()})}else n|=1}catch(a){e(a)}if(n===1)return i.hasError?Promise.reject(i.error):Promise.resolve();if(i.hasError)throw i.error}return s()}function Ix(i,e,t,n){if(typeof i=="string"&&/^\.\.?\//.test(i)){if(t)for(var s in t){var r=i.slice(-s.length);if(r===s||n&&r.toLowerCase()===s.toLowerCase()){var a=t[s];return a===s?i:i.slice(0,-s.length)+a}}return i.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i,function(o,c,l,h,u){return c?e?".jsx":".js":l&&(!h||!u)?o:l+h+"."+u.toLowerCase()+"js"})}return i}var tp,lu,hu,mT,ip,_T,gT,rt=d_(()=>{tp=function(i,e){return tp=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(t,n){t.__proto__=n}||function(t,n){for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(t[s]=n[s])},tp(i,e)};lu=function(){return lu=Object.assign||function(e){for(var t,n=1,s=arguments.length;n<s;n++){t=arguments[n];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},lu.apply(this,arguments)};hu=Object.create?function(i,e,t,n){n===void 0&&(n=t);var s=Object.getOwnPropertyDescriptor(e,t);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[t]}}),Object.defineProperty(i,n,s)}:function(i,e,t,n){n===void 0&&(n=t),i[n]=e[t]};mT=Object.create?function(i,e){Object.defineProperty(i,"default",{enumerable:!0,value:e})}:function(i,e){i.default=e},ip=function(i){return ip=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},ip(i)};_T=typeof SuppressedError=="function"?SuppressedError:function(i,e,t){var n=new Error(t);return n.name="SuppressedError",n.error=i,n.suppressed=e,n};gT={__extends:rx,__assign:lu,__rest:ax,__decorate:ox,__param:lx,__esDecorate:cx,__runInitializers:hx,__propKey:ux,__setFunctionName:dx,__metadata:fx,__awaiter:px,__generator:mx,__createBinding:hu,__exportStar:_x,__values:cu,__read:np,__spread:gx,__spreadArrays:xx,__spreadArray:yx,__await:ho,__asyncGenerator:vx,__asyncDelegator:bx,__asyncValues:Sx,__makeTemplateObject:wx,__importStar:Mx,__importDefault:Ex,__classPrivateFieldGet:Tx,__classPrivateFieldSet:Ax,__classPrivateFieldIn:Cx,__addDisposableResource:Rx,__disposeResources:Px,__rewriteRelativeImportExtension:Ix}});var Ol=Se(wr=>{"use strict";Object.defineProperty(wr,"__esModule",{value:!0});wr.E_CANCELED=wr.E_ALREADY_LOCKED=wr.E_TIMEOUT=void 0;wr.E_TIMEOUT=new Error("timeout while waiting for mutex to become available");wr.E_ALREADY_LOCKED=new Error("mutex already locked");wr.E_CANCELED=new Error("request for lock canceled")});var rp=Se(sp=>{"use strict";Object.defineProperty(sp,"__esModule",{value:!0});var Dx=(rt(),nt(st)),xT=Ol(),yT=function(){function i(e,t){t===void 0&&(t=xT.E_CANCELED),this._value=e,this._cancelError=t,this._weightedQueues=[],this._weightedWaiters=[]}return i.prototype.acquire=function(e){var t=this;if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));return new Promise(function(n,s){t._weightedQueues[e-1]||(t._weightedQueues[e-1]=[]),t._weightedQueues[e-1].push({resolve:n,reject:s}),t._dispatch()})},i.prototype.runExclusive=function(e,t){return t===void 0&&(t=1),Dx.__awaiter(this,void 0,void 0,function(){var n,s,r;return Dx.__generator(this,function(a){switch(a.label){case 0:return[4,this.acquire(t)];case 1:n=a.sent(),s=n[0],r=n[1],a.label=2;case 2:return a.trys.push([2,,4,5]),[4,e(s)];case 3:return[2,a.sent()];case 4:return r(),[7];case 5:return[2]}})})},i.prototype.waitForUnlock=function(e){var t=this;if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));return new Promise(function(n){t._weightedWaiters[e-1]||(t._weightedWaiters[e-1]=[]),t._weightedWaiters[e-1].push(n),t._dispatch()})},i.prototype.isLocked=function(){return this._value<=0},i.prototype.getValue=function(){return this._value},i.prototype.setValue=function(e){this._value=e,this._dispatch()},i.prototype.release=function(e){if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));this._value+=e,this._dispatch()},i.prototype.cancel=function(){var e=this;this._weightedQueues.forEach(function(t){return t.forEach(function(n){return n.reject(e._cancelError)})}),this._weightedQueues=[]},i.prototype._dispatch=function(){for(var e,t=this._value;t>0;t--){var n=(e=this._weightedQueues[t-1])===null||e===void 0?void 0:e.shift();if(n){var s=this._value,r=t;this._value-=t,t=this._value+1,n.resolve([s,this._newReleaser(r)])}}this._drainUnlockWaiters()},i.prototype._newReleaser=function(e){var t=this,n=!1;return function(){n||(n=!0,t.release(e))}},i.prototype._drainUnlockWaiters=function(){for(var e=this._value;e>0;e--)this._weightedWaiters[e-1]&&(this._weightedWaiters[e-1].forEach(function(t){return t()}),this._weightedWaiters[e-1]=[])},i}();sp.default=yT});var Fx=Se(ap=>{"use strict";Object.defineProperty(ap,"__esModule",{value:!0});var Lx=(rt(),nt(st)),vT=rp(),bT=function(){function i(e){this._semaphore=new vT.default(1,e)}return i.prototype.acquire=function(){return Lx.__awaiter(this,void 0,void 0,function(){var e,t;return Lx.__generator(this,function(n){switch(n.label){case 0:return[4,this._semaphore.acquire()];case 1:return e=n.sent(),t=e[1],[2,t]}})})},i.prototype.runExclusive=function(e){return this._semaphore.runExclusive(function(){return e()})},i.prototype.isLocked=function(){return this._semaphore.isLocked()},i.prototype.waitForUnlock=function(){return this._semaphore.waitForUnlock()},i.prototype.release=function(){this._semaphore.isLocked()&&this._semaphore.release()},i.prototype.cancel=function(){return this._semaphore.cancel()},i}();ap.default=bT});var op=Se(du=>{"use strict";Object.defineProperty(du,"__esModule",{value:!0});du.withTimeout=void 0;var uu=(rt(),nt(st)),ST=Ol();function wT(i,e,t){var n=this;return t===void 0&&(t=ST.E_TIMEOUT),{acquire:function(s){if(s!==void 0&&s<=0)throw new Error("invalid weight ".concat(s,": must be positive"));return new Promise(function(r,a){return uu.__awaiter(n,void 0,void 0,function(){var o,c,l,h,u;return uu.__generator(this,function(f){switch(f.label){case 0:o=!1,c=setTimeout(function(){o=!0,a(t)},e),f.label=1;case 1:return f.trys.push([1,3,,4]),[4,i.acquire(s)];case 2:return l=f.sent(),o?(h=Array.isArray(l)?l[1]:l,h()):(clearTimeout(c),r(l)),[3,4];case 3:return u=f.sent(),o||(clearTimeout(c),a(u)),[3,4];case 4:return[2]}})})})},runExclusive:function(s,r){return uu.__awaiter(this,void 0,void 0,function(){var a,o;return uu.__generator(this,function(c){switch(c.label){case 0:a=function(){},c.label=1;case 1:return c.trys.push([1,,7,8]),[4,this.acquire(r)];case 2:return o=c.sent(),Array.isArray(o)?(a=o[1],[4,s(o[0])]):[3,4];case 3:return[2,c.sent()];case 4:return a=o,[4,s()];case 5:return[2,c.sent()];case 6:return[3,8];case 7:return a(),[7];case 8:return[2]}})})},release:function(s){i.release(s)},cancel:function(){return i.cancel()},waitForUnlock:function(s){if(s!==void 0&&s<=0)throw new Error("invalid weight ".concat(s,": must be positive"));return new Promise(function(r,a){var o=setTimeout(function(){return a(t)},e);i.waitForUnlock(s).then(function(){clearTimeout(o),r()})})},isLocked:function(){return i.isLocked()},getValue:function(){return i.getValue()},setValue:function(s){return i.setValue(s)}}}du.withTimeout=wT});var Ux=Se(fu=>{"use strict";Object.defineProperty(fu,"__esModule",{value:!0});fu.tryAcquire=void 0;var MT=Ol(),ET=op();function TT(i,e){return e===void 0&&(e=MT.E_ALREADY_LOCKED),(0,ET.withTimeout)(i,0,e)}fu.tryAcquire=TT});var pu=Se(es=>{"use strict";Object.defineProperty(es,"__esModule",{value:!0});es.tryAcquire=es.withTimeout=es.Semaphore=es.Mutex=void 0;var AT=(rt(),nt(st)),CT=Fx();Object.defineProperty(es,"Mutex",{enumerable:!0,get:function(){return CT.default}});var RT=rp();Object.defineProperty(es,"Semaphore",{enumerable:!0,get:function(){return RT.default}});var PT=op();Object.defineProperty(es,"withTimeout",{enumerable:!0,get:function(){return PT.withTimeout}});var IT=Ux();Object.defineProperty(es,"tryAcquire",{enumerable:!0,get:function(){return IT.tryAcquire}});AT.__exportStar(Ol(),es)});var Nx=Se(lp=>{"use strict";Object.defineProperty(lp,"__esModule",{value:!0});var Bl=[];Bl[0]=function(){return function(){}};Bl[1]=function(i,e){return typeof e>"u"?i:function(n){i(n,e)}};function DT(i){return Bl[i]||(Bl[i]=LT(i)),Bl[i]}function LT(i){for(var e="return function dispatcher"+i+`(payload) {
`,t=[],n=[],s=0;s<i;s++)t.push("cb"+s),n.push("ctx"+s),e+="    cb"+s+"(payload, ctx"+s+`);
`;return e+="};",new(Function.bind.apply(Function,[void 0].concat(t.concat(n),[e])))}var FT=function(){function i(){this.hasHandlers=!1,this._handlers=[],this._contexts=[],this._createDispatcher()}return i.prototype.addHandler=function(e,t){return this.isHandlerAttached(e,t)||(this._handlers.push(e),this._contexts.push(t),this._createDispatcher(),this._updateHasHandlers()),this},i.prototype.removeHandler=function(e,t){var n=this._getHandlerIndex(e,t);return typeof n<"u"&&(this._handlers.splice(n,1),this._contexts.splice(n,1),this._createDispatcher(),this._updateHasHandlers()),this},i.prototype.isHandlerAttached=function(e,t){return typeof this._getHandlerIndex(e,t)<"u"},i.prototype._updateHasHandlers=function(){this.hasHandlers=!!this._handlers.length},i.prototype._getHandlerIndex=function(e,t){var n=this._handlers.length,s;for(s=0;s<n&&!(this._handlers[s]===e&&this._contexts[s]===t);s++);return s<n?s:void 0},i.prototype._createDispatcher=function(){this.dispatch=DT(this._handlers.length).apply(this,this._handlers.concat(this._contexts))},i}();lp.default=FT});var Mi=Se(cp=>{"use strict";Object.defineProperty(cp,"__esModule",{value:!0});var UT=Nx();cp.Event=UT.default});var _u=Se(mu=>{"use strict";Object.defineProperty(mu,"__esModule",{value:!0});mu.default=void 0;var hp;(function(i){let e;(function(t){t.stopped="stopped",t.running="running",t.paused="paused",t.error="error"})(e=i.State||(i.State={}))})(hp||(hp={}));mu.default=hp});var zx=Se(dp=>{"use strict";Object.defineProperty(dp,"__esModule",{value:!0});var NT=Mi(),Ox="resolve_transaction",Bx="reject_transaction",kx="error",up=function(){function i(e,t){t===void 0&&(t=0),this._dispatch=e,this._rpcTimeout=t,this.error=new NT.Event,this._rpcHandlers={},this._signalHandlers={},this._pendingTransactions={},this._nextTransactionId=0}return i.prototype.dispatch=function(e){var t=e;switch(t.type){case i.MessageType.signal:return this._handleSignal(t);case i.MessageType.rpc:return this._handeRpc(t);case i.MessageType.internal:return this._handleInternal(t);default:this._raiseError("invalid message type "+t.type)}},i.prototype.rpc=function(e,t,n){var s=this,r=this._nextTransactionId++;return this._dispatch({type:i.MessageType.rpc,transactionId:r,id:e,payload:t},n||void 0),new Promise(function(a,o){var c=s._pendingTransactions[r]={id:r,resolve:a,reject:o};s._rpcTimeout>0&&(s._pendingTransactions[r].timeoutHandle=setTimeout(function(){return s._transactionTimeout(c)},s._rpcTimeout))})},i.prototype.signal=function(e,t,n){return this._dispatch({type:i.MessageType.signal,id:e,payload:t},n||void 0),this},i.prototype.registerRpcHandler=function(e,t){if(this._rpcHandlers[e])throw new Error("rpc handler for "+e+" already registered");return this._rpcHandlers[e]=t,this},i.prototype.registerSignalHandler=function(e,t){return this._signalHandlers[e]||(this._signalHandlers[e]=[]),this._signalHandlers[e].push(t),this},i.prototype.deregisterRpcHandler=function(e,t){return this._rpcHandlers[e]&&delete this._rpcHandlers[e],this},i.prototype.deregisterSignalHandler=function(e,t){return this._signalHandlers[e]&&(this._signalHandlers[e]=this._signalHandlers[e].filter(function(n){return t!==n})),this},i.prototype._raiseError=function(e){this.error.dispatch(new Error(e)),this._dispatch({type:i.MessageType.internal,id:kx,payload:e})},i.prototype._handleSignal=function(e){if(!this._signalHandlers[e.id])return this._raiseError("invalid signal "+e.id);this._signalHandlers[e.id].forEach(function(t){return t(e.payload)})},i.prototype._handeRpc=function(e){var t=this;if(!this._rpcHandlers[e.id])return this._raiseError("invalid rpc "+e.id);Promise.resolve(this._rpcHandlers[e.id](e.payload)).then(function(n){return t._dispatch({type:i.MessageType.internal,id:Ox,transactionId:e.transactionId,payload:n})},function(n){return t._dispatch({type:i.MessageType.internal,id:Bx,transactionId:e.transactionId,payload:n})})},i.prototype._handleInternal=function(e){var t=typeof e.transactionId<"u"?this._pendingTransactions[e.transactionId]:void 0;switch(e.id){case Ox:if(!t||typeof e.transactionId>"u")return this._raiseError("no pending transaction with id "+e.transactionId);t.resolve(e.payload),this._clearTransaction(this._pendingTransactions[e.transactionId]);break;case Bx:if(!t||typeof e.transactionId>"u")return this._raiseError("no pending transaction with id "+e.transactionId);this._pendingTransactions[e.transactionId].reject(e.payload),this._clearTransaction(this._pendingTransactions[e.transactionId]);break;case kx:this.error.dispatch(new Error("remote error: "+e.payload));break;default:this._raiseError("unhandled internal message "+e.id);break}},i.prototype._transactionTimeout=function(e){e.reject("transaction timed out"),this._raiseError("transaction "+e.id+" timed out"),delete this._pendingTransactions[e.id]},i.prototype._clearTransaction=function(e){typeof e.timeoutHandle<"u"&&clearTimeout(e.timeoutHandle),delete this._pendingTransactions[e.id]},i}();(function(i){var e;(function(t){t[t.signal=0]="signal",t[t.rpc=1]="rpc",t[t.internal=2]="internal"})(e=i.MessageType||(i.MessageType={}))})(up||(up={}));dp.default=up});var Hx=Se(fp=>{"use strict";Object.defineProperty(fp,"__esModule",{value:!0});var OT=zx();fp.RpcProvider=OT.default});var Vx=Se(gu=>{"use strict";Object.defineProperty(gu,"__esModule",{value:!0});gu.default=void 0;var pp=class{constructor(e,t,n,s,r){if(this._videoProxy=e,this._controlProxy=t,this._waveformChannels=n,this._pcmChannel=s,this._asyncIOProxy=r,this._config=null,this._waveformChannels.length!==2)throw new Error(`invalid channel count ${this._waveformChannels.length}`)}setConfig(e){this._config=e}getConfig(){return this._config}getVideo(){return this._videoProxy}getJoystick(e){return this._controlProxy.getJoystick(e)}getControlPanel(){return this._controlProxy.getControlPanel()}getPaddle(e){return this._controlProxy.getPaddle(e)}getWaveformChannels(){return this._waveformChannels}getPCMChannel(){return this._pcmChannel}getVideoProxy(){return this._videoProxy}getAsyncIO(){return this._asyncIOProxy}};gu.default=pp});var Gx=Se(xu=>{"use strict";Object.defineProperty(xu,"__esModule",{value:!0});xu.default=void 0;var mp=class{constructor(e,t,n){this._value=e,this._releaseCB=t,this._disposeCB=n,this._isAvailable=!1,this._isDisposed=!1}adopt(e){this._value=e}get(){return this._value}release(){this._releaseCB(this)}dispose(){this._disposeCB(this)}};xu.default=mp});var gp=Se(yu=>{"use strict";Object.defineProperty(yu,"__esModule",{value:!0});yu.default=void 0;var BT=(rt(),nt(st)),Wx=Mi(),kT=BT.__importDefault(Gx()),_p=class{constructor(e){this._factory=e,this.event={release:new Wx.Event,dispose:new Wx.Event},this._pool=[],this._poolSize=0}get(){let e;if(this._poolSize===0){let t=this._factory();e=new kT.default(t,n=>this._releaseMember(n),n=>this._disposeMember(n))}else e=this._pool[--this._poolSize],e._isAvailable=!1;return e}_releaseMember(e){if(e._isAvailable)throw new Error("Trying to release an already released pool member");if(e._isDisposed)throw new Error("Trying to release an already disposed pool member");let t=this._poolSize++;this._pool[t]=e,e._isAvailable=!0,e._poolPosition=t,this.event.release.dispatch(e.get())}_disposeMember(e){if(e._isDisposed)throw new Error("Trying to dispose of an already disposed pool member");e._isAvailable&&(this._poolSize>1&&(this._pool[e._poolPosition]=this._pool[this._poolSize-1]),this._poolSize--),e._isDisposed=!0,this.event.dispose.dispatch(e.get())}};yu.default=_p});var ua=Se(Mr=>{"use strict";Object.defineProperty(Mr,"__esModule",{value:!0});Mr.SIGNAL_TYPE=Mr.RPC_TYPE=void 0;Mr.RPC_TYPE={emulationPause:"emulation/pause",emulationReset:"emulation/reset",emulationResume:"emulation/resume",emulationSetRateLimit:"emulation/setRateLimit",emulationStart:"emulation/start",emulationStop:"emulation/stop",emulationFetchLastError:"emulation/fetchLastError",getVideoParameters:"video/getParameters",getWaveformAudioParameters:i=>`audio/waveform/getParameters/${i}`,getPCMAudioParameters:i=>`audio/pcm/getParameters/${i}`,setup:"/setup"};Object.freeze(Mr.RPC_TYPE);Mr.SIGNAL_TYPE={emulationError:"emulation/error",emulationFrequencyUpdate:"emulation/frequencyUpdate",videoNewFrame:"video/newFrame",videoReturnSurface:"video/returnSurface",controlStateUpdate:"control/stateUpdate",waveformAudioVolumeChange:"audio/waveform/volumeChange",waveformAudioBufferChange:"audio/waveform/bufferChange",pcmAudioNewFrame:i=>`audio/pcm/newFrame/${i}`,pcmAudioTogglePause:i=>`audio/pcm/togglePause/${i}`,pcmAudioReturnFrame:i=>`audio/pcm/returnFrame/${i}`,audioStop:"audio/stop",messageFromAsyncIO:"asyncIO/messageFrom",messageToAsyncIO:"asyncIO/messageTo"};Object.freeze(Mr.SIGNAL_TYPE)});var Xx=Se(vu=>{"use strict";Object.defineProperty(vu,"__esModule",{value:!0});vu.default=void 0;var qx=(rt(),nt(st)),zT=Mi(),HT=qx.__importDefault(gp()),xp=ua(),yp=class i{constructor(e){this._rpc=e,this.newFrame=new zT.Event,this._framePool=new HT.default(()=>null),this._frameMap=null,this._active=!1,this._width=0,this._height=0,this._framePool.event.release.addHandler(i._onDisposeFrame,this)}init(){this._rpc.registerSignalHandler(xp.SIGNAL_TYPE.videoNewFrame,this._onNewFrame.bind(this))}start(){return qx.__awaiter(this,void 0,void 0,function*(){this._active&&this.stop();let e=yield this._rpc.rpc(xp.RPC_TYPE.getVideoParameters);this._active=!0,this._width=e.width,this._height=e.height,this._frameMap=new WeakMap})}stop(){this._active=!1}getWidth(){return this._width}getHeight(){return this._height}static _onDisposeFrame(e,t){if(!t._active)return;if(!t._frameMap.has(e)){console.warn("unknown imageData returned to proxy");return}let n=t._frameMap.get(e);t._frameMap.delete(e),t._rpc.signal(xp.SIGNAL_TYPE.videoReturnSurface,{id:n,buffer:e.data.buffer},[e.data.buffer])}_onNewFrame(e){if(!this._active){console.warn("video proxy deactivated: ignoring frame");return}if(this._width!==e.width||this._height!==e.height){console.warn("surface dimensions do not match; ignoring frame");return}let t=this._framePool.get(),n=new ImageData(new Uint8ClampedArray(e.buffer),e.width,e.height);t.adopt(n),this._frameMap.set(n,e.id),this.newFrame.dispatch(t)}};vu.default=yp});var bu=Se(bp=>{"use strict";Object.defineProperty(bp,"__esModule",{value:!0});var Yx=Mi(),vp=class{constructor(e=!1){this._state=e,this.stateChanged=new Yx.Event,this.beforeRead=new Yx.Event}read(){return this.beforeRead.dispatch(this),this._state}peek(){return this._state}toggle(e){this._state!==e&&(this._state=e,this.stateChanged.dispatch(e))}};bp.default=vp});var jx=Se(wp=>{"use strict";Object.defineProperty(wp,"__esModule",{value:!0});var VT=(rt(),nt(st)),kl=VT.__importDefault(bu()),Sp=class{constructor(){this._left=new kl.default,this._right=new kl.default,this._up=new kl.default,this._down=new kl.default,this._fire=new kl.default}getLeft(){return this._left}getRight(){return this._right}getUp(){return this._up}getDown(){return this._down}getFire(){return this._fire}};wp.default=Sp});var $x=Se(Su=>{"use strict";Object.defineProperty(Su,"__esModule",{value:!0});Su.default=void 0;var GT=(rt(),nt(st)),zl=GT.__importDefault(bu()),Mp=class{constructor(){this._selectSwitch=new zl.default,this._resetButton=new zl.default,this._colorSwitch=new zl.default,this._difficutlyP0=new zl.default,this._difficutlyP1=new zl.default}getSelectSwitch(){return this._selectSwitch}getResetButton(){return this._resetButton}getColorSwitch(){return this._colorSwitch}getDifficultySwitchP0(){return this._difficutlyP0}getDifficultySwitchP1(){return this._difficutlyP1}};Su.default=Mp});var Jx=Se(Tp=>{"use strict";Object.defineProperty(Tp,"__esModule",{value:!0});var WT=(rt(),nt(st)),qT=Mi(),XT=WT.__importDefault(bu()),Ep=class{constructor(){this.valueChanged=new qT.Event,this._fireSwitch=new XT.default,this._value=.5}setValue(e){this._value=e,this.valueChanged.dispatch(e)}getValue(){return this._value}getFire(){return this._fireSwitch}};Tp.default=Ep});var Zx=Se(wu=>{"use strict";Object.defineProperty(wu,"__esModule",{value:!0});wu.default=void 0;var Cp=(rt(),nt(st)),YT=Cp.__importDefault(jx()),jT=Cp.__importDefault($x()),$T=Cp.__importDefault(Jx()),JT=ua(),Ap=class i{constructor(e){this._rpc=e,this._joysticks=new Array(2),this._paddles=new Array(4),this._controlPanel=new jT.default;for(let t=0;t<2;t++)this._joysticks[t]=new YT.default;for(let t=0;t<4;t++)this._paddles[t]=new $T.default}sendUpdate(){this._rpc.signal(JT.SIGNAL_TYPE.controlStateUpdate,{joystickState:this._joysticks.map(i._joystickState),paddleState:this._paddles.map(i._paddleState),controlPanelState:i._controlPanelState(this._controlPanel)})}getJoystick(e){if(e<0||e>1)throw new Error(`invalid joystick index ${e}`);return this._joysticks[e]}getControlPanel(){return this._controlPanel}getPaddle(e){if(e<0||e>3)throw new Error(`invalid paddle index ${e}`);return this._paddles[e]}static _joystickState(e){return{up:e.getUp().read(),down:e.getDown().read(),left:e.getLeft().read(),right:e.getRight().read(),fire:e.getFire().read()}}static _paddleState(e){return{value:e.getValue(),fire:e.getFire().read()}}static _controlPanelState(e){return{difficulty0:e.getDifficultySwitchP0().read(),difficulty1:e.getDifficultySwitchP1().read(),select:e.getSelectSwitch().read(),reset:e.getResetButton().read(),color:e.getColorSwitch().read()}}};wu.default=Ap});var ii=Se(Mu=>{"use strict";Object.defineProperty(Mu,"__esModule",{value:!0});Mu.default=void 0;var Rp;(function(i){class e{constructor(){this.a=0,this.x=0,this.y=0,this.s=0,this.p=0,this.flags=0,this.irq=!1,this.nmi=!1}}i.State=e})(Rp||(Rp={}));Mu.default=Rp});var ui=Se(Ip=>{"use strict";Object.defineProperty(Ip,"__esModule",{value:!0});var Pp=class{constructor(){this.cycleType=0,this.address=0,this.value=0,this.pollInterrupts=!1,this.nextStep=null}read(e,t){return this.cycleType=0,this.address=t,this.nextStep=e,this}write(e,t,n){return this.cycleType=1,this.address=t,this.value=n,this.nextStep=e,this}poll(e){return this.pollInterrupts=e,this}};Ip.default=Pp});var di=Se(uo=>{"use strict";Object.defineProperty(uo,"__esModule",{value:!0});uo.Immutable=uo.freezeImmutables=void 0;var Eu=Symbol("immutable properties");function ZT(i){let e=i[Eu];if(e)for(let t of e)Object.defineProperty(i,t,{writable:!1,configurable:!1})}uo.freezeImmutables=ZT;function KT(i,e){i[Eu]||Object.defineProperty(i,Eu,{value:[],writable:!1,enumerable:!1}),i[Eu].push(e)}uo.Immutable=KT});var Kx=Se(Tu=>{"use strict";Object.defineProperty(Tu,"__esModule",{value:!0});Tu.boot=void 0;var ri=(rt(),nt(st)),QT=ri.__importDefault(ii()),eA=ri.__importDefault(ui()),ts=di(),Tn=class{constructor(e){this.reset=()=>this._result.read(this._pre1Step,255),this._pre1Step=()=>this._result.read(this._pre2Step,255),this._pre2Step=()=>this._result.read(this._stack1Step,256),this._stack1Step=()=>this._result.read(this._stack2Step,511),this._stack2Step=()=>(this._state.s=253,this._result.read(this._stack3Step,510)),this._stack3Step=()=>this._result.read(this._readTargetLoStep,65532),this._readTargetLoStep=t=>(this._targetAddress=t,this._result.read(this._readTargetHiStep,65533)),this._readTargetHiStep=t=>(this._targetAddress|=t<<8,this._state.p=this._targetAddress,null),this._targetAddress=0,this._result=new eA.default,this._state=e,(0,ts.freezeImmutables)(this)}};ri.__decorate([ts.Immutable,ri.__metadata("design:type",Object)],Tn.prototype,"reset",void 0);ri.__decorate([ts.Immutable,ri.__metadata("design:type",Object)],Tn.prototype,"_pre1Step",void 0);ri.__decorate([ts.Immutable,ri.__metadata("design:type",Object)],Tn.prototype,"_pre2Step",void 0);ri.__decorate([ts.Immutable,ri.__metadata("design:type",Object)],Tn.prototype,"_stack1Step",void 0);ri.__decorate([ts.Immutable,ri.__metadata("design:type",Object)],Tn.prototype,"_stack2Step",void 0);ri.__decorate([ts.Immutable,ri.__metadata("design:type",Object)],Tn.prototype,"_stack3Step",void 0);ri.__decorate([ts.Immutable,ri.__metadata("design:type",Object)],Tn.prototype,"_readTargetLoStep",void 0);ri.__decorate([ts.Immutable,ri.__metadata("design:type",Object)],Tn.prototype,"_readTargetHiStep",void 0);ri.__decorate([ts.Immutable,ri.__metadata("design:type",Object)],Tn.prototype,"_result",void 0);ri.__decorate([ts.Immutable,ri.__metadata("design:type",QT.default.State)],Tn.prototype,"_state",void 0);var tA=i=>new Tn(i);Tu.boot=tA});var Qx=Se(Er=>{"use strict";Object.defineProperty(Er,"__esModule",{value:!0});Er.nmi=Er.irq=Er.brk=void 0;var Zt=(rt(),nt(st)),iA=Zt.__importDefault(ii()),nA=Zt.__importDefault(ui()),Bn=di(),Hi=class{constructor(e,t,n){this.reset=()=>this._result.read(this._dummyRead,this._state.p),this._dummyRead=()=>(this._isBrk&&(this._state.p=this._state.p+1&65535),this._result.write(this._pushPch,256+this._state.s,this._state.p>>>8)),this._pushPch=()=>(this._state.s=this._state.s-1&255,this._result.write(this._pushPcl,256+this._state.s,this._state.p&255).poll(!0)),this._pushPcl=()=>(this._state.s=this._state.s-1&255,this._vector=this._state.nmi?65530:this._defaultVector,this._result.write(this._pushFlags,256+this._state.s,this._isBrk?this._state.flags|16:this._state.flags&-17)),this._pushFlags=()=>(this._state.s=this._state.s-1&255,this._result.read(this._fetchPcl,this._vector)),this._fetchPcl=s=>(this._state.flags|=4,this._state.p=s,this._result.read(this._fetchPch,++this._vector)),this._fetchPch=s=>(this._state.p=this._state.p|s<<8,this._state.nmi=this._state.irq=!1,null),this._vector=0,this._result=new nA.default,this._state=e,this._defaultVector=t,this._isBrk=n,(0,Bn.freezeImmutables)(this)}};Zt.__decorate([Bn.Immutable,Zt.__metadata("design:type",Object)],Hi.prototype,"reset",void 0);Zt.__decorate([Bn.Immutable,Zt.__metadata("design:type",Object)],Hi.prototype,"_dummyRead",void 0);Zt.__decorate([Bn.Immutable,Zt.__metadata("design:type",Object)],Hi.prototype,"_pushPch",void 0);Zt.__decorate([Bn.Immutable,Zt.__metadata("design:type",Object)],Hi.prototype,"_pushPcl",void 0);Zt.__decorate([Bn.Immutable,Zt.__metadata("design:type",Object)],Hi.prototype,"_pushFlags",void 0);Zt.__decorate([Bn.Immutable,Zt.__metadata("design:type",Object)],Hi.prototype,"_fetchPcl",void 0);Zt.__decorate([Bn.Immutable,Zt.__metadata("design:type",Object)],Hi.prototype,"_fetchPch",void 0);Zt.__decorate([Bn.Immutable,Zt.__metadata("design:type",Object)],Hi.prototype,"_result",void 0);Zt.__decorate([Bn.Immutable,Zt.__metadata("design:type",iA.default.State)],Hi.prototype,"_state",void 0);Zt.__decorate([Bn.Immutable,Zt.__metadata("design:type",Number)],Hi.prototype,"_defaultVector",void 0);Zt.__decorate([Bn.Immutable,Zt.__metadata("design:type",Boolean)],Hi.prototype,"_isBrk",void 0);var sA=i=>new Hi(i,65534,!0);Er.brk=sA;var rA=i=>new Hi(i,65534,!1);Er.irq=rA;var aA=i=>new Hi(i,65530,!1);Er.nmi=aA});var Lp=Se(_s=>{"use strict";Object.defineProperty(_s,"__esModule",{value:!0});_s.irq=_s.nmi=_s.brk=_s.boot=void 0;var oA=Kx();Object.defineProperty(_s,"boot",{enumerable:!0,get:function(){return oA.boot}});var Dp=Qx();Object.defineProperty(_s,"brk",{enumerable:!0,get:function(){return Dp.brk}});Object.defineProperty(_s,"nmi",{enumerable:!0,get:function(){return Dp.nmi}});Object.defineProperty(_s,"irq",{enumerable:!0,get:function(){return Dp.irq}})});var Fp=Se(fo=>{"use strict";Object.defineProperty(fo,"__esModule",{value:!0});fo.default=void 0;var Hs=class{constructor(e,t,n=t){this.operation=e,this.addressingMode=t,this.effectiveAddressingMode=n}getSize(){switch(this.effectiveAddressingMode){case 1:case 2:case 6:case 9:case 8:case 11:case 5:return 2;case 3:case 7:case 10:case 4:return 3;default:return 1}}};fo.default=Hs;(function(i){let e;(function(t){t[t.adc=0]="adc",t[t.and=1]="and",t[t.asl=2]="asl",t[t.bcc=3]="bcc",t[t.bcs=4]="bcs",t[t.beq=5]="beq",t[t.bit=6]="bit",t[t.bmi=7]="bmi",t[t.bne=8]="bne",t[t.bpl=9]="bpl",t[t.brk=10]="brk",t[t.bvc=11]="bvc",t[t.bvs=12]="bvs",t[t.clc=13]="clc",t[t.cld=14]="cld",t[t.cli=15]="cli",t[t.clv=16]="clv",t[t.cmp=17]="cmp",t[t.cpx=18]="cpx",t[t.cpy=19]="cpy",t[t.dec=20]="dec",t[t.dex=21]="dex",t[t.dey=22]="dey",t[t.eor=23]="eor",t[t.inc=24]="inc",t[t.inx=25]="inx",t[t.iny=26]="iny",t[t.jmp=27]="jmp",t[t.jsr=28]="jsr",t[t.lda=29]="lda",t[t.ldx=30]="ldx",t[t.ldy=31]="ldy",t[t.lsr=32]="lsr",t[t.nop=33]="nop",t[t.ora=34]="ora",t[t.pha=35]="pha",t[t.php=36]="php",t[t.pla=37]="pla",t[t.plp=38]="plp",t[t.rol=39]="rol",t[t.ror=40]="ror",t[t.rti=41]="rti",t[t.rts=42]="rts",t[t.sbc=43]="sbc",t[t.sec=44]="sec",t[t.sed=45]="sed",t[t.sei=46]="sei",t[t.sta=47]="sta",t[t.stx=48]="stx",t[t.sty=49]="sty",t[t.tax=50]="tax",t[t.tay=51]="tay",t[t.tsx=52]="tsx",t[t.txa=53]="txa",t[t.txs=54]="txs",t[t.tya=55]="tya",t[t.dop=56]="dop",t[t.top=57]="top",t[t.alr=58]="alr",t[t.axs=59]="axs",t[t.dcp=60]="dcp",t[t.lax=61]="lax",t[t.arr=62]="arr",t[t.slo=63]="slo",t[t.aax=64]="aax",t[t.lar=65]="lar",t[t.isc=66]="isc",t[t.aac=67]="aac",t[t.atx=68]="atx",t[t.rra=69]="rra",t[t.rla=70]="rla",t[t.invalid=71]="invalid"})(e=i.OperationMap||(i.OperationMap={})),i.opcodes=new Array(256)})(Hs||(Hs={}));fo.default=Hs;(function(i){let e;(function(t){for(let o=0;o<256;o++)i.opcodes[o]=new i(71,12);let n,s,r;for(let o=0;o<8;o++){switch(o){case 0:n=34;break;case 1:n=1;break;case 2:n=23;break;case 3:n=0;break;case 4:n=47;break;case 5:n=29;break;case 6:n=17;break;case 7:n=43;break}for(let c=0;c<8;c++){switch(c){case 0:s=8;break;case 1:s=2;break;case 2:s=1;break;case 3:s=3;break;case 4:s=11;break;case 5:s=6;break;case 6:s=10;break;case 7:s=7;break}n===47&&s===1&&(s=12),n!==71&&s!==12&&(r=o<<5|c<<2|1,i.opcodes[r]=new i(n,s))}}function a(o,c,l,h){if(i.opcodes[o].operation!==71)throw new Error("entry for opcode "+o+" already exists");i.opcodes[o]=new i(c,l,h)}a(6,2,2),a(10,2,0),a(14,2,3),a(22,2,6),a(30,2,7),a(38,39,2),a(42,39,0),a(46,39,3),a(54,39,6),a(62,39,7),a(70,32,2),a(74,32,0),a(78,32,3),a(86,32,6),a(94,32,7),a(102,40,2),a(106,40,0),a(110,40,3),a(118,40,6),a(126,40,7),a(134,48,2),a(142,48,3),a(150,48,9),a(162,30,1),a(166,30,2),a(174,30,3),a(182,30,9),a(190,30,10),a(198,20,2),a(206,20,3),a(214,20,6),a(222,20,7),a(230,24,2),a(238,24,3),a(246,24,6),a(254,24,7),a(36,6,2),a(44,6,3),a(76,27,3),a(108,27,4),a(132,49,2),a(140,49,3),a(148,49,6),a(160,31,1),a(164,31,2),a(172,31,3),a(180,31,6),a(188,31,7),a(192,19,1),a(196,19,2),a(204,19,3),a(224,18,1),a(228,18,2),a(236,18,3),a(16,9,5),a(48,7,5),a(80,11,5),a(112,12,5),a(144,3,5),a(176,4,5),a(208,8,5),a(240,5,5),a(0,10,0),a(32,28,0,3),a(64,41,0),a(96,42,0),a(8,36,0),a(40,38,0),a(72,35,0),a(104,37,0),a(136,22,0),a(168,51,0),a(200,26,0),a(232,25,0),a(24,13,0),a(56,44,0),a(88,15,0),a(120,46,0),a(152,55,0),a(184,16,0),a(216,14,0),a(248,45,0),a(138,53,0),a(154,54,0),a(170,50,0),a(186,52,0),a(202,21,0),a(234,33,0),a(26,33,0),a(58,33,0),a(90,33,0),a(122,33,0),a(218,33,0),a(250,33,0),a(4,56,2),a(20,56,6),a(52,56,6),a(68,56,2),a(84,56,6),a(100,56,2),a(116,56,6),a(128,56,1),a(130,56,1),a(137,56,1),a(194,56,1),a(212,56,6),a(226,56,1),a(244,56,6),a(12,57,3),a(28,57,7),a(60,57,7),a(92,57,7),a(124,57,7),a(220,57,7),a(252,57,7),a(235,43,1),a(75,58,1),a(203,59,1),a(199,60,2),a(215,60,6),a(207,60,3),a(223,60,7),a(219,60,10),a(195,60,8),a(211,60,11),a(167,61,2),a(183,61,9),a(175,61,3),a(191,61,10),a(163,61,8),a(179,61,11),a(107,62,1),a(7,63,2),a(23,63,6),a(15,63,3),a(31,63,7),a(27,63,10),a(3,63,8),a(19,63,11),a(135,64,2),a(151,64,9),a(131,64,8),a(143,64,3),a(187,65,10),a(231,66,2),a(247,66,6),a(239,66,3),a(255,66,7),a(251,66,10),a(227,66,8),a(243,66,11),a(11,67,1),a(43,67,1),a(171,68,1),a(103,69,2),a(119,69,6),a(111,69,3),a(127,69,7),a(123,69,10),a(99,69,8),a(115,69,11),a(39,70,2),a(55,70,6),a(47,70,3),a(63,70,7),a(59,70,10),a(35,70,8),a(51,70,11)})(e=i.__init||(i.__init={}))})(Hs||(Hs={}));fo.default=Hs});var ey=Se(Au=>{"use strict";Object.defineProperty(Au,"__esModule",{value:!0});Au.absolute=void 0;var un=(rt(),nt(st)),lA=un.__importDefault(ii()),cA=un.__importDefault(ui()),da=di(),Vs=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchLo,this._state.p),this._fetchLo=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._result.read(this._fetchHi,this._state.p)),this._fetchHi=n=>(this._operand|=n<<8,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new cA.default,this._state=e,this._next=t,(0,da.freezeImmutables)(this)}};un.__decorate([da.Immutable,un.__metadata("design:type",Object)],Vs.prototype,"reset",void 0);un.__decorate([da.Immutable,un.__metadata("design:type",Object)],Vs.prototype,"_fetchLo",void 0);un.__decorate([da.Immutable,un.__metadata("design:type",Object)],Vs.prototype,"_fetchHi",void 0);un.__decorate([da.Immutable,un.__metadata("design:type",Object)],Vs.prototype,"_result",void 0);un.__decorate([da.Immutable,un.__metadata("design:type",lA.default.State)],Vs.prototype,"_state",void 0);un.__decorate([da.Immutable,un.__metadata("design:type",Function)],Vs.prototype,"_next",void 0);var hA=(i,e)=>new Vs(i,e);Au.absolute=hA});var ty=Se(po=>{"use strict";Object.defineProperty(po,"__esModule",{value:!0});po.absoluteY=po.absoluteX=void 0;var Vt=(rt(),nt(st)),Up=Vt.__importDefault(ii()),uA=Vt.__importDefault(ui()),kn=di(),Fi=class i{constructor(e,t,n=()=>null,s=!1){this.reset=()=>this._result.read(this._fetchLo,this._state.p),this._fetchLo=r=>(this._operand=r,this._state.p=this._state.p+1&65535,this._result.read(this._fetchHi,this._state.p)),this._fetchHi=r=>{this._operand|=r<<8,this._state.p=this._state.p+1&65535;let a=this._indexExtractor(this._state);return this._carry=(this._operand&255)+a>255,this._operand=this._operand&65280|this._operand+a&255,this._carry||this._writeOp?this._result.read(this._dereferenceAndCarry,this._operand):this._next(this._operand,this._state)},this._dereferenceAndCarry=r=>(this._carry&&(this._operand=this._operand+256&65535),this._next(this._operand,this._state)),this._operand=0,this._carry=!1,this._result=new uA.default,this._state=e,this._indexExtractor=t,this._next=n,this._writeOp=s,(0,kn.freezeImmutables)(this)}static absoluteX(e,t,n){return new i(e,s=>s.x,t,n)}static absoluteY(e,t,n){return new i(e,s=>s.y,t,n)}};Vt.__decorate([kn.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"reset",void 0);Vt.__decorate([kn.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_fetchLo",void 0);Vt.__decorate([kn.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_fetchHi",void 0);Vt.__decorate([kn.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_dereferenceAndCarry",void 0);Vt.__decorate([kn.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_result",void 0);Vt.__decorate([kn.Immutable,Vt.__metadata("design:type",Up.default.State)],Fi.prototype,"_state",void 0);Vt.__decorate([kn.Immutable,Vt.__metadata("design:type",Function)],Fi.prototype,"_indexExtractor",void 0);Vt.__decorate([kn.Immutable,Vt.__metadata("design:type",Function)],Fi.prototype,"_next",void 0);Vt.__decorate([kn.Immutable,Vt.__metadata("design:type",Boolean)],Fi.prototype,"_writeOp",void 0);Vt.__decorate([kn.Immutable,Vt.__metadata("design:type",Function),Vt.__metadata("design:paramtypes",[Up.default.State,Function,Boolean]),Vt.__metadata("design:returntype",Fi)],Fi,"absoluteX",null);Vt.__decorate([kn.Immutable,Vt.__metadata("design:type",Function),Vt.__metadata("design:paramtypes",[Up.default.State,Function,Boolean]),Vt.__metadata("design:returntype",Fi)],Fi,"absoluteY",null);var dA=(i,e,t)=>Fi.absoluteX(i,e,t);po.absoluteX=dA;var fA=(i,e,t)=>Fi.absoluteY(i,e,t);po.absoluteY=fA});var iy=Se(Cu=>{"use strict";Object.defineProperty(Cu,"__esModule",{value:!0});Cu.dereference=void 0;var zn=(rt(),nt(st)),pA=zn.__importDefault(ui()),mo=di(),mA=zn.__importDefault(ii()),Tr=class{constructor(e,t=()=>null){this.reset=n=>this._result.read(this._dereference,n),this._dereference=n=>this._next(n,this._state),this._result=new pA.default,this._next=t,this._state=e,(0,mo.freezeImmutables)(this)}};zn.__decorate([mo.Immutable,zn.__metadata("design:type",Object)],Tr.prototype,"reset",void 0);zn.__decorate([mo.Immutable,zn.__metadata("design:type",Object)],Tr.prototype,"_dereference",void 0);zn.__decorate([mo.Immutable,zn.__metadata("design:type",Object)],Tr.prototype,"_result",void 0);zn.__decorate([mo.Immutable,zn.__metadata("design:type",mA.default.State)],Tr.prototype,"_state",void 0);zn.__decorate([mo.Immutable,zn.__metadata("design:type",Function)],Tr.prototype,"_next",void 0);var _A=(i,e)=>new Tr(i,e);Cu.dereference=_A});var ny=Se(Ru=>{"use strict";Object.defineProperty(Ru,"__esModule",{value:!0});Ru.immediate=void 0;var Hn=(rt(),nt(st)),gA=Hn.__importDefault(ii()),xA=Hn.__importDefault(ui()),_o=di(),Ar=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchOperand,this._state.p),this._fetchOperand=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new xA.default,this._state=e,this._next=t,(0,_o.freezeImmutables)(this)}};Hn.__decorate([_o.Immutable,Hn.__metadata("design:type",Object)],Ar.prototype,"reset",void 0);Hn.__decorate([_o.Immutable,Hn.__metadata("design:type",Object)],Ar.prototype,"_fetchOperand",void 0);Hn.__decorate([_o.Immutable,Hn.__metadata("design:type",Object)],Ar.prototype,"_result",void 0);Hn.__decorate([_o.Immutable,Hn.__metadata("design:type",gA.default.State)],Ar.prototype,"_state",void 0);Hn.__decorate([_o.Immutable,Hn.__metadata("design:type",Function)],Ar.prototype,"_next",void 0);var yA=(i,e)=>new Ar(i,e);Ru.immediate=yA});var sy=Se(Pu=>{"use strict";Object.defineProperty(Pu,"__esModule",{value:!0});Pu.indexedIndirectX=void 0;var Ei=(rt(),nt(st)),vA=Ei.__importDefault(ii()),bA=Ei.__importDefault(ui()),Gs=di(),is=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=n=>(this._address=n,this._state.p=this._state.p+1&65535,this._result.read(this._addIndex,this._address)),this._addIndex=n=>(this._address=this._address+this._state.x&255,this._result.read(this._fetchLo,this._address)),this._fetchLo=n=>(this._operand=n,this._address=this._address+1&255,this._result.read(this._fetchHi,this._address)),this._fetchHi=n=>(this._operand|=n<<8,this._next(this._operand,this._state)),this._operand=0,this._address=0,this._result=new bA.default,this._state=e,this._next=t,(0,Gs.freezeImmutables)(this)}};Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],is.prototype,"reset",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],is.prototype,"_fetchAddress",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],is.prototype,"_addIndex",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],is.prototype,"_fetchLo",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],is.prototype,"_fetchHi",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],is.prototype,"_result",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",vA.default.State)],is.prototype,"_state",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Function)],is.prototype,"_next",void 0);var SA=(i,e)=>new is(i,e);Pu.indexedIndirectX=SA});var ry=Se(Iu=>{"use strict";Object.defineProperty(Iu,"__esModule",{value:!0});Iu.indirectIndexedY=void 0;var mi=(rt(),nt(st)),wA=mi.__importDefault(ii()),MA=mi.__importDefault(ui()),gs=di(),Vn=class{constructor(e,t=()=>null,n){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=s=>(this._address=s,this._state.p=this._state.p+1&65535,this._result.read(this._fetchLo,this._address)),this._fetchLo=s=>(this._operand=s,this._address=this._address+1&255,this._result.read(this._fetchHi,this._address)),this._fetchHi=s=>(this._operand|=s<<8,this._carry=(this._operand&255)+this._state.y>255,this._operand=this._operand&65280|this._operand+this._state.y&255,this._carry||this._writeOp?this._result.read(this._dereferenceAndCarry,this._operand):this._next(this._operand,this._state)),this._dereferenceAndCarry=s=>(this._carry&&(this._operand=this._operand+256&65535),this._next(this._operand,this._state)),this._operand=0,this._address=0,this._carry=!1,this._result=new MA.default,this._state=e,this._next=t,this._writeOp=n,(0,gs.freezeImmutables)(this)}};mi.__decorate([gs.Immutable,mi.__metadata("design:type",Object)],Vn.prototype,"reset",void 0);mi.__decorate([gs.Immutable,mi.__metadata("design:type",Object)],Vn.prototype,"_fetchAddress",void 0);mi.__decorate([gs.Immutable,mi.__metadata("design:type",Object)],Vn.prototype,"_fetchLo",void 0);mi.__decorate([gs.Immutable,mi.__metadata("design:type",Object)],Vn.prototype,"_fetchHi",void 0);mi.__decorate([gs.Immutable,mi.__metadata("design:type",Object)],Vn.prototype,"_dereferenceAndCarry",void 0);mi.__decorate([gs.Immutable,mi.__metadata("design:type",Object)],Vn.prototype,"_result",void 0);mi.__decorate([gs.Immutable,mi.__metadata("design:type",wA.default.State)],Vn.prototype,"_state",void 0);mi.__decorate([gs.Immutable,mi.__metadata("design:type",Function)],Vn.prototype,"_next",void 0);mi.__decorate([gs.Immutable,mi.__metadata("design:type",Boolean)],Vn.prototype,"_writeOp",void 0);var EA=(i,e,t)=>new Vn(i,e,t);Iu.indirectIndexedY=EA});var ay=Se(Du=>{"use strict";Object.defineProperty(Du,"__esModule",{value:!0});Du.zeroPage=void 0;var Gn=(rt(),nt(st)),TA=Gn.__importDefault(ii()),AA=Gn.__importDefault(ui()),go=di(),Cr=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new AA.default,this._state=e,this._next=t,(0,go.freezeImmutables)(this)}};Gn.__decorate([go.Immutable,Gn.__metadata("design:type",Object)],Cr.prototype,"reset",void 0);Gn.__decorate([go.Immutable,Gn.__metadata("design:type",Object)],Cr.prototype,"_fetchAddress",void 0);Gn.__decorate([go.Immutable,Gn.__metadata("design:type",Object)],Cr.prototype,"_result",void 0);Gn.__decorate([go.Immutable,Gn.__metadata("design:type",TA.default.State)],Cr.prototype,"_state",void 0);Gn.__decorate([go.Immutable,Gn.__metadata("design:type",Function)],Cr.prototype,"_next",void 0);var CA=(i,e)=>new Cr(i,e);Du.zeroPage=CA});var oy=Se(xo=>{"use strict";Object.defineProperty(xo,"__esModule",{value:!0});xo.zeroPageY=xo.zeroPageX=void 0;var Vi=(rt(),nt(st)),RA=Vi.__importDefault(ii()),PA=Vi.__importDefault(ui()),Rr=di(),ns=class i{constructor(e,t,n){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=s=>(this._operand=s,this._state.p=this._state.p+1&65535,this._result.read(this._addIndex,this._operand)),this._addIndex=s=>(this._operand=this._operand+this._indexExtractor(this._state)&255,this._next(this._operand,this._state)),this._operand=0,this._result=new PA.default,this._state=e,this._indexExtractor=t,this._next=n,(0,Rr.freezeImmutables)(this)}static zeroPageX(e,t=()=>null){return new i(e,n=>n.x,t)}static zeroPageY(e,t=()=>null){return new i(e,n=>n.y,t)}};Vi.__decorate([Rr.Immutable,Vi.__metadata("design:type",Object)],ns.prototype,"reset",void 0);Vi.__decorate([Rr.Immutable,Vi.__metadata("design:type",Object)],ns.prototype,"_fetchAddress",void 0);Vi.__decorate([Rr.Immutable,Vi.__metadata("design:type",Object)],ns.prototype,"_addIndex",void 0);Vi.__decorate([Rr.Immutable,Vi.__metadata("design:type",Object)],ns.prototype,"_result",void 0);Vi.__decorate([Rr.Immutable,Vi.__metadata("design:type",RA.default.State)],ns.prototype,"_state",void 0);Vi.__decorate([Rr.Immutable,Vi.__metadata("design:type",Function)],ns.prototype,"_next",void 0);Vi.__decorate([Rr.Immutable,Vi.__metadata("design:type",Function)],ns.prototype,"_indexExtractor",void 0);var IA=(i,e)=>ns.zeroPageX(i,e);xo.zeroPageX=IA;var DA=(i,e)=>ns.zeroPageY(i,e);xo.zeroPageY=DA});var hy=Se(ai=>{"use strict";Object.defineProperty(ai,"__esModule",{value:!0});ai.zeroPageY=ai.zeroPageX=ai.zeroPage=ai.indirectIndexedY=ai.indexedIndirectX=ai.immediate=ai.dereference=ai.absoluteY=ai.absoluteX=ai.absolute=void 0;var LA=ey();Object.defineProperty(ai,"absolute",{enumerable:!0,get:function(){return LA.absolute}});var ly=ty();Object.defineProperty(ai,"absoluteX",{enumerable:!0,get:function(){return ly.absoluteX}});Object.defineProperty(ai,"absoluteY",{enumerable:!0,get:function(){return ly.absoluteY}});var FA=iy();Object.defineProperty(ai,"dereference",{enumerable:!0,get:function(){return FA.dereference}});var UA=ny();Object.defineProperty(ai,"immediate",{enumerable:!0,get:function(){return UA.immediate}});var NA=sy();Object.defineProperty(ai,"indexedIndirectX",{enumerable:!0,get:function(){return NA.indexedIndirectX}});var OA=ry();Object.defineProperty(ai,"indirectIndexedY",{enumerable:!0,get:function(){return OA.indirectIndexedY}});var BA=ay();Object.defineProperty(ai,"zeroPage",{enumerable:!0,get:function(){return BA.zeroPage}});var cy=oy();Object.defineProperty(ai,"zeroPageX",{enumerable:!0,get:function(){return cy.zeroPageX}});Object.defineProperty(ai,"zeroPageY",{enumerable:!0,get:function(){return cy.zeroPageY}})});var uy=Se(Lu=>{"use strict";Object.defineProperty(Lu,"__esModule",{value:!0});Lu.branch=void 0;var Gi=(rt(),nt(st)),kA=Gi.__importDefault(ii()),zA=Gi.__importDefault(ui()),Pr=di(),xs=class{constructor(e,t){this.reset=()=>this._result.read(this._fetchTarget,this._state.p).poll(!0),this._fetchTarget=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._predicate(this._state.flags)?this._result.read(this._firstDummyRead,this._state.p):null),this._firstDummyRead=n=>(this._target=this._state.p+(this._operand&128?this._operand-256:this._operand)&65535,(this._target&65280)===(this._state.p&65280)?(this._state.p=this._target,null):this._result.read(this._secondDummyRead,this._state.p&65280|this._target&255).poll(!0)),this._secondDummyRead=n=>(this._state.p=this._target,null),this._target=0,this._operand=0,this._result=new zA.default,this._state=e,this._predicate=t,(0,Pr.freezeImmutables)(this)}};Gi.__decorate([Pr.Immutable,Gi.__metadata("design:type",Object)],xs.prototype,"reset",void 0);Gi.__decorate([Pr.Immutable,Gi.__metadata("design:type",Object)],xs.prototype,"_fetchTarget",void 0);Gi.__decorate([Pr.Immutable,Gi.__metadata("design:type",Object)],xs.prototype,"_firstDummyRead",void 0);Gi.__decorate([Pr.Immutable,Gi.__metadata("design:type",Object)],xs.prototype,"_secondDummyRead",void 0);Gi.__decorate([Pr.Immutable,Gi.__metadata("design:type",Object)],xs.prototype,"_result",void 0);Gi.__decorate([Pr.Immutable,Gi.__metadata("design:type",kA.default.State)],xs.prototype,"_state",void 0);Gi.__decorate([Pr.Immutable,Gi.__metadata("design:type",Function)],xs.prototype,"_predicate",void 0);var HA=(i,e)=>new xs(i,e);Lu.branch=HA});var dy=Se(Fu=>{"use strict";Object.defineProperty(Fu,"__esModule",{value:!0});Fu.jsr=void 0;var Wi=(rt(),nt(st)),VA=Wi.__importDefault(ii()),GA=Wi.__importDefault(ui()),Ir=di(),ys=class{constructor(e){this.reset=()=>this._result.read(this._fetchPcl,this._state.p),this._fetchPcl=t=>(this._addressLo=t,this._state.p=this._state.p+1&65535,this._result.read(this._dummyStackRead,256+this._state.s)),this._dummyStackRead=()=>this._result.write(this._pushPch,256+this._state.s,this._state.p>>>8),this._pushPch=()=>(this._state.s=this._state.s-1&255,this._result.write(this._pushPcl,256+this._state.s,this._state.p&255)),this._pushPcl=()=>(this._state.s=this._state.s-1&255,this._result.read(this._fetchPch,this._state.p)),this._fetchPch=t=>(this._state.p=this._addressLo|t<<8,null),this._addressLo=0,this._result=new GA.default,this._state=e,(0,Ir.freezeImmutables)(this)}};Wi.__decorate([Ir.Immutable,Wi.__metadata("design:type",Object)],ys.prototype,"_fetchPcl",void 0);Wi.__decorate([Ir.Immutable,Wi.__metadata("design:type",Object)],ys.prototype,"_dummyStackRead",void 0);Wi.__decorate([Ir.Immutable,Wi.__metadata("design:type",Object)],ys.prototype,"_pushPch",void 0);Wi.__decorate([Ir.Immutable,Wi.__metadata("design:type",Object)],ys.prototype,"_pushPcl",void 0);Wi.__decorate([Ir.Immutable,Wi.__metadata("design:type",Object)],ys.prototype,"_fetchPch",void 0);Wi.__decorate([Ir.Immutable,Wi.__metadata("design:type",Object)],ys.prototype,"_result",void 0);Wi.__decorate([Ir.Immutable,Wi.__metadata("design:type",VA.default.State)],ys.prototype,"_state",void 0);var WA=i=>new ys(i);Fu.jsr=WA});var fy=Se(Uu=>{"use strict";Object.defineProperty(Uu,"__esModule",{value:!0});Uu.readModifyWrite=void 0;var qi=(rt(),nt(st)),qA=qi.__importDefault(ii()),XA=qi.__importDefault(ui()),Dr=di(),vs=class{constructor(e,t){this.reset=n=>(this._address=n,this._result.read(this._read,n)),this._read=n=>(this._operand=n,this._result.write(this._dummyWrite,this._address,this._operand)),this._dummyWrite=n=>this._result.write(this._write,this._address,this._operation(this._operand,this._state)),this._write=()=>null,this._result=new XA.default,this._state=e,this._operation=t,(0,Dr.freezeImmutables)(this)}};qi.__decorate([Dr.Immutable,qi.__metadata("design:type",Object)],vs.prototype,"reset",void 0);qi.__decorate([Dr.Immutable,qi.__metadata("design:type",Object)],vs.prototype,"_read",void 0);qi.__decorate([Dr.Immutable,qi.__metadata("design:type",Object)],vs.prototype,"_dummyWrite",void 0);qi.__decorate([Dr.Immutable,qi.__metadata("design:type",Object)],vs.prototype,"_write",void 0);qi.__decorate([Dr.Immutable,qi.__metadata("design:type",Object)],vs.prototype,"_result",void 0);qi.__decorate([Dr.Immutable,qi.__metadata("design:type",qA.default.State)],vs.prototype,"_state",void 0);qi.__decorate([Dr.Immutable,qi.__metadata("design:type",Function)],vs.prototype,"_operation",void 0);var YA=(i,e)=>new vs(i,e);Uu.readModifyWrite=YA});var py=Se(Nu=>{"use strict";Object.defineProperty(Nu,"__esModule",{value:!0});Nu.rts=void 0;var Ti=(rt(),nt(st)),jA=Ti.__importDefault(ii()),$A=Ti.__importDefault(ui()),Ws=di(),ss=class{constructor(e){this.reset=()=>this._result.read(this._dummyOperandRead,this._state.p),this._dummyOperandRead=()=>this._result.read(this._dummyStackRead,256+this._state.s),this._dummyStackRead=()=>(this._state.s=this._state.s+1&255,this._result.read(this._popPcl,256+this._state.s)),this._popPcl=t=>(this._state.p=this._state.p&65280|t,this._state.s=this._state.s+1&255,this._result.read(this._popPch,256+this._state.s)),this._popPch=t=>(this._state.p=this._state.p&255|t<<8,this._result.read(this._incrementP,this._state.p)),this._incrementP=()=>(this._state.p=this._state.p+1&65535,null),this._result=new $A.default,this._state=e,(0,Ws.freezeImmutables)(this)}};Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],ss.prototype,"reset",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],ss.prototype,"_dummyOperandRead",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],ss.prototype,"_dummyStackRead",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],ss.prototype,"_popPcl",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],ss.prototype,"_popPch",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],ss.prototype,"_incrementP",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],ss.prototype,"_result",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",jA.default.State)],ss.prototype,"_state",void 0);var JA=i=>new ss(i);Nu.rts=JA});var my=Se(Ou=>{"use strict";Object.defineProperty(Ou,"__esModule",{value:!0});Ou.nullaryOneCycle=void 0;var Wn=(rt(),nt(st)),ZA=Wn.__importDefault(ii()),KA=Wn.__importDefault(ui()),yo=di(),Lr=class{constructor(e,t){this.reset=()=>this._result.read(this._executeOperation,this._state.p).poll(!0),this._executeOperation=()=>(this._operation(this._state),null),this._result=new KA.default,this._state=e,this._operation=t,(0,yo.freezeImmutables)(this)}};Wn.__decorate([yo.Immutable,Wn.__metadata("design:type",Object)],Lr.prototype,"reset",void 0);Wn.__decorate([yo.Immutable,Wn.__metadata("design:type",Object)],Lr.prototype,"_executeOperation",void 0);Wn.__decorate([yo.Immutable,Wn.__metadata("design:type",Object)],Lr.prototype,"_result",void 0);Wn.__decorate([yo.Immutable,Wn.__metadata("design:type",ZA.default.State)],Lr.prototype,"_state",void 0);Wn.__decorate([yo.Immutable,Wn.__metadata("design:type",Function)],Lr.prototype,"_operation",void 0);var QA=(i,e)=>new Lr(i,e);Ou.nullaryOneCycle=QA});var _y=Se(Bu=>{"use strict";Object.defineProperty(Bu,"__esModule",{value:!0});Bu.pull=void 0;var Xi=(rt(),nt(st)),Fr=di(),e2=Xi.__importDefault(ui()),t2=Xi.__importDefault(ii()),bs=class{constructor(e,t){this.reset=()=>this._result.read(this._dummyRead,this._state.p).poll(!0),this._dummyRead=()=>this._result.read(this._incrementS,256+this._state.s),this._incrementS=()=>(this._state.s=this._state.s+1&255,this._result.read(this._pull,256+this._state.s)),this._pull=n=>(this._operation(this._state,n),null),this._result=new e2.default,this._state=e,this._operation=t,(0,Fr.freezeImmutables)(this)}};Xi.__decorate([Fr.Immutable,Xi.__metadata("design:type",Object)],bs.prototype,"reset",void 0);Xi.__decorate([Fr.Immutable,Xi.__metadata("design:type",Object)],bs.prototype,"_dummyRead",void 0);Xi.__decorate([Fr.Immutable,Xi.__metadata("design:type",Object)],bs.prototype,"_incrementS",void 0);Xi.__decorate([Fr.Immutable,Xi.__metadata("design:type",Object)],bs.prototype,"_pull",void 0);Xi.__decorate([Fr.Immutable,Xi.__metadata("design:type",Object)],bs.prototype,"_result",void 0);Xi.__decorate([Fr.Immutable,Xi.__metadata("design:type",t2.default.State)],bs.prototype,"_state",void 0);Xi.__decorate([Fr.Immutable,Xi.__metadata("design:type",Function)],bs.prototype,"_operation",void 0);var i2=(i,e)=>new bs(i,e);Bu.pull=i2});var gy=Se(ku=>{"use strict";Object.defineProperty(ku,"__esModule",{value:!0});ku.push=void 0;var dn=(rt(),nt(st)),fa=di(),n2=dn.__importDefault(ii()),s2=dn.__importDefault(ui()),qs=class{constructor(e,t){this.reset=()=>this._result.read(this._dummyRead,this._state.p),this._dummyRead=()=>this._result.write(this._push,256+this._state.s,this._operation(this._state)),this._push=()=>(this._state.s=this._state.s-1&255,null),this._result=new s2.default,this._state=e,this._operation=t,(0,fa.freezeImmutables)(this)}};dn.__decorate([fa.Immutable,dn.__metadata("design:type",Object)],qs.prototype,"reset",void 0);dn.__decorate([fa.Immutable,dn.__metadata("design:type",Object)],qs.prototype,"_dummyRead",void 0);dn.__decorate([fa.Immutable,dn.__metadata("design:type",Object)],qs.prototype,"_push",void 0);dn.__decorate([fa.Immutable,dn.__metadata("design:type",Object)],qs.prototype,"_result",void 0);dn.__decorate([fa.Immutable,dn.__metadata("design:type",n2.default.State)],qs.prototype,"_state",void 0);dn.__decorate([fa.Immutable,dn.__metadata("design:type",Function)],qs.prototype,"_operation",void 0);var r2=(i,e)=>new qs(i,e);ku.push=r2});var xy=Se(zu=>{"use strict";Object.defineProperty(zu,"__esModule",{value:!0});zu.rti=void 0;var Ai=(rt(),nt(st)),a2=Ai.__importDefault(ii()),o2=Ai.__importDefault(ui()),Xs=di(),rs=class{constructor(e){this.reset=()=>this._result.read(this._dummyOperandRead,this._state.p),this._dummyOperandRead=()=>this._result.read(this._dummyStackRead,256+this._state.s),this._dummyStackRead=()=>(this._state.s=this._state.s+1&255,this._result.read(this._popP,256+this._state.s)),this._popP=t=>(this._state.flags=(t|32)&-17,this._state.s=this._state.s+1&255,this._result.read(this._popPcl,256+this._state.s)),this._popPcl=t=>(this._state.p=this._state.p&65280|t,this._state.s=this._state.s+1&255,this._result.read(this._popPch,256+this._state.s)),this._popPch=t=>(this._state.p=this._state.p&255|t<<8,null),this._result=new o2.default,this._state=e,(0,Xs.freezeImmutables)(this)}};Ai.__decorate([Xs.Immutable,Ai.__metadata("design:type",Object)],rs.prototype,"reset",void 0);Ai.__decorate([Xs.Immutable,Ai.__metadata("design:type",Object)],rs.prototype,"_dummyOperandRead",void 0);Ai.__decorate([Xs.Immutable,Ai.__metadata("design:type",Object)],rs.prototype,"_dummyStackRead",void 0);Ai.__decorate([Xs.Immutable,Ai.__metadata("design:type",Object)],rs.prototype,"_popP",void 0);Ai.__decorate([Xs.Immutable,Ai.__metadata("design:type",Object)],rs.prototype,"_popPcl",void 0);Ai.__decorate([Xs.Immutable,Ai.__metadata("design:type",Object)],rs.prototype,"_popPch",void 0);Ai.__decorate([Xs.Immutable,Ai.__metadata("design:type",Object)],rs.prototype,"_result",void 0);Ai.__decorate([Xs.Immutable,Ai.__metadata("design:type",a2.default.State)],rs.prototype,"_state",void 0);var l2=i=>new rs(i);zu.rti=l2});var yy=Se(Hu=>{"use strict";Object.defineProperty(Hu,"__esModule",{value:!0});Hu.write=void 0;var Ss=(rt(),nt(st)),c2=Ss.__importDefault(ii()),h2=Ss.__importDefault(ui()),Hl=di(),pa=class{constructor(e,t){this.reset=n=>this._result.write(()=>null,n,this._operation(this._state)),this._result=new h2.default,this._state=e,this._operation=t,(0,Hl.freezeImmutables)(this)}};Ss.__decorate([Hl.Immutable,Ss.__metadata("design:type",Object)],pa.prototype,"reset",void 0);Ss.__decorate([Hl.Immutable,Ss.__metadata("design:type",Object)],pa.prototype,"_result",void 0);Ss.__decorate([Hl.Immutable,Ss.__metadata("design:type",c2.default.State)],pa.prototype,"_state",void 0);Ss.__decorate([Hl.Immutable,Ss.__metadata("design:type",Function)],pa.prototype,"_operation",void 0);var u2=(i,e)=>new pa(i,e);Hu.write=u2});var vy=Se(_i=>{"use strict";Object.defineProperty(_i,"__esModule",{value:!0});_i.write=_i.rti=_i.push=_i.pull=_i.nullaryOneCycle=_i.rts=_i.readModifyWrite=_i.jsr=_i.branch=void 0;var d2=uy();Object.defineProperty(_i,"branch",{enumerable:!0,get:function(){return d2.branch}});var f2=dy();Object.defineProperty(_i,"jsr",{enumerable:!0,get:function(){return f2.jsr}});var p2=fy();Object.defineProperty(_i,"readModifyWrite",{enumerable:!0,get:function(){return p2.readModifyWrite}});var m2=py();Object.defineProperty(_i,"rts",{enumerable:!0,get:function(){return m2.rts}});var _2=my();Object.defineProperty(_i,"nullaryOneCycle",{enumerable:!0,get:function(){return _2.nullaryOneCycle}});var g2=_y();Object.defineProperty(_i,"pull",{enumerable:!0,get:function(){return g2.pull}});var x2=gy();Object.defineProperty(_i,"push",{enumerable:!0,get:function(){return x2.push}});var y2=xy();Object.defineProperty(_i,"rti",{enumerable:!0,get:function(){return y2.rti}});var v2=yy();Object.defineProperty(_i,"write",{enumerable:!0,get:function(){return v2.write}})});var wy=Se(lt=>{"use strict";Object.defineProperty(lt,"__esModule",{value:!0});lt.aac=lt.isc=lt.aax=lt.slo=lt.rla=lt.rra=lt.axs=lt.dcp=lt.alr=lt.arr=lt.rorRmw=lt.rorImmediate=lt.rolRmw=lt.rolImmediate=lt.lsrRmw=lt.lsrImmediate=lt.sbc=lt.cmp=lt.bit=lt.aslRmw=lt.aslImmediate=lt.adc=lt.genUnary=lt.genNullary=lt.genRmw=void 0;function ma(i,e){e.flags=e.flags&-131|i&128|(i?0:2)}function b2(i,e,t){let n=t(i);return ma(n,e),n}lt.genRmw=b2;function S2(i,e){ma(e(i),i)}lt.genNullary=S2;function w2(i,e,t){return ma(t(i,e),e),null}lt.genUnary=w2;function by(i,e){if(e.flags&8){let t=(i&15)+(e.a&15)+(e.flags&1),n=(i>>>4)+(e.a>>>4)+(t>9?1:0);e.a=t%10|n%10<<4,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|(n>9?1:0)}else{let t=e.a+i+(e.flags&1),n=t&255;e.flags=e.flags&-196|n&128|(n?0:2)|t>>>8|(~(i^e.a)&(n^i)&128)>>>1,e.a=n}return null}lt.adc=by;function M2(i){let e=i.a;i.a=i.a<<1&255,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}lt.aslImmediate=M2;function E2(i,e){let t=i<<1&255;return e.flags=e.flags&-132|t&128|(t?0:2)|i>>>7,t}lt.aslRmw=E2;function T2(i,e){return e.flags=e.flags&-195|i&192|(i&e.a?0:2),null}lt.bit=T2;function A2(i,e,t){let n=t(e)+(~i&255)+1;e.flags=e.flags&-132|n&128|(n&255?0:2)|n>>>8}lt.cmp=A2;function Sy(i,e){if(e.flags&8){let t=(e.a&15)-(i&15)-(~e.flags&1),n=(e.a>>>4)-(i>>>4)-(t<0?1:0);e.a=(t<0?10+t:t)|(n<0?10+n:n)<<4,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|(n<0?0:1)}else{i=~i&255;let t=e.a+i+(e.flags&1),n=t&255;e.flags=e.flags&-196|n&128|(n?0:2)|t>>>8|(~(i^e.a)&(n^i)&128)>>>1,e.a=n}return null}lt.sbc=Sy;function C2(i){let e=i.a;i.a=i.a>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}lt.lsrImmediate=C2;function R2(i,e){let t=i>>>1;return e.flags=e.flags&-132|t&128|(t?0:2)|i&1,t}lt.lsrRmw=R2;function P2(i){let e=i.a;i.a=i.a<<1&255|i.flags&1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}lt.rolImmediate=P2;function I2(i,e){let t=i<<1&255|e.flags&1;return e.flags=e.flags&-132|t&128|(t?0:2)|i>>>7,t}lt.rolRmw=I2;function D2(i){let e=i.a;i.a=i.a>>>1|(i.flags&1)<<7,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}lt.rorImmediate=D2;function L2(i,e){let t=i>>>1|(e.flags&1)<<7;return e.flags=e.flags&-132|t&128|(t?0:2)|i&1,t}lt.rorRmw=L2;function F2(i,e){e.a=(e.a&i)>>>1|(e.flags&1?128:0),e.flags=e.flags&-196|(e.a&64)>>>6|(e.a?0:2)|e.a&128|e.a&64^(e.a&32)<<1}lt.arr=F2;function U2(i,e){let t=e.a&i;return e.a=t>>>1,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|t&1,null}lt.alr=U2;function N2(i,e){let t=i+255&255,n=e.a+(~t&255)+1;return e.flags=e.flags&-132|n&128|(n&255?0:2)|n>>>8,t}lt.dcp=N2;function O2(i,e){let t=(e.a&e.x)+(~i&255)+1;return e.x=t&255,e.flags=e.flags&-132|e.x&128|(e.x&255?0:2)|t>>>8,null}lt.axs=O2;function B2(i,e){let t=i>>>1|(e.flags&1)<<7;return e.flags=e.flags&-2|i&1,by(t,e),t}lt.rra=B2;function k2(i,e){let t=i<<1&255|e.flags&1;return e.flags=e.flags&-2|i>>>7,ma(e.a&=t,e),t}lt.rla=k2;function z2(i,e){e.flags=e.flags&-2|i>>>7;let t=i<<1&255;return e.a=e.a|t,ma(e.a,e),t}lt.slo=z2;function H2(i){let e=i.a&i.x;return ma(e,i),e}lt.aax=H2;function V2(i,e){let t=i+1&255;return Sy(t,e),t}lt.isc=V2;function G2(i,e){return e.a&=i,ma(e.a,e),e.flags=e.flags&-2|(e.a&128)>>>7,null}lt.aac=G2});var My=Se(Vu=>{"use strict";Object.defineProperty(Vu,"__esModule",{value:!0});Vu.indirect=void 0;var Ci=(rt(),nt(st)),W2=Ci.__importDefault(ii()),q2=Ci.__importDefault(ui()),Ys=di(),as=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddressLo,this._state.p),this._fetchAddressLo=n=>(this._address=n,this._state.p=this._state.p+1&65535,this._result.read(this._fetchAddressHi,this._state.p)),this._fetchAddressHi=n=>(this._address|=n<<8,this._state.p=this._state.p+1&65535,this._result.read(this._fetchLo,this._address)),this._fetchLo=n=>(this._operand=n,(this._address&255)===255?this._address&=65280:this._address=this._address+1&65535,this._result.read(this._fetchHi,this._address)),this._fetchHi=n=>(this._operand|=n<<8,this._next(this._operand,this._state)),this._operand=0,this._address=0,this._result=new q2.default,this._state=e,this._next=t,(0,Ys.freezeImmutables)(this)}};Ci.__decorate([Ys.Immutable,Ci.__metadata("design:type",Object)],as.prototype,"reset",void 0);Ci.__decorate([Ys.Immutable,Ci.__metadata("design:type",Object)],as.prototype,"_fetchAddressLo",void 0);Ci.__decorate([Ys.Immutable,Ci.__metadata("design:type",Object)],as.prototype,"_fetchAddressHi",void 0);Ci.__decorate([Ys.Immutable,Ci.__metadata("design:type",Object)],as.prototype,"_fetchLo",void 0);Ci.__decorate([Ys.Immutable,Ci.__metadata("design:type",Object)],as.prototype,"_fetchHi",void 0);Ci.__decorate([Ys.Immutable,Ci.__metadata("design:type",Object)],as.prototype,"_result",void 0);Ci.__decorate([Ys.Immutable,Ci.__metadata("design:type",W2.default.State)],as.prototype,"_state",void 0);Ci.__decorate([Ys.Immutable,Ci.__metadata("design:type",Function)],as.prototype,"_next",void 0);var X2=(i,e)=>new as(i,e);Vu.indirect=X2});var Ty=Se(Op=>{"use strict";Object.defineProperty(Op,"__esModule",{value:!0});var Ey=(rt(),nt(st)),Y2=Ey.__importDefault(Fp()),ws=hy(),ct=vy(),xt=Ey.__importStar(wy()),j2=My(),$2=Lp(),Np=class{constructor(e){this._state=e}compile(e){let t=Y2.default.opcodes[e];switch(t.operation){case 0:return this._createAddressing(t.addressingMode,xt.adc,{deref:!0});case 1:return this._createAddressing(t.addressingMode,(n,s)=>xt.genUnary(n,s,(r,a)=>a.a=a.a&r),{deref:!0});case 2:return t.addressingMode===0?(0,ct.nullaryOneCycle)(this._state,xt.aslImmediate):this._createAddressing(t.addressingMode,(0,ct.readModifyWrite)(this._state,xt.aslRmw).reset,{writeOp:!0});case 6:return this._createAddressing(t.addressingMode,xt.bit,{deref:!0});case 10:return(0,$2.brk)(this._state);case 17:return this._createAddressing(t.addressingMode,(n,s)=>(xt.cmp(n,s,r=>r.a),null),{deref:!0});case 18:return this._createAddressing(t.addressingMode,(n,s)=>(xt.cmp(n,s,r=>r.x),null),{deref:!0});case 19:return this._createAddressing(t.addressingMode,(n,s)=>(xt.cmp(n,s,r=>r.y),null),{deref:!0});case 20:return this._createAddressing(t.addressingMode,(0,ct.readModifyWrite)(this._state,(n,s)=>xt.genRmw(n,s,r=>r-1&255)).reset,{writeOp:!0});case 21:return(0,ct.nullaryOneCycle)(this._state,n=>xt.genNullary(n,s=>s.x=s.x-1&255));case 22:return(0,ct.nullaryOneCycle)(this._state,n=>xt.genNullary(n,s=>s.y=s.y-1&255));case 24:return this._createAddressing(t.addressingMode,(0,ct.readModifyWrite)(this._state,(n,s)=>xt.genRmw(n,s,r=>r+1&255)).reset,{writeOp:!0});case 25:return(0,ct.nullaryOneCycle)(this._state,n=>xt.genNullary(n,s=>s.x=s.x+1&255));case 26:return(0,ct.nullaryOneCycle)(this._state,n=>xt.genNullary(n,s=>s.y=s.y+1&255));case 23:return this._createAddressing(t.addressingMode,(n,s)=>xt.genUnary(n,s,(r,a)=>a.a=a.a^r),{deref:!0});case 27:return this._createAddressing(t.addressingMode,(n,s)=>(s.p=n,null));case 28:return(0,ct.jsr)(this._state);case 29:return this._createAddressing(t.addressingMode,(n,s)=>xt.genUnary(n,s,(r,a)=>a.a=r),{deref:!0});case 30:return this._createAddressing(t.addressingMode,(n,s)=>xt.genUnary(n,s,(r,a)=>a.x=r),{deref:!0});case 31:return this._createAddressing(t.addressingMode,(n,s)=>xt.genUnary(n,s,(r,a)=>a.y=r),{deref:!0});case 32:return t.addressingMode===0?(0,ct.nullaryOneCycle)(this._state,xt.lsrImmediate):this._createAddressing(t.addressingMode,(0,ct.readModifyWrite)(this._state,xt.lsrRmw).reset,{writeOp:!0});case 33:return(0,ct.nullaryOneCycle)(this._state,()=>{});case 34:return this._createAddressing(t.addressingMode,(n,s)=>xt.genUnary(n,s,(r,a)=>a.a|=r),{deref:!0});case 35:return(0,ct.push)(this._state,n=>n.a);case 36:return(0,ct.push)(this._state,n=>n.flags|16);case 37:return(0,ct.pull)(this._state,(n,s)=>xt.genNullary(n,r=>r.a=s));case 38:return(0,ct.pull)(this._state,(n,s)=>n.flags=(s|32)&-17);case 39:return t.addressingMode===0?(0,ct.nullaryOneCycle)(this._state,xt.rolImmediate):this._createAddressing(t.addressingMode,(0,ct.readModifyWrite)(this._state,xt.rolRmw).reset,{writeOp:!0});case 40:return t.addressingMode===0?(0,ct.nullaryOneCycle)(this._state,xt.rorImmediate):this._createAddressing(t.addressingMode,(0,ct.readModifyWrite)(this._state,xt.rorRmw).reset,{writeOp:!0});case 41:return(0,ct.rti)(this._state);case 42:return(0,ct.rts)(this._state);case 43:return this._createAddressing(t.addressingMode,xt.sbc,{deref:!0});case 48:return this._createAddressing(t.addressingMode,(0,ct.write)(this._state,n=>n.x).reset,{writeOp:!0});case 49:return this._createAddressing(t.addressingMode,(0,ct.write)(this._state,n=>n.y).reset,{writeOp:!0});case 50:return(0,ct.nullaryOneCycle)(this._state,n=>xt.genNullary(n,s=>s.x=s.a));case 51:return(0,ct.nullaryOneCycle)(this._state,n=>xt.genNullary(n,s=>s.y=s.a));case 52:return(0,ct.nullaryOneCycle)(this._state,n=>xt.genNullary(n,s=>s.x=s.s));case 53:return(0,ct.nullaryOneCycle)(this._state,n=>xt.genNullary(n,s=>s.a=s.x));case 54:return(0,ct.nullaryOneCycle)(this._state,n=>n.s=n.x);case 55:return(0,ct.nullaryOneCycle)(this._state,n=>xt.genNullary(n,s=>s.a=s.y));case 3:return(0,ct.branch)(this._state,n=>(n&1)===0);case 4:return(0,ct.branch)(this._state,n=>(n&1)>0);case 8:return(0,ct.branch)(this._state,n=>(n&2)===0);case 5:return(0,ct.branch)(this._state,n=>(n&2)>0);case 9:return(0,ct.branch)(this._state,n=>(n&128)===0);case 7:return(0,ct.branch)(this._state,n=>(n&128)>0);case 11:return(0,ct.branch)(this._state,n=>(n&64)===0);case 12:return(0,ct.branch)(this._state,n=>(n&64)>0);case 44:return(0,ct.nullaryOneCycle)(this._state,n=>n.flags|=1);case 45:return(0,ct.nullaryOneCycle)(this._state,n=>n.flags|=8);case 46:return(0,ct.nullaryOneCycle)(this._state,n=>n.flags|=4);case 47:return this._createAddressing(t.addressingMode,(0,ct.write)(this._state,n=>n.a).reset,{writeOp:!0});case 13:return(0,ct.nullaryOneCycle)(this._state,n=>n.flags&=-2);case 14:return(0,ct.nullaryOneCycle)(this._state,n=>n.flags&=-9);case 15:return(0,ct.nullaryOneCycle)(this._state,n=>n.flags&=-5);case 16:return(0,ct.nullaryOneCycle)(this._state,n=>n.flags&=-65);case 56:case 57:return this._createAddressing(t.addressingMode,()=>null,{deref:!0});case 67:return this._createAddressing(t.addressingMode,xt.aac);case 64:return this._createAddressing(t.addressingMode,(0,ct.write)(this._state,xt.aax).reset,{writeOp:!0});case 58:return this._createAddressing(t.addressingMode,xt.alr,{deref:!0});case 62:return this._createAddressing(t.addressingMode,(n,s)=>(xt.arr(n,s),null),{deref:!0});case 59:return this._createAddressing(t.addressingMode,xt.axs,{deref:!0});case 68:return this._createAddressing(t.addressingMode,(n,s)=>xt.genUnary(n,s,(r,a)=>a.x=a.a=a.a&r),{deref:!0});case 60:return this._createAddressing(t.addressingMode,(0,ct.readModifyWrite)(this._state,xt.dcp).reset,{writeOp:!0});case 66:return this._createAddressing(t.addressingMode,(0,ct.readModifyWrite)(this._state,xt.isc).reset,{writeOp:!0});case 61:return this._createAddressing(t.addressingMode,(n,s)=>xt.genUnary(n,s,(r,a)=>a.a=a.x=r),{deref:!0});case 65:return this._createAddressing(t.addressingMode,(n,s)=>xt.genUnary(n,s,(r,a)=>a.s=a.x=a.a=a.s&r),{deref:!0});case 70:return this._createAddressing(t.addressingMode,(0,ct.readModifyWrite)(this._state,xt.rla).reset,{writeOp:!0});case 69:return this._createAddressing(t.addressingMode,(0,ct.readModifyWrite)(this._state,xt.rra).reset,{writeOp:!0});case 63:return this._createAddressing(t.addressingMode,(0,ct.readModifyWrite)(this._state,xt.slo).reset,{writeOp:!0});default:return null}}_createAddressing(e,t,{deref:n=!1,writeOp:s=!1}={}){switch(n&&e!==1&&(t=(0,ws.dereference)(this._state,t).reset),e){case 1:return(0,ws.immediate)(this._state,t);case 2:return(0,ws.zeroPage)(this._state,t);case 3:return(0,ws.absolute)(this._state,t);case 6:return(0,ws.zeroPageX)(this._state,t);case 9:return(0,ws.zeroPageY)(this._state,t);case 7:return(0,ws.absoluteX)(this._state,t,s);case 10:return(0,ws.absoluteY)(this._state,t,s);case 8:return(0,ws.indexedIndirectX)(this._state,t);case 11:return(0,ws.indirectIndexedY)(this._state,t,s);case 4:return(0,j2.indirect)(this._state,t);default:throw new Error(`invalid addressing mode ${e}`)}}};Op.default=Np});var Cy=Se(zp=>{"use strict";Object.defineProperty(zp,"__esModule",{value:!0});var Ay=(rt(),nt(st)),J2=Ay.__importDefault(ii()),Bp=Lp(),Z2=Ay.__importDefault(Ty()),kp=class{constructor(e,t){this._bus=e,this._rng=t,this.executionState=0,this.state=new J2.default.State,this._invalidInstructionCallback=null,this._interruptPending=!1,this._nmiPending=!1,this._halt=!1,this._pollInterruptsAfterLastInstruction=!1,this._lastInstructionPointer=0,this._operations=new Array(255),this._opBoot=(0,Bp.boot)(this.state),this._opIrq=(0,Bp.irq)(this.state),this._opNmi=(0,Bp.nmi)(this.state);let n=new Z2.default(this.state);for(let s=0;s<256;s++)this._operations[s]=n.compile(s);this.reset()}reset(){return this.state.a=this._rng?this._rng.int(255):0,this.state.x=this._rng?this._rng.int(255):0,this.state.y=this._rng?this._rng.int(255):0,this.state.s=253,this.state.p=this._rng?this._rng.int(65535):0,this.state.flags=(this._rng?this._rng.int(255):0)|4|32|16,this.state.irq=!1,this.state.nmi=!1,this.executionState=0,this._interruptPending=!1,this._nmiPending=!1,this._halt=!1,this._lastResult=this._opBoot.reset(void 0),this._lastInstructionPointer=0,this}setInterrupt(e){return this._interruptPending=e,this}isInterrupt(){return this._interruptPending}nmi(){return this._nmiPending=!0,this}halt(){return this._halt=!0,this}resume(){return this._halt=!1,this}isHalt(){return this._halt}setInvalidInstructionCallback(e){return this._invalidInstructionCallback=e,this}getInvalidInstructionCallback(){return this._invalidInstructionCallback}getLastInstructionPointer(){return this._lastInstructionPointer}cycle(){if(this._halt&&(!this._lastResult||this._lastResult.cycleType===0))return this;if(this.executionState===1)return this._fetch(),this;let e;switch(this._lastResult.cycleType){case 0:e=this._bus.read(this._lastResult.address);break;case 1:e=this._lastResult.value,this._bus.write(this._lastResult.address,e);break;default:throw new Error("invalid cycle type")}return this._lastResult.pollInterrupts&&(this._pollInterrupts(),this._lastResult.pollInterrupts=!1,this._pollInterruptsAfterLastInstruction=!1),this._lastResult=this._lastResult.nextStep(e),this._lastResult===null&&(this.executionState=1),this}_fetch(){this._pollInterruptsAfterLastInstruction&&this._pollInterrupts(),this._lastInstructionPointer=this.state.p;let e,t=this._bus.read(this.state.p);if(this.state.nmi?(e=this._opNmi,this._pollInterruptsAfterLastInstruction=!1):this.state.irq?(e=this._opIrq,this._pollInterruptsAfterLastInstruction=!1):(e=this._operations[t],this.state.p=this.state.p+1&65535,this._pollInterruptsAfterLastInstruction=!0),!e){this._invalidInstructionCallback&&this._invalidInstructionCallback(this);return}this.executionState=2,this._lastResult=e.reset(void 0)}_pollInterrupts(){if(this.state.irq=!1,this._nmiPending){this.state.nmi=!0,this._nmiPending=!1;return}this._interruptPending&&!this.state.nmi&&!(this.state.flags&4)&&(this.state.irq=!0)}};zp.default=kp});var Ly=Se(se=>{"use strict";Object.defineProperty(se,"__esModule",{value:!0});se.opTxa=se.opTsx=se.opTay=se.opTax=se.opSty=se.opStx=se.opSta=se.opSei=se.opSed=se.opSec=se.opSbc=se.opRts=se.opRti=se.opRorMem=se.opRorAcc=se.opRolMem=se.opRolAcc=se.opPla=se.opPha=se.opPlp=se.opPhp=se.opOra=se.opNop=se.opLsrMem=se.opLsrAcc=se.opLdy=se.opLdx=se.opLda=se.opJsr=se.opJmp=se.opIny=se.opInx=se.opInc=se.opDey=se.opEor=se.opDex=se.opDec=se.opCpy=se.opCpx=se.opCmp=se.opClv=se.opCli=se.opCld=se.opClc=se.opBrk=se.opBit=se.opAslMem=se.opAslAcc=se.opAnd=se.opAdc=void 0;se.opRla=se.opRra=se.opAtx=se.opAac=se.opIsc=se.opLar=se.opAax=se.opSlo=se.opArr=se.opLax=se.opDcp=se.opAxs=se.opAlr=se.opTya=se.opTxs=void 0;function Ry(i,e){i.s=i.s+1&255,i.flags=(e.read(256+i.s)|32)&-17}function Kt(i,e){i.flags=i.flags&-131|e&128|(e?0:2)}function Py(i,e,t){if(i.flags&8){let n=(t&15)+(i.a&15)+(i.flags&1),s=(t>>>4)+(i.a>>>4)+(n>9?1:0);i.a=n%10|s%10<<4,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|(s>9?1:0)}else{let n=i.a+t+(i.flags&1),s=n&255;i.flags=i.flags&-196|s&128|(s?0:2)|n>>>8|(~(t^i.a)&(s^t)&128)>>>1,i.a=s}}se.opAdc=Py;function Iy(i,e,t){i.a&=t,Kt(i,i.a)}se.opAnd=Iy;function K2(i){let e=i.a;i.a=i.a<<1&255,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}se.opAslAcc=K2;function Q2(i,e,t){let n=e.read(t),s=n<<1&255;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n>>>7}se.opAslMem=Q2;function eC(i,e,t){i.flags=i.flags&-195|t&192|(t&i.a?0:2)}se.opBit=eC;function tC(i,e){let t=i.p+1&65535,n=65534;i.nmi&&(n=65530,i.nmi=!1),i.nmi=i.irq=!1,e.write(i.s+256,t>>>8&255),i.s=i.s+255&255,e.write(i.s+256,t&255),i.s=i.s+255&255,e.write(i.s+256,i.flags|16),i.s=i.s+255&255,i.flags|=4,i.p=e.readWord(n)}se.opBrk=tC;function iC(i){i.flags&=-2}se.opClc=iC;function nC(i){i.flags&=-9}se.opCld=nC;function sC(i){i.flags&=-5}se.opCli=sC;function rC(i){i.flags&=-65}se.opClv=rC;function aC(i,e,t){let n=i.a+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}se.opCmp=aC;function oC(i,e,t){let n=i.x+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}se.opCpx=oC;function lC(i,e,t){let n=i.y+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}se.opCpy=lC;function cC(i,e,t){let n=e.read(t)+255&255;e.write(t,n),Kt(i,n)}se.opDec=cC;function hC(i){i.x=i.x+255&255,Kt(i,i.x)}se.opDex=hC;function uC(i,e,t){i.a=i.a^t,Kt(i,i.a)}se.opEor=uC;function dC(i){i.y=i.y+255&255,Kt(i,i.y)}se.opDey=dC;function fC(i,e,t){let n=e.read(t)+1&255;e.write(t,n),Kt(i,n)}se.opInc=fC;function pC(i){i.x=i.x+1&255,Kt(i,i.x)}se.opInx=pC;function mC(i){i.y=i.y+1&255,Kt(i,i.y)}se.opIny=mC;function _C(i,e,t){i.p=t}se.opJmp=_C;function gC(i,e,t){let n=i.p+1&65535,s=e.read(i.p);e.read(256+i.s),e.write(256+i.s,n>>>8),i.s=i.s+255&255,e.write(256+i.s,n&255),i.s=i.s+255&255,i.p=s|e.read(i.p+1&65535)<<8}se.opJsr=gC;function xC(i,e,t,n){i.a=n===1?t:e.read(t),Kt(i,i.a)}se.opLda=xC;function yC(i,e,t,n){i.x=n===1?t:e.read(t),Kt(i,i.x)}se.opLdx=yC;function vC(i,e,t,n){i.y=n===1?t:e.read(t),Kt(i,i.y)}se.opLdy=vC;function bC(i){let e=i.a;i.a=i.a>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}se.opLsrAcc=bC;function SC(i,e,t){let n=e.read(t),s=n>>>1;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n&1}se.opLsrMem=SC;function wC(){}se.opNop=wC;function MC(i,e,t){i.a|=t,Kt(i,i.a)}se.opOra=MC;function EC(i,e){e.write(256+i.s,i.flags|16),i.s=i.s+255&255}se.opPhp=EC;function TC(i,e){Ry(i,e)}se.opPlp=TC;function AC(i,e){e.write(256+i.s,i.a),i.s=i.s+255&255}se.opPha=AC;function CC(i,e){i.s=i.s+1&255,i.a=e.read(256+i.s),Kt(i,i.a)}se.opPla=CC;function RC(i){let e=i.a;i.a=i.a<<1&255|i.flags&1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}se.opRolAcc=RC;function PC(i,e,t){let n=e.read(t),s=n<<1&255|i.flags&1;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n>>>7}se.opRolMem=PC;function IC(i){let e=i.a;i.a=i.a>>>1|(i.flags&1)<<7,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}se.opRorAcc=IC;function DC(i,e,t){let n=e.read(t),s=n>>>1|(i.flags&1)<<7;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n&1}se.opRorMem=DC;function LC(i,e){let t;Ry(i,e),i.s=i.s+1&255,t=e.read(256+i.s),i.s=i.s+1&255,t|=e.read(256+i.s)<<8,i.p=t}se.opRti=LC;function FC(i,e){let t;e.read(256+i.s),i.s=i.s+1&255,t=e.read(256+i.s),i.s=i.s+1&255,t+=e.read(256+i.s)<<8,i.p=t+1&65535}se.opRts=FC;function Dy(i,e,t){if(i.flags&8){let n=(i.a&15)-(t&15)-(~i.flags&1),s=(i.a>>>4)-(t>>>4)-(n<0?1:0);i.a=(n<0?10+n:n)|(s<0?10+s:s)<<4,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|(s<0?0:1)}else{t=~t&255;let n=i.a+t+(i.flags&1),s=n&255;i.flags=i.flags&-196|s&128|(s?0:2)|n>>>8|(~(t^i.a)&(s^t)&128)>>>1,i.a=s}}se.opSbc=Dy;function UC(i){i.flags|=1}se.opSec=UC;function NC(i){i.flags|=8}se.opSed=NC;function OC(i){i.flags|=4}se.opSei=OC;function BC(i,e,t){e.write(t,i.a)}se.opSta=BC;function kC(i,e,t){e.write(t,i.x)}se.opStx=kC;function zC(i,e,t){e.write(t,i.y)}se.opSty=zC;function HC(i){i.x=i.a,Kt(i,i.a)}se.opTax=HC;function VC(i){i.y=i.a,Kt(i,i.a)}se.opTay=VC;function GC(i){i.x=i.s,Kt(i,i.x)}se.opTsx=GC;function WC(i){i.a=i.x,Kt(i,i.a)}se.opTxa=WC;function qC(i){i.s=i.x}se.opTxs=qC;function XC(i){i.a=i.y,Kt(i,i.a)}se.opTya=XC;function YC(i,e,t){let n=i.a&t;i.a=n>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|n&1}se.opAlr=YC;function jC(i,e,t){let n=(i.a&i.x)+(~t&255)+1;i.x=n&255,i.flags=i.flags&-132|i.x&128|(i.x&255?0:2)|n>>>8}se.opAxs=jC;function $C(i,e,t){let n=e.read(t)+255&255;e.write(t,n);let s=i.a+(~n&255)+1;i.flags=i.flags&-132|s&128|(s&255?0:2)|s>>>8}se.opDcp=$C;function JC(i,e,t){i.a=t,i.x=t,Kt(i,t)}se.opLax=JC;function ZC(i,e,t){i.a=(i.a&t)>>>1|(i.flags&1?128:0),i.flags=i.flags&-196|(i.a&64)>>>6|(i.a?0:2)|i.a&128|i.a&64^(i.a&32)<<1}se.opArr=ZC;function KC(i,e,t){let n=e.read(t);i.flags=i.flags&-2|n>>>7,n=n<<1&255,e.write(t,n),i.a=i.a|n,Kt(i,i.a)}se.opSlo=KC;function QC(i,e,t){let n=i.x&i.a;e.write(t,n),Kt(i,n)}se.opAax=QC;function eR(i,e,t){i.s=i.a=i.x=i.s&t,Kt(i,i.a)}se.opLar=eR;function tR(i,e,t){let n=e.read(t)+1&255;e.write(t,n),Dy(i,e,n)}se.opIsc=tR;function iR(i,e,t){i.a&=t,Kt(i,i.a),i.flags=i.flags&-2|(i.a&128)>>>7}se.opAac=iR;function nR(i,e,t){i.a&=t,i.x=i.a,Kt(i,i.a)}se.opAtx=nR;function sR(i,e,t){let n=e.read(t),s=n>>>1|(i.flags&1)<<7;e.write(t,s),i.flags=i.flags&-2|n&1,Py(i,e,s)}se.opRra=sR;function rR(i,e,t){let n=e.read(t),s=n<<1&255|i.flags&1;e.write(t,s),i.flags=i.flags&-2|n>>>7,Iy(i,e,s)}se.opRla=rR});var By=Se(Ms=>{"use strict";Object.defineProperty(Ms,"__esModule",{value:!0});Ms.default=Ms.opNmi=Ms.opIrq=Ms.opBoot=void 0;var Vp=(rt(),nt(st)),aR=Vp.__importDefault(Fp()),oR=Vp.__importDefault(ii()),Fe=Vp.__importStar(Ly());function Fy(i,e){i.p=e.readWord(65532)}Ms.opBoot=Fy;function Uy(i,e,t){let n=i.p;i.nmi&&(t=65530),i.nmi=i.irq=!1,e.write(i.s+256,n>>>8&255),i.s=i.s+255&255,e.write(i.s+256,n&255),i.s=i.s+255&255,e.write(i.s+256,i.flags&-17),i.s=i.s+255&255,i.flags|=4,i.p=e.readWord(t)}function Ny(i,e){Uy(i,e,65534)}Ms.opIrq=Ny;function Oy(i,e){Uy(i,e,65530)}Ms.opNmi=Oy;var Hp=class{constructor(e,t){this._bus=e,this._rng=t,this.executionState=0,this.state=new oR.default.State,this._opCycles=0,this._instructionCallback=null,this._invalidInstructionCallback=null,this._interruptPending=!1,this._nmiPending=!1,this._interuptCheck=0,this._halted=!1,this._operand=0,this._lastInstructionPointer=0,this._currentAddressingMode=12,this._dereference=!1,this.reset()}setInterrupt(e){return this._interruptPending=e,this}isInterrupt(){return this._interruptPending}nmi(){return this._nmiPending=!0,this}halt(){return this._halted=!0,this}resume(){return this._halted=!1,this}isHalt(){return this._halted}setInvalidInstructionCallback(e){return this._invalidInstructionCallback=e,this}getInvalidInstructionCallback(){return this._invalidInstructionCallback}getLastInstructionPointer(){return this._lastInstructionPointer}reset(){return this.state.a=this._rng?this._rng.int(255):0,this.state.x=this._rng?this._rng.int(255):0,this.state.y=this._rng?this._rng.int(255):0,this.state.s=253,this.state.p=this._rng?this._rng.int(65535):0,this.state.flags=(this._rng?this._rng.int(255):0)|4|32|16,this.state.irq=!1,this.state.nmi=!1,this.executionState=0,this._opCycles=7,this._interruptPending=!1,this._nmiPending=!1,this._instructionCallback=Fy,this}cycle(){if(this._halted)return this;switch(this.executionState){case 0:case 2:--this._opCycles===0&&(this._dereference&&(this._operand=this._bus.read(this._operand)),this._interuptCheck===1&&this._checkForInterrupts(),this._instructionCallback(this.state,this._bus,this._operand,this._currentAddressingMode),this.executionState=1,this._interuptCheck===0&&this._checkForInterrupts());break;case 1:if(this.state.nmi)return this._instructionCallback=Oy,this._opCycles=6,this.state.nmi=this.state.irq=!1,this._interuptCheck=1,this.executionState=2,this;if(this.state.irq)return this._instructionCallback=Ny,this._opCycles=6,this.state.nmi=this.state.irq=!1,this._interuptCheck=1,this.executionState=2,this;this._fetch();break}return this}_fetch(){let e=aR.default.opcodes[this._bus.read(this.state.p)],t=e.addressingMode,n=!1,s=!1;switch(this._lastInstructionPointer=this.state.p,this._currentAddressingMode=t,this._interuptCheck=0,e.operation){case 0:this._opCycles=0,this._instructionCallback=Fe.opAdc,n=!0;break;case 1:this._opCycles=0,this._instructionCallback=Fe.opAnd,n=!0;break;case 2:t===0?(this._opCycles=1,this._instructionCallback=Fe.opAslAcc):(this._opCycles=3,this._instructionCallback=Fe.opAslMem,s=!0);break;case 3:this.state.flags&1?(t=0,this._instructionCallback=Fe.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Fe.opJmp,this._opCycles=0);break;case 4:this.state.flags&1?(this._instructionCallback=Fe.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Fe.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 5:this.state.flags&2?(this._instructionCallback=Fe.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Fe.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 6:this._opCycles=0,this._instructionCallback=Fe.opBit,n=!0;break;case 7:this.state.flags&128?(this._instructionCallback=Fe.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Fe.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 8:this.state.flags&2?(t=0,this._instructionCallback=Fe.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Fe.opJmp,this._opCycles=0);break;case 9:this.state.flags&128?(t=0,this._instructionCallback=Fe.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Fe.opJmp,this._opCycles=0);break;case 11:this.state.flags&64?(t=0,this._instructionCallback=Fe.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Fe.opJmp,this._opCycles=0);break;case 12:this.state.flags&64?(this._instructionCallback=Fe.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Fe.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 10:this._opCycles=6,this._instructionCallback=Fe.opBrk,this._interuptCheck=1;break;case 13:this._opCycles=1,this._instructionCallback=Fe.opClc;break;case 14:this._opCycles=1,this._instructionCallback=Fe.opCld;break;case 15:this._opCycles=1,this._instructionCallback=Fe.opCli,this._interuptCheck=1;break;case 16:this._opCycles=1,this._instructionCallback=Fe.opClv;break;case 17:this._opCycles=0,this._instructionCallback=Fe.opCmp,n=!0;break;case 18:this._opCycles=0,this._instructionCallback=Fe.opCpx,n=!0;break;case 19:this._opCycles=0,this._instructionCallback=Fe.opCpy,n=!0;break;case 20:this._opCycles=3,this._instructionCallback=Fe.opDec,s=!0;break;case 21:this._opCycles=1,this._instructionCallback=Fe.opDex;break;case 22:this._opCycles=1,this._instructionCallback=Fe.opDey;break;case 23:this._opCycles=0,this._instructionCallback=Fe.opEor,n=!0;break;case 24:this._opCycles=3,this._instructionCallback=Fe.opInc,s=!0;break;case 25:this._opCycles=1,this._instructionCallback=Fe.opInx;break;case 26:this._opCycles=1,this._instructionCallback=Fe.opIny;break;case 27:this._opCycles=0,this._instructionCallback=Fe.opJmp;break;case 28:this._opCycles=5,this._instructionCallback=Fe.opJsr;break;case 29:this._opCycles=t===1?0:1,this._instructionCallback=Fe.opLda;break;case 30:this._opCycles=t===1?0:1,this._instructionCallback=Fe.opLdx;break;case 31:this._opCycles=t===1?0:1,this._instructionCallback=Fe.opLdy;break;case 32:t===0?(this._opCycles=1,this._instructionCallback=Fe.opLsrAcc):(this._opCycles=3,this._instructionCallback=Fe.opLsrMem,s=!0);break;case 33:this._opCycles=1,this._instructionCallback=Fe.opNop;break;case 56:case 57:this._opCycles=0,n=!0,this._instructionCallback=Fe.opNop;break;case 34:this._opCycles=0,this._instructionCallback=Fe.opOra,n=!0;break;case 36:this._opCycles=2,this._instructionCallback=Fe.opPhp;break;case 35:this._opCycles=2,this._instructionCallback=Fe.opPha;break;case 37:this._opCycles=3,this._instructionCallback=Fe.opPla;break;case 38:this._opCycles=3,this._instructionCallback=Fe.opPlp,this._interuptCheck=1;break;case 39:t===0?(this._opCycles=1,this._instructionCallback=Fe.opRolAcc):(this._opCycles=3,this._instructionCallback=Fe.opRolMem,s=!0);break;case 40:t===0?(this._opCycles=1,this._instructionCallback=Fe.opRorAcc):(this._opCycles=3,this._instructionCallback=Fe.opRorMem,s=!0);break;case 41:this._opCycles=5,this._instructionCallback=Fe.opRti;break;case 42:this._opCycles=5,this._instructionCallback=Fe.opRts;break;case 43:this._opCycles=0,this._instructionCallback=Fe.opSbc,n=!0;break;case 44:this._opCycles=1,this._instructionCallback=Fe.opSec;break;case 45:this._opCycles=1,this._instructionCallback=Fe.opSed;break;case 46:this._opCycles=1,this._instructionCallback=Fe.opSei,this._interuptCheck=1;break;case 47:this._opCycles=1,this._instructionCallback=Fe.opSta,s=!0;break;case 48:this._opCycles=1,this._instructionCallback=Fe.opStx,s=!0;break;case 49:this._opCycles=1,this._instructionCallback=Fe.opSty,s=!0;break;case 50:this._opCycles=1,this._instructionCallback=Fe.opTax;break;case 51:this._opCycles=1,this._instructionCallback=Fe.opTay;break;case 52:this._opCycles=1,this._instructionCallback=Fe.opTsx;break;case 53:this._opCycles=1,this._instructionCallback=Fe.opTxa;break;case 54:this._opCycles=1,this._instructionCallback=Fe.opTxs;break;case 55:this._opCycles=1,this._instructionCallback=Fe.opTya;break;case 62:this._opCycles=0,this._instructionCallback=Fe.opArr;break;case 58:this._opCycles=0,this._instructionCallback=Fe.opAlr;break;case 59:this._opCycles=0,this._instructionCallback=Fe.opAxs;break;case 60:this._opCycles=3,this._instructionCallback=Fe.opDcp,s=!0;break;case 61:this._opCycles=0,this._instructionCallback=Fe.opLax,n=!0;break;case 63:this._opCycles=3,this._instructionCallback=Fe.opSlo,s=!0,n=!1;break;case 64:this._opCycles=1,this._instructionCallback=Fe.opAax;break;case 65:this._opCycles=0,this._instructionCallback=Fe.opLar,n=!0;break;case 66:this._opCycles=3,this._instructionCallback=Fe.opIsc,s=!0;break;case 67:this._opCycles=0,this._instructionCallback=Fe.opAac;break;case 68:this._opCycles=0,this._instructionCallback=Fe.opAtx;break;case 69:this._opCycles=3,n=!1,s=!0,this._instructionCallback=Fe.opRra;break;case 70:this._opCycles=3,n=!1,s=!0,this._instructionCallback=Fe.opRla;break;default:this._invalidInstructionCallback&&this._invalidInstructionCallback(this);return}this.state.p=this.state.p+1&65535;let r,a;switch(t){case 1:this._operand=this._bus.read(this.state.p),n=!1,this.state.p=this.state.p+1&65535,this._opCycles++;break;case 2:this._operand=this._bus.read(this.state.p),this.state.p=this.state.p+1&65535,this._opCycles++;break;case 3:this._operand=this._bus.readWord(this.state.p),this.state.p=this.state.p+2&65535,this._opCycles+=2;break;case 4:r=this._bus.readWord(this.state.p),(r&255)===255?this._operand=this._bus.read(r)+(this._bus.read(r&65280)<<8):this._operand=this._bus.readWord(r),this.state.p=this.state.p+2&65535,this._opCycles+=4;break;case 5:r=this._bus.read(this.state.p),r=r&128?-(~(r-1)&255):r,this._operand=this.state.p+r+65537&65535,this.state.p=this.state.p+1&65535,this._opCycles+=(this._operand&65280)!==(this.state.p&65280)?3:2;break;case 6:a=this._bus.read(this.state.p),this._bus.read(a),this._operand=a+this.state.x&255,this.state.p=this.state.p+1&65535,this._opCycles+=2;break;case 7:r=this._bus.readWord(this.state.p),this._operand=r+this.state.x&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(this._operand&65280)!==(r&65280)?3:2,this.state.p=this.state.p+2&65535;break;case 9:a=this._bus.read(this.state.p),this._bus.read(a),this._operand=a+this.state.y&255,this.state.p=this.state.p+1&65535,this._opCycles+=2;break;case 10:r=this._bus.readWord(this.state.p),this._operand=r+this.state.y&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(this._operand&65280)!==(r&65280)?3:2,this.state.p=this.state.p+2&65535;break;case 8:a=this._bus.read(this.state.p),this._bus.read(a),r=a+this.state.x&255,r===255?this._operand=this._bus.read(255)+(this._bus.read(0)<<8):this._operand=this._bus.readWord(r),this._opCycles+=4,this.state.p=this.state.p+1&65535;break;case 11:r=this._bus.read(this.state.p),r===255?r=this._bus.read(255)+(this._bus.read(0)<<8):r=this._bus.readWord(r),this._operand=r+this.state.y&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(r&65280)!==(this._operand&65280)?4:3,this.state.p=this.state.p+1&65535;break}this._dereference=n,n&&this._opCycles++,this.executionState=2}_checkForInterrupts(){this._nmiPending&&(this.state.irq=!1,this.state.nmi=!0,this._nmiPending=!1),this._interruptPending&&!this.state.nmi&&!(this.state.flags&4)&&(this.state.irq=!0)}};Ms.default=Hp});var Wp=Se(Gp=>{"use strict";Object.defineProperty(Gp,"__esModule",{value:!0});var ky=(rt(),nt(st)),lR=ky.__importDefault(Cy()),cR=ky.__importDefault(By()),Vl=class i{constructor(e){this._type=e}create(e,t){switch(this._type){case i.Type.stateMachine:return new lR.default(e,t);case i.Type.batchedAccess:return new cR.default(e,t);default:throw new Error("invalid CPU type")}}};(function(i){let e;(function(t){t[t.stateMachine=0]="stateMachine",t[t.batchedAccess=1]="batchedAccess"})(e=i.Type||(i.Type={}))})(Vl||(Vl={}));Gp.default=Vl});var Xp=Se(Gu=>{"use strict";Object.defineProperty(Gu,"__esModule",{value:!0});Gu.default=void 0;var hR=(rt(),nt(st)),uR=hR.__importDefault(Wp()),qp;(function(i){function e(n={}){return Object.assign({tvMode:0,enableAudio:!0,randomSeed:-1,emulatePaddles:!0,frameStart:-1,pcmAudio:!1,cpuType:uR.default.Type.stateMachine},n)}i.create=e;function t(n){switch(n.tvMode){case 0:return 262*228*60;case 1:case 2:return 312*228*50}}i.getClockHz=t})(qp||(qp={}));Gu.default=qp});var zy=Se(Wu=>{"use strict";Object.defineProperty(Wu,"__esModule",{value:!0});Wu.default=void 0;var Yp=class{constructor(e,t){this._content=e,this._sampleRate=t}getLength(){return this._content.length}getContent(){return this._content}getSampleRate(){return this._sampleRate}replaceUnderlyingBuffer(e){this._content=e}};Wu.default=Yp});var jp=Se(_a=>{"use strict";Object.defineProperty(_a,"__esModule",{value:!0});_a.decode=_a.__init=void 0;var dR="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Xu=new Uint8Array(256),fR;(function(i){let e;for(e=0;e<256;e++)Xu[e]=255;for(e=0;e<64;e++)Xu[dR.charCodeAt(e)]=e;Xu[61]=0})(fR=_a.__init||(_a.__init={}));function qu(i,e){let t=Xu[i.charCodeAt(e)];if(t>63)throw new Error('invalid base64 character "'+i[e]+'" at index '+e);return t}function pR(i,e){return(qu(i,e)<<18)+(qu(i,e+1)<<12)+(qu(i,e+2)<<6)+qu(i,e+3)}function mR(i){let e=0,t=i.length-1;for(;t>=0&&i[t--]==="=";)e++;return e}function _R(i){if(i.length%4!==0)throw new Error("invalid base64 data --- char count mismatch");let e=i.length/4,t=e*3-mR(i),n=new Uint8Array(t),s=0;for(let r=0;r<e;r++){let a=pR(i,r*4);for(let o=0;o<3&&s<t;o++)n[s++]=a>>>8*(2-o)&255}return n}_a.decode=_R});var Xy=Se(Yu=>{"use strict";Object.defineProperty(Yu,"__esModule",{value:!0});Yu.default=void 0;var qy=(rt(),nt(st)),gR=qy.__importDefault(Xp()),xR=qy.__importDefault(zy()),vo=jp(),$p=(0,vo.decode)("AQEPAQEBAQEBAQEBAwMDAQ=="),Hy=new Int8Array([1]),Gl=new Int8Array([1,1]),Jp=new Int8Array([16,15]),Vy=(0,vo.decode)("AQICAQEBBAM="),Gy=(0,vo.decode)("AQIBAQICBQQCAQMBAQEBBA=="),yR=(0,vo.decode)("AQQBAwIEAQIDAgEBAQEBAQIEAgEEAQECAgEDAgEDAQEBBAEBAQECAQECBgECAgECAQIBAQIBBgIBAgIBAQEBAgICAgcCAwICAQEBAwIBAQIBAQcBAQMBAQIDAwEBAQICAQECAgQDBQEDAQEFAgEBAQIBAgEDAQIFAQECAQEBBQEBAQEBAQEBBgEBAQIBAQEBBAIBAQMBAwYDAgMBAQIBAgQBAQEDAQEBAQMBAgEEAgIDBAEBBAECAQICAgEBBAMBBAQJBQQBBQMBAQMCAgIBBQECAQEBAgMBAgEBAwQCBQICAQIDAQEBAQECAQMDAwIBAgEBAQEBAwMBAgIDAQMBCA=="),vR=(0,vo.decode)("BQYEBQoFAwcECgYDBgQJBg=="),bR=(0,vo.decode)("AgMCAQQBBgoCBAIBAQQFCQMDBAEBAQgFBQUEAQEBCAQCCAMDAQEHBAIHBQEDAQcEAQQIAgEDBAcBAwcDAgEGBgICBAUDAgYGAQMDAgUDBwMEAwICAgUJAwEFAwECAgsFAQUDAQECDAUBAgUCAQEMBgECBQECAQoGAwICBAECBgo="),Wy=[Hy,Vy,Vy,bR,Gl,Gl,Jp,Gy,yR,Gy,Jp,Hy,Gl,Gl,Jp,vR],Zp=class{constructor(e){this._config=e}setConfig(e){this._config=e}getKey(e,t){return Wy[e]===Gl&&$p[e]*(t+1)===1?0:e<<5|t}getBuffer(e){let t=e>>>5&15,n=e&31,s=Wy[t],r=0;for(let f=0;f<s.length;f++)r+=s[f];r=r*$p[t]*(n+1);let a=new Float32Array(r),o=gR.default.getClockHz(this._config)/114,c=0,l=0,h=0,u=!0;for(let f=0;f<r;f++)c++,c===$p[t]*(n+1)&&(c=0,l++,l===s[h]&&(h++,l=0,s.length===h&&(h=0)),u=!(h&1)),a[f]=u?1:-1;return new xR.default(a,o)}};Yu.default=Zp});var jy=Se($u=>{"use strict";Object.defineProperty($u,"__esModule",{value:!0});$u.default=void 0;var Yy=(rt(),nt(st)),Kp=Mi(),SR=Yy.__importDefault(Xy()),ju=ua(),Qp=class{constructor(e,t){this._index=e,this._rpc=t,this.bufferChanged=new Kp.Event,this.volumeChanged=new Kp.Event,this.stop=new Kp.Event,this._toneGenerator=new SR.default,this._volume=0}init(){return this._rpc.registerSignalHandler(ju.SIGNAL_TYPE.waveformAudioBufferChange,this._onBufferChangeSignal.bind(this)).registerSignalHandler(ju.SIGNAL_TYPE.waveformAudioVolumeChange,this._onVolumeChangeSignal.bind(this)).registerSignalHandler(ju.SIGNAL_TYPE.audioStop,this._onStopSignal.bind(this)),this}start(e){return Yy.__awaiter(this,void 0,void 0,function*(){let t=yield this._rpc.rpc(ju.RPC_TYPE.getWaveformAudioParameters(this._index));this._toneGenerator.setConfig(e),this.setVolume(t.volume)})}setVolume(e){return this._volume=e,this}getVolume(){return this._volume}getBuffer(e){return this._toneGenerator.getBuffer(e)}_onVolumeChangeSignal(e){e.index===this._index&&(this._volume=e.value,this.volumeChanged.dispatch(this._volume))}_onBufferChangeSignal(e){e.index===this._index&&this.bufferChanged.dispatch(e.key)}_onStopSignal(e){e===this._index&&this.stop.dispatch(void 0)}};$u.default=Qp});var Zy=Se(Zu=>{"use strict";Object.defineProperty(Zu,"__esModule",{value:!0});Zu.default=void 0;var Jy=(rt(),nt(st)),$y=Mi(),wR=Jy.__importDefault(gp()),Ju=ua(),em=class i{constructor(e,t){this._index=e,this._rpc=t,this.newFrame=new $y.Event,this.togglePause=new $y.Event,this._sampleRate=0,this._frameSize=0,this._paused=!1,this._framePool=new wR.default(()=>null),this._frameMap=new WeakMap,this._enabled=!1,this._signalReturnFrame="",this._framePool.event.release.addHandler(i._onReleaseFragment,this),this._signalReturnFrame=Ju.SIGNAL_TYPE.pcmAudioReturnFrame(this._index)}init(){return this._rpc.registerSignalHandler(Ju.SIGNAL_TYPE.pcmAudioNewFrame(this._index),this._onNewFrame.bind(this)).registerSignalHandler(Ju.SIGNAL_TYPE.pcmAudioTogglePause(this._index),this._onTogglePause.bind(this)),this}start(){return Jy.__awaiter(this,void 0,void 0,function*(){if(this._enabled)return;let e=yield this._rpc.rpc(Ju.RPC_TYPE.getPCMAudioParameters(this._index));this._sampleRate=e.sampleRate,this._frameSize=e.frameSize,this._paused=e.paused,this._enabled=!0})}stop(){this._enabled=!1}isPaused(){return this._paused}getSampleRate(){return this._sampleRate}getFrameSize(){return this._frameSize}static _onReleaseFragment(e,t){t._frameMap.has(e)&&t._rpc.signal(t._signalReturnFrame,{id:t._frameMap.get(e),buffer:e.buffer},[e.buffer])}_onNewFrame(e){if(!this._enabled)return;let t=this._framePool.get(),n=new Float32Array(e.buffer);t.adopt(n),this._frameMap.set(n,e.id),this.newFrame.dispatch(t)}_onTogglePause(e){e.paused!==this._paused&&(this._paused=e.paused,this.togglePause.dispatch(this._paused))}};Zu.default=em});var Qy=Se(im=>{"use strict";Object.defineProperty(im,"__esModule",{value:!0});var Ky=ua(),MR=Mi(),tm=class{constructor(e){this._rpc=e,this.message=new MR.Event}init(){this._rpc.registerSignalHandler(Ky.SIGNAL_TYPE.messageFromAsyncIO,e=>this.message.dispatch(e))}send(e){this._rpc.signal(Ky.SIGNAL_TYPE.messageToAsyncIO,Array.from(e))}};im.default=tm});var tv=Se(Ku=>{"use strict";Object.defineProperty(Ku,"__esModule",{value:!0});Ku.default=void 0;var qn=(rt(),nt(st)),ev=Mi(),ER=Hx(),js=qn.__importDefault(_u()),TR=qn.__importDefault(Vx()),AR=qn.__importDefault(Xx()),CR=qn.__importDefault(Zx()),RR=qn.__importDefault(jy()),PR=qn.__importDefault(Zy()),IR=pu(),$s=ua(),DR=qn.__importDefault(Qy()),LR=25,nm=class{constructor(e){this._stellaWorkerUri=e,this.stateChanged=new ev.Event,this.frequencyUpdate=new ev.Event,this._rateLimitEnforced=!0,this._mutex=new IR.Mutex,this._worker=null,this._rpc=null,this._state=js.default.State.stopped,this._lastError=null,this._emulationContext=null,this._frequency=0,this._waveformChannels=new Array(2),this._pcmChannel=null,this._controlProxy=null,this._controlProxyUpdateHandle=null,this._proxyState=0,this._savedConfig=null}init(){return qn.__awaiter(this,void 0,void 0,function*(){this._worker=new Worker(this._stellaWorkerUri),this._rpc=new ER.RpcProvider((s,r)=>this._worker.postMessage(s,r)),this._pcmChannel=new PR.default(0,this._rpc).init();for(let s=0;s<2;s++)this._waveformChannels[s]=new RR.default(s,this._rpc).init();let e=new AR.default(this._rpc),t=new CR.default(this._rpc),n=new DR.default(this._rpc);n.init(),e.init(),this._emulationContext=new TR.default(e,t,this._waveformChannels,this._pcmChannel,n),this._worker.onmessage=s=>this._rpc.dispatch(s.data),this._rpc.registerSignalHandler($s.SIGNAL_TYPE.emulationFrequencyUpdate,this._onFrequencyUpdate.bind(this)).registerSignalHandler($s.SIGNAL_TYPE.emulationError,this._onEmulationError.bind(this)),this._controlProxy=t})}start(e,t,n){return qn.__awaiter(this,void 0,void 0,function*(){return yield this.stop(),this._mutex.runExclusive(()=>qn.__awaiter(this,void 0,void 0,function*(){let s=yield this._rpc.rpc($s.RPC_TYPE.emulationStart,{buffer:e,config:t,cartridgeType:n});return s===js.default.State.paused?(this._savedConfig=t,this._emulationContext.setConfig(t),yield this._startProxies(t)):this._savedConfig=null,this._applyState(s)}))})}pause(){return this._mutex.runExclusive(()=>this._rpc.rpc($s.RPC_TYPE.emulationPause).then(e=>(this._pauseProxies(),this._applyState(e))))}stop(){return this._mutex.runExclusive(()=>this._rpc.rpc($s.RPC_TYPE.emulationStop).then(e=>(this._stopProxies(),this._applyState(e))))}reset(){return this._mutex.runExclusive(()=>qn.__awaiter(this,void 0,void 0,function*(){let e=yield this._rpc.rpc($s.RPC_TYPE.emulationReset);return this._state===js.default.State.error&&(e===js.default.State.running||e===js.default.State.paused)&&this._savedConfig&&(yield this._startProxies(this._savedConfig)),this._applyState(e)}))}resume(){return this._mutex.runExclusive(()=>this._rpc.rpc($s.RPC_TYPE.emulationResume).then(e=>(this._resumeProxies(),this._applyState(e))))}setRateLimit(e){return this._rateLimitEnforced=e,this._rpc.rpc($s.RPC_TYPE.emulationSetRateLimit,e)}getFrequency(){return this._frequency}getRateLimit(){return this._rateLimitEnforced}getState(){return this._state}getLastError(){return this._lastError}getEmulationContext(){switch(this._state){case js.default.State.running:case js.default.State.paused:return this._emulationContext;default:return null}}_fetchLastError(){return this._rpc.rpc($s.RPC_TYPE.emulationFetchLastError).then(e=>e?new Error(e):null)}_applyState(e){return e===js.default.State.error?this._fetchLastError().then(t=>(this._state=e,this._lastError=t,this._stopProxies(),this.stateChanged.dispatch(e),e)):(this._state=e,this.stateChanged.dispatch(e),e)}_onFrequencyUpdate(e){this._frequency=e,this.frequencyUpdate.dispatch(this._frequency)}_onEmulationError(e){this._lastError=new Error(e||""),this._stopProxies(),this._state=js.default.State.error,this.stateChanged.dispatch(this._state)}_startProxies(e){return qn.__awaiter(this,void 0,void 0,function*(){yield this._emulationContext.getVideoProxy().start();for(let t=0;t<this._waveformChannels.length;t++)yield this._waveformChannels[t].start(e);yield this._pcmChannel.start(),this._startControlUpdates(),this._proxyState=1})}_stopProxies(){this._proxyState!==0&&(this._emulationContext.getVideoProxy().stop(),this._pcmChannel.stop(),this._stopControlUpdates(),this._proxyState=0)}_pauseProxies(){this._proxyState===1&&(this._stopControlUpdates(),this._proxyState=2)}_resumeProxies(){this._proxyState===2&&(this._startControlUpdates(),this._proxyState=1)}_startControlUpdates(){this._controlProxyUpdateHandle===null&&(this._controlProxyUpdateHandle=setInterval(()=>this._controlProxy.sendUpdate(),LR))}_stopControlUpdates(){this._controlProxyUpdateHandle!==null&&(clearInterval(this._controlProxyUpdateHandle),this._controlProxyUpdateHandle=null)}};Ku.default=nm});var nv=Se(Wl=>{"use strict";Object.defineProperty(Wl,"__esModule",{value:!0});Wl.default=void 0;var FR=(rt(),nt(st)),iv=FR.__importDefault(_u()),bo=class i{constructor(){this._drivers=new Map,this._driversBound=!1}bind(e){return this._driversBound?this:(this._emulationService=e,this._shouldBindDrivers()&&this._bindDrivers(),this._emulationService.stateChanged.addHandler(i._onEmuStateChange,this),this)}unbind(){return this._emulationService?(this._unbindDrivers(),this._emulationService.stateChanged.removeHandler(i._onEmuStateChange,this),this._emulationService=null,this):this}addDriver(e,t){return this._drivers.set(e,new i.DriverContext(e,t)),this._driversBound&&t(this._emulationService.getEmulationContext(),e),this}removeDriver(e){return this._drivers.get(e)?(e.unbind(),this._drivers.delete(e),this):this}static _onEmuStateChange(e,t){t._shouldBindDrivers(e)?t._bindDrivers():t._unbindDrivers()}_shouldBindDrivers(e=this._emulationService?this._emulationService.getState():void 0){return this._emulationService&&(e===iv.default.State.running||e===iv.default.State.paused)}_bindDrivers(){this._driversBound||(this._drivers.forEach(e=>e.binder(this._emulationService.getEmulationContext(),e.driver)),this._driversBound=!0)}_unbindDrivers(){this._driversBound&&(this._drivers.forEach(e=>e.driver.unbind()),this._driversBound=!1)}};Wl.default=bo;(function(i){class e{constructor(n,s){this.driver=n,this.binder=s}}i.DriverContext=e})(bo||(bo={}));Wl.default=bo});var wo=Se(Ur=>{"use strict";Object.defineProperty(Ur,"__esModule",{value:!0});Ur.fsh=Ur.vsh=void 0;function So(i){return`precision ${i.highpInVsh?"highp":"mediump"} float;`}function UR(i){return`precision ${i.highpInVsh?"highp":"mediump"} float;`}var NR;(function(i){let e;(function(t){t.source=n=>`
            ${UR(n)}

            attribute vec2 a_VertexPosition;
            attribute vec2 a_TextureCoordinate;

            varying vec2 v_TextureCoordinate;

            void main() {
                v_TextureCoordinate = a_TextureCoordinate;
                gl_Position = vec4(a_VertexPosition, 0, 1);
            }
        `})(e=i.plain||(i.plain={}))})(NR=Ur.vsh||(Ur.vsh={}));var OR;(function(i){let e;(function(o){o.source=c=>`
            ${So(c)}

            varying vec2 v_TextureCoordinate;

            uniform sampler2D u_Sampler0;

            void main() {
                gl_FragColor = vec4(texture2D(u_Sampler0, v_TextureCoordinate).rgb, 1.0);
            }
        `})(e=i.blit||(i.blit={}));let t;(function(o){o.source=c=>`
            ${So(c)}

            varying vec2 v_TextureCoordinate;

            uniform sampler2D u_Sampler0;
            uniform float u_Gamma;

            void main() {
                vec4 texel = texture2D(u_Sampler0, v_TextureCoordinate);

                gl_FragColor = vec4(pow(texel.rgb, vec3(u_Gamma)), 1.);
            }
        `})(t=i.blitWithGamma||(i.blitWithGamma={}));let n;(function(o){o.source=c=>`
            ${So(c)}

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
            ${So(c)}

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
            ${So(u)}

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
            ${So(c)}

            uniform sampler2D u_Sampler0;
            uniform float u_Level;
            uniform float u_Height;

            varying vec2 v_TextureCoordinate;

            void main() {
                vec3 texel = texture2D(u_Sampler0, v_TextureCoordinate).rgb;

                gl_FragColor = vec4(
                    (step(1.0, mod(v_TextureCoordinate.y * u_Height, 2.0)) * (1.0 - u_Level) + u_Level) * texel, 1.0);
            }
        `})(a=i.scanlines||(i.scanlines={}))})(OR=Ur.fsh||(Ur.fsh={}))});var Mo=Se(rm=>{"use strict";Object.defineProperty(rm,"__esModule",{value:!0});function sv(i,e,t){let n=i.createShader(e);if(i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw new Error(`failed to compile shader:

${i.getShaderInfoLog(n)}

${t}`);return n}var sm=class i{constructor(e,t,n,s){this._gl=e,this._program=t,this._vsh=n,this._fsh=s,this._attributeLocations=new Map,this._uniformLocations=new Map}static compile(e,t,n,s={a_VertexPosition:0}){let r=sv(e,e.VERTEX_SHADER,t),a=sv(e,e.FRAGMENT_SHADER,n),o=e.createProgram();for(let c of Object.keys(s))e.bindAttribLocation(o,s[c],c);if(e.attachShader(o,r),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(`failed to link program:

${e.getProgramInfoLog(o)}`);return new i(e,o,r,a)}delete(){let e=this._gl;e.deleteProgram(this._program),e.deleteShader(this._vsh),e.deleteShader(this._fsh)}use(){this._gl.useProgram(this._program)}getAttribLocation(e){if(!this._attributeLocations.has(e)){let t=this._gl.getAttribLocation(this._program,e);if(t<0)throw new Error(`invalid attribute ${e}`);this._attributeLocations.set(e,t)}return this._attributeLocations.get(e)}getUniformLocation(e){if(!this._uniformLocations.has(e)){let t=this._gl.getUniformLocation(this._program,e);if(t===null)throw new Error(`invalid uniform ${e}`);this._uniformLocations.set(e,t)}return this._uniformLocations.get(e)}bindVertexAttribArray(e,t,n,s,r,a,o){let c=this._gl;c.bindBuffer(c.ARRAY_BUFFER,t),c.vertexAttribPointer(this.getAttribLocation(e),n,s,r,a,o),c.enableVertexAttribArray(this.getAttribLocation(e))}uniform1i(e,t){this._gl.uniform1i(this.getUniformLocation(e),t)}uniform1f(e,t){this._gl.uniform1f(this.getUniformLocation(e),t)}};rm.default=sm});var av=Se(om=>{"use strict";Object.defineProperty(om,"__esModule",{value:!0});var BR=(rt(),nt(st)),kR=BR.__importDefault(Mo()),rv=wo(),am=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._texture0=null,this._texture1=null,this._framebuffer=null,this._program=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=kR.default.compile(e,rv.vsh.plain.source(this._capabilities),rv.fsh.phosphor.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler_NewImage",0),this._program.uniform1i("u_Sampler_PreviousImage",1),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture0&&e.deleteTexture(this._texture0),this._texture1&&e.deleteTexture(this._texture1),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this._texture0),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture1,0),t.viewport(0,0,this._width,this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4);let n=this._texture1;this._texture1=this._texture0,this._texture0=n}getWidth(){return this._width}getHeight(){return this._height}getTexture(){return this._texture0}resize(e,t){if(!this._initialized)return;this._width=e,this._height=t;let n=this._gl;this._texture0&&n.deleteTexture(this._texture0),this._texture1&&n.deleteTexture(this._texture1),this._texture0=n.createTexture(),this._texture1=n.createTexture(),n.bindFramebuffer(n.FRAMEBUFFER,this._framebuffer),n.viewport(0,0,e,t),n.clearColor(0,0,0,1),n.activeTexture(n.TEXTURE0);for(let s of[this._texture0,this._texture1])n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,s,0),n.clear(n.COLOR_BUFFER_BIT)}configure(e){this._initialized&&(this._program.use(),this._program.uniform1f("u_PhosphorLevel",e))}};om.default=am});var lv=Se(cm=>{"use strict";Object.defineProperty(cm,"__esModule",{value:!0});var zR=(rt(),nt(st)),ov=zR.__importDefault(Mo()),Qu=wo(),lm=class{constructor(e,t){this._gl=e,this._capabilities=t,this._height=0,this._programPass1=null,this._programPass2=null,this._targetPass1=null,this._targetPass2=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;e.getExtension("WEBGL_color_buffer_float"),e.getExtension("OES_texture_float"),this._programPass1=ov.default.compile(e,Qu.vsh.plain.source(this._capabilities),Qu.fsh.ntscPass1.source(this._capabilities)),this._programPass2=ov.default.compile(e,Qu.vsh.plain.source(this._capabilities),Qu.fsh.ntscPass2.source(this._capabilities)),this._programPass1.use(),this._programPass1.uniform1i("u_Sampler0",0),this._programPass2.use(),this._programPass2.uniform1i("u_Sampler0",0),this._framebuffer=e.createFramebuffer(),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._programPass1.delete(),this._programPass2.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteTexture(this._targetPass1),e.deleteTexture(this._targetPass2),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._initialized=!1}render(e){this._pass(e,this._targetPass1,this._programPass1,960),this._pass(this._targetPass1,this._targetPass2,this._programPass2,480)}getWidth(){return 480}getHeight(){return this._height}getTexture(){return this._targetPass2}resize(e,t){if(!this._initialized)return;if(e!==160)throw new Error("NTSC postprocessor supports only for width = 160");this._height=t;let n=this._gl;this._targetPass1&&n.deleteTexture(this._targetPass1),this._targetPass2&&n.deleteTexture(this._targetPass2),this._targetPass1=n.createTexture(),this._targetPass2=n.createTexture(),n.activeTexture(n.TEXTURE0);for(let s of[this._targetPass1,this._targetPass2])n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,s===this._targetPass2?480:960,t,0,n.RGBA,s===this._targetPass1?this._textureType():n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR)}configure(e){this._initialized&&(this._programPass1.use(),e==="composite"?(this._programPass1.uniform1f("u_Artifacting",1),this._programPass1.uniform1f("u_Fringing",1)):(this._programPass1.uniform1f("u_Artifacting",0),this._programPass1.uniform1f("u_Fringing",0)))}_pass(e,t,n,s){let r=this._gl;n.use(),n.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,r.FLOAT,!1,0,0),n.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,r.FLOAT,!1,0,0),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.bindFramebuffer(r.FRAMEBUFFER,this._framebuffer),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0),r.viewport(0,0,s,this._height),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_STRIP,0,4)}_textureType(){let e=this._gl;return this._capabilities.floatTextures?e.FLOAT:this._capabilities.halfFloatTextures?e.getExtension("OES_texture_half_float").HALF_FLOAT_OES:e.UNSIGNED_BYTE}};cm.default=lm});var hv=Se(um=>{"use strict";Object.defineProperty(um,"__esModule",{value:!0});var HR=(rt(),nt(st)),VR=HR.__importDefault(Mo()),cv=wo(),hm=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._texture=null,this._program=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=VR.default.compile(e,cv.vsh.plain.source(this._capabilities),cv.fsh.scanlines.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler0",0),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture&&e.deleteTexture(this._texture),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture,0),t.viewport(0,0,this._width,2*this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4)}getWidth(){return this._width}getHeight(){return 2*this._height}getTexture(){return this._texture}resize(e,t){if(!this._initialized)return;this._width=e,this._height=t;let n=this._gl;this._texture&&n.deleteTexture(this._texture),this._texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this._texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,2*t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),this._program.use(),this._program.uniform1f("u_Height",2*this._height)}configure(e){this._initialized&&(this._program.use(),this._program.uniform1f("u_Level",1-e))}};um.default=hm});var dv=Se(fm=>{"use strict";Object.defineProperty(fm,"__esModule",{value:!0});var GR=(rt(),nt(st)),WR=GR.__importDefault(Mo()),uv=wo(),dm=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._widthFrom=0,this._heightFrom=0,this._widthTo=0,this._heightTo=0,this._texture=null,this._program=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=WR.default.compile(e,uv.vsh.plain.source(this._capabilities),uv.fsh.blit.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler0",0),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture&&e.deleteTexture(this._texture),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture,0),t.viewport(0,0,this._width,this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4)}getWidth(){return this._width}getHeight(){return this._height}getTexture(){return this._texture}resize(e,t){this._widthFrom=e,this._heightFrom=t,this._reconfigure()}configure(e,t){this._widthTo=e,this._heightTo=t,this._reconfigure()}_reconfigure(){if(this._widthFrom<=0||this._heightFrom<=0||this._widthTo<=0||this._heightTo<=0||!this._initialized)return;this._width=this._widthTo>this._widthFrom?Math.floor(this._widthTo/this._widthFrom)*this._widthFrom:this._widthFrom,this._height=this._heightTo>this._heightFrom?Math.floor(this._heightTo/this._heightFrom)*this._heightFrom:this._heightFrom;let e=this._gl;this._texture&&e.deleteTexture(this._texture),this._texture=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,this._width,this._height,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}};fm.default=dm});var mm=Se(ed=>{"use strict";Object.defineProperty(ed,"__esModule",{value:!0});ed.default=void 0;var qR=Mi(),pm=class{constructor(e){this._capacity=e,this.evict=new qR.Event,this._size=0,this._index=0,this._buffer=new Array(this._capacity);for(let t=0;t<this._capacity;t++)this._buffer[t]=null}size(){return this._size}pop(){if(this._size===0)return;let e=this._buffer[this._index];return this._buffer[this._index]=null,this._index=(this._index+1)%this._capacity,this._size--,e}push(e){return this._size===this._capacity&&this.evict.dispatch(this.pop()),this._buffer[(this._index+this._size++)%this._capacity]=e,this}forEach(e){for(let t=0;t<this._size;t++)e(this._buffer[(this._index+t)%this._capacity]);return this}clear(){for(let e=0;e<this._capacity;e++)this._buffer[e]=null;return this._size=0,this._index=0,this}capacity(){return this._capacity}};ed.default=pm});var mv=Se(td=>{"use strict";Object.defineProperty(td,"__esModule",{value:!0});td.detect=void 0;function pv(i,e){let t=i.createTexture(),n=i.createFramebuffer();i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,t),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,64,64,0,i.RGBA,e,null),i.bindFramebuffer(i.FRAMEBUFFER,n),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,t,0);let s=i.checkFramebufferStatus(i.FRAMEBUFFER);return i.deleteFramebuffer(n),i.deleteTexture(t),s===i.FRAMEBUFFER_COMPLETE}function XR(i){return i.getExtension("WEBGL_color_buffer_float"),i.getExtension("OES_texture_float")?pv(i,i.FLOAT):!1}function YR(i){i.getExtension("EXT_color_buffer_half_float");let e=i.getExtension("OES_texture_half_float");return e?pv(i,e.HALF_FLOAT_OES):!1}function fv(i,e,t){let n=i.getShaderPrecisionFormat(e,t);return!!n&&n.precision>0}function jR(i=null){if(!i){let e=document.createElement("canvas");e.width=64,e.height=64,i=e.getContext("webgl")||e.getContext("experimental-webgl")}return i?{floatTextures:XR(i),halfFloatTextures:YR(i),highpInFsh:fv(i,i.FRAGMENT_SHADER,i.HIGH_FLOAT),highpInVsh:fv(i,i.VERTEX_SHADER,i.HIGH_FLOAT)}:null}td.detect=jR});var gv=Se(gm=>{"use strict";Object.defineProperty(gm,"__esModule",{value:!0});var Eo=(rt(),nt(st)),_v=wo(),$R=Eo.__importDefault(Mo()),JR=Eo.__importDefault(av()),ZR=Eo.__importDefault(lv()),KR=Eo.__importDefault(hv()),QR=Eo.__importDefault(dv()),eP=Eo.__importDefault(mm()),tP=mv(),iP=5,_m=class i{constructor(e,t={}){this._canvas=e,this._onContextLost=s=>{s.preventDefault(),this._gl=null,this._mainProgram=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._sourceTexture=null,this._phosphorProcessor=null,this._ntscProcessor=null,this._integerScalingProcessor=null,this._scanlineProcessor=null,this._processors=[]},this._onContextRestored=()=>{this._getRenderingContext(),this.init()},this._config=null,this._gl=null,this._video=null,this._capabilities=null,this._mainProgram=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._sourceTexture=null,this._anmiationFrameHandle=0,this._phosphorProcessor=null,this._ntscProcessor=null,this._scanlineProcessor=null,this._integerScalingProcessor=null,this._processors=[],this._pendingFrames=new eP.default(3),this._consecutiveUnderflows=0,this._hasFrame=!1;let n={gamma:1,scalingMode:"qis",phosphorLevel:.5,scanlineLevel:.2,tvEmulation:"composite"};this._config=Object.assign(Object.assign({},n),t),this._getRenderingContext(),this._canvas.addEventListener("webglcontextlost",this._onContextLost),this._canvas.addEventListener("webglcontextrestored",this._onContextRestored),this._pendingFrames.evict.addHandler(s=>s.release())}init(){return this._gl?(this._phosphorProcessor=new JR.default(this._gl,this._capabilities),this._ntscProcessor=new ZR.default(this._gl,this._capabilities),this._scanlineProcessor=new KR.default(this._gl,this._capabilities),this._integerScalingProcessor=new QR.default(this._gl,this._capabilities),this._updateCanvasSize(),this._mainProgram=$R.default.compile(this._gl,_v.vsh.plain.source(this._capabilities),_v.fsh.blitWithGamma.source(this._capabilities)),this._mainProgram.use(),this._mainProgram.uniform1i("u_Sampler0",0),this._createVertexCoordinateBuffer(),this._createTextureCoordinateBuffer(),this._configureSourceTexture(),this._applyConfiguration(),this):this}close(){let e=this._gl;if(this._cancelDraw(),this.unbind(),e)return this._mainProgram.delete(),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),e.deleteTexture(this._sourceTexture),this._ntscProcessor.destroy(),this._phosphorProcessor.destroy(),this._scanlineProcessor.destroy(),this._integerScalingProcessor.destroy(),this;this._canvas.removeEventListener("webglcontextlost",this._onContextLost),this._canvas.removeEventListener("webglcontextrestored",this._onContextRestored),this._pendingFrames.forEach(t=>t.release())}resize(e,t){return this._updateCanvasSize(e,t),this._updateVertexBuffer(),this._video&&(this._configureProcessors(),this._scheduleDraw()),this._hasFrame&&this._draw(),this}getCanvas(){return this._canvas}bind(e){return this._video?this:(this._video=e,this._video.newFrame.addHandler(i._frameHandler,this),this._configureProcessors(),this._scheduleDraw(),this)}unbind(){return this._video?(this._cancelDraw(),this._video.newFrame.removeHandler(i._frameHandler,this),this._video=null,this._pendingFrames.forEach(e=>e.release()),this._pendingFrames.clear(),this):this}getConfig(){return this._config}updateConfig(e){return this}static _frameHandler(e,t){t._pendingFrames.size()===t._pendingFrames.capacity()&&(t._pendingFrames.forEach(n=>n.release()),t._pendingFrames.clear()),t._pendingFrames.push(e),t._scheduleDraw()}_getRenderingContext(){let e={alpha:!1,depth:!1,antialias:!1};if(this._gl=this._canvas.getContext("webgl",e)||this._canvas.getContext("experimental-webgl",e),!this._gl)throw new Error("unable to acquire webgl context");this._capabilities=(0,tP.detect)(this._gl)}_scheduleDraw(){this._anmiationFrameHandle===0&&(this._anmiationFrameHandle=requestAnimationFrame(()=>this._onAnimationFrame()))}_cancelDraw(){this._anmiationFrameHandle!==0&&cancelAnimationFrame(this._anmiationFrameHandle),this._anmiationFrameHandle=0}_onAnimationFrame(){let e=this._gl;if(this._anmiationFrameHandle=0,this._pendingFrames.size()===0){this._consecutiveUnderflows++<=iP&&this._scheduleDraw();return}this._consecutiveUnderflows=0,this._scheduleDraw();let t=this._pendingFrames.pop();e&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._sourceTexture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t.get()),t.release(),this._hasFrame=!0,this._draw())}_draw(){if(!this._gl)return;let e=this._gl,t=this._sourceTexture;for(let n of this._processors)n.render(t),t=n.getTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,this._config.scalingMode==="none"?e.NEAREST:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,this._config.scalingMode==="none"?e.NEAREST:e.LINEAR),this._mainProgram.use(),this._mainProgram.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,e.FLOAT,!1,0,0),this._mainProgram.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,e.FLOAT,!1,0,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_STRIP,0,4)}_createVertexCoordinateBuffer(){if(!this._gl)return;let e=this._gl,t=e.drawingBufferWidth,n=e.drawingBufferHeight,s=t>0?2/t:1,r=n>0?2/n:1,a,o,c,l;4/3*n<=t?(o=2,a=4/3*n*s,l=1,c=Math.floor(-4/3*n)/2*s):(o=t/(4/3)*r,a=2,l=Math.floor(t/(4/3))/2*r,c=-1);let h=[c+a,l,c,l,c+a,l-o,c,l-o];this._vertexCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(h),e.STATIC_DRAW)}_updateVertexBuffer(){this._gl&&(this._gl.deleteBuffer(this._vertexCoordinateBuffer),this._createVertexCoordinateBuffer())}_createTextureCoordinateBuffer(){if(!this._gl)return;let e=this._gl,t=[1,1,0,1,1,0,0,0];this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t),e.STATIC_DRAW)}_updateCanvasSize(e,t){(typeof e>"u"||typeof t>"u")&&(e=this.getCanvas().clientWidth,t=this.getCanvas().clientHeight);let n=window.devicePixelRatio||1;this.getCanvas().width=e*n,this.getCanvas().height=t*n}_configureSourceTexture(){if(!this._gl)return;let e=this._gl;this._sourceTexture||(this._sourceTexture=e.createTexture()),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._sourceTexture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,1)}_configureProcessors(){if(!this._video||!this._gl)return;switch(this._phosphorProcessor.configure(this._config.phosphorLevel),this._scanlineProcessor.configure(this._config.scanlineLevel),this._integerScalingProcessor.configure(this._gl.drawingBufferWidth,this._gl.drawingBufferHeight),this._config.tvEmulation){case"composite":this._ntscProcessor.configure("composite");break;case"svideo":this._ntscProcessor.configure("svideo");break}let e=this._video.getWidth(),t=this._video.getHeight();for(let n of this._processors)n.resize(e,t),e=n.getWidth(),t=n.getHeight()}_applyConfiguration(){this._gl&&(this._mainProgram.use(),this._mainProgram.uniform1f("u_Gamma",this._config.gamma),this._processors=[],this._config.tvEmulation!=="none"&&(this._ntscProcessor.init(),this._processors.push(this._ntscProcessor)),this._config.phosphorLevel>0&&(this._phosphorProcessor.init(),this._processors.push(this._phosphorProcessor)),this._config.scanlineLevel>0&&(this._scanlineProcessor.init(),this._processors.push(this._scanlineProcessor)),this._config.scalingMode==="qis"&&(this._integerScalingProcessor.init(),this._processors.push(this._integerScalingProcessor)),this._configureProcessors())}};gm.default=_m});var xv=Se(id=>{"use strict";Object.defineProperty(id,"__esModule",{value:!0});id.default=void 0;var xm=class i{constructor(e){this._cache=e,this._context=null,this._source=null,this._gain=null,this._audio=null,this._volume=0,this._masterVolume=1}init(e,t){this._context=e,this._gain=this._context.createGain(),this._gain.connect(t)}bind(e){this._audio||(this._audio=e,this._volume=this._audio.getVolume(),this._updateGain(),this._audio.volumeChanged.addHandler(i._onVolumeChanged,this),this._audio.bufferChanged.addHandler(i._onBufferChanged,this),this._audio.stop.addHandler(i._onStop,this))}unbind(){this._audio&&(this._audio.volumeChanged.removeHandler(i._onVolumeChanged,this),this._audio.bufferChanged.removeHandler(i._onBufferChanged,this),this._audio.stop.removeHandler(i._onStop,this),this._source&&(this._source.stop(),this._source=null),this._audio=null)}setMasterVolume(e){this._masterVolume=e,this._updateGain()}static _onVolumeChanged(e,t){t._volume=e,t._updateGain()}static _onBufferChanged(e,t){if(!t._cache.has(e)){let r=t._audio.getBuffer(e),a=t._context.createBuffer(1,r.getLength(),r.getSampleRate());a.getChannelData(0).set(r.getContent()),t._cache.set(e,a)}let n=t._cache.get(e),s=t._context.createBufferSource();t._source&&t._source.stop(),s.loop=!0,s.buffer=n,s.connect(t._gain),s.start(),t._source=s}static _onStop(e,t){t._source&&(t._source.stop(),t._source=null)}_updateGain(){this._gain.gain.value=this._volume*this._masterVolume}};id.default=xm});var yv=Se(nd=>{"use strict";Object.defineProperty(nd,"__esModule",{value:!0});nd.default=void 0;var ym=class{constructor(){this._buffer=new Float32Array(2),this._fractionalIndex=0,this._needsData=!1,this._ratio=0,this.reset(1,1)}reset(e,t){this._ratio=e/t,this._needsData=!1,this._fractionalIndex=0;for(let n=0;n<2;n++)this._buffer[n]=0}get(){let e=(1-this._fractionalIndex)*this._buffer[0]+this._fractionalIndex*this._buffer[1];return this._fractionalIndex+=this._ratio,this._fractionalIndex>1&&(this._fractionalIndex-=1,this._needsData=!0),e}push(e){this._buffer[0]=this._buffer[1],this._buffer[1]=e,this._needsData=!1}needsData(){return this._needsData}};nd.default=ym});var bv=Se(sd=>{"use strict";Object.defineProperty(sd,"__esModule",{value:!0});sd.default=void 0;var vv=(rt(),nt(st)),nP=vv.__importDefault(mm()),sP=vv.__importDefault(yv()),vm=class i{constructor(e=1024){this._hostFragmentSize=e,this._outputSampleRate=0,this._bufferSize=0,this._volume=1,this._gain=null,this._processor=null,this._bufferUnderrun=!1,this._fragmentRing=null,this._fragmentSize=0,this._inputSampleRate=0,this._fragmentIndex=0,this._currentFragment=null,this._lastFragment=null,this._resampler=new sP.default}init(e,t){this._outputSampleRate=e.sampleRate,this._gain=e.createGain(),this._gain.gain.value=this._volume,this._gain.connect(t),this._processor=e.createScriptProcessor(this._hostFragmentSize,1,1),this._bufferSize=this._processor.bufferSize,this._processor.connect(this._gain),this._processor.onaudioprocess=s=>this._processAudio(s),e.createBuffer(1,1,e.sampleRate).getChannelData(0).set([0])}bind(e){this.unbind(),this._audio=e,this._fragmentSize=e.getFrameSize(),this._inputSampleRate=e.getSampleRate(),this._fragmentIndex=0,this._lastFragment=null,this._bufferUnderrun=!0,this._fragmentRing=new nP.default(Math.ceil(4*this._bufferSize/this._outputSampleRate/this._fragmentSize*this._inputSampleRate)),this._fragmentRing.evict.addHandler(t=>t.release()),this._audio.newFrame.addHandler(i._onNewFragment,this),this._resampler.reset(this._inputSampleRate,this._outputSampleRate)}unbind(){this._audio&&(this._audio.newFrame.removeHandler(i._onNewFragment,this),this._lastFragment&&(this._lastFragment.release(),this._lastFragment=null),this._currentFragment&&(this._currentFragment.release(),this._currentFragment=null),this._fragmentRing&&(this._fragmentRing.forEach(e=>e.release()),this._fragmentRing.clear(),this._fragmentRing=null))}setMasterVolume(e){this._volume=e}static _onNewFragment(e,t){t._fragmentRing.push(e),t._currentFragment||(t._currentFragment=t._fragmentRing.pop(),t._fragmentIndex=0)}_processAudio(e){if(!this._audio)return;let t=e.outputBuffer.getChannelData(0),n=0,s=a=>{let o=this._lastFragment&&this._lastFragment.get();for(;n<a;)this._resampler.needsData()&&(this._resampler.push(this._audio&&this._audio.isPaused()||!o?0:o[this._fragmentIndex++]*this._volume),this._fragmentIndex>=this._fragmentSize&&(this._fragmentIndex=0)),t[n++]=this._resampler.get()};this._currentFragment&&this._bufferUnderrun&&(s(this._bufferSize>>>1),this._bufferUnderrun=!1);let r=this._currentFragment&&this._currentFragment.get();for(;n<this._bufferSize&&this._currentFragment;)this._resampler.needsData()&&(this._resampler.push(r[this._fragmentIndex++]*this._volume),this._fragmentIndex>=this._fragmentSize&&(this._fragmentIndex=0,this._lastFragment&&this._lastFragment.release(),this._lastFragment=this._currentFragment,this._currentFragment=this._fragmentRing.pop(),r=this._currentFragment&&this._currentFragment.get())),t[n++]=this._resampler.get();n<this._bufferSize&&(this._bufferUnderrun=!0),s(this._bufferSize)}};sd.default=vm});var Ev=Se(od=>{"use strict";Object.defineProperty(od,"__esModule",{value:!0});od.default=void 0;var To=(rt(),nt(st)),Mv=pu(),rP=To.__importDefault(xv()),aP=To.__importDefault(bv()),ql=["touchstart","click","keydown"],Sv=window.AudioContext||window.webkitAudioContext;function rd(i,e=500){return new Promise(t=>{i.then(()=>t()),setTimeout(t,e)})}var ad=class{constructor(){if(this._interactionListener=()=>{let e=this.context;this.interactionRequired=!1,ql.forEach(t=>document.removeEventListener(t,this._interactionListener)),this.mutex.runExclusive(()=>To.__awaiter(this,void 0,void 0,function*(){return yield rd(e.resume()),new Promise(t=>setTimeout(()=>To.__awaiter(this,void 0,void 0,function*(){yield rd(e.suspend()),t()}),100))}))},this.mutex=new Mv.Mutex,this.context=null,this.interactionRequired=!0,!!Sv){this.context=new Sv;try{this.context.destination.channelCount=1}catch{console.warn("audio driver: failed to set channel count")}ql.forEach(e=>document.addEventListener(e,this._interactionListener))}}stopListening(){ql.forEach(e=>document.removeEventListener(e,this._interactionListener))}},wv=new ad,bm=class{constructor(e=0,t=0,n){this._touchListener=()=>{ql.forEach(s=>document.removeEventListener(s,this._touchListener,!0)),this._context&&(this._context.resume(),setTimeout(()=>{this._mutex.runExclusive(()=>this._suspended?this._context.suspend():this._context.resume())},10))},this._context=null,this._merger=null,this._waveformChannels=null,this._pcmChannels=null,this._channels=null,this._cache=new Map,this._mutex=new Mv.Mutex,this._suspended=!0,this._isBound=!1,this._waveformChannels=new Array(e),this._pcmChannels=new Array(t);for(let s=0;s<e;s++)this._waveformChannels[s]=new rP.default(this._cache);for(let s=0;s<t;s++)this._pcmChannels[s]=new aP.default(n);this._channels=[...this._waveformChannels,...this._pcmChannels]}init(){let e=wv;wv=new ad,this._context=e.context,e.stopListening(),this._mutex=e.mutex,e.interactionRequired&&ql.forEach(t=>document.addEventListener(t,this._touchListener,!0)),this._merger=this._context.createChannelMerger(this._channels.length),this._merger.connect(this._context.destination),this._channels.forEach(t=>t.init(this._context,this._merger))}bind(e=[],t=[]){if(!this._isBound){if(e.length!==this._waveformChannels.length)throw new Error(`invalid number of waveform sources: expected ${this._waveformChannels.length}, got ${e.length}`);if(t.length!==this._pcmChannels.length)throw new Error(`invalid number of waveform sources: expected ${this._pcmChannels.length}, got ${t.length}`);this._waveformChannels.forEach((n,s)=>n.bind(e[s])),this._pcmChannels.forEach((n,s)=>n.bind(t[s])),this._isBound=!0,this.resume()}}unbind(){this._isBound&&(this._channels.forEach(e=>e.unbind()),this._isBound=!1,this.pause())}setMasterVolume(e,t){this._channels[e].setMasterVolume(t)}pause(){return this._mutex.runExclusive(()=>To.__awaiter(this,void 0,void 0,function*(){this._suspended||(this._suspended=!0,yield rd(this._context.suspend()))}))}resume(){return this._mutex.runExclusive(()=>To.__awaiter(this,void 0,void 0,function*(){this._suspended&&(this._suspended=!1,yield rd(this._context.resume()))}))}close(){this._mutex.runExclusive(()=>this._context.close())}};od.default=bm});var Av=Se(ld=>{"use strict";Object.defineProperty(ld,"__esModule",{value:!0});ld.default=void 0;var Sm=(rt(),nt(st)),Tv=Sm.__importDefault(Ev()),wm=class{constructor(e){this._fragmentSize=e,this._pcmAudio=!1,this._volume=1}init(){}bind(e,t){if(!this._channels){this._channels=[...t],(!this._driver||this._pcmAudio!==e)&&(this._driver&&this._driver.close(),this._driver=e?new Tv.default(0,this._channels.length,this._fragmentSize):new Tv.default(this._channels.length,0,this._fragmentSize),this._driver.init()),e?this._driver.bind([],this._channels):this._driver.bind(this._channels,[]);for(let n=0;n<this._channels.length;n++)this._driver.setMasterVolume(n,this._volume);this._pcmAudio=e}}unbind(){this._channels&&(this._driver.unbind(),this._channels=null)}setMasterVolume(e){if(this._volume=e,this._channels)for(let t=0;t<this._channels.length;t++)this._driver.setMasterVolume(t,this._volume)}getMasterVolume(){return this._volume}pause(){return Sm.__awaiter(this,void 0,void 0,function*(){this._driver&&(yield this._driver.pause())})}resume(){return Sm.__awaiter(this,void 0,void 0,function*(){this._driver&&(yield this._driver.resume())})}};ld.default=wm});var Cv=Se(Xl=>{"use strict";Object.defineProperty(Xl,"__esModule",{value:!0});Xl.default=void 0;var Mm=Mi();function Xn(i){return{type:0,swtch:i}}function Em(i){return{type:1,trigger:i}}var Ao=class i{constructor(e,t=i.defaultMappings){this._target=e,this.toggleFullscreen=new Mm.Event,this.hardReset=new Mm.Event,this.togglePause=new Mm.Event,this._keydownListener=null,this._keyupListener=null,this._joystick0=null,this._joystick1=null,this._controlPanel=null,this._dispatchTable={},this._compiledMappings=new Map,this._compileMappings(t)}bind(e,t,n){this._joystick0||(this._joystick0=e,this._joystick1=t,this._controlPanel=n,this._updateActionTable(),this._keydownListener=s=>{if(!this._compiledMappings.has(s.keyCode))return;let r=(s.shiftKey?4:0)|(s.ctrlKey?1:0)|(s.altKey?2:0);if(!this._compiledMappings.get(s.keyCode).has(r))return;let a=this._compiledMappings.get(s.keyCode).get(r);if(typeof a<"u"){s.preventDefault();let o=this._dispatchTable[a];switch(o.type){case 0:o.swtch.toggle(!0);break;case 1:o.trigger.dispatch(void 0);break;default:}}},this._keyupListener=s=>{if(this._compiledMappings.has(s.keyCode))for(let r of this._compiledMappings.get(s.keyCode).values()){s.preventDefault();let a=this._dispatchTable[r];switch(a.type){case 0:a.swtch.toggle(!1);break;default:}}},this._target.addEventListener("keydown",this._keydownListener),this._target.addEventListener("keyup",this._keyupListener))}unbind(){this._joystick0&&(this._target.removeEventListener("keydown",this._keydownListener),this._target.removeEventListener("keyup",this._keyupListener),this._joystick0=this._joystick1=this._controlPanel=null,this._keydownListener=this._keyupListener=null)}_updateActionTable(){this._dispatchTable[12]=Em(this.toggleFullscreen),this._dispatchTable[13]=Em(this.hardReset),this._dispatchTable[14]=Em(this.togglePause),this._dispatchTable[0]=Xn(this._controlPanel.getSelectSwitch()),this._dispatchTable[1]=Xn(this._controlPanel.getResetButton()),this._dispatchTable[2]=Xn(this._joystick0.getLeft()),this._dispatchTable[3]=Xn(this._joystick0.getRight()),this._dispatchTable[4]=Xn(this._joystick0.getUp()),this._dispatchTable[5]=Xn(this._joystick0.getDown()),this._dispatchTable[10]=Xn(this._joystick0.getFire()),this._dispatchTable[6]=Xn(this._joystick1.getLeft()),this._dispatchTable[7]=Xn(this._joystick1.getRight()),this._dispatchTable[8]=Xn(this._joystick1.getUp()),this._dispatchTable[9]=Xn(this._joystick1.getDown()),this._dispatchTable[11]=Xn(this._joystick1.getFire())}_compileMappings(e){let t=(n,s,r)=>{if(r&-8)throw new Error(`invalid modifier set ${r}`);this._compiledMappings.has(s)||this._compiledMappings.set(s,new Map),this._compiledMappings.get(s).set(r,n)};e.forEach(n=>{let s=n.action;(Array.isArray(n.spec)?n.spec:[n.spec]).forEach(a=>t(s,typeof a=="object"?a.keycode:a,typeof a=="object"?a.modifiers:0))})}};Xl.default=Ao;(function(i){i.defaultMappings=[{action:0,spec:{keycode:32,modifiers:4}},{action:1,spec:{keycode:13,modifiers:4}},{action:2,spec:[65,37]},{action:3,spec:[68,39]},{action:4,spec:[87,38]},{action:5,spec:[83,40]},{action:10,spec:[32,86]},{action:6,spec:74},{action:7,spec:76},{action:8,spec:73},{action:9,spec:75},{action:11,spec:66},{action:12,spec:13},{action:13,spec:{keycode:82,modifiers:4}},{action:14,spec:80}]})(Ao||(Ao={}));Xl.default=Ao});var Rv=Se(Am=>{"use strict";Object.defineProperty(Am,"__esModule",{value:!0});var oP=Mi(),Tm=class{constructor(e=500,t=200){this._maxTapLength=e,this._timeout=t,this.trigger=new oP.Event,this._dispatch=!1,this._touching=!1,this._lastTouchEligible=!1,this._lastTouchStart=0,this._lastTouchEnd=0}startTouch(){this._lastTouchStart=Date.now(),!this._touching&&(this._touching=!0,this._dispatch=this._lastTouchEligible&&this._lastTouchStart-this._lastTouchEnd<this._timeout)}endTouch(){this._lastTouchEnd=Date.now(),this._dispatch&&(this._dispatch=!1,this.trigger.dispatch(void 0)),this._touching&&(this._touching=!1,this._lastTouchEligible=this._lastTouchStart-this._lastTouchEnd<this._maxTapLength)}cancelTouch(){this.endTouch(),this._lastTouchEligible=!1}isDispatching(){return this._dispatch}};Am.default=Tm});var Pv=Se(Pm=>{"use strict";Object.defineProperty(Pm,"__esModule",{value:!0});var lP=(rt(),nt(st)),cP=Mi(),hP=lP.__importDefault(Rv()),Cm=class{constructor(e,t=15,n=!1){this._canvas=e,this._joystickSensitivity=t,this._leftHanded=n,this._onTouchStart=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=new Rm(s.changedTouches.item(r),this._canvas),o=a.touch.identifier;if((this._leftHanded?a.x>.5:a.x<=.5)?a.y<=.5?a.type="alt":a.type=this._isAlt?"pause":"fire":a.y<=.5?a.type=this._isAlt?"select":"joystick":a.type=this._isAlt?"reset":"joystick",!(this._pendingTouches.has(o)||this._pendingTouches.has(a.type)))switch(this._pendingTouches.set(o,a),this._pendingTouches.set(a.type,a),a.type){case"alt":this._isAlt=!0,this._fullscreenDoubleTapDetector.startTouch();break;case"fire":this._joystick.getFire().toggle(!0);break;case"pause":this.togglePause.dispatch(void 0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"select":this._select.toggle(!0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"reset":this._reset.toggle(!0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"joystick":break;default:throw new Error("invalid touch type")}}s.preventDefault()},this._onTouchEnd=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=this._pendingTouches.get(s.changedTouches.item(r).identifier);if(a){switch(a.type){case"alt":this._isAlt=!1,this._fullscreenDoubleTapDetector.endTouch();break;case"fire":this._joystick.getFire().toggle(!1);break;case"select":this._select.toggle(!1);break;case"reset":this._reset.toggle(!1);break;case"joystick":this._joystick.getDown().toggle(!1),this._joystick.getUp().toggle(!1),this._joystick.getLeft().toggle(!1),this._joystick.getRight().toggle(!1);break;case"pause":break;default:throw new Error("invalid touch type")}this._pendingTouches.delete(a.type),this._pendingTouches.delete(a.touch.identifier)}}s.preventDefault()},this._onTouchMove=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=s.changedTouches.item(r),o=this._pendingTouches.get(a.identifier);if(!o||o.type!=="joystick")continue;let c=a.clientX-o.x0,l=a.clientY-o.y0,h=Math.sqrt(c*c+l*l),u=Math.abs(l/h),f=Math.abs(c/h),d=h>this._joystickSensitivity;this._joystick.getLeft().toggle(d&&c<0&&f>.5),this._joystick.getRight().toggle(d&&c>0&&f>.5),this._joystick.getUp().toggle(d&&l<0&&u>.5),this._joystick.getDown().toggle(d&&l>0&&u>.5),h>3*this._joystickSensitivity&&(o.x0+=c/h*(h-3*this._joystickSensitivity),o.y0+=l/h*(h-3*this._joystickSensitivity))}s.preventDefault()},this.togglePause=new cP.Event,this._fullscreenDoubleTapDetector=new hP.default,this._bound=!1,this._joystick=null,this._select=null,this._reset=null,this._isAlt=!1,this._pendingTouches=new Map,this.toggleFullscreen=this._fullscreenDoubleTapDetector.trigger}static isSupported(){return"ontouchstart"in window}bind(e,t){this._bound||(this._bound=!0,this._joystick=e,this._select=t.getSelectSwitch(),this._reset=t.getResetButton(),this._bindListeners())}unbind(){this._bound&&(this._unbindListeners(),this._bound=!1,this._joystick=this._reset=this._select=null)}_bindListeners(){this._canvas.addEventListener("touchstart",this._onTouchStart),this._canvas.addEventListener("touchend",this._onTouchEnd),this._canvas.addEventListener("touchmove",this._onTouchMove)}_unbindListeners(){this._canvas.removeEventListener("touchstart",this._onTouchStart),this._canvas.removeEventListener("touchend",this._onTouchEnd),this._canvas.removeEventListener("touchmove",this._onTouchMove)}},Rm=class{constructor(e,t){this.touch=e,this.type="unknown";let n=t.getBoundingClientRect();this.x=(e.clientX-n.left)/n.width,this.y=(e.clientY-n.top)/n.height,this.x0=e.clientX,this.y0=e.clientY}};Pm.default=Cm});var Iv=Se(Dm=>{"use strict";Object.defineProperty(Dm,"__esModule",{value:!0});var Im=class{constructor(){this._x=-1,this._listener=this._onDocumentMouseMove.bind(this)}bind(e){this._paddle||(this._paddle=e,this._x=-1,document.addEventListener("mousemove",this._listener))}unbind(){this._paddle&&(document.removeEventListener("mousemove",this._listener),this._paddle=null)}_onDocumentMouseMove(e){if(this._x>=0){let t=e.screenX-this._x,n=this._paddle.getValue();n+=-t/window.innerWidth/.9,n<0&&(n=0),n>1&&(n=1),this._paddle.setValue(n)}this._x=e.screenX}};Dm.default=Im});var Dv=Se(Fm=>{"use strict";Object.defineProperty(Fm,"__esModule",{value:!0});var Lm=class{constructor(){this._state=!1,this._dirty=!1}toggle(e){e!==this._state&&(this._state=e,this._dirty=!0)}setState(e){this._state=e,this._dirty=!1}sync(e){this._dirty&&(e.toggle(this._state),this._dirty=!1)}};Fm.default=Lm});var Lv=Se(Co=>{"use strict";Object.defineProperty(Co,"__esModule",{value:!0});Co.axis=Co.button=void 0;function uP(i,e){return{type:"button",index:i,target:e}}Co.button=uP;function dP(i,e,t){return{type:"axis",index:i,sign:e,target:t}}Co.axis=dP});var Fv=Se(Ro=>{"use strict";Object.defineProperty(Ro,"__esModule",{value:!0});Ro.defaultMapping=void 0;var Yi=Lv();Ro.defaultMapping=[(0,Yi.button)(12,"up"),(0,Yi.button)(13,"down"),(0,Yi.button)(14,"left"),(0,Yi.button)(15,"right"),(0,Yi.button)(8,"select"),(0,Yi.button)(9,"start"),...[0,1,2,3,10,11].map(i=>(0,Yi.button)(i,"fire")),...[4,5,6,7].map(i=>(0,Yi.button)(i,"pause")),(0,Yi.axis)(0,"negative","left"),(0,Yi.axis)(0,"positive","right"),(0,Yi.axis)(1,"negative","up"),(0,Yi.axis)(1,"positive","down"),(0,Yi.axis)(2,"negative","left"),(0,Yi.axis)(2,"positive","right"),(0,Yi.axis)(3,"negative","up"),(0,Yi.axis)(3,"positive","down")];Ro.default=Ro.defaultMapping});var Nv=Se(ga=>{"use strict";Object.defineProperty(ga,"__esModule",{value:!0});ga.auxTargets=ga.joystickTargets=void 0;var fP=(rt(),nt(st)),pP=Mi(),mP=fP.__importDefault(Dv()),Uv=Fv(),_P=50;ga.joystickTargets=["left","right","up","down","fire","start","select","pause"];ga.auxTargets=["start","select","pause"];function gP(i){return typeof i=="object"?i.pressed:i>.5}var Um=class i{constructor(){this._onGamepadConnect=()=>this.probeGamepads(),this._onGamepadDisconnect=()=>this.probeGamepads(),this.gamepadCountChanged=new pP.Event,this._shadows=null,this._mappings=new Map,this._mappingStates=new WeakMap,this._mappingTargets=new WeakMap,this._bound=!1,this._joysticks=[],this._auxSwitches={},this._gamepadCount=0,this._lastPoll=0,this.setMapping(Uv.defaultMapping)}static probeGamepadCount(){let e=0,t=navigator.getGamepads();for(let n=0;n<t.length;n++)t[n]&&e++;return e}init(){if(!navigator.getGamepads)throw new Error("gamepad API not available");this.probeGamepads(),window.addEventListener("gamepadconnected",this._onGamepadConnect),window.addEventListener("gamepaddisconnected",this._onGamepadDisconnect)}deinit(){this.unbind(),window.removeEventListener("gamepadconnected",this._onGamepadConnect),window.removeEventListener("gamepaddisconnected",this._onGamepadDisconnect)}bind(e=[],t={}){this._bound||(this._bound=!0,this._joysticks=e,this._auxSwitches=t,this._bound=!0,this._shadows=new WeakMap,this._controlledSwitches().forEach(n=>{let s=new mP.default;this._shadows.set(n,s),s.setState(n.read()),n.beforeRead.addHandler(i._onBeforeSwitchRead,this)}))}unbind(){this._bound&&(this._controlledSwitches().forEach(e=>e.beforeRead.removeHandler(i._onBeforeSwitchRead,this)),this._shadows=null,this._auxSwitches={},this._joysticks=[],this._bound=!1)}getGamepadCount(){return this._gamepadCount}setMapping(e,t){typeof t<"u"&&this._mappings.set(t,e);let n=new Map,s=[];for(let r of e)s.indexOf(r.target)&&(s.push(r.target),n.set(r.target,!1));this._mappingStates.set(e,n),this._mappingTargets.set(e,s)}clearMapping(e){this._mappings.delete(e)}poll(){this._readGamepads()}static _onBeforeSwitchRead(e,t){t.poll()}probeGamepads(){let e=i.probeGamepadCount();e!==this._gamepadCount&&(this._gamepadCount=e,this.gamepadCountChanged.dispatch(this._gamepadCount))}_getSwitchForTarget(e,t=null){if(this._auxSwitches[e])return this._auxSwitches[e];if(!t)return null;switch(e){case"up":return t.getUp();case"down":return t.getDown();case"left":return t.getLeft();case"right":return t.getRight();case"fire":return t.getFire();default:return null}}_controlledSwitches(){let e=[...Object.keys(this._auxSwitches).map(t=>this._auxSwitches[t])];for(let t of this._joysticks)e.push(t.getLeft(),t.getRight(),t.getUp(),t.getDown(),t.getFire());return e}_readGamepads(){let e=Date.now();if(this._gamepadCount===0||e-this._lastPoll<_P)return;this._lastPoll=e;let t=navigator.getGamepads(),n=0;for(let s=0;s<t.length;s++){let r=t[s];if(!r)continue;let a=this._mappings.get(r.id)||Uv.defaultMapping,o=this._mappingStates.get(a),c=this._mappingTargets.get(a);for(let l of c)o.set(l,!1);for(let l of a)switch(l.type){case"button":let h=r.buttons[l.index];typeof h<"u"&&gP(h)&&o.set(l.target,!0);break;case"axis":let u=r.axes[l.index];typeof u<"u"&&(l.sign==="positive"?u>.5:u<-.5)&&o.set(l.target,!0);break}for(let l of c){let h=this._getSwitchForTarget(l,this._joysticks[n]);if(!h)continue;let u=this._shadows.get(h);u.toggle(o.get(l)),u.sync(h)}n++}}};ga.default=Um});var kv={};xd(kv,{default:()=>xP});var Ov,Js,Bv,An,xP,zv=d_(()=>{Ov=[["requestFullscreen","exitFullscreen","fullscreenElement","fullscreenEnabled","fullscreenchange","fullscreenerror"],["webkitRequestFullscreen","webkitExitFullscreen","webkitFullscreenElement","webkitFullscreenEnabled","webkitfullscreenchange","webkitfullscreenerror"],["webkitRequestFullScreen","webkitCancelFullScreen","webkitCurrentFullScreenElement","webkitCancelFullScreen","webkitfullscreenchange","webkitfullscreenerror"],["mozRequestFullScreen","mozCancelFullScreen","mozFullScreenElement","mozFullScreenEnabled","mozfullscreenchange","mozfullscreenerror"],["msRequestFullscreen","msExitFullscreen","msFullscreenElement","msFullscreenEnabled","MSFullscreenChange","MSFullscreenError"]],Js=(()=>{if(typeof document>"u")return!1;let i=Ov[0],e={};for(let t of Ov)if(t?.[1]in document){for(let[s,r]of t.entries())e[i[s]]=r;return e}return!1})(),Bv={change:Js.fullscreenchange,error:Js.fullscreenerror},An={request(i=document.documentElement,e){return new Promise((t,n)=>{let s=()=>{An.off("change",s),t()};An.on("change",s);let r=i[Js.requestFullscreen](e);r instanceof Promise&&r.then(s).catch(n)})},exit(){return new Promise((i,e)=>{if(!An.isFullscreen){i();return}let t=()=>{An.off("change",t),i()};An.on("change",t);let n=document[Js.exitFullscreen]();n instanceof Promise&&n.then(t).catch(e)})},toggle(i,e){return An.isFullscreen?An.exit():An.request(i,e)},onchange(i){An.on("change",i)},onerror(i){An.on("error",i)},on(i,e){let t=Bv[i];t&&document.addEventListener(t,e,!1)},off(i,e){let t=Bv[i];t&&document.removeEventListener(t,e,!1)},raw:Js};Object.defineProperties(An,{isFullscreen:{get:()=>!!document[Js.fullscreenElement]},element:{enumerable:!0,get:()=>document[Js.fullscreenElement]??void 0},isEnabled:{enumerable:!0,get:()=>!!document[Js.fullscreenEnabled]}});Js||(An={isEnabled:!1});xP=An});var Hv=Se(Po=>{"use strict";Object.defineProperty(Po,"__esModule",{value:!0});Po.isIOS=Po.isSafari=void 0;Po.isSafari="safari"in window;Po.isIOS=!!navigator.platform.match(/iPhone|iPad|iPod/)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1});var Vv=Se(Om=>{"use strict";Object.defineProperty(Om,"__esModule",{value:!0});var yP=(rt(),nt(st)),Nr=yP.__importDefault((zv(),nt(kv))),vP=Hv(),cd=vP.isIOS,Nm=class{constructor(e,t=1e5,n="stellerator-fullscreen"){this._videoDriver=e,this._zIndex=t,this._fullscreenClass=n,this._resizeListener=()=>{this._resizeHandle||(this._resizeHandle=setTimeout(()=>{this._resizeHandle=null,this._adjustSizeForFullscreen()},100))},this._resizeHandle=null,this._changeListener=this._onChange.bind(this),this._engaged=!1}engage(){this._engaged||(this._engaged=!0,cd||!Nr.default?(this._adjustSizeForFullscreen(),window.addEventListener("resize",this._resizeListener),this._engaged=!0):(Nr.default.on("change",this._changeListener),Nr.default.request(this._videoDriver.getCanvas())))}disengage(){this._engaged&&(cd||!Nr.default?(this._resetSize(),window.removeEventListener("resize",this._resizeListener),this._engaged=!1):Nr.default.exit())}toggle(){this._engaged?this.disengage():this.engage()}isEngaged(){return this._engaged}_onChange(){Nr.default&&(Nr.default.isFullscreen?(window.addEventListener("resize",this._resizeListener),this._adjustSizeForFullscreen()):(this._resetSize(),window.removeEventListener("resize",this._resizeListener),Nr.default.off("change",this._changeListener),this._engaged=!1))}_resetSize(){let e=this._videoDriver.getCanvas();this._resizeHandle&&(clearTimeout(this._resizeHandle),this._resizeHandle=null),e.style.width="",e.style.height="",e.style.maxWidth="",e.style.maxHeight="",cd&&(e.style.position="",e.style.top="",e.style.left="",e.style.zIndex=""),document.body.classList.remove(this._fullscreenClass),setTimeout(()=>this._videoDriver.resize(),0)}_adjustSizeForFullscreen(){let e=this._videoDriver.getCanvas();this._videoDriver.resize(window.innerWidth,window.innerHeight),e.style.width=window.innerWidth+"px",e.style.height=window.innerHeight+"px",e.style.maxWidth=window.innerWidth+"px",e.style.maxHeight=window.innerHeight+"px",cd&&(e.style.position="fixed",e.style.top="0",e.style.left="0",e.style.zIndex=""+this._zIndex),document.body.classList.add(this._fullscreenClass)}};Om.default=Nm});var Gv=Se(hd=>{"use strict";Object.defineProperty(hd,"__esModule",{value:!0});hd.default=void 0;var Bm;(function(i){let e;(function(s){s.vanilla_2k="vanilla_2k",s.vanilla_4k="vanilla_4k",s.bankswitch_2k_cv="bankswitch_2k_cv",s.bankswitch_8k_F8="bankswitch_8k_F8",s.bankswitch_8k_E0="bankswitch_8k_E0",s.bankswitch_8k_3F="bankswitch_8k_3F",s.bankswitch_8k_FE="bankswitch_8k_FE",s.bankswitch_8k_UA="bankswitch_8k_UA",s.bankswitch_8k_DPC="bankswitch_8k_DPC",s.bankswitch_8k_econobanking="bankswitch_8k_econobanking",s.bankswitch_8k_pp="bankswitch_8k_pp",s.bankswitch_12k_FA="bankswitch_12k_FA",s.bankswitch_16k_F6="bankswitch_16k_F6",s.bankswitch_16k_E7="bankswitch_16k_E7",s.bankswitch_FA2="bankswitch_FA2",s.bankswitch_32k_F4="bankswitch_32k_F4",s.bankswitch_64k_F0="bankswitch_64k_F0",s.bankswitch_64k_EF="bankswitch_64k_EF",s.bankswitch_3E="bankswitch_3E",s.bankswitch_supercharger="bankswitch_supercharger",s.bankswitch_dpc_plus="bankswitch_dpc_plus",s.bankswitch_cdf="bankswitch_cdf",s.unknown="unknown"})(e=i.CartridgeType||(i.CartridgeType={}));function t(){return[e.vanilla_2k,e.vanilla_4k,e.bankswitch_2k_cv,e.bankswitch_8k_F8,e.bankswitch_8k_E0,e.bankswitch_8k_3F,e.bankswitch_8k_FE,e.bankswitch_8k_UA,e.bankswitch_8k_econobanking,e.bankswitch_8k_pp,e.bankswitch_12k_FA,e.bankswitch_8k_DPC,e.bankswitch_16k_F6,e.bankswitch_16k_E7,e.bankswitch_FA2,e.bankswitch_32k_F4,e.bankswitch_3E,e.bankswitch_64k_F0,e.bankswitch_64k_EF,e.bankswitch_supercharger,e.bankswitch_dpc_plus,e.bankswitch_cdf,e.unknown]}i.getAllTypes=t;function n(s){switch(s){case e.vanilla_2k:return"plain 2k";case e.vanilla_4k:return"plain 4k";case e.bankswitch_2k_cv:return"2k CommaVideo scheme";case e.bankswitch_8k_F8:return"bankswitched 8k, F8 (Atari) scheme";case e.bankswitch_8k_E0:return"bankswitched 8k, E0 (Parker Bros.) scheme";case e.bankswitch_8k_3F:return"bankswitched 8k, 3F (Tigervision) scheme";case e.bankswitch_8k_FE:return"bankswitched 8k, FE (Activision) scheme";case e.bankswitch_8k_UA:return"bankswitched 8k, UA (Pleiades) scheme";case e.bankswitch_8k_pp:return"bankswitched 8k, Pink Panther scheme";case e.bankswitch_12k_FA:return"bankswitched 12k, FA (CBS) scheme";case e.bankswitch_8k_DPC:return"bankswitched 8k + DPC";case e.bankswitch_8k_econobanking:return"bankswitched 8k, econobanking scheme";case e.bankswitch_16k_F6:return"bankswitched 16k, F6 (Atari) scheme";case e.bankswitch_16k_E7:return"bankswitched 16k, E7 (M-Network) scheme";case e.bankswitch_FA2:return"bankswitched 28k/29k, FA2 (modified CBS) scheme";case e.bankswitch_32k_F4:return"bankswitched 32k, F4 (Atari) scheme";case e.bankswitch_3E:return"bankswitched 3E (Tigervision + RAM) scheme";case e.bankswitch_64k_F0:return"bankswitched 64k, F0 (Megaboy) scheme";case e.bankswitch_64k_EF:return"bankswitched 64k, EFSC (Homestar Runner) scheme";case e.bankswitch_supercharger:return"bankswitched supercharger";case e.bankswitch_dpc_plus:return"bankswitched DPC+";case e.bankswitch_cdf:return"bankswitched CDF";case e.unknown:return"unknown"}}i.describeCartridgeType=n})(Bm||(Bm={}));hd.default=Bm});var Wv=Se(ud=>{"use strict";Object.defineProperty(ud,"__esModule",{value:!0});ud.default=void 0;var bP=Mi(),km=class i{constructor(){this.stateChange=new bP.Event,this._state=!1,this._boundSwitch=null}bind(e){this.unbind(),this._boundSwitch=e,this._boundSwitch.toggle(this._state),this._boundSwitch.stateChanged.addHandler(i._onBoundStateChange,this),this._setState(this._boundSwitch.read())}unbind(){this._boundSwitch&&(this._boundSwitch.stateChanged.removeHandler(i._onBoundStateChange,this),this._boundSwitch=null)}toggle(e){return this._boundSwitch?this._boundSwitch.toggle(e):this._setState(e),this}read(){return this._state}static _onBoundStateChange(e,t){t._setState(e)}_setState(e){e!==this._state&&(this._state=e,this.stateChange.dispatch(this._state))}};ud.default=km});var qv=Se(dd=>{"use strict";Object.defineProperty(dd,"__esModule",{value:!0});dd.default=void 0;var SP=(rt(),nt(st)),Yl=SP.__importDefault(Wv()),zm=class{constructor(){this._reset=new Yl.default,this._select=new Yl.default,this._difficultyPlayer1=new Yl.default,this._difficultyPlayer2=new Yl.default,this._color=new Yl.default,this._boundControlPanel=null}bind(e){this.unbind(),this._boundControlPanel=e,this._reset.bind(this._boundControlPanel.getResetButton()),this._select.bind(this._boundControlPanel.getSelectSwitch()),this._difficultyPlayer1.bind(this._boundControlPanel.getDifficultySwitchP0()),this._difficultyPlayer2.bind(this._boundControlPanel.getDifficultySwitchP1()),this._color.bind(this._boundControlPanel.getColorSwitch()),this._difficultyPlayer1.toggle(!0),this._difficultyPlayer2.toggle(!0)}unbind(){this._boundControlPanel&&(this._reset.unbind(),this._select.unbind(),this._difficultyPlayer1.unbind(),this._difficultyPlayer2.unbind(),this._color.unbind(),this._boundControlPanel=null)}reset(){return this._reset}select(){return this._select}difficultyPlayer1(){return this._difficultyPlayer1}difficultyPlayer2(){return this._difficultyPlayer2}color(){return this._color}};dd.default=zm});var Xv=Se(Vm=>{"use strict";Object.defineProperty(Vm,"__esModule",{value:!0});var wP=Mi(),Hm=class i{constructor(){this.message=new wP.Event,this._io=null}bind(e){this._io||(e&&e.message.addHandler(i._onAsyncIOMessage,this),this._io=e)}unbind(){this._io&&(this._io.message.removeHandler(i._onAsyncIOMessage,this),this._io=null)}send(e){this._io&&this._io.send(e)}static _onAsyncIOMessage(e,t){t.message.dispatch(e)}};Vm.default=Hm});var jv=Se(Ks=>{"use strict";Object.defineProperty(Ks,"__esModule",{value:!0});Ks.default=Ks.Stellerator=void 0;var $t=(rt(),nt(st)),MP=pu(),EP=Mi(),xa=$t.__importDefault(_u()),TP=$t.__importDefault(tv()),AP=$t.__importDefault(nv()),CP=$t.__importDefault(gv()),RP=$t.__importDefault(Av()),PP=$t.__importDefault(Cv()),IP=$t.__importDefault(Pv()),DP=$t.__importDefault(Iv()),LP=$t.__importDefault(Nv()),FP=$t.__importDefault(Vv()),Gm=$t.__importDefault(Gv()),UP=$t.__importDefault(Xp()),NP=jp(),OP=$t.__importDefault(qv()),Yv=$t.__importDefault(Wp()),BP=$t.__importDefault(Xv());function kP(i=Zs.CpuAccuracy.cycle){switch(i){case Zs.CpuAccuracy.cycle:return Yv.default.Type.stateMachine;case Zs.CpuAccuracy.instruction:return Yv.default.Type.batchedAccess;default:throw new Error(`invalid CPU Accuracy: ${i}`)}}var Zs=class i{constructor(e=null,t,n={}){this._pauseHandler=()=>{switch(this._emulationService.getState()){case xa.default.State.paused:this.resume();break;case xa.default.State.running:this.pause();break}},this._canvasElt=null,this._config=null,this._emulationService=null,this._serviceInitialized=null,this._videoDriver=null,this._fullscreenVideo=null,this._audioDriver=null,this._keyboardIO=null,this._asyncIO=null,this._touchIO=null,this._paddle=null,this._gamepad=null,this._controlPanel=new OP.default,this._state=i.State.stopped,this._driverManager=new AP.default,this._mutex=new MP.Mutex,this._canvasElt=e,this._config=Object.assign({gamma:1,scalingMode:i.ScalingMode.qis,tvEmulation:i.TvEmulation.svideo,phosphorLevel:.5,scanlineLevel:.2,audio:!0,volume:.5,enableKeyboard:!0,enableTouch:!0,touchLeftHanded:!1,touchJoystickSensitivity:15,keyboardTarget:document,fullscreenViaKeyboard:!0,paddleViaMouse:!0,pauseViaKeyboard:!0,pauseViaTouch:!0,fullscreenViaTouch:!0,enableGamepad:!0,resetViaKeyboard:!0},n),this._emulationService=new TP.default(t),this.frequencyUpdate=this._emulationService.frequencyUpdate;let s=new EP.Event;this._emulationService.stateChanged.addHandler(r=>s.dispatch(this._mapState(r))),this.stateChange=s,this._createDrivers(),this._driverManager.addDriver(this._controlPanel,r=>this._controlPanel.bind(r.getControlPanel())),this._driverManager.bind(this._emulationService),this._serviceInitialized=this._emulationService.init().then(void 0,r=>{throw console.log(r),r})}setGamma(e){return this._config.gamma=e,this._createVideoDriver(),this}getGamma(){return this._config.gamma}setScalingMode(e){return this._config.scalingMode=e,this._createVideoDriver(),this}getScalingMode(){return this._config.scalingMode}setTvEmulation(e){return this._config.tvEmulation=e,this._createVideoDriver(),this}getTvEmulation(){return this._config.tvEmulation}setPhosphorLevel(e){return this._config.phosphorLevel=e,this._createVideoDriver(),this}getPhosphorLevel(){return this._config.phosphorLevel}setScanlineLevel(e){return this._config.scanlineLevel=e,this._createVideoDriver(),this}getScanlineLevel(){return this._config.scanlineLevel}toggleFullscreen(e){return this._fullscreenVideo?(typeof e>"u"?this._fullscreenVideo.toggle():e?this._fullscreenVideo.engage():this._fullscreenVideo.disengage(),this):this}isFullscreen(){return this._fullscreenVideo?this._fullscreenVideo.isEngaged():!1}setVolume(e){return this._audioDriver&&this._audioDriver.setMasterVolume(Math.max(Math.min(e,1),0)),this}audioEnabled(){return!!this._audioDriver}getVolume(){return this._audioDriver?this._audioDriver.getMasterVolume():0}resize(){return this._videoDriver&&this._videoDriver.resize(),this}getState(){return this._state}getControlPanel(){return this._controlPanel}setCanvas(e){return this._canvasElt=e,this._createVideoDriver(),this._createTouchDriver(),this}releaseCanvas(){return this._removeVideoDriver(),this._removeTouchDriver(),this._canvasElt=null,this}start(e,t,n={}){return this._mutex.runExclusive(()=>$t.__awaiter(this,void 0,void 0,function*(){typeof e=="string"&&(e=(0,NP.decode)(e));let s=UP.default.create({tvMode:this._convertTvMode(t),pcmAudio:!0});return typeof n.randomSeed<"u"&&n.randomSeed>0&&(s.randomSeed=n.randomSeed),typeof n.emulatePaddles<"u"&&(s.emulatePaddles=n.emulatePaddles),typeof n.frameStart<"u"&&(s.frameStart=n.frameStart),s.cpuType=kP(n.cpuAccuracy),yield this._serviceInitialized,this._state=this._mapState(yield this._emulationService.start(e,Object.assign(Object.assign({},s),{asyncIO:n.asyncIO}),n.cartridgeType))}))}run(e,t,n={}){return $t.__awaiter(this,void 0,void 0,function*(){if((yield this.start(e,t,n))===i.State.paused)return this.resume()})}pause(){return $t.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>$t.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.pause())}))})}resume(){return $t.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>$t.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.resume())}))})}stop(){return $t.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>$t.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.stop())}))})}reset(){return $t.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>$t.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.reset())}))})}lastError(){return this._emulationService.getLastError()}asyncIOSend(e){return this._asyncIO.send(e),this}_convertTvMode(e){switch(e){case i.TvMode.ntsc:return 0;case i.TvMode.pal:return 1;case i.TvMode.secam:return 2;default:throw new Error(`invalid TV mode '${e}'`)}}_createDrivers(){if(this._createVideoDriver(),this._config.audio)try{this._audioDriver=new RP.default,this._audioDriver.init(),this._audioDriver.setMasterVolume(this._config.volume),this._driverManager.addDriver(this._audioDriver,e=>this._audioDriver.bind(!0,[e.getPCMChannel()])),this._emulationService.stateChanged.addHandler(e=>{switch(e){case xa.default.State.running:this._audioDriver.resume();break;default:this._audioDriver.pause();break}})}catch(e){console.error(`failed to initialize audio: ${e&&e.message}`)}this._createTouchDriver(),this._config.enableKeyboard&&(this._keyboardIO=new PP.default(this._config.keyboardTarget),this._driverManager.addDriver(this._keyboardIO,e=>this._keyboardIO.bind(e.getJoystick(0),e.getJoystick(1),e.getControlPanel())),this._config.fullscreenViaKeyboard&&this._keyboardIO.toggleFullscreen.addHandler(()=>this._fullscreenVideo&&this._fullscreenVideo.toggle()),this._config.pauseViaKeyboard&&this._keyboardIO.togglePause.addHandler(this._pauseHandler),this._config.resetViaKeyboard&&this._keyboardIO.hardReset.addHandler(()=>this.reset())),this._config.enableGamepad&&(this._gamepad=new LP.default,this._gamepad.init(),this._driverManager.addDriver(this._gamepad,e=>this._gamepad.bind([e.getJoystick(0),e.getJoystick(1)],{start:e.getControlPanel().getResetButton(),select:e.getControlPanel().getSelectSwitch()}))),this._config.paddleViaMouse&&(this._paddle=new DP.default,this._driverManager.addDriver(this._paddle,e=>this._paddle.bind(e.getPaddle(0)))),this._asyncIO=new BP.default,this.asyncIOMessage=this._asyncIO.message,this._driverManager.addDriver(this._asyncIO,(e,t)=>t.bind(e.getAsyncIO()))}_removeVideoDriver(){this._videoDriver&&(this._videoDriver.unbind(),this._driverManager.removeDriver(this._videoDriver),this._fullscreenVideo.disengage(),this._fullscreenVideo=null,this._videoDriver=null)}_createVideoDriver(){this._videoDriver&&this._removeVideoDriver(),this._canvasElt&&(this._videoDriver=new CP.default(this._canvasElt,{gamma:this._config.gamma,scalingMode:this._config.scalingMode,tvEmulation:this._config.tvEmulation,phosphorLevel:this._config.phosphorLevel,scanlineLevel:this._config.scanlineLevel}).init(),this._driverManager.addDriver(this._videoDriver,e=>this._videoDriver.bind(e.getVideo())),this._fullscreenVideo=new FP.default(this._videoDriver))}_removeTouchDriver(){this._touchIO&&(this._touchIO.unbind(),this._driverManager.removeDriver(this._touchIO),this._touchIO=null)}_createTouchDriver(){this._touchIO&&this._removeTouchDriver(),this._config.enableTouch&&(this._touchIO=new IP.default(this._canvasElt,this._config.touchJoystickSensitivity,this._config.touchLeftHanded),this._driverManager.addDriver(this._touchIO,e=>this._touchIO.bind(e.getJoystick(0),e.getControlPanel())),this._config.pauseViaTouch&&this._touchIO.togglePause.addHandler(this._pauseHandler),this._config.fullscreenViaTouch&&this._touchIO.toggleFullscreen.addHandler(()=>this._fullscreenVideo&&this._fullscreenVideo.toggle()))}_mapState(e){switch(e){case xa.default.State.stopped:return i.State.stopped;case xa.default.State.running:return i.State.running;case xa.default.State.paused:return i.State.paused;case xa.default.State.error:return i.State.error;default:throw new Error("cannot happen")}}};Ks.Stellerator=Zs;Ks.default=Zs;(function(i){let e;(function(a){a.ntsc="ntsc",a.pal="pal",a.secam="secam"})(e=i.TvMode||(i.TvMode={}));let t;(function(a){a.composite="composite",a.svideo="svideo",a.none="none"})(t=i.TvEmulation||(i.TvEmulation={}));let n;(function(a){a.qis="qis",a.bilinear="bilinear",a.none="none"})(n=i.ScalingMode||(i.ScalingMode={})),i.CartridgeType=Gm.default.CartridgeType,i.describeCartridgeType=Gm.default.describeCartridgeType,i.allCartridgeTypes=Gm.default.getAllTypes;let s;(function(a){a.running="running",a.paused="paused",a.stopped="stopped",a.error="error"})(s=i.State||(i.State={}));let r;(function(a){a.cycle="cycle",a.instruction="instruction"})(r=i.CpuAccuracy||(i.CpuAccuracy={}))})(Zs=Ks.Stellerator||(Ks.Stellerator={}));Ks.default=Zs});var eh="180";var z_=0,af=1,H_=2;var of=1,th=2,ds=3,Us=0,en=1,cn=2,Bs=0,qr=1,lf=2,cf=3,hf=4,V_=5,hr=100,G_=101,W_=102,q_=103,X_=104,Y_=200,j_=201,$_=202,J_=203,Tc=204,Ac=205,Z_=206,K_=207,Q_=208,e0=209,t0=210,i0=211,n0=212,s0=213,r0=214,ih=0,nh=1,sh=2,Xr=3,rh=4,ah=5,oh=6,lh=7,uf=0,a0=1,o0=2,ks=0,l0=1,c0=2,h0=3,ch=4,u0=5,d0=6,f0=7;var df=300,Jr=301,Zr=302,hh=303,uh=304,bl=306,Fa=1e3,cr=1001,Cc=1002,Ln=1003,p0=1004;var Sl=1005;var on=1006,dh=1007;var gr=1008;var Qn=1009,ff=1010,pf=1011,Ka=1012,fh=1013,xr=1014,fs=1015,Qa=1016,ph=1017,mh=1018,eo=1020,mf=35902,_f=35899,gf=1021,xf=1022,Nn=1023,Ua=1026,to=1027,yf=1028,_h=1029,vf=1030,gh=1031;var xh=1033,wl=33776,Ml=33777,El=33778,Tl=33779,yh=35840,vh=35841,bh=35842,Sh=35843,wh=36196,Mh=37492,Eh=37496,Th=37808,Ah=37809,Ch=37810,Rh=37811,Ph=37812,Ih=37813,Dh=37814,Lh=37815,Fh=37816,Uh=37817,Nh=37818,Oh=37819,Bh=37820,kh=37821,zh=36492,Hh=36494,Vh=36495,Gh=36283,Wh=36284,qh=36285,Xh=36286;var Xo=2300,Rc=2301,Ec=2302,Yd=2400,jd=2401,$d=2402;var m0=3200,_0=3201;var bf=0,g0=1,zs="",Di="srgb",Yr="srgb-linear",Yo="linear",kt="srgb";var Wr=7680;var Jd=519,x0=512,y0=513,v0=514,Sf=515,b0=516,S0=517,w0=518,M0=519,Zd=35044;var wf="300 es",Kn=2e3,jo=2001;var Ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yd=Math.PI/180,$o=180/Math.PI;function io(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oi[i&255]+Oi[i>>8&255]+Oi[i>>16&255]+Oi[i>>24&255]+"-"+Oi[e&255]+Oi[e>>8&255]+"-"+Oi[e>>16&15|64]+Oi[e>>24&255]+"-"+Oi[t&63|128]+Oi[t>>8&255]+"-"+Oi[t>>16&255]+Oi[t>>24&255]+Oi[n&255]+Oi[n>>8&255]+Oi[n>>16&255]+Oi[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function Tb(i,e){return(i%e+e)%e}function vd(i,e,t){return(1-t)*i+t*e}function Oo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let _=1-o,p=c*f+l*d+h*g+u*x,C=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),P=Math.atan2(I,p*C);_=Math.sin(_*P)/I,o=Math.sin(o*P)/I}let v=o*C;if(c=c*_+f*v,l=l*_+d*v,h=h*_+g*v,u=u*_+x*v,_===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-o*d,e[t+2]=l*g+h*d+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(p_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(p_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bd.copy(this).projectOnVector(e),this.sub(bd)}reflect(e){return this.sub(bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bd=new N,p_=new Fn,bt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],_=s[3],p=s[6],C=s[1],M=s[4],v=s[7],I=s[2],P=s[5],F=s[8];return r[0]=a*x+o*C+c*I,r[3]=a*_+o*M+c*P,r[6]=a*p+o*v+c*F,r[1]=l*x+h*C+u*I,r[4]=l*_+h*M+u*P,r[7]=l*p+h*v+u*F,r[2]=f*x+d*C+g*I,r[5]=f*_+d*M+g*P,r[8]=f*p+d*v+g*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Sd.makeScale(e,t)),this}rotate(e){return this.premultiply(Sd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sd=new bt;function Mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function E0(){let i=Jo("canvas");return i.style.display="block",i}var m_={};function Na(i){i in m_||(m_[i]=!0,console.warn(i))}function T0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var __=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),g_=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ab(){let i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=La(s.r),s.g=La(s.g),s.b=La(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zs?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Na("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Na("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:e,whitePoint:n,transfer:Yo,toXYZ:__,fromXYZ:g_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:__,fromXYZ:g_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),i}var Ft=Ab();function Fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function La(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ba,Pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ba===void 0&&(ba=Jo("canvas")),ba.width=e.width,ba.height=e.height;let s=ba.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ba}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fs(t[n]/255)*255):t[n]=Fs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cb=0,Oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cb++}),this.uuid=io(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wd(s[a].image)):r.push(wd(s[a]))}else r=wd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rb=0,Md=new N,ln=class i extends Ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=cr,s=cr,r=on,a=gr,o=Nn,c=Qn,l=i.DEFAULT_ANISOTROPY,h=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rb++}),this.uuid=io(),this.name="",this.source=new Oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fa:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case Cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fa:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case Cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=df;ln.DEFAULT_ANISOTROPY=1;var Bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],_=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+_)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(d+1)/2,I=(p+1)/2,P=(h+f)/4,F=(u+x)/4,O=(g+_)/4;return M>v&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=P/n,r=F/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=P/s,r=O/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=F/r,s=O/r),this.set(n,s,r,t),this}let C=Math.sqrt((_-g)*(_-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(C)<.001&&(C=1),this.x=(_-g)/C,this.y=(u-x)/C,this.z=(f-h)/C,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends Ns{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new ln(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Oa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},us=class extends Ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zo=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sc.copy(n.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),rc.subVectors(this.max,Bo),Sa.subVectors(e.a,Bo),wa.subVectors(e.b,Bo),Ma.subVectors(e.c,Bo),ir.subVectors(wa,Sa),nr.subVectors(Ma,wa),zr.subVectors(Sa,Ma);let t=[0,-ir.z,ir.y,0,-nr.z,nr.y,0,-zr.z,zr.y,ir.z,0,-ir.x,nr.z,0,-nr.x,zr.z,0,-zr.x,-ir.y,ir.x,0,-nr.y,nr.x,0,-zr.y,zr.x,0];return!Ed(t,Sa,wa,Ma,rc)||(t=[1,0,0,0,1,0,0,0,1],!Ed(t,Sa,wa,Ma,rc))?!1:(ac.crossVectors(ir,nr),t=[ac.x,ac.y,ac.z],Ed(t,Sa,wa,Ma,rc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rs=[new N,new N,new N,new N,new N,new N,new N,new N],$n=new N,sc=new ur,Sa=new N,wa=new N,Ma=new N,ir=new N,nr=new N,zr=new N,Bo=new N,rc=new N,ac=new N,Hr=new N;function Ed(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hr.fromArray(i,r);let o=s.x*Math.abs(Hr.x)+s.y*Math.abs(Hr.y)+s.z*Math.abs(Hr.z),c=e.dot(Hr),l=t.dot(Hr),h=n.dot(Hr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Pb=new ur,ko=new N,Td=new N,Ba=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);let t=ko.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ko,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(Td)),this.expandByPoint(ko.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ps=new N,Ad=new N,oc=new N,sr=new N,Cd=new N,lc=new N,Rd=new N,Ko=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ps.copy(this.origin).addScaledVector(this.direction,t),Ps.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ad.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),sr.copy(this.origin).sub(Ad);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oc),o=sr.dot(this.direction),c=-sr.dot(oc),l=sr.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ad).addScaledVector(oc,f),d}intersectSphere(e,t){Ps.subVectors(e.center,this.origin);let n=Ps.dot(this.direction),s=Ps.dot(Ps)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ps)!==null}intersectTriangle(e,t,n,s,r){Cd.subVectors(t,e),lc.subVectors(n,e),Rd.crossVectors(Cd,lc);let a=this.direction.dot(Rd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;sr.subVectors(this.origin,e);let c=o*this.direction.dot(lc.crossVectors(sr,lc));if(c<0)return null;let l=o*this.direction.dot(Cd.cross(sr));if(l<0||c+l>a)return null;let h=-o*sr.dot(Rd);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,g,x,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,g,x,_)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,g,x,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ea.setFromMatrixColumn(e,0).length(),r=1/Ea.setFromMatrixColumn(e,1).length(),a=1/Ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ib,e,Db)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),rr.crossVectors(n,gn),rr.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),rr.crossVectors(n,gn)),rr.normalize(),cc.crossVectors(gn,rr),s[0]=rr.x,s[4]=cc.x,s[8]=gn.x,s[1]=rr.y,s[5]=cc.y,s[9]=gn.y,s[2]=rr.z,s[6]=cc.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],_=n[10],p=n[14],C=n[3],M=n[7],v=n[11],I=n[15],P=s[0],F=s[4],O=s[8],E=s[12],S=s[1],L=s[5],z=s[9],H=s[13],Z=s[2],J=s[6],X=s[10],fe=s[14],Q=s[3],we=s[7],Ce=s[11],Ne=s[15];return r[0]=a*P+o*S+c*Z+l*Q,r[4]=a*F+o*L+c*J+l*we,r[8]=a*O+o*z+c*X+l*Ce,r[12]=a*E+o*H+c*fe+l*Ne,r[1]=h*P+u*S+f*Z+d*Q,r[5]=h*F+u*L+f*J+d*we,r[9]=h*O+u*z+f*X+d*Ce,r[13]=h*E+u*H+f*fe+d*Ne,r[2]=g*P+x*S+_*Z+p*Q,r[6]=g*F+x*L+_*J+p*we,r[10]=g*O+x*z+_*X+p*Ce,r[14]=g*E+x*H+_*fe+p*Ne,r[3]=C*P+M*S+v*Z+I*Q,r[7]=C*F+M*L+v*J+I*we,r[11]=C*O+M*z+v*X+I*Ce,r[15]=C*E+M*H+v*fe+I*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],_=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+x*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+_*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],_=e[14],p=e[15],C=u*_*l-x*f*l+x*c*d-o*_*d-u*c*p+o*f*p,M=g*f*l-h*_*l-g*c*d+a*_*d+h*c*p-a*f*p,v=h*x*l-g*u*l+g*o*d-a*x*d-h*o*p+a*u*p,I=g*u*c-h*x*c-g*o*f+a*x*f+h*o*_-a*u*_,P=t*C+n*M+s*v+r*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return e[0]=C*F,e[1]=(x*f*r-u*_*r-x*s*d+n*_*d+u*s*p-n*f*p)*F,e[2]=(o*_*r-x*c*r+x*s*l-n*_*l-o*s*p+n*c*p)*F,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*F,e[4]=M*F,e[5]=(h*_*r-g*f*r+g*s*d-t*_*d-h*s*p+t*f*p)*F,e[6]=(g*c*r-a*_*r-g*s*l+t*_*l+a*s*p-t*c*p)*F,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*d+t*c*d)*F,e[8]=v*F,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*F,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*p+t*o*p)*F,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*F,e[12]=I*F,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*_+t*u*_)*F,e[14]=(g*o*s-a*x*s-g*n*c+t*x*c+a*n*_-t*o*_)*F,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,x=a*h,_=a*u,p=o*u,C=c*l,M=c*h,v=c*u,I=n.x,P=n.y,F=n.z;return s[0]=(1-(x+p))*I,s[1]=(d+v)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(d-v)*P,s[5]=(1-(f+p))*P,s[6]=(_+C)*P,s[7]=0,s[8]=(g+M)*F,s[9]=(_-C)*F,s[10]=(1-(f+x))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ea.set(s[0],s[1],s[2]).length(),a=Ea.set(s[4],s[5],s[6]).length(),o=Ea.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let l=1/r,h=1/a,u=1/o;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Kn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Kn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===jo)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Kn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Kn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===jo)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ea=new N,Jn=new Jt,Ib=new N(0,0,0),Db=new N(1,1,1),rr=new N,cc=new N,gn=new N,x_=new Jt,y_=new Fn,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return x_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(x_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return y_.setFromEuler(this),this.setFromQuaternion(y_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lb=0,v_=new N,Ta=new Fn,Is=new Jt,hc=new N,zo=new N,Fb=new N,Ub=new Fn,b_=new N(1,0,0),S_=new N(0,1,0),w_=new N(0,0,1),M_={type:"added"},Nb={type:"removed"},Aa={type:"childadded",child:null},Pd={type:"childremoved",child:null},ki=class i extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new vn,n=new Fn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new bt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.premultiply(Ta),this}rotateX(e){return this.rotateOnAxis(b_,e)}rotateY(e){return this.rotateOnAxis(S_,e)}rotateZ(e){return this.rotateOnAxis(w_,e)}translateOnAxis(e,t){return v_.copy(e).applyQuaternion(this.quaternion),this.position.add(v_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(b_,e)}translateY(e){return this.translateOnAxis(S_,e)}translateZ(e){return this.translateOnAxis(w_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hc.copy(e):hc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(zo,hc,this.up):Is.lookAt(hc,zo,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),Ta.setFromRotationMatrix(Is),this.quaternion.premultiply(Ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(M_),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nb),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Is.multiply(e.parent.matrixWorld)),e.applyMatrix4(Is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(M_),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,Fb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,Ub,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ki.DEFAULT_UP=new N(0,1,0);ki.DEFAULT_MATRIX_AUTO_UPDATE=!0;ki.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new N,Ds=new N,Id=new N,Ls=new N,Ca=new N,Ra=new N,E_=new N,Dd=new N,Ld=new N,Fd=new N,Ud=new Bt,Nd=new Bt,Od=new Bt,lr=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Ds.subVectors(n,t),Id.subVectors(e,t);let a=Zn.dot(Zn),o=Zn.dot(Ds),c=Zn.dot(Id),l=Ds.dot(Ds),h=Ds.dot(Id),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ls)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ls.x),c.addScaledVector(a,Ls.y),c.addScaledVector(o,Ls.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ud.setScalar(0),Nd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(e,t),Nd.fromBufferAttribute(e,n),Od.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ud,r.x),a.addScaledVector(Nd,r.y),a.addScaledVector(Od,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Ds.subVectors(e,t),Zn.cross(Ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ds.subVectors(this.a,this.b),Zn.cross(Ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ca.subVectors(s,n),Ra.subVectors(r,n),Dd.subVectors(e,n);let c=Ca.dot(Dd),l=Ra.dot(Dd);if(c<=0&&l<=0)return t.copy(n);Ld.subVectors(e,s);let h=Ca.dot(Ld),u=Ra.dot(Ld);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ca,a);Fd.subVectors(e,r);let d=Ca.dot(Fd),g=Ra.dot(Fd);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ra,o);let _=h*g-d*u;if(_<=0&&u-h>=0&&d-g>=0)return E_.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(E_,o);let p=1/(_+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Ca,a).addScaledVector(Ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},uc={h:0,s:0,l:0};function Bd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ft.workingColorSpace){if(e=Tb(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bd(a,r,e+1/3),this.g=Bd(a,r,e),this.b=Bd(a,r,e-1/3)}return Ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Di){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Di){let n=A0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Di){return Ft.workingToColorSpace(Bi.copy(this),e),Math.round(Rt(Bi.r*255,0,255))*65536+Math.round(Rt(Bi.g*255,0,255))*256+Math.round(Rt(Bi.b*255,0,255))}getHexString(e=Di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Bi.copy(this),t);let n=Bi.r,s=Bi.g,r=Bi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Bi.copy(this),t),e.r=Bi.r,e.g=Bi.g,e.b=Bi.b,e}getStyle(e=Di){Ft.workingToColorSpace(Bi.copy(this),e);let t=Bi.r,n=Bi.g,s=Bi.b;return e!==Di?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+t,ar.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ar),e.getHSL(uc);let n=vd(ar.h,uc.h,t),s=vd(ar.s,uc.s,t),r=vd(ar.l,uc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bi=new Et;Et.NAMES=A0;var Ob=0,dr=class extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ob++}),this.uuid=io(),this.name="",this.type="Material",this.blending=qr,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(n.blending=this.blending),this.side!==Us&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ac&&(n.blendDst=this.blendDst),this.blendEquation!==hr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ki=class extends dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pi=new N,dc=new Le,Bb=0,yn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=fs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dc.fromBufferAttribute(this,t),dc.applyMatrix3(e),this.setXY(t,dc.x,dc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix3(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix4(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyNormalMatrix(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.transformDirection(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Oo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oo(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oo(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oo(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zd&&(e.usage=this.usage),e}};var Qo=class extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var el=class extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Nt=class extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},kb=0,Dn=new Jt,kd=new ki,Pa=new N,xn=new ur,Ho=new ur,bi=new N,Qi=class i extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?el:Qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return kd.lookAt(e),kd.updateMatrix(),this.applyMatrix4(kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pa).negate(),this.translate(Pa.x,Pa.y,Pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(bi.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(bi),bi.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(bi)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ba);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ho.setFromBufferAttribute(o),this.morphTargetsRelative?(bi.addVectors(xn.min,Ho.min),xn.expandByPoint(bi),bi.addVectors(xn.max,Ho.max),xn.expandByPoint(bi)):(xn.expandByPoint(Ho.min),xn.expandByPoint(Ho.max))}xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)bi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)bi.fromBufferAttribute(o,l),c&&(Pa.fromBufferAttribute(e,l),bi.add(Pa)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let O=0;O<n.count;O++)o[O]=new N,c[O]=new N;let l=new N,h=new N,u=new N,f=new Le,d=new Le,g=new Le,x=new N,_=new N;function p(O,E,S){l.fromBufferAttribute(n,O),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,O),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),_.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[O].add(x),o[E].add(x),o[S].add(x),c[O].add(_),c[E].add(_),c[S].add(_))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let O=0,E=C.length;O<E;++O){let S=C[O],L=S.start,z=S.count;for(let H=L,Z=L+z;H<Z;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new N,v=new N,I=new N,P=new N;function F(O){I.fromBufferAttribute(s,O),P.copy(I);let E=o[O];M.copy(E),M.sub(I.multiplyScalar(I.dot(E))).normalize(),v.crossVectors(P,E);let L=v.dot(c[O])<0?-1:1;a.setXYZW(O,M.x,M.y,M.z,L)}for(let O=0,E=C.length;O<E;++O){let S=C[O],L=S.start,z=S.count;for(let H=L,Z=L+z;H<Z;H+=3)F(e.getX(H+0)),F(e.getX(H+1)),F(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,_),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bi.fromBufferAttribute(e,t),bi.normalize(),e.setXYZ(t,bi.x,bi.y,bi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,_=c.length;x<_;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new yn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},T_=new Jt,Vr=new Ko,fc=new Ba,A_=new N,pc=new N,mc=new N,_c=new N,zd=new N,gc=new N,C_=new N,xc=new N,Li=class extends ki{constructor(e=new Qi,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){gc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(zd.fromBufferAttribute(u,e),a?gc.addScaledVector(zd,h):gc.addScaledVector(zd.sub(t),h))}t.add(gc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(r),Vr.copy(e.ray).recast(e.near),!(fc.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(fc,A_)===null||Vr.origin.distanceToSquared(A_)>(e.far-e.near)**2))&&(T_.copy(r).invert(),Vr.copy(e.ray).applyMatrix4(T_),!(n.boundingBox!==null&&Vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let _=f[g],p=a[_.materialIndex],C=Math.max(_.start,d.start),M=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let v=C,I=M;v<I;v+=3){let P=o.getX(v),F=o.getX(v+1),O=o.getX(v+2);s=yc(this,p,e,n,l,h,u,P,F,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let _=g,p=x;_<p;_+=3){let C=o.getX(_),M=o.getX(_+1),v=o.getX(_+2);s=yc(this,a,e,n,l,h,u,C,M,v),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let _=f[g],p=a[_.materialIndex],C=Math.max(_.start,d.start),M=Math.min(c.count,Math.min(_.start+_.count,d.start+d.count));for(let v=C,I=M;v<I;v+=3){let P=v,F=v+1,O=v+2;s=yc(this,p,e,n,l,h,u,P,F,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let _=g,p=x;_<p;_+=3){let C=_,M=_+1,v=_+2;s=yc(this,a,e,n,l,h,u,C,M,v),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function zb(i,e,t,n,s,r,a,o){let c;if(e.side===en?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Us,o),c===null)return null;xc.copy(o),xc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xc);return l<t.near||l>t.far?null:{distance:l,point:xc.clone(),object:i}}function yc(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,pc),i.getVertexPosition(c,mc),i.getVertexPosition(l,_c);let h=zb(i,e,t,n,pc,mc,_c,C_);if(h){let u=new N;lr.getBarycoord(C_,pc,mc,_c,u),s&&(h.uv=lr.getInterpolatedAttribute(s,o,c,l,u,new Le)),r&&(h.uv1=lr.getInterpolatedAttribute(r,o,c,l,u,new Le)),a&&(h.normal=lr.getInterpolatedAttribute(a,o,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new N,materialIndex:0};lr.getNormal(pc,mc,_c,f.normal),h.face=f,h.barycoord=u}return h}var Un=class i extends Qi{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function g(x,_,p,C,M,v,I,P,F,O,E){let S=v/F,L=I/O,z=v/2,H=I/2,Z=P/2,J=F+1,X=O+1,fe=0,Q=0,we=new N;for(let Ce=0;Ce<X;Ce++){let Ne=Ce*L-H;for(let at=0;at<J;at++){let gt=at*S-z;we[x]=gt*C,we[_]=Ne*M,we[p]=Z,l.push(we.x,we.y,we.z),we[x]=0,we[_]=0,we[p]=P>0?1:-1,h.push(we.x,we.y,we.z),u.push(at/F),u.push(1-Ce/O),fe+=1}}for(let Ce=0;Ce<O;Ce++)for(let Ne=0;Ne<F;Ne++){let at=f+Ne+J*Ce,gt=f+Ne+J*(Ce+1),Be=f+(Ne+1)+J*(Ce+1),Ve=f+(Ne+1)+J*Ce;c.push(at,gt,Ve),c.push(gt,Be,Ve),Q+=6}o.addGroup(d,Q,E),d+=Q,f+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Kr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function zi(i){let e={};for(let t=0;t<i.length;t++){let n=Kr(i[t]);for(let s in n)e[s]=n[s]}return e}function Hb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var C0={clone:Kr,merge:zi},Vb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vb,this.fragmentShader=Gb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=Hb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},tl=class extends ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},or=new N,R_=new Le,P_=new Le,Si=class extends tl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(yd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,R_,P_),t.subVectors(P_,R_)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ia=-90,Da=1,Lc=class extends ki{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Si(Ia,Da,e,t);s.layers=this.layers,this.add(s);let r=new Si(Ia,Da,e,t);r.layers=this.layers,this.add(r);let a=new Si(Ia,Da,e,t);a.layers=this.layers,this.add(a);let o=new Si(Ia,Da,e,t);o.layers=this.layers,this.add(o);let c=new Si(Ia,Da,e,t);c.layers=this.layers,this.add(c);let l=new Si(Ia,Da,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},il=class extends ln{constructor(e=[],t=Jr,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fc=class extends us{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new il(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Bs});r.uniforms.tEquirect.value=t;let a=new Li(s,r),o=t.minFilter;return t.minFilter===gr&&(t.minFilter=on),new Lc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ht=class extends ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wb={type:"move"},za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let _=t.getJointPose(x,n),p=this._getHandJoint(l,x);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var nl=class extends ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Hd=new N,qb=new N,Xb=new bt,cs=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hd.subVectors(n,t).cross(qb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xb.getNormalMatrix(e),s=this.coplanarPoint(Hd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gr=new Ba,Yb=new Le(.5,.5),vc=new N,Ha=class{constructor(e=new cs,t=new cs,n=new cs,s=new cs,r=new cs,a=new cs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],_=r[10],p=r[11],C=r[12],M=r[13],v=r[14],I=r[15];if(s[0].setComponents(l-a,d-h,p-g,I-C).normalize(),s[1].setComponents(l+a,d+h,p+g,I+C).normalize(),s[2].setComponents(l+o,d+u,p+x,I+M).normalize(),s[3].setComponents(l-o,d-u,p-x,I-M).normalize(),n)s[4].setComponents(c,f,_,v).normalize(),s[5].setComponents(l-c,d-f,p-_,I-v).normalize();else if(s[4].setComponents(l-c,d-f,p-_,I-v).normalize(),t===Kn)s[5].setComponents(l+c,d+f,p+_,I+v).normalize();else if(t===jo)s[5].setComponents(c,f,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=Yb.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vc.x=s.normal.x>0?e.max.x:e.min.x,vc.y=s.normal.y>0?e.max.y:e.min.y,vc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sl=class extends ln{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rl=class extends ln{constructor(e,t,n=xr,s,r,a,o=Ln,c=Ln,l,h=Ua,u=1){if(h!==Ua&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},al=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Va=class i extends Qi{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new N,h=new Le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(o,3)),this.setAttribute("uv",new Nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ga=class i extends Qi{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],_=n/2,p=0;C(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(d,2));function C(){let v=new N,I=new N,P=0,F=(t-e)/n;for(let O=0;O<=r;O++){let E=[],S=O/r,L=S*(t-e)+e;for(let z=0;z<=s;z++){let H=z/s,Z=H*c+o,J=Math.sin(Z),X=Math.cos(Z);I.x=L*J,I.y=-S*n+_,I.z=L*X,u.push(I.x,I.y,I.z),v.set(J,F,X).normalize(),f.push(v.x,v.y,v.z),d.push(H,1-S),E.push(g++)}x.push(E)}for(let O=0;O<s;O++)for(let E=0;E<r;E++){let S=x[E][O],L=x[E+1][O],z=x[E+1][O+1],H=x[E][O+1];(e>0||E!==0)&&(h.push(S,L,H),P+=3),(t>0||E!==r-1)&&(h.push(L,z,H),P+=3)}l.addGroup(p,P,0),p+=P}function M(v){let I=g,P=new Le,F=new N,O=0,E=v===!0?e:t,S=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,_*S,0),f.push(0,S,0),d.push(.5,.5),g++;let L=g;for(let z=0;z<=s;z++){let Z=z/s*c+o,J=Math.cos(Z),X=Math.sin(Z);F.x=E*X,F.y=_*S,F.z=E*J,u.push(F.x,F.y,F.z),f.push(0,S,0),P.x=J*.5+.5,P.y=X*.5*S+.5,d.push(P.x,P.y),g++}for(let z=0;z<s;z++){let H=I+z,Z=L+z;v===!0?h.push(Z,Z+1,H):h.push(Z+1,Z,H),O+=3}l.addGroup(p,O,v===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Le:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new Jt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wa=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uc=class extends Wa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var bc=new N,Vd=new Tf,Gd=new Tf,Wd=new Tf,qa=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(bc.subVectors(s[0],s[1]).add(s[0]),l=bc);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(bc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),_<1e-4&&(_=x),Vd.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,_),Gd.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,_),Wd.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,_)}else this.curveType==="catmullrom"&&(Vd.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Gd.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Wd.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Vd.calc(c),Gd.calc(c),Wd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function I_(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function jb(i,e){let t=1-i;return t*t*e}function $b(i,e){return 2*(1-i)*i*e}function Jb(i,e){return i*i*e}function Wo(i,e,t,n){return jb(i,e)+$b(i,t)+Jb(i,n)}function Zb(i,e){let t=1-i;return t*t*t*e}function Kb(i,e){let t=1-i;return 3*t*t*i*e}function Qb(i,e){return 3*(1-i)*i*i*e}function e1(i,e){return i*i*i*e}function qo(i,e,t,n,s){return Zb(i,e)+Kb(i,t)+Qb(i,n)+e1(i,s)}var ol=class extends Sn{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qo(e,s.x,r.x,a.x,o.x),qo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nc=class extends Sn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qo(e,s.x,r.x,a.x,o.x),qo(e,s.y,r.y,a.y,o.y),qo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Sn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oc=class extends Sn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Sn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wo(e,s.x,r.x,a.x),Wo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Sn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wo(e,s.x,r.x,a.x),Wo(e,s.y,r.y,a.y),Wo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(I_(o,c.x,l.x,h.x,u.x),I_(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Bc=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:qa,CubicBezierCurve:ol,CubicBezierCurve3:Nc,EllipseCurve:Wa,LineCurve:ll,LineCurve3:Oc,QuadraticBezierCurve:cl,QuadraticBezierCurve3:hl,SplineCurve:ul}),kc=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bc[s.type]().fromJSON(s))}return this}},dl=class extends kc{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ll(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new cl(this.currentPoint.clone(),new Le(e,t),new Le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ol(this.currentPoint.clone(),new Le(e,t),new Le(n,s),new Le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ul(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Wa(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Os=class extends dl{constructor(e){super(e),this.uuid=io(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new dl().fromJSON(s))}return this}};function t1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=R0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=a1(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return fl(r,a,t,o,c,l,0),a}function R0(i,e,t,n,s){let r;if(s===g1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=D_(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=D_(a/n|0,i[a],i[a+1],r);return r&&Xa(r,r.next)&&(ml(r),r=r.next),r}function jr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xa(t,t.next)||ti(t.prev,t,t.next)===0)){if(ml(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&u1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?n1(i,n,s,r):i1(i)){e.push(c.i,i.i,l.i),ml(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=s1(jr(i),e),fl(i,e,t,n,s,r,2)):a===2&&r1(i,e,t,n,s,r):fl(jr(i),e,t,n,s,r,1);break}}}function i1(i){let e=i.prev,t=i,n=i.next;if(ti(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Go(s,o,r,c,a,l,g.x,g.y)&&ti(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function n1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(ti(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(h,u,f),x=Math.max(o,c,l),_=Math.max(h,u,f),p=Kd(d,g,e,t,n),C=Kd(x,_,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=C;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=_&&M!==s&&M!==a&&Go(o,h,c,u,l,f,M.x,M.y)&&ti(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=_&&v!==s&&v!==a&&Go(o,h,c,u,l,f,v.x,v.y)&&ti(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=_&&M!==s&&M!==a&&Go(o,h,c,u,l,f,M.x,M.y)&&ti(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=C;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=_&&v!==s&&v!==a&&Go(o,h,c,u,l,f,v.x,v.y)&&ti(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function s1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xa(n,s)&&I0(n,t,t.next,s)&&pl(n,s)&&pl(s,n)&&(e.push(n.i,t.i,s.i),ml(t),ml(t.next),t=i=s),t=t.next}while(t!==i);return jr(t)}function r1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&p1(a,o)){let c=D0(a,o);a=jr(a,a.next),c=jr(c,c.next),fl(a,e,t,n,s,r,0),fl(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function a1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=R0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(f1(l))}s.sort(o1);for(let r=0;r<s.length;r++)t=l1(s[r],t);return t}function o1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function l1(i,e){let t=c1(i,e);if(!t)return e;let n=D0(t,i);return jr(n,n.next),jr(t,t.next)}function c1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Xa(i,t))return t;do{if(Xa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&P0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);pl(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&h1(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function h1(i,e){return ti(i.prev,i,e.prev)<0&&ti(e.next,i,i.next)<0}function u1(i,e,t,n){let s=i;do s.z===0&&(s.z=Kd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,d1(s)}function d1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Kd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function f1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function P0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Go(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&P0(i,e,t,n,s,r,a,o)}function p1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!m1(i,e)&&(pl(i,e)&&pl(e,i)&&_1(i,e)&&(ti(i.prev,i,e.prev)||ti(i,e.prev,e))||Xa(i,e)&&ti(i.prev,i,i.next)>0&&ti(e.prev,e,e.next)>0)}function ti(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xa(i,e){return i.x===e.x&&i.y===e.y}function I0(i,e,t,n){let s=wc(ti(i,e,t)),r=wc(ti(i,e,n)),a=wc(ti(t,n,i)),o=wc(ti(t,n,e));return!!(s!==r&&a!==o||s===0&&Sc(i,t,e)||r===0&&Sc(i,n,e)||a===0&&Sc(t,i,n)||o===0&&Sc(t,e,n))}function Sc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wc(i){return i>0?1:i<0?-1:0}function m1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&I0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pl(i,e){return ti(i.prev,i,i.next)<0?ti(i,e,i.next)>=0&&ti(i,i.prev,e)>=0:ti(i,e,i.prev)<0||ti(i,i.next,e)<0}function _1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function D0(i,e){let t=Qd(i.i,i.x,i.y),n=Qd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function D_(i,e,t,n){let s=Qd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ml(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ef=class{static triangulate(e,t,n=2){return t1(e,t,n)}},hs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];L_(e),F_(n,e);let a=e.length;t.forEach(L_);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,F_(n,t[c]);let o=ef.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function L_(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function F_(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ya=class i extends Qi{constructor(e=new Os([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:x1,M,v=!1,I,P,F,O;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,I=p.computeFrenetFrames(h,!1),P=new N,F=new N,O=new N),f||(_=0,d=0,g=0,x=0);let E=o.extractPoints(l),S=E.shape,L=E.holes;if(!hs.isClockWise(S)){S=S.reverse();for(let K=0,re=L.length;K<re;K++){let ee=L[K];hs.isClockWise(ee)&&(L[K]=ee.reverse())}}function H(K){let ee=10000000000000001e-36,ae=K[0];for(let Te=1;Te<=K.length;Te++){let pe=Te%K.length,Me=K[pe],ft=Me.x-ae.x,je=Me.y-ae.y,T=ft*ft+je*je,y=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(ae.x),Math.abs(ae.y)),V=ee*y*y;if(T<=V){K.splice(pe,1),Te--;continue}ae=Me}}H(S),L.forEach(H);let Z=L.length,J=S;for(let K=0;K<Z;K++){let re=L[K];S=S.concat(re)}function X(K,re,ee){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(re,ee)}let fe=S.length;function Q(K,re,ee){let ae,Te,pe,Me=K.x-re.x,ft=K.y-re.y,je=ee.x-K.x,T=ee.y-K.y,y=Me*Me+ft*ft,V=Me*T-ft*je;if(Math.abs(V)>Number.EPSILON){let j=Math.sqrt(y),ue=Math.sqrt(je*je+T*T),te=re.x-ft/j,de=re.y+Me/j,ge=ee.x-T/ue,me=ee.y+je/ue,qe=((ge-te)*T-(me-de)*je)/(Me*T-ft*je);ae=te+Me*qe-K.x,Te=de+ft*qe-K.y;let _e=ae*ae+Te*Te;if(_e<=2)return new Le(ae,Te);pe=Math.sqrt(_e/2)}else{let j=!1;Me>Number.EPSILON?je>Number.EPSILON&&(j=!0):Me<-Number.EPSILON?je<-Number.EPSILON&&(j=!0):Math.sign(ft)===Math.sign(T)&&(j=!0),j?(ae=-ft,Te=Me,pe=Math.sqrt(y)):(ae=Me,Te=ft,pe=Math.sqrt(y/2))}return new Le(ae/pe,Te/pe)}let we=[];for(let K=0,re=J.length,ee=re-1,ae=K+1;K<re;K++,ee++,ae++)ee===re&&(ee=0),ae===re&&(ae=0),we[K]=Q(J[K],J[ee],J[ae]);let Ce=[],Ne,at=we.concat();for(let K=0,re=Z;K<re;K++){let ee=L[K];Ne=[];for(let ae=0,Te=ee.length,pe=Te-1,Me=ae+1;ae<Te;ae++,pe++,Me++)pe===Te&&(pe=0),Me===Te&&(Me=0),Ne[ae]=Q(ee[ae],ee[pe],ee[Me]);Ce.push(Ne),at=at.concat(Ne)}let gt;if(_===0)gt=hs.triangulateShape(J,L);else{let K=[],re=[];for(let ee=0;ee<_;ee++){let ae=ee/_,Te=d*Math.cos(ae*Math.PI/2),pe=g*Math.sin(ae*Math.PI/2)+x;for(let Me=0,ft=J.length;Me<ft;Me++){let je=X(J[Me],we[Me],pe);Pe(je.x,je.y,-Te),ae===0&&K.push(je)}for(let Me=0,ft=Z;Me<ft;Me++){let je=L[Me];Ne=Ce[Me];let T=[];for(let y=0,V=je.length;y<V;y++){let j=X(je[y],Ne[y],pe);Pe(j.x,j.y,-Te),ae===0&&T.push(j)}ae===0&&re.push(T)}}gt=hs.triangulateShape(K,re)}let Be=gt.length,Ve=g+x;for(let K=0;K<fe;K++){let re=f?X(S[K],at[K],Ve):S[K];v?(F.copy(I.normals[0]).multiplyScalar(re.x),P.copy(I.binormals[0]).multiplyScalar(re.y),O.copy(M[0]).add(F).add(P),Pe(O.x,O.y,O.z)):Pe(re.x,re.y,0)}for(let K=1;K<=h;K++)for(let re=0;re<fe;re++){let ee=f?X(S[re],at[re],Ve):S[re];v?(F.copy(I.normals[K]).multiplyScalar(ee.x),P.copy(I.binormals[K]).multiplyScalar(ee.y),O.copy(M[K]).add(F).add(P),Pe(O.x,O.y,O.z)):Pe(ee.x,ee.y,u/h*K)}for(let K=_-1;K>=0;K--){let re=K/_,ee=d*Math.cos(re*Math.PI/2),ae=g*Math.sin(re*Math.PI/2)+x;for(let Te=0,pe=J.length;Te<pe;Te++){let Me=X(J[Te],we[Te],ae);Pe(Me.x,Me.y,u+ee)}for(let Te=0,pe=L.length;Te<pe;Te++){let Me=L[Te];Ne=Ce[Te];for(let ft=0,je=Me.length;ft<je;ft++){let T=X(Me[ft],Ne[ft],ae);v?Pe(T.x,T.y+M[h-1].y,M[h-1].x+ee):Pe(T.x,T.y,u+ee)}}}q(),oe();function q(){let K=s.length/3;if(f){let re=0,ee=fe*re;for(let ae=0;ae<Be;ae++){let Te=gt[ae];ke(Te[2]+ee,Te[1]+ee,Te[0]+ee)}re=h+_*2,ee=fe*re;for(let ae=0;ae<Be;ae++){let Te=gt[ae];ke(Te[0]+ee,Te[1]+ee,Te[2]+ee)}}else{for(let re=0;re<Be;re++){let ee=gt[re];ke(ee[2],ee[1],ee[0])}for(let re=0;re<Be;re++){let ee=gt[re];ke(ee[0]+fe*h,ee[1]+fe*h,ee[2]+fe*h)}}n.addGroup(K,s.length/3-K,0)}function oe(){let K=s.length/3,re=0;Ie(J,re),re+=J.length;for(let ee=0,ae=L.length;ee<ae;ee++){let Te=L[ee];Ie(Te,re),re+=Te.length}n.addGroup(K,s.length/3-K,1)}function Ie(K,re){let ee=K.length;for(;--ee>=0;){let ae=ee,Te=ee-1;Te<0&&(Te=K.length-1);for(let pe=0,Me=h+_*2;pe<Me;pe++){let ft=fe*pe,je=fe*(pe+1),T=re+ae+ft,y=re+Te+ft,V=re+Te+je,j=re+ae+je;_t(T,y,V,j)}}}function Pe(K,re,ee){c.push(K),c.push(re),c.push(ee)}function ke(K,re,ee){ut(K),ut(re),ut(ee);let ae=s.length/3,Te=C.generateTopUV(n,s,ae-3,ae-2,ae-1);R(Te[0]),R(Te[1]),R(Te[2])}function _t(K,re,ee,ae){ut(K),ut(re),ut(ae),ut(re),ut(ee),ut(ae);let Te=s.length/3,pe=C.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);R(pe[0]),R(pe[1]),R(pe[3]),R(pe[1]),R(pe[2]),R(pe[3])}function ut(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function R(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return y1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bc[s.type]().fromJSON(s)),new i(n,e.options)}},x1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Le(r,a),new Le(o,c),new Le(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],_=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Le(a,1-c),new Le(l,1-u),new Le(f,1-g),new Le(x,1-p)]:[new Le(o,1-c),new Le(h,1-u),new Le(d,1-g),new Le(_,1-p)]}};function y1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wi=class i extends Qi{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],g=[],x=[],_=[];for(let p=0;p<h;p++){let C=p*f-a;for(let M=0;M<l;M++){let v=M*u-r;g.push(v,-C,0),x.push(0,0,1),_.push(M/o),_.push(1-p/c)}}for(let p=0;p<c;p++)for(let C=0;C<o;C++){let M=C+l*p,v=C+l*(p+1),I=C+1+l*(p+1),P=C+1+l*p;d.push(M,v,P),d.push(v,I,P)}this.setIndex(d),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _l=class i extends Qi{constructor(e=new Os([new Le(0,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(r,3)),this.setAttribute("uv",new Nt(a,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;hs.isClockWise(d)===!1&&(d=d.reverse());for(let _=0,p=g.length;_<p;_++){let C=g[_];hs.isClockWise(C)===!0&&(g[_]=C.reverse())}let x=hs.triangulateShape(d,g);for(let _=0,p=g.length;_<p;_++){let C=g[_];d=d.concat(C)}for(let _=0,p=d.length;_<p;_++){let C=d[_];s.push(C.x,C.y,0),r.push(0,0,1),a.push(C.x,C.y)}for(let _=0,p=x.length;_<p;_++){let C=x[_],M=C[0]+u,v=C[1]+u,I=C[2]+u;n.push(M,v,I),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return v1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function v1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var fr=class i extends Qi{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new N,f=new N,d=[],g=[],x=[],_=[];for(let p=0;p<=n;p++){let C=[],M=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let I=0;I<=t;I++){let P=I/t;u.x=-e*Math.cos(s+P*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+P*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),_.push(P+v,1-M),C.push(l++)}h.push(C)}for(let p=0;p<n;p++)for(let C=0;C<t;C++){let M=h[p][C+1],v=h[p][C],I=h[p+1][C],P=h[p+1][C+1];(p!==0||a>0)&&d.push(M,v,P),(p!==n-1||c<Math.PI)&&d.push(v,I,P)}this.setIndex(d),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ja=class i extends Qi{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,_=d/n*Math.PI*2;u.x=(e+t*Math.cos(_))*Math.cos(x),u.y=(e+t*Math.cos(_))*Math.sin(x),u.z=t*Math.sin(_),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,_=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,C=(s+1)*d+g;a.push(x,_,C),a.push(_,p,C)}this.setIndex(a),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var gl=class i extends Qi{constructor(e=new hl(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new Le,h=new N,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(d,2));function x(){for(let M=0;M<t;M++)_(M);_(r===!1?t:0),C(),p()}function _(M){h=e.getPointAt(M/t,h);let v=a.normals[M],I=a.binormals[M];for(let P=0;P<=s;P++){let F=P/s*Math.PI*2,O=Math.sin(F),E=-Math.cos(F);c.x=E*v.x+O*I.x,c.y=E*v.y+O*I.y,c.z=E*v.z+O*I.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let I=(s+1)*(M-1)+(v-1),P=(s+1)*M+(v-1),F=(s+1)*M+v,O=(s+1)*(M-1)+v;g.push(I,P,O),g.push(P,F,O)}}function C(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)l.x=M/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Bc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var $a=class extends dr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bf,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var zc=class extends dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hc=class extends dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function b1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $r=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break i}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends $r{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jd:r=e,o=2*t-n;break;case $d:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jd:a=e,c=2*n-t;break;case $d:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,_=x*g,p=-f*_+2*f*x-f*g,C=(1+f)*_+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*_+(1.5+d)*x+.5*g,v=d*_-d*x;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+C*a[l+I]+M*a[c+I]+v*a[u+I];return r}},Gc=class extends $r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Wc=class extends $r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mc(t,this.TimeBufferType),this.values=Mc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mc(e.times,Array),values:Mc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xo:t=this.InterpolantFactoryMethodDiscrete;break;case Rc:t=this.InterpolantFactoryMethodLinear;break;case Ec:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&b1(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Rc;var pr=class extends wn{constructor(e,t,n){super(e,t,n)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Xo;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};qc.prototype.ValueTypeName="color";var Xc=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Xc.prototype.ValueTypeName="number";var Yc=class extends $r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Fn.slerpFlat(r,0,a,l-o,a,l,c);return r}},xl=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}};xl.prototype.ValueTypeName="quaternion";xl.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends wn{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Xo;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};jc.prototype.ValueTypeName="vector";var $c=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},L0=new $c,Jc=class{constructor(e){this.manager=e!==void 0?e:L0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ja=class extends ki{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yl=class extends Ja{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ki.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qd=new Jt,U_=new N,N_=new N,Zc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;U_.setFromMatrixPosition(e.matrixWorld),t.position.copy(U_),N_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(N_),t.updateMatrixWorld(),qd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tf=class extends Zc{constructor(){super(new Si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$o*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Za=class extends Ja{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ki.DEFAULT_UP),this.updateMatrix(),this.target=new ki,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},O_=new Jt,Vo=new N,Xd=new N,nf=class extends Zc{constructor(){super(new Si(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new Bt(2,1,1,1),new Bt(0,1,1,1),new Bt(3,1,1,1),new Bt(1,1,1,1),new Bt(3,0,1,1),new Bt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vo),Xd.copy(n.position),Xd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xd),n.updateMatrixWorld(),s.makeTranslation(-Vo.x,-Vo.y,-Vo.z),O_.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(O_,n.coordinateSystem,n.reversedDepth)}},_r=class extends Ja{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Kc=class extends tl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qc=class extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Af="\\[\\]\\.:\\/",S1=new RegExp("["+Af+"]","g"),Cf="[^"+Af+"]",w1="[^"+Af.replace("\\.","")+"]",M1=/((?:WC+[\/:])*)/.source.replace("WC",Cf),E1=/(WCOD+)?/.source.replace("WCOD",w1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cf),A1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cf),C1=new RegExp("^"+M1+E1+T1+A1+"$"),R1=["material","materials","bones","map"],sf=class{constructor(e,t,n){let s=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(S1,"")}static parseTrackName(e){let t=C1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=sf;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nI=new Float32Array(1);var B_=new Jt,vl=class{constructor(e,t,n=0,s=1/0){this.ray=new Ko(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return B_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(B_),this}intersectObject(e,t=!0,n=[]){return rf(e,this,n,t),n.sort(k_),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rf(e[s],this,n,t);return n.sort(k_),n}};function k_(i,e){return i.distance-e.distance}function rf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)rf(r[a],e,t,!0)}}function Rf(i,e,t,n){let s=P1(n);switch(t){case gf:return i*e;case yf:return i*e/s.components*s.byteLength;case _h:return i*e/s.components*s.byteLength;case vf:return i*e*2/s.components*s.byteLength;case gh:return i*e*2/s.components*s.byteLength;case xf:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case xh:return i*e*4/s.components*s.byteLength;case wl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vh:case Sh:return Math.max(i,16)*Math.max(e,8)/4;case yh:case bh:return Math.max(i,8)*Math.max(e,8)/2;case wh:case Mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zh:case Hh:case Vh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gh:case Wh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qh:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P1(i){switch(i){case Qn:case ff:return{byteLength:1,components:1};case Ka:case pf:case Qa:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case xr:case fh:case fs:return{byteLength:4,components:1};case mf:case _f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eh);function ng(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function I1(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var D1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L1=`#ifdef USE_ALPHAHASH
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
#endif`,F1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B1=`#ifdef USE_AOMAP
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
#endif`,k1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z1=`#ifdef USE_BATCHING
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
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q1=`#ifdef USE_IRIDESCENCE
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
#endif`,X1=`#ifdef USE_BUMPMAP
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tS=`#define PI 3.141592653589793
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
} // validated`,iS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nS=`vec3 transformedNormal = objectNormal;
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
#endif`,sS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lS="gl_FragColor = linearToOutputTexel( gl_FragColor );",cS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hS=`#ifdef USE_ENVMAP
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
#endif`,uS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dS=`#ifdef USE_ENVMAP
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
#endif`,fS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pS=`#ifdef USE_ENVMAP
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
#endif`,mS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_S=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yS=`#ifdef USE_GRADIENTMAP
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
}`,vS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wS=`uniform bool receiveShadow;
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
#endif`,MS=`#ifdef USE_ENVMAP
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
#endif`,ES=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,CS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RS=`PhysicalMaterial material;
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
#endif`,PS=`struct PhysicalMaterial {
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
}`,IS=`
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
#endif`,DS=`#if defined( RE_IndirectDiffuse )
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
#endif`,LS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,US=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HS=`#if defined( USE_POINTS_UV )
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
#endif`,VS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,GS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,XS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YS=`#ifdef USE_MORPHTARGETS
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
#endif`,jS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$S=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,JS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ZS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ew=`#ifdef USE_NORMALMAP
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
#endif`,tw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ow=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_w=`float getShadowMask() {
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
}`,gw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xw=`#ifdef USE_SKINNING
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
#endif`,yw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vw=`#ifdef USE_SKINNING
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
#endif`,bw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ww=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ew=`#ifdef USE_TRANSMISSION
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
#endif`,Tw=`#ifdef USE_TRANSMISSION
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
#endif`,Aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,Dw=`uniform sampler2D t2D;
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
}`,Lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ow=`#include <common>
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
}`,Bw=`#if DEPTH_PACKING == 3200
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
}`,kw=`#define DISTANCE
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
}`,zw=`#define DISTANCE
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
}`,Hw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gw=`uniform float scale;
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
}`,Ww=`uniform vec3 diffuse;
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
}`,qw=`#include <common>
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
}`,Xw=`uniform vec3 diffuse;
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
}`,Yw=`#define LAMBERT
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
}`,jw=`#define LAMBERT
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
}`,$w=`#define MATCAP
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
}`,Jw=`#define MATCAP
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
}`,Zw=`#define NORMAL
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
}`,Kw=`#define NORMAL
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
}`,Qw=`#define PHONG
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
}`,eM=`#define PHONG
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
}`,tM=`#define STANDARD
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
}`,iM=`#define STANDARD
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
}`,nM=`#define TOON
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
}`,sM=`#define TOON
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
}`,rM=`uniform float size;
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
}`,aM=`uniform vec3 diffuse;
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
}`,oM=`#include <common>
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
}`,lM=`uniform vec3 color;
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
}`,cM=`uniform float rotation;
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
}`,hM=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:D1,alphahash_pars_fragment:L1,alphamap_fragment:F1,alphamap_pars_fragment:U1,alphatest_fragment:N1,alphatest_pars_fragment:O1,aomap_fragment:B1,aomap_pars_fragment:k1,batching_pars_vertex:z1,batching_vertex:H1,begin_vertex:V1,beginnormal_vertex:G1,bsdfs:W1,iridescence_fragment:q1,bumpmap_pars_fragment:X1,clipping_planes_fragment:Y1,clipping_planes_pars_fragment:j1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:J1,color_fragment:Z1,color_pars_fragment:K1,color_pars_vertex:Q1,color_vertex:eS,common:tS,cube_uv_reflection_fragment:iS,defaultnormal_vertex:nS,displacementmap_pars_vertex:sS,displacementmap_vertex:rS,emissivemap_fragment:aS,emissivemap_pars_fragment:oS,colorspace_fragment:lS,colorspace_pars_fragment:cS,envmap_fragment:hS,envmap_common_pars_fragment:uS,envmap_pars_fragment:dS,envmap_pars_vertex:fS,envmap_physical_pars_fragment:MS,envmap_vertex:pS,fog_vertex:mS,fog_pars_vertex:_S,fog_fragment:gS,fog_pars_fragment:xS,gradientmap_pars_fragment:yS,lightmap_pars_fragment:vS,lights_lambert_fragment:bS,lights_lambert_pars_fragment:SS,lights_pars_begin:wS,lights_toon_fragment:ES,lights_toon_pars_fragment:TS,lights_phong_fragment:AS,lights_phong_pars_fragment:CS,lights_physical_fragment:RS,lights_physical_pars_fragment:PS,lights_fragment_begin:IS,lights_fragment_maps:DS,lights_fragment_end:LS,logdepthbuf_fragment:FS,logdepthbuf_pars_fragment:US,logdepthbuf_pars_vertex:NS,logdepthbuf_vertex:OS,map_fragment:BS,map_pars_fragment:kS,map_particle_fragment:zS,map_particle_pars_fragment:HS,metalnessmap_fragment:VS,metalnessmap_pars_fragment:GS,morphinstance_vertex:WS,morphcolor_vertex:qS,morphnormal_vertex:XS,morphtarget_pars_vertex:YS,morphtarget_vertex:jS,normal_fragment_begin:$S,normal_fragment_maps:JS,normal_pars_fragment:ZS,normal_pars_vertex:KS,normal_vertex:QS,normalmap_pars_fragment:ew,clearcoat_normal_fragment_begin:tw,clearcoat_normal_fragment_maps:iw,clearcoat_pars_fragment:nw,iridescence_pars_fragment:sw,opaque_fragment:rw,packing:aw,premultiplied_alpha_fragment:ow,project_vertex:lw,dithering_fragment:cw,dithering_pars_fragment:hw,roughnessmap_fragment:uw,roughnessmap_pars_fragment:dw,shadowmap_pars_fragment:fw,shadowmap_pars_vertex:pw,shadowmap_vertex:mw,shadowmask_pars_fragment:_w,skinbase_vertex:gw,skinning_pars_vertex:xw,skinning_vertex:yw,skinnormal_vertex:vw,specularmap_fragment:bw,specularmap_pars_fragment:Sw,tonemapping_fragment:ww,tonemapping_pars_fragment:Mw,transmission_fragment:Ew,transmission_pars_fragment:Tw,uv_pars_fragment:Aw,uv_pars_vertex:Cw,uv_vertex:Rw,worldpos_vertex:Pw,background_vert:Iw,background_frag:Dw,backgroundCube_vert:Lw,backgroundCube_frag:Fw,cube_vert:Uw,cube_frag:Nw,depth_vert:Ow,depth_frag:Bw,distanceRGBA_vert:kw,distanceRGBA_frag:zw,equirect_vert:Hw,equirect_frag:Vw,linedashed_vert:Gw,linedashed_frag:Ww,meshbasic_vert:qw,meshbasic_frag:Xw,meshlambert_vert:Yw,meshlambert_frag:jw,meshmatcap_vert:$w,meshmatcap_frag:Jw,meshnormal_vert:Zw,meshnormal_frag:Kw,meshphong_vert:Qw,meshphong_frag:eM,meshphysical_vert:tM,meshphysical_frag:iM,meshtoon_vert:nM,meshtoon_frag:sM,points_vert:rM,points_frag:aM,shadow_vert:oM,shadow_frag:lM,sprite_vert:cM,sprite_frag:hM},He={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},ps={basic:{uniforms:zi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:zi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Et(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:zi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:zi([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:zi([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Et(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:zi([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:zi([He.points,He.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:zi([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:zi([He.common,He.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:zi([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:zi([He.sprite,He.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:zi([He.common,He.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:zi([He.lights,He.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};ps.physical={uniforms:zi([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Yh={r:0,b:0,g:0},Qr=new vn,uM=new Jt;function dM(i,e,t,n,s,r,a){let o=new Et(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,I=g(M);I===null?p(o,c):I&&I.isColor&&(p(I,1),v=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,v){let I=g(v);I&&(I.isCubeTexture||I.mapping===bl)?(h===void 0&&(h=new Li(new Un(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Kr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,F,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qr.copy(v.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uM.makeRotationFromEuler(Qr)),h.material.toneMapped=Ft.getTransfer(I.colorSpace)!==kt,(u!==I||f!==I.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Li(new wi(2,2),new bn({name:"BackgroundMaterial",uniforms:Kr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(I.colorSpace)!==kt,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||f!==I.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(Yh,Ef(i)),n.buffers.color.setClear(Yh.r,Yh.g,Yh.b,v,a)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:x,addToRenderList:_,dispose:C}}function fM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(S,L,z,H,Z){let J=!1,X=u(H,z,L);r!==X&&(r=X,l(r.object)),J=d(S,H,z,Z),J&&g(S,H,z,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(S,L,z,H),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,L,z){let H=z.wireframe===!0,Z=n[S.id];Z===void 0&&(Z={},n[S.id]=Z);let J=Z[L.id];J===void 0&&(J={},Z[L.id]=J);let X=J[H];return X===void 0&&(X=f(c()),J[H]=X),X}function f(S){let L=[],z=[],H=[];for(let Z=0;Z<t;Z++)L[Z]=0,z[Z]=0,H[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:H,object:S,attributes:{},index:null}}function d(S,L,z,H){let Z=r.attributes,J=L.attributes,X=0,fe=z.getAttributes();for(let Q in fe)if(fe[Q].location>=0){let Ce=Z[Q],Ne=J[Q];if(Ne===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(Ne=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(Ne=S.instanceColor)),Ce===void 0||Ce.attribute!==Ne||Ne&&Ce.data!==Ne.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(S,L,z,H){let Z={},J=L.attributes,X=0,fe=z.getAttributes();for(let Q in fe)if(fe[Q].location>=0){let Ce=J[Q];Ce===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(Ce=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(Ce=S.instanceColor));let Ne={};Ne.attribute=Ce,Ce&&Ce.data&&(Ne.data=Ce.data),Z[Q]=Ne,X++}r.attributes=Z,r.attributesNum=X,r.index=H}function x(){let S=r.newAttributes;for(let L=0,z=S.length;L<z;L++)S[L]=0}function _(S){p(S,0)}function p(S,L){let z=r.newAttributes,H=r.enabledAttributes,Z=r.attributeDivisors;z[S]=1,H[S]===0&&(i.enableVertexAttribArray(S),H[S]=1),Z[S]!==L&&(i.vertexAttribDivisor(S,L),Z[S]=L)}function C(){let S=r.newAttributes,L=r.enabledAttributes;for(let z=0,H=L.length;z<H;z++)L[z]!==S[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function M(S,L,z,H,Z,J,X){X===!0?i.vertexAttribIPointer(S,L,z,Z,J):i.vertexAttribPointer(S,L,z,H,Z,J)}function v(S,L,z,H){x();let Z=H.attributes,J=z.getAttributes(),X=L.defaultAttributeValues;for(let fe in J){let Q=J[fe];if(Q.location>=0){let we=Z[fe];if(we===void 0&&(fe==="instanceMatrix"&&S.instanceMatrix&&(we=S.instanceMatrix),fe==="instanceColor"&&S.instanceColor&&(we=S.instanceColor)),we!==void 0){let Ce=we.normalized,Ne=we.itemSize,at=e.get(we);if(at===void 0)continue;let gt=at.buffer,Be=at.type,Ve=at.bytesPerElement,q=Be===i.INT||Be===i.UNSIGNED_INT||we.gpuType===fh;if(we.isInterleavedBufferAttribute){let oe=we.data,Ie=oe.stride,Pe=we.offset;if(oe.isInstancedInterleavedBuffer){for(let ke=0;ke<Q.locationSize;ke++)p(Q.location+ke,oe.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ke=0;ke<Q.locationSize;ke++)_(Q.location+ke);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let ke=0;ke<Q.locationSize;ke++)M(Q.location+ke,Ne/Q.locationSize,Be,Ce,Ie*Ve,(Pe+Ne/Q.locationSize*ke)*Ve,q)}else{if(we.isInstancedBufferAttribute){for(let oe=0;oe<Q.locationSize;oe++)p(Q.location+oe,we.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let oe=0;oe<Q.locationSize;oe++)_(Q.location+oe);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let oe=0;oe<Q.locationSize;oe++)M(Q.location+oe,Ne/Q.locationSize,Be,Ce,Ne*Ve,Ne/Q.locationSize*oe*Ve,q)}}else if(X!==void 0){let Ce=X[fe];if(Ce!==void 0)switch(Ce.length){case 2:i.vertexAttrib2fv(Q.location,Ce);break;case 3:i.vertexAttrib3fv(Q.location,Ce);break;case 4:i.vertexAttrib4fv(Q.location,Ce);break;default:i.vertexAttrib1fv(Q.location,Ce)}}}}C()}function I(){O();for(let S in n){let L=n[S];for(let z in L){let H=L[z];for(let Z in H)h(H[Z].object),delete H[Z];delete L[z]}delete n[S]}}function P(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let z in L){let H=L[z];for(let Z in H)h(H[Z].object),delete H[Z];delete L[z]}delete n[S.id]}function F(S){for(let L in n){let z=n[L];if(z[S.id]===void 0)continue;let H=z[S.id];for(let Z in H)h(H[Z].object),delete H[Z];delete z[S.id]}}function O(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:E,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:_,disableUnusedAttributes:C}}function pM(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function mM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Nn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let O=F===Qa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Qn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==fs&&!O)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:C,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:I,maxSamples:P}}function _M(i){let e=this,t=null,n=0,s=!1,r=!1,a=new cs,o=new bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,_=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!_)r?h(null):l();else{let C=r?0:n,M=C*4,v=p.clippingState||null;c.value=v,v=h(g,f,M,d);for(let I=0;I!==M;++I)v[I]=t[I];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,_=null;if(x!==0){if(_=c.value,g!==!0||_===null){let p=d+x*4,C=f.matrixWorldInverse;o.getNormalMatrix(C),(_===null||_.length<p)&&(_=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)a.copy(u[M]).applyMatrix4(C,o),a.normal.toArray(_,v),_[v+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}function gM(i){let e=new WeakMap;function t(a,o){return o===hh?a.mapping=Jr:o===uh&&(a.mapping=Zr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===hh||o===uh)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Fc(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var so=4,F0=[.125,.215,.35,.446,.526,.582],ia=20,Pf=new Kc,U0=new Et,If=null,Df=0,Lf=0,Ff=!1,ta=(1+Math.sqrt(5))/2,no=1/ta,N0=[new N(-ta,no,0),new N(ta,no,0),new N(-no,0,ta),new N(no,0,ta),new N(0,ta,-no),new N(0,ta,no),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],xM=new N,Jh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=xM}=r;If=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(If,Df,Lf),this._renderer.xr.enabled=Ff,e.scissorTest=!1,jh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Jr||e.mapping===Zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),If=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Qa,format:Nn,colorSpace:Yr,depthBuffer:!1},s=O0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=O0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yM(r)),this._blurMaterial=vM(r,e,t)}return s}_compileMaterial(e){let t=new Li(this._lodPlanes[0],e);this._renderer.compile(t,Pf)}_sceneToCubeUV(e,t,n,s,r){let c=new Si(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(U0),u.toneMapping=ks,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ki({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),_=new Li(new Un,x),p=!1,C=e.background;C?C.isColor&&(x.color.copy(C),e.background=null,p=!0):(x.color.copy(U0),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let I=this._cubeSize;jh(s,v*I,M>2?I:0,I,I),u.setRenderTarget(s),p&&u.render(_,c),u.render(e,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=C}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Jr||e.mapping===Zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=k0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=B0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Li(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;jh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Pf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=N0[(s-r-1)%N0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Li(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ia-1),x=r/g,_=isFinite(r)?1+Math.floor(h*x):ia;_>ia&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${ia}`);let p=[],C=0;for(let F=0;F<ia;++F){let O=F/x,E=Math.exp(-O*O/2);p.push(E),F===0?C+=E:F<_&&(C+=2*E)}for(let F=0;F<p.length;F++)p[F]=p[F]/C;f.envMap.value=e.texture,f.samples.value=_,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let v=this._sizeLods[s],I=3*v*(s>M-so?s-M+so:0),P=4*(this._cubeSize-v);jh(t,I,P,3*v,2*v),c.setRenderTarget(t),c.render(u,Pf)}};function yM(i){let e=[],t=[],n=[],s=i,r=i-so+1+F0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-so?c=F0[a-i+so-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,_=2,p=1,C=new Float32Array(x*g*d),M=new Float32Array(_*g*d),v=new Float32Array(p*g*d);for(let P=0;P<d;P++){let F=P%3*2/3-1,O=P>2?0:-1,E=[F,O,0,F+2/3,O,0,F+2/3,O+1,0,F,O,0,F+2/3,O+1,0,F,O+1,0];C.set(E,x*g*P),M.set(f,_*g*P);let S=[P,P,P,P,P,P];v.set(S,p*g*P)}let I=new Qi;I.setAttribute("position",new yn(C,x)),I.setAttribute("uv",new yn(M,_)),I.setAttribute("faceIndex",new yn(v,p)),e.push(I),s>so&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function O0(i,e,t){let n=new us(i,e,t);return n.texture.mapping=bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function vM(i,e,t){let n=new Float32Array(ia),s=new N(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:ia,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wf(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function B0(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wf(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function k0(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function Wf(){return`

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
	`}function bM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===hh||c===uh,h=c===Jr||c===Zr;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Jh(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Jh(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function SM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Na("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wM(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let C=d.array;x=d.version;for(let M=0,v=C.length;M<v;M+=3){let I=C[M+0],P=C[M+1],F=C[M+2];f.push(I,P,P,F,F,I)}}else if(g!==void 0){let C=g.array;x=g.version;for(let M=0,v=C.length/3-1;M<v;M+=3){let I=M+0,P=M+1,F=M+2;f.push(I,P,P,F,F,I)}}else return;let _=new(Mf(f)?el:Qo)(f,1);_.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,_)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function MM(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let _=0;for(let p=0;p<g;p++)_+=d[p];t.update(_,n,1)}function u(f,d,g,x){if(g===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{_.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let C=0;C<g;C++)p+=d[C]*x[C];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function EM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function TM(i,e,t){let n=new WeakMap,s=new Bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let E=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let P=new Float32Array(v*I*4*u),F=new Zo(P,v,I,u);F.type=fs,F.needsUpdate=!0;let O=M*4;for(let S=0;S<u;S++){let L=_[S],z=p[S],H=C[S],Z=v*I*4*S;for(let J=0;J<L.count;J++){let X=J*O;d===!0&&(s.fromBufferAttribute(L,J),P[Z+X+0]=s.x,P[Z+X+1]=s.y,P[Z+X+2]=s.z,P[Z+X+3]=0),g===!0&&(s.fromBufferAttribute(z,J),P[Z+X+4]=s.x,P[Z+X+5]=s.y,P[Z+X+6]=s.z,P[Z+X+7]=0),x===!0&&(s.fromBufferAttribute(H,J),P[Z+X+8]=s.x,P[Z+X+9]=s.y,P[Z+X+10]=s.z,P[Z+X+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:F,size:new Le(v,I)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function AM(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var sg=new ln,z0=new rl(1,1),rg=new Zo,ag=new Dc,og=new il,H0=[],V0=[],G0=new Float32Array(16),W0=new Float32Array(9),q0=new Float32Array(4);function ao(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=H0[s];if(r===void 0&&(r=new Float32Array(s),H0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kh(i,e){let t=V0[e];t===void 0&&(t=new Int32Array(e),V0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function CM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gi(t,e))return;i.uniform2fv(this.addr,e),xi(t,e)}}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gi(t,e))return;i.uniform3fv(this.addr,e),xi(t,e)}}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gi(t,e))return;i.uniform4fv(this.addr,e),xi(t,e)}}function DM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xi(t,e)}else{if(gi(t,n))return;q0.set(n),i.uniformMatrix2fv(this.addr,!1,q0),xi(t,n)}}function LM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xi(t,e)}else{if(gi(t,n))return;W0.set(n),i.uniformMatrix3fv(this.addr,!1,W0),xi(t,n)}}function FM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xi(t,e)}else{if(gi(t,n))return;G0.set(n),i.uniformMatrix4fv(this.addr,!1,G0),xi(t,n)}}function UM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function NM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gi(t,e))return;i.uniform2iv(this.addr,e),xi(t,e)}}function OM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gi(t,e))return;i.uniform3iv(this.addr,e),xi(t,e)}}function BM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gi(t,e))return;i.uniform4iv(this.addr,e),xi(t,e)}}function kM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gi(t,e))return;i.uniform2uiv(this.addr,e),xi(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gi(t,e))return;i.uniform3uiv(this.addr,e),xi(t,e)}}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gi(t,e))return;i.uniform4uiv(this.addr,e),xi(t,e)}}function GM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(z0.compareFunction=Sf,r=z0):r=sg,t.setTexture2D(e||r,s)}function WM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ag,s)}function qM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||og,s)}function XM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rg,s)}function YM(i){switch(i){case 5126:return CM;case 35664:return RM;case 35665:return PM;case 35666:return IM;case 35674:return DM;case 35675:return LM;case 35676:return FM;case 5124:case 35670:return UM;case 35667:case 35671:return NM;case 35668:case 35672:return OM;case 35669:case 35673:return BM;case 5125:return kM;case 36294:return zM;case 36295:return HM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return qM;case 36289:case 36303:case 36311:case 36292:return XM}}function jM(i,e){i.uniform1fv(this.addr,e)}function $M(i,e){let t=ao(e,this.size,2);i.uniform2fv(this.addr,t)}function JM(i,e){let t=ao(e,this.size,3);i.uniform3fv(this.addr,t)}function ZM(i,e){let t=ao(e,this.size,4);i.uniform4fv(this.addr,t)}function KM(i,e){let t=ao(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function QM(i,e){let t=ao(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function eE(i,e){let t=ao(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tE(i,e){i.uniform1iv(this.addr,e)}function iE(i,e){i.uniform2iv(this.addr,e)}function nE(i,e){i.uniform3iv(this.addr,e)}function sE(i,e){i.uniform4iv(this.addr,e)}function rE(i,e){i.uniform1uiv(this.addr,e)}function aE(i,e){i.uniform2uiv(this.addr,e)}function oE(i,e){i.uniform3uiv(this.addr,e)}function lE(i,e){i.uniform4uiv(this.addr,e)}function cE(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||sg,r[a])}function hE(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ag,r[a])}function uE(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||og,r[a])}function dE(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rg,r[a])}function fE(i){switch(i){case 5126:return jM;case 35664:return $M;case 35665:return JM;case 35666:return ZM;case 35674:return KM;case 35675:return QM;case 35676:return eE;case 5124:case 35670:return tE;case 35667:case 35671:return iE;case 35668:case 35672:return nE;case 35669:case 35673:return sE;case 5125:return rE;case 36294:return aE;case 36295:return oE;case 36296:return lE;case 35678:case 36198:case 36298:case 36306:case 35682:return cE;case 35679:case 36299:case 36307:return hE;case 35680:case 36300:case 36308:case 36293:return uE;case 36289:case 36303:case 36311:case 36292:return dE}}var Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=YM(t.type)}},Of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fE(t.type)}},Bf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Uf=/(\w+)(\])?(\[|\.)?/g;function X0(i,e){i.seq.push(e),i.map[e.id]=e}function pE(i,e,t){let n=i.name,s=n.length;for(Uf.lastIndex=0;;){let r=Uf.exec(n),a=Uf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){X0(t,l===void 0?new Nf(o,i,e):new Of(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Bf(o),X0(t,u)),t=u}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);pE(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Y0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mE=37297,_E=0;function gE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var j0=new bt;function xE(i){Ft._getMatrix(j0,Ft.workingColorSpace,i);let e=`mat3( ${j0.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(i)){case Yo:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gE(i.getShaderSource(e),o)}else return r}function yE(i,e){let t=xE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vE(i,e){let t;switch(e){case l0:t="Linear";break;case c0:t="Reinhard";break;case h0:t="Cineon";break;case ch:t="ACESFilmic";break;case d0:t="AgX";break;case f0:t="Neutral";break;case u0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $h=new N;function bE(){Ft.getLuminanceCoefficients($h);let i=$h.x.toFixed(4),e=$h.y.toFixed(4),t=$h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function wE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ME(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Al(i){return i!==""}function J0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Z0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var EE=/^[ \t]*#include +<([\w\d./]+)>/gm;function kf(i){return i.replace(EE,AE)}var TE=new Map;function AE(i,e){let t=Mt[e];if(t===void 0){let n=TE.get(e);if(n!==void 0)t=Mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kf(t)}var CE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(i){return i.replace(CE,RE)}function RE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Q0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function PE(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===of?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===th?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ds&&(e="SHADOWMAP_TYPE_VSM"),e}function IE(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Jr:case Zr:e="ENVMAP_TYPE_CUBE";break;case bl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DE(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zr:e="ENVMAP_MODE_REFRACTION";break}return e}function LE(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uf:e="ENVMAP_BLENDING_MULTIPLY";break;case a0:e="ENVMAP_BLENDING_MIX";break;case o0:e="ENVMAP_BLENDING_ADD";break}return e}function FE(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function UE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=PE(t),l=IE(t),h=DE(t),u=LE(t),f=FE(t),d=SE(t),g=wE(r),x=s.createProgram(),_,p,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Al).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Al).join(`
`),p.length>0&&(p+=`
`)):(_=[Q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),p=[Q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ks?"#define TONE_MAPPING":"",t.toneMapping!==ks?Mt.tonemapping_pars_fragment:"",t.toneMapping!==ks?vE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,yE("linearToOutputTexel",t.outputColorSpace),bE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Al).join(`
`)),a=kf(a),a=J0(a,t),a=Z0(a,t),o=kf(o),o=J0(o,t),o=Z0(o,t),a=K0(a),o=K0(o),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=C+_+a,v=C+p+o,I=Y0(s,s.VERTEX_SHADER,M),P=Y0(s,s.FRAGMENT_SHADER,v);s.attachShader(x,I),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function F(L){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(I)||"",Z=s.getShaderInfoLog(P)||"",J=z.trim(),X=H.trim(),fe=Z.trim(),Q=!0,we=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,P);else{let Ce=$0(s,I,"vertex"),Ne=$0(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+J+`
`+Ce+`
`+Ne)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(X===""||fe==="")&&(we=!1);we&&(L.diagnostics={runnable:Q,programLog:J,vertexShader:{log:X,prefix:_},fragmentShader:{log:fe,prefix:p}})}s.deleteShader(I),s.deleteShader(P),O=new ro(s,x),E=ME(s,x)}let O;this.getUniforms=function(){return O===void 0&&F(this),O};let E;this.getAttributes=function(){return E===void 0&&F(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,mE)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_E++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=P,this}var NE=0,zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hf(e),t.set(e,n)),n}},Hf=class{constructor(e){this.id=NE++,this.code=e,this.usedTimes=0}};function OE(i,e,t,n,s,r,a){let o=new ka,c=new zf,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function _(E,S,L,z,H){let Z=z.fog,J=H.geometry,X=E.isMeshStandardMaterial?z.environment:null,fe=(E.isMeshStandardMaterial?t:e).get(E.envMap||X),Q=fe&&fe.mapping===bl?fe.image.height:null,we=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let Ce=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ne=Ce!==void 0?Ce.length:0,at=0;J.morphAttributes.position!==void 0&&(at=1),J.morphAttributes.normal!==void 0&&(at=2),J.morphAttributes.color!==void 0&&(at=3);let gt,Be,Ve,q;if(we){let pt=ps[we];gt=pt.vertexShader,Be=pt.fragmentShader}else gt=E.vertexShader,Be=E.fragmentShader,c.update(E),Ve=c.getVertexShaderID(E),q=c.getFragmentShaderID(E);let oe=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),Pe=H.isInstancedMesh===!0,ke=H.isBatchedMesh===!0,_t=!!E.map,ut=!!E.matcap,R=!!fe,K=!!E.aoMap,re=!!E.lightMap,ee=!!E.bumpMap,ae=!!E.normalMap,Te=!!E.displacementMap,pe=!!E.emissiveMap,Me=!!E.metalnessMap,ft=!!E.roughnessMap,je=E.anisotropy>0,T=E.clearcoat>0,y=E.dispersion>0,V=E.iridescence>0,j=E.sheen>0,ue=E.transmission>0,te=je&&!!E.anisotropyMap,de=T&&!!E.clearcoatMap,ge=T&&!!E.clearcoatNormalMap,me=T&&!!E.clearcoatRoughnessMap,qe=V&&!!E.iridescenceMap,_e=V&&!!E.iridescenceThicknessMap,ze=j&&!!E.sheenColorMap,$e=j&&!!E.sheenRoughnessMap,Xe=!!E.specularMap,De=!!E.specularColorMap,ot=!!E.specularIntensityMap,U=ue&&!!E.transmissionMap,be=ue&&!!E.thicknessMap,ve=!!E.gradientMap,Ge=!!E.alphaMap,xe=E.alphaTest>0,le=!!E.alphaHash,Ye=!!E.extensions,Ze=ks;E.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let Ct={shaderID:we,shaderType:E.type,shaderName:E.name,vertexShader:gt,fragmentShader:Be,defines:E.defines,customVertexShaderID:Ve,customFragmentShaderID:q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ke,batchingColor:ke&&H._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&H.instanceColor!==null,instancingMorph:Pe&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Yr,alphaToCoverage:!!E.alphaToCoverage,map:_t,matcap:ut,envMap:R,envMapMode:R&&fe.mapping,envMapCubeUVHeight:Q,aoMap:K,lightMap:re,bumpMap:ee,normalMap:ae,displacementMap:f&&Te,emissiveMap:pe,normalMapObjectSpace:ae&&E.normalMapType===g0,normalMapTangentSpace:ae&&E.normalMapType===bf,metalnessMap:Me,roughnessMap:ft,anisotropy:je,anisotropyMap:te,clearcoat:T,clearcoatMap:de,clearcoatNormalMap:ge,clearcoatRoughnessMap:me,dispersion:y,iridescence:V,iridescenceMap:qe,iridescenceThicknessMap:_e,sheen:j,sheenColorMap:ze,sheenRoughnessMap:$e,specularMap:Xe,specularColorMap:De,specularIntensityMap:ot,transmission:ue,transmissionMap:U,thicknessMap:be,gradientMap:ve,opaque:E.transparent===!1&&E.blending===qr&&E.alphaToCoverage===!1,alphaMap:Ge,alphaTest:xe,alphaHash:le,combine:E.combine,mapUv:_t&&x(E.map.channel),aoMapUv:K&&x(E.aoMap.channel),lightMapUv:re&&x(E.lightMap.channel),bumpMapUv:ee&&x(E.bumpMap.channel),normalMapUv:ae&&x(E.normalMap.channel),displacementMapUv:Te&&x(E.displacementMap.channel),emissiveMapUv:pe&&x(E.emissiveMap.channel),metalnessMapUv:Me&&x(E.metalnessMap.channel),roughnessMapUv:ft&&x(E.roughnessMap.channel),anisotropyMapUv:te&&x(E.anisotropyMap.channel),clearcoatMapUv:de&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:$e&&x(E.sheenRoughnessMap.channel),specularMapUv:Xe&&x(E.specularMap.channel),specularColorMapUv:De&&x(E.specularColorMap.channel),specularIntensityMapUv:ot&&x(E.specularIntensityMap.channel),transmissionMapUv:U&&x(E.transmissionMap.channel),thicknessMapUv:be&&x(E.thicknessMap.channel),alphaMapUv:Ge&&x(E.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ae||je),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!J.attributes.uv&&(_t||Ge),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ie,skinning:H.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:at,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:_t&&E.map.isVideoTexture===!0&&Ft.getTransfer(E.map.colorSpace)===kt,decodeVideoTextureEmissive:pe&&E.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(E.emissiveMap.colorSpace)===kt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===cn,flipSided:E.side===en,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ye&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&E.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function p(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let L in E.defines)S.push(L),S.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(C(S,E),M(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function C(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){let S=g[E.type],L;if(S){let z=ps[S];L=C0.clone(z.uniforms)}else L=E.uniforms;return L}function I(E,S){let L;for(let z=0,H=h.length;z<H;z++){let Z=h[z];if(Z.cacheKey===S){L=Z,++L.usedTimes;break}}return L===void 0&&(L=new UE(i,S,E,r),h.push(L)),L}function P(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function F(E){c.remove(E)}function O(){c.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:v,acquireProgram:I,releaseProgram:P,releaseShaderCache:F,programs:h,dispose:O}}function BE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function kE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function eg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,g,x,_){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:_},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=_),e++,p}function o(u,f,d,g,x,_){let p=a(u,f,d,g,x,_);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,_){let p=a(u,f,d,g,x,_);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||kE),n.length>1&&n.sort(f||eg),s.length>1&&s.sort(f||eg)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function zE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new tg,i.set(n,[a])):s>=r.length?(a=new tg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function HE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Et};break;case"SpotLight":t={position:new N,direction:new N,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function VE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var GE=0;function WE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qE(i){let e=new HE,t=VE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Jt,a=new Jt;function o(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,x=0,_=0,p=0,C=0,M=0,v=0,I=0,P=0,F=0;l.sort(WE);for(let E=0,S=l.length;E<S;E++){let L=l[E],z=L.color,H=L.intensity,Z=L.distance,J=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*H,u+=z.g*H,f+=z.b*H;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],H);F++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let fe=L.shadow,Q=t.get(L);Q.shadowIntensity=fe.intensity,Q.shadowBias=fe.bias,Q.shadowNormalBias=fe.normalBias,Q.shadowRadius=fe.radius,Q.shadowMapSize=fe.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=L.shadow.matrix,C++}n.directional[d]=X,d++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(z).multiplyScalar(H),X.distance=Z,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[x]=X;let fe=L.shadow;if(L.map&&(n.spotLightMap[I]=L.map,I++,fe.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[x]=fe.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=fe.intensity,Q.shadowBias=fe.bias,Q.shadowNormalBias=fe.normalBias,Q.shadowRadius=fe.radius,Q.shadowMapSize=fe.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=J,v++}x++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(z).multiplyScalar(H),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[_]=X,_++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let fe=L.shadow,Q=t.get(L);Q.shadowIntensity=fe.intensity,Q.shadowBias=fe.bias,Q.shadowNormalBias=fe.normalBias,Q.shadowRadius=fe.radius,Q.shadowMapSize=fe.mapSize,Q.shadowCameraNear=fe.camera.near,Q.shadowCameraFar=fe.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=X,g++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(H),X.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[p]=X,p++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let O=n.hash;(O.directionalLength!==d||O.pointLength!==g||O.spotLength!==x||O.rectAreaLength!==_||O.hemiLength!==p||O.numDirectionalShadows!==C||O.numPointShadows!==M||O.numSpotShadows!==v||O.numSpotMaps!==I||O.numLightProbes!==F)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=_,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+I-P,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=F,O.directionalLength=d,O.pointLength=g,O.spotLength=x,O.rectAreaLength=_,O.hemiLength=p,O.numDirectionalShadows=C,O.numPointShadows=M,O.numSpotShadows=v,O.numSpotMaps=I,O.numLightProbes=F,n.version=GE++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,_=h.matrixWorldInverse;for(let p=0,C=l.length;p<C;p++){let M=l[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),u++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),d++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(_),a.identity(),r.copy(M.matrixWorld),r.premultiply(_),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(_),f++}else if(M.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(_),x++}}}return{setup:o,setupView:c,state:n}}function ig(i){let e=new qE(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function XE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ig(i),e.set(s,[o])):r>=a.length?(o=new ig(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var YE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jE=`uniform sampler2D shadow_pass;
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
}`;function $E(i,e,t){let n=new Ha,s=new Le,r=new Le,a=new Bt,o=new zc({depthPacking:_0}),c=new Hc,l={},h=t.maxTextureSize,u={[Us]:en,[en]:Us,[cn]:cn},f=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:YE,fragmentShader:jE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Qi;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Li(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=of;let p=this.type;this.render=function(P,F,O){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||P.length===0)return;let E=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Bs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let H=p!==ds&&this.type===ds,Z=p===ds&&this.type!==ds;for(let J=0,X=P.length;J<X;J++){let fe=P[J],Q=fe.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let we=Q.getFrameExtents();if(s.multiply(we),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/we.x),s.x=r.x*we.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/we.y),s.y=r.y*we.y,Q.mapSize.y=r.y)),Q.map===null||H===!0||Z===!0){let Ne=this.type!==ds?{minFilter:Ln,magFilter:Ln}:{};Q.map!==null&&Q.map.dispose(),Q.map=new us(s.x,s.y,Ne),Q.map.texture.name=fe.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let Ce=Q.getViewportCount();for(let Ne=0;Ne<Ce;Ne++){let at=Q.getViewport(Ne);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),z.viewport(a),Q.updateMatrices(fe,Ne),n=Q.getFrustum(),v(F,O,Q.camera,fe,this.type)}Q.isPointLightShadow!==!0&&this.type===ds&&C(Q,O),Q.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(E,S,L)};function C(P,F){let O=e.update(x);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new us(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(F,null,O,f,x,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(F,null,O,d,x,null)}function M(P,F,O,E){let S=null,L=O.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)S=L;else if(S=O.isPointLight===!0?c:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let z=S.uuid,H=F.uuid,Z=l[z];Z===void 0&&(Z={},l[z]=Z);let J=Z[H];J===void 0&&(J=S.clone(),Z[H]=J,F.addEventListener("dispose",I)),S=J}if(S.visible=F.visible,S.wireframe=F.wireframe,E===ds?S.side=F.shadowSide!==null?F.shadowSide:F.side:S.side=F.shadowSide!==null?F.shadowSide:u[F.side],S.alphaMap=F.alphaMap,S.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,S.map=F.map,S.clipShadows=F.clipShadows,S.clippingPlanes=F.clippingPlanes,S.clipIntersection=F.clipIntersection,S.displacementMap=F.displacementMap,S.displacementScale=F.displacementScale,S.displacementBias=F.displacementBias,S.wireframeLinewidth=F.wireframeLinewidth,S.linewidth=F.linewidth,O.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=i.properties.get(S);z.light=O}return S}function v(P,F,O,E,S){if(P.visible===!1)return;if(P.layers.test(F.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===ds)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,P.matrixWorld);let H=e.update(P),Z=P.material;if(Array.isArray(Z)){let J=H.groups;for(let X=0,fe=J.length;X<fe;X++){let Q=J[X],we=Z[Q.materialIndex];if(we&&we.visible){let Ce=M(P,we,E,S);P.onBeforeShadow(i,P,F,O,H,Ce,Q),i.renderBufferDirect(O,null,H,Ce,P,Q),P.onAfterShadow(i,P,F,O,H,Ce,Q)}}}else if(Z.visible){let J=M(P,Z,E,S);P.onBeforeShadow(i,P,F,O,H,J,null),i.renderBufferDirect(O,null,H,J,P,null),P.onAfterShadow(i,P,F,O,H,J,null)}}let z=P.children;for(let H=0,Z=z.length;H<Z;H++)v(z[H],F,O,E,S)}function I(P){P.target.removeEventListener("dispose",I);for(let O in l){let E=l[O],S=P.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var JE={[ih]:nh,[sh]:oh,[rh]:lh,[Xr]:ah,[nh]:ih,[oh]:sh,[lh]:rh,[ah]:Xr};function ZE(i,e){function t(){let U=!1,be=new Bt,ve=null,Ge=new Bt(0,0,0,0);return{setMask:function(xe){ve!==xe&&!U&&(i.colorMask(xe,xe,xe,xe),ve=xe)},setLocked:function(xe){U=xe},setClear:function(xe,le,Ye,Ze,Ct){Ct===!0&&(xe*=Ze,le*=Ze,Ye*=Ze),be.set(xe,le,Ye,Ze),Ge.equals(be)===!1&&(i.clearColor(xe,le,Ye,Ze),Ge.copy(be))},reset:function(){U=!1,ve=null,Ge.set(-1,0,0,0)}}}function n(){let U=!1,be=!1,ve=null,Ge=null,xe=null;return{setReversed:function(le){if(be!==le){let Ye=e.get("EXT_clip_control");le?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),be=le;let Ze=xe;xe=null,this.setClear(Ze)}},getReversed:function(){return be},setTest:function(le){le?oe(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(le){ve!==le&&!U&&(i.depthMask(le),ve=le)},setFunc:function(le){if(be&&(le=JE[le]),Ge!==le){switch(le){case ih:i.depthFunc(i.NEVER);break;case nh:i.depthFunc(i.ALWAYS);break;case sh:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case rh:i.depthFunc(i.EQUAL);break;case ah:i.depthFunc(i.GEQUAL);break;case oh:i.depthFunc(i.GREATER);break;case lh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ge=le}},setLocked:function(le){U=le},setClear:function(le){xe!==le&&(be&&(le=1-le),i.clearDepth(le),xe=le)},reset:function(){U=!1,ve=null,Ge=null,xe=null,be=!1}}}function s(){let U=!1,be=null,ve=null,Ge=null,xe=null,le=null,Ye=null,Ze=null,Ct=null;return{setTest:function(pt){U||(pt?oe(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(pt){be!==pt&&!U&&(i.stencilMask(pt),be=pt)},setFunc:function(pt,Ji,nn){(ve!==pt||Ge!==Ji||xe!==nn)&&(i.stencilFunc(pt,Ji,nn),ve=pt,Ge=Ji,xe=nn)},setOp:function(pt,Ji,nn){(le!==pt||Ye!==Ji||Ze!==nn)&&(i.stencilOp(pt,Ji,nn),le=pt,Ye=Ji,Ze=nn)},setLocked:function(pt){U=pt},setClear:function(pt){Ct!==pt&&(i.clearStencil(pt),Ct=pt)},reset:function(){U=!1,be=null,ve=null,Ge=null,xe=null,le=null,Ye=null,Ze=null,Ct=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,_=null,p=null,C=null,M=null,v=null,I=null,P=null,F=new Et(0,0,0),O=0,E=!1,S=null,L=null,z=null,H=null,Z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,fe=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=fe>=1):Q.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=fe>=2);let we=null,Ce={},Ne=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),gt=new Bt().fromArray(Ne),Be=new Bt().fromArray(at);function Ve(U,be,ve,Ge){let xe=new Uint8Array(4),le=i.createTexture();i.bindTexture(U,le),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ve;Ye++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,Ge,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(be+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return le}let q={};q[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(Xr),ee(!1),ae(af),oe(i.CULL_FACE),K(Bs);function oe(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ie(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Pe(U,be){return u[U]!==be?(i.bindFramebuffer(U,be),u[U]=be,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=be),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=be),!0):!1}function ke(U,be){let ve=d,Ge=!1;if(U){ve=f.get(be),ve===void 0&&(ve=[],f.set(be,ve));let xe=U.textures;if(ve.length!==xe.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Ye=xe.length;le<Ye;le++)ve[le]=i.COLOR_ATTACHMENT0+le;ve.length=xe.length,Ge=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ge=!0);Ge&&i.drawBuffers(ve)}function _t(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let ut={[hr]:i.FUNC_ADD,[G_]:i.FUNC_SUBTRACT,[W_]:i.FUNC_REVERSE_SUBTRACT};ut[q_]=i.MIN,ut[X_]=i.MAX;let R={[Y_]:i.ZERO,[j_]:i.ONE,[$_]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[t0]:i.SRC_ALPHA_SATURATE,[Q_]:i.DST_COLOR,[Z_]:i.DST_ALPHA,[J_]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[e0]:i.ONE_MINUS_DST_COLOR,[K_]:i.ONE_MINUS_DST_ALPHA,[i0]:i.CONSTANT_COLOR,[n0]:i.ONE_MINUS_CONSTANT_COLOR,[s0]:i.CONSTANT_ALPHA,[r0]:i.ONE_MINUS_CONSTANT_ALPHA};function K(U,be,ve,Ge,xe,le,Ye,Ze,Ct,pt){if(U===Bs){x===!0&&(Ie(i.BLEND),x=!1);return}if(x===!1&&(oe(i.BLEND),x=!0),U!==V_){if(U!==_||pt!==E){if((p!==hr||v!==hr)&&(i.blendEquation(i.FUNC_ADD),p=hr,v=hr),pt)switch(U){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lf:i.blendFunc(i.ONE,i.ONE);break;case cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}C=null,M=null,I=null,P=null,F.set(0,0,0),O=0,_=U,E=pt}return}xe=xe||be,le=le||ve,Ye=Ye||Ge,(be!==p||xe!==v)&&(i.blendEquationSeparate(ut[be],ut[xe]),p=be,v=xe),(ve!==C||Ge!==M||le!==I||Ye!==P)&&(i.blendFuncSeparate(R[ve],R[Ge],R[le],R[Ye]),C=ve,M=Ge,I=le,P=Ye),(Ze.equals(F)===!1||Ct!==O)&&(i.blendColor(Ze.r,Ze.g,Ze.b,Ct),F.copy(Ze),O=Ct),_=U,E=!1}function re(U,be){U.side===cn?Ie(i.CULL_FACE):oe(i.CULL_FACE);let ve=U.side===en;be&&(ve=!ve),ee(ve),U.blending===qr&&U.transparent===!1?K(Bs):K(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ge=U.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function ae(U){U!==z_?(oe(i.CULL_FACE),U!==L&&(U===af?i.cullFace(i.BACK):U===H_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),L=U}function Te(U){U!==z&&(X&&i.lineWidth(U),z=U)}function pe(U,be,ve){U?(oe(i.POLYGON_OFFSET_FILL),(H!==be||Z!==ve)&&(i.polygonOffset(be,ve),H=be,Z=ve)):Ie(i.POLYGON_OFFSET_FILL)}function Me(U){U?oe(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function ft(U){U===void 0&&(U=i.TEXTURE0+J-1),we!==U&&(i.activeTexture(U),we=U)}function je(U,be,ve){ve===void 0&&(we===null?ve=i.TEXTURE0+J-1:ve=we);let Ge=Ce[ve];Ge===void 0&&(Ge={type:void 0,texture:void 0},Ce[ve]=Ge),(Ge.type!==U||Ge.texture!==be)&&(we!==ve&&(i.activeTexture(ve),we=ve),i.bindTexture(U,be||q[U]),Ge.type=U,Ge.texture=be)}function T(){let U=Ce[we];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(U){gt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),gt.copy(U))}function $e(U){Be.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Be.copy(U))}function Xe(U,be){let ve=l.get(be);ve===void 0&&(ve=new WeakMap,l.set(be,ve));let Ge=ve.get(U);Ge===void 0&&(Ge=i.getUniformBlockIndex(be,U.name),ve.set(U,Ge))}function De(U,be){let Ge=l.get(be).get(U);c.get(be)!==Ge&&(i.uniformBlockBinding(be,Ge,U.__bindingPointIndex),c.set(be,Ge))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},we=null,Ce={},u={},f=new WeakMap,d=[],g=null,x=!1,_=null,p=null,C=null,M=null,v=null,I=null,P=null,F=new Et(0,0,0),O=0,E=!1,S=null,L=null,z=null,H=null,Z=null,gt.set(0,0,i.canvas.width,i.canvas.height),Be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ie,bindFramebuffer:Pe,drawBuffers:ke,useProgram:_t,setBlending:K,setMaterial:re,setFlipSided:ee,setCullFace:ae,setLineWidth:Te,setPolygonOffset:pe,setScissorTest:Me,activeTexture:ft,bindTexture:je,unbindTexture:T,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:qe,texImage3D:_e,updateUBOMapping:Xe,uniformBlockBinding:De,texStorage2D:ge,texStorage3D:me,texSubImage2D:j,texSubImage3D:ue,compressedTexSubImage2D:te,compressedTexSubImage3D:de,scissor:ze,viewport:$e,reset:ot}}function KE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return d?new OffscreenCanvas(T,y):Jo("canvas")}function x(T,y,V){let j=1,ue=je(T);if((ue.width>V||ue.height>V)&&(j=V/Math.max(ue.width,ue.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let te=Math.floor(j*ue.width),de=Math.floor(j*ue.height);u===void 0&&(u=g(te,de));let ge=y?g(te,de):u;return ge.width=te,ge.height=de,ge.getContext("2d").drawImage(T,0,0,te,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+te+"x"+de+")."),ge}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),T;return T}function _(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,y,V,j,ue=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let te=y;if(y===i.RED&&(V===i.FLOAT&&(te=i.R32F),V===i.HALF_FLOAT&&(te=i.R16F),V===i.UNSIGNED_BYTE&&(te=i.R8)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.R8UI),V===i.UNSIGNED_SHORT&&(te=i.R16UI),V===i.UNSIGNED_INT&&(te=i.R32UI),V===i.BYTE&&(te=i.R8I),V===i.SHORT&&(te=i.R16I),V===i.INT&&(te=i.R32I)),y===i.RG&&(V===i.FLOAT&&(te=i.RG32F),V===i.HALF_FLOAT&&(te=i.RG16F),V===i.UNSIGNED_BYTE&&(te=i.RG8)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RG8UI),V===i.UNSIGNED_SHORT&&(te=i.RG16UI),V===i.UNSIGNED_INT&&(te=i.RG32UI),V===i.BYTE&&(te=i.RG8I),V===i.SHORT&&(te=i.RG16I),V===i.INT&&(te=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGB8UI),V===i.UNSIGNED_SHORT&&(te=i.RGB16UI),V===i.UNSIGNED_INT&&(te=i.RGB32UI),V===i.BYTE&&(te=i.RGB8I),V===i.SHORT&&(te=i.RGB16I),V===i.INT&&(te=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),V===i.UNSIGNED_INT&&(te=i.RGBA32UI),V===i.BYTE&&(te=i.RGBA8I),V===i.SHORT&&(te=i.RGBA16I),V===i.INT&&(te=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),y===i.RGBA){let de=ue?Yo:Ft.getTransfer(j);V===i.FLOAT&&(te=i.RGBA32F),V===i.HALF_FLOAT&&(te=i.RGBA16F),V===i.UNSIGNED_BYTE&&(te=de===kt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(T,y){let V;return T?y===null||y===xr||y===eo?V=i.DEPTH24_STENCIL8:y===fs?V=i.DEPTH32F_STENCIL8:y===Ka&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===xr||y===eo?V=i.DEPTH_COMPONENT24:y===fs?V=i.DEPTH_COMPONENT32F:y===Ka&&(V=i.DEPTH_COMPONENT16),V}function I(T,y){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ln&&T.minFilter!==on?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function P(T){let y=T.target;y.removeEventListener("dispose",P),O(y),y.isVideoTexture&&h.delete(y)}function F(T){let y=T.target;y.removeEventListener("dispose",F),S(y)}function O(T){let y=n.get(T);if(y.__webglInit===void 0)return;let V=T.source,j=f.get(V);if(j){let ue=j[y.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&E(T),Object.keys(j).length===0&&f.delete(V)}n.remove(T)}function E(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let V=T.source,j=f.get(V);delete j[y.__cacheKey],a.memory.textures--}function S(T){let y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let ue=0;ue<y.__webglFramebuffer[j].length;ue++)i.deleteFramebuffer(y.__webglFramebuffer[j][ue]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=T.textures;for(let j=0,ue=V.length;j<ue;j++){let te=n.get(V[j]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(V[j])}n.remove(T)}let L=0;function z(){L=0}function H(){let T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function Z(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function J(T,y){let V=n.get(T);if(T.isVideoTexture&&Me(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,T,y);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function X(T,y){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){q(V,T,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function fe(T,y){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){q(V,T,y);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function Q(T,y){let V=n.get(T);if(T.version>0&&V.__version!==T.version){oe(V,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}let we={[Fa]:i.REPEAT,[cr]:i.CLAMP_TO_EDGE,[Cc]:i.MIRRORED_REPEAT},Ce={[Ln]:i.NEAREST,[p0]:i.NEAREST_MIPMAP_NEAREST,[Sl]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[dh]:i.LINEAR_MIPMAP_NEAREST,[gr]:i.LINEAR_MIPMAP_LINEAR},Ne={[x0]:i.NEVER,[M0]:i.ALWAYS,[y0]:i.LESS,[Sf]:i.LEQUAL,[v0]:i.EQUAL,[w0]:i.GEQUAL,[b0]:i.GREATER,[S0]:i.NOTEQUAL};function at(T,y){if(y.type===fs&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===on||y.magFilter===dh||y.magFilter===Sl||y.magFilter===gr||y.minFilter===on||y.minFilter===dh||y.minFilter===Sl||y.minFilter===gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,we[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,we[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,we[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ce[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ce[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ne[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ln||y.minFilter!==Sl&&y.minFilter!==gr||y.type===fs&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function gt(T,y){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",P));let j=y.source,ue=f.get(j);ue===void 0&&(ue={},f.set(j,ue));let te=Z(y);if(te!==T.__cacheKey){ue[te]===void 0&&(ue[te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ue[te].usedTimes++;let de=ue[T.__cacheKey];de!==void 0&&(ue[T.__cacheKey].usedTimes--,de.usedTimes===0&&E(y)),T.__cacheKey=te,T.__webglTexture=ue[te].texture}return V}function Be(T,y,V){return Math.floor(Math.floor(T/V)/y)}function Ve(T,y,V,j){let te=T.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,j,y.data);else{te.sort((_e,ze)=>_e.start-ze.start);let de=0;for(let _e=1;_e<te.length;_e++){let ze=te[de],$e=te[_e],Xe=ze.start+ze.count,De=Be($e.start,y.width,4),ot=Be(ze.start,y.width,4);$e.start<=Xe+1&&De===ot&&Be($e.start+$e.count-1,y.width,4)===De?ze.count=Math.max(ze.count,$e.start+$e.count-ze.start):(++de,te[de]=$e)}te.length=de+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),me=i.getParameter(i.UNPACK_SKIP_PIXELS),qe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let _e=0,ze=te.length;_e<ze;_e++){let $e=te[_e],Xe=Math.floor($e.start/4),De=Math.ceil($e.count/4),ot=Xe%y.width,U=Math.floor(Xe/y.width),be=De,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,ot,U,be,ve,V,j,y.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,me),i.pixelStorei(i.UNPACK_SKIP_ROWS,qe)}}function q(T,y,V){let j=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=i.TEXTURE_3D);let ue=gt(T,y),te=y.source;t.bindTexture(j,T.__webglTexture,i.TEXTURE0+V);let de=n.get(te);if(te.version!==de.__version||ue===!0){t.activeTexture(i.TEXTURE0+V);let ge=Ft.getPrimaries(Ft.workingColorSpace),me=y.colorSpace===zs?null:Ft.getPrimaries(y.colorSpace),qe=y.colorSpace===zs||ge===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let _e=x(y.image,!1,s.maxTextureSize);_e=ft(y,_e);let ze=r.convert(y.format,y.colorSpace),$e=r.convert(y.type),Xe=M(y.internalFormat,ze,$e,y.colorSpace,y.isVideoTexture);at(j,y);let De,ot=y.mipmaps,U=y.isVideoTexture!==!0,be=de.__version===void 0||ue===!0,ve=te.dataReady,Ge=I(y,_e);if(y.isDepthTexture)Xe=v(y.format===to,y.type),be&&(U?t.texStorage2D(i.TEXTURE_2D,1,Xe,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,Xe,_e.width,_e.height,0,ze,$e,null));else if(y.isDataTexture)if(ot.length>0){U&&be&&t.texStorage2D(i.TEXTURE_2D,Ge,Xe,ot[0].width,ot[0].height);for(let xe=0,le=ot.length;xe<le;xe++)De=ot[xe],U?ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,De.width,De.height,ze,$e,De.data):t.texImage2D(i.TEXTURE_2D,xe,Xe,De.width,De.height,0,ze,$e,De.data);y.generateMipmaps=!1}else U?(be&&t.texStorage2D(i.TEXTURE_2D,Ge,Xe,_e.width,_e.height),ve&&Ve(y,_e,ze,$e)):t.texImage2D(i.TEXTURE_2D,0,Xe,_e.width,_e.height,0,ze,$e,_e.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,Xe,ot[0].width,ot[0].height,_e.depth);for(let xe=0,le=ot.length;xe<le;xe++)if(De=ot[xe],y.format!==Nn)if(ze!==null)if(U){if(ve)if(y.layerUpdates.size>0){let Ye=Rf(De.width,De.height,y.format,y.type);for(let Ze of y.layerUpdates){let Ct=De.data.subarray(Ze*Ye/De.data.BYTES_PER_ELEMENT,(Ze+1)*Ye/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ze,De.width,De.height,1,ze,Ct)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,De.width,De.height,_e.depth,ze,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Xe,De.width,De.height,_e.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,De.width,De.height,_e.depth,ze,$e,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Xe,De.width,De.height,_e.depth,0,ze,$e,De.data)}else{U&&be&&t.texStorage2D(i.TEXTURE_2D,Ge,Xe,ot[0].width,ot[0].height);for(let xe=0,le=ot.length;xe<le;xe++)De=ot[xe],y.format!==Nn?ze!==null?U?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,De.width,De.height,ze,De.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Xe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,De.width,De.height,ze,$e,De.data):t.texImage2D(i.TEXTURE_2D,xe,Xe,De.width,De.height,0,ze,$e,De.data)}else if(y.isDataArrayTexture)if(U){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,Xe,_e.width,_e.height,_e.depth),ve)if(y.layerUpdates.size>0){let xe=Rf(_e.width,_e.height,y.format,y.type);for(let le of y.layerUpdates){let Ye=_e.data.subarray(le*xe/_e.data.BYTES_PER_ELEMENT,(le+1)*xe/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,_e.width,_e.height,1,ze,$e,Ye)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,ze,$e,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,_e.width,_e.height,_e.depth,0,ze,$e,_e.data);else if(y.isData3DTexture)U?(be&&t.texStorage3D(i.TEXTURE_3D,Ge,Xe,_e.width,_e.height,_e.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,ze,$e,_e.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,_e.width,_e.height,_e.depth,0,ze,$e,_e.data);else if(y.isFramebufferTexture){if(be)if(U)t.texStorage2D(i.TEXTURE_2D,Ge,Xe,_e.width,_e.height);else{let xe=_e.width,le=_e.height;for(let Ye=0;Ye<Ge;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,Xe,xe,le,0,ze,$e,null),xe>>=1,le>>=1}}else if(ot.length>0){if(U&&be){let xe=je(ot[0]);t.texStorage2D(i.TEXTURE_2D,Ge,Xe,xe.width,xe.height)}for(let xe=0,le=ot.length;xe<le;xe++)De=ot[xe],U?ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ze,$e,De):t.texImage2D(i.TEXTURE_2D,xe,Xe,ze,$e,De);y.generateMipmaps=!1}else if(U){if(be){let xe=je(_e);t.texStorage2D(i.TEXTURE_2D,Ge,Xe,xe.width,xe.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ze,$e,_e)}else t.texImage2D(i.TEXTURE_2D,0,Xe,ze,$e,_e);_(y)&&p(j),de.__version=te.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function oe(T,y,V){if(y.image.length!==6)return;let j=gt(T,y),ue=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+V);let te=n.get(ue);if(ue.version!==te.__version||j===!0){t.activeTexture(i.TEXTURE0+V);let de=Ft.getPrimaries(Ft.workingColorSpace),ge=y.colorSpace===zs?null:Ft.getPrimaries(y.colorSpace),me=y.colorSpace===zs||de===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let qe=y.isCompressedTexture||y.image[0].isCompressedTexture,_e=y.image[0]&&y.image[0].isDataTexture,ze=[];for(let le=0;le<6;le++)!qe&&!_e?ze[le]=x(y.image[le],!0,s.maxCubemapSize):ze[le]=_e?y.image[le].image:y.image[le],ze[le]=ft(y,ze[le]);let $e=ze[0],Xe=r.convert(y.format,y.colorSpace),De=r.convert(y.type),ot=M(y.internalFormat,Xe,De,y.colorSpace),U=y.isVideoTexture!==!0,be=te.__version===void 0||j===!0,ve=ue.dataReady,Ge=I(y,$e);at(i.TEXTURE_CUBE_MAP,y);let xe;if(qe){U&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ot,$e.width,$e.height);for(let le=0;le<6;le++){xe=ze[le].mipmaps;for(let Ye=0;Ye<xe.length;Ye++){let Ze=xe[Ye];y.format!==Nn?Xe!==null?U?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ye,0,0,Ze.width,Ze.height,Xe,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ye,ot,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ye,0,0,Ze.width,Ze.height,Xe,De,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ye,ot,Ze.width,Ze.height,0,Xe,De,Ze.data)}}}else{if(xe=y.mipmaps,U&&be){xe.length>0&&Ge++;let le=je(ze[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ot,le.width,le.height)}for(let le=0;le<6;le++)if(_e){U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ze[le].width,ze[le].height,Xe,De,ze[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ot,ze[le].width,ze[le].height,0,Xe,De,ze[le].data);for(let Ye=0;Ye<xe.length;Ye++){let Ct=xe[Ye].image[le].image;U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ye+1,0,0,Ct.width,Ct.height,Xe,De,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ye+1,ot,Ct.width,Ct.height,0,Xe,De,Ct.data)}}else{U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Xe,De,ze[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ot,Xe,De,ze[le]);for(let Ye=0;Ye<xe.length;Ye++){let Ze=xe[Ye];U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ye+1,0,0,Xe,De,Ze.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ye+1,ot,Xe,De,Ze.image[le])}}}_(y)&&p(i.TEXTURE_CUBE_MAP),te.__version=ue.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Ie(T,y,V,j,ue,te){let de=r.convert(V.format,V.colorSpace),ge=r.convert(V.type),me=M(V.internalFormat,de,ge,V.colorSpace),qe=n.get(y),_e=n.get(V);if(_e.__renderTarget=y,!qe.__hasExternalTextures){let ze=Math.max(1,y.width>>te),$e=Math.max(1,y.height>>te);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,te,me,ze,$e,y.depth,0,de,ge,null):t.texImage2D(ue,te,me,ze,$e,0,de,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ue,_e.__webglTexture,0,Te(y)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ue,_e.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(T,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let j=y.depthTexture,ue=j&&j.isDepthTexture?j.type:null,te=v(y.stencilBuffer,ue),de=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=Te(y);pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,te,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,te,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,te,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,T)}else{let j=y.textures;for(let ue=0;ue<j.length;ue++){let te=j[ue],de=r.convert(te.format,te.colorSpace),ge=r.convert(te.type),me=M(te.internalFormat,de,ge,te.colorSpace),qe=Te(y);V&&pe(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,me,y.width,y.height):pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,me,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,me,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);let ue=j.__webglTexture,te=Te(y);if(y.depthTexture.format===Ua)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(y.depthTexture.format===to)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function _t(T){let y=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){let ue=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",ue)};j.addEventListener("dispose",ue),y.__depthDisposeCallback=ue}y.__boundDepthTexture=j}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let j=T.texture.mipmaps;j&&j.length>0?ke(y.__webglFramebuffer[0],T):ke(y.__webglFramebuffer,T)}else if(V){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=i.createRenderbuffer(),Pe(y.__webglDepthbuffer[j],T,!1);else{let ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=y.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,te)}}else{let j=T.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Pe(y.__webglDepthbuffer,T,!1);else{let ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(T,y,V){let j=n.get(T);y!==void 0&&Ie(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&_t(T)}function R(T){let y=T.texture,V=n.get(T),j=n.get(y);T.addEventListener("dispose",F);let ue=T.textures,te=T.isWebGLCubeRenderTarget===!0,de=ue.length>1;if(de||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=y.version,a.memory.textures++),te){V.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[ge]=[];for(let me=0;me<y.mipmaps.length;me++)V.__webglFramebuffer[ge][me]=i.createFramebuffer()}else V.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let ge=0;ge<y.mipmaps.length;ge++)V.__webglFramebuffer[ge]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(de)for(let ge=0,me=ue.length;ge<me;ge++){let qe=n.get(ue[ge]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&pe(T)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ge=0;ge<ue.length;ge++){let me=ue[ge];V.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ge]);let qe=r.convert(me.format,me.colorSpace),_e=r.convert(me.type),ze=M(me.internalFormat,qe,_e,me.colorSpace,T.isXRRenderTarget===!0),$e=Te(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,ze,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,V.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),at(i.TEXTURE_CUBE_MAP,y);for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)Ie(V.__webglFramebuffer[ge][me],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,me);else Ie(V.__webglFramebuffer[ge],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);_(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let ge=0,me=ue.length;ge<me;ge++){let qe=ue[ge],_e=n.get(qe),ze=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ze=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ze,_e.__webglTexture),at(ze,qe),Ie(V.__webglFramebuffer,T,qe,i.COLOR_ATTACHMENT0+ge,ze,0),_(qe)&&p(ze)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ge=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),at(ge,y),y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)Ie(V.__webglFramebuffer[me],T,y,i.COLOR_ATTACHMENT0,ge,me);else Ie(V.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,ge,0);_(y)&&p(ge),t.unbindTexture()}T.depthBuffer&&_t(T)}function K(T){let y=T.textures;for(let V=0,j=y.length;V<j;V++){let ue=y[V];if(_(ue)){let te=C(T),de=n.get(ue).__webglTexture;t.bindTexture(te,de),p(te),t.unbindTexture()}}}let re=[],ee=[];function ae(T){if(T.samples>0){if(pe(T)===!1){let y=T.textures,V=T.width,j=T.height,ue=i.COLOR_BUFFER_BIT,te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(T),ge=y.length>1;if(ge)for(let qe=0;qe<y.length;qe++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);let me=T.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let qe=0;qe<y.length;qe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[qe]);let _e=n.get(y[qe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,ue,i.NEAREST),c===!0&&(re.length=0,ee.length=0,re.push(i.COLOR_ATTACHMENT0+qe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(re.push(te),ee.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let qe=0;qe<y.length;qe++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,de.__webglColorRenderbuffer[qe]);let _e=n.get(y[qe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Te(T){return Math.min(s.maxSamples,T.samples)}function pe(T){let y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Me(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function ft(T,y){let V=T.colorSpace,j=T.format,ue=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==Yr&&V!==zs&&(Ft.getTransfer(V)===kt?(j!==Nn||ue!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function je(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=J,this.setTexture2DArray=X,this.setTexture3D=fe,this.setTextureCube=Q,this.rebindTextures=ut,this.setupRenderTarget=R,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=pe}function QE(i,e){function t(n,s=zs){let r,a=Ft.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===ph)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ff)return i.BYTE;if(n===pf)return i.SHORT;if(n===Ka)return i.UNSIGNED_SHORT;if(n===fh)return i.INT;if(n===xr)return i.UNSIGNED_INT;if(n===fs)return i.FLOAT;if(n===Qa)return i.HALF_FLOAT;if(n===gf)return i.ALPHA;if(n===xf)return i.RGB;if(n===Nn)return i.RGBA;if(n===Ua)return i.DEPTH_COMPONENT;if(n===to)return i.DEPTH_STENCIL;if(n===yf)return i.RED;if(n===_h)return i.RED_INTEGER;if(n===vf)return i.RG;if(n===gh)return i.RG_INTEGER;if(n===xh)return i.RGBA_INTEGER;if(n===wl||n===Ml||n===El||n===Tl)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yh||n===vh||n===bh||n===Sh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wh||n===Mh||n===Eh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wh||n===Mh)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Th||n===Ah||n===Ch||n===Rh||n===Ph||n===Ih||n===Dh||n===Lh||n===Fh||n===Uh||n===Nh||n===Oh||n===Bh||n===kh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Th)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ah)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ch)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ph)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ih)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zh||n===Hh||n===Vh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zh)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gh||n===Wh||n===qh||n===Xh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var eT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tT=`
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

}`,Vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new al(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:eT,fragmentShader:tT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Li(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gf=class extends Ns{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",_=new Vf,p={},C=t.getContextAttributes(),M=null,v=null,I=[],P=[],F=new Le,O=null,E=new Si;E.viewport=new Bt;let S=new Si;S.viewport=new Bt;let L=[E,S],z=new Qc,H=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let oe=I[q];return oe===void 0&&(oe=new za,I[q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(q){let oe=I[q];return oe===void 0&&(oe=new za,I[q]=oe),oe.getGripSpace()},this.getHand=function(q){let oe=I[q];return oe===void 0&&(oe=new za,I[q]=oe),oe.getHandSpace()};function J(q){let oe=P.indexOf(q.inputSource);if(oe===-1)return;let Ie=I[oe];Ie!==void 0&&(Ie.update(q.inputSource,q.frame,l||a),Ie.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",fe);for(let q=0;q<I.length;q++){let oe=P[q];oe!==null&&(P[q]=null,I[q].disconnect(oe))}H=null,Z=null,_.reset();for(let q in p)delete p[q];e.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",fe),C.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(F),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Pe=null,ke=null;C.depth&&(ke=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=C.stencil?to:Ua,Pe=C.stencil?eo:xr);let _t={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(_t),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new us(f.textureWidth,f.textureHeight,{format:Nn,type:Qn,depthTexture:new rl(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ie={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new us(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function fe(q){for(let oe=0;oe<q.removed.length;oe++){let Ie=q.removed[oe],Pe=P.indexOf(Ie);Pe>=0&&(P[Pe]=null,I[Pe].disconnect(Ie))}for(let oe=0;oe<q.added.length;oe++){let Ie=q.added[oe],Pe=P.indexOf(Ie);if(Pe===-1){for(let _t=0;_t<I.length;_t++)if(_t>=P.length){P.push(Ie),Pe=_t;break}else if(P[_t]===null){P[_t]=Ie,Pe=_t;break}if(Pe===-1)break}let ke=I[Pe];ke&&ke.connect(Ie)}}let Q=new N,we=new N;function Ce(q,oe,Ie){Q.setFromMatrixPosition(oe.matrixWorld),we.setFromMatrixPosition(Ie.matrixWorld);let Pe=Q.distanceTo(we),ke=oe.projectionMatrix.elements,_t=Ie.projectionMatrix.elements,ut=ke[14]/(ke[10]-1),R=ke[14]/(ke[10]+1),K=(ke[9]+1)/ke[5],re=(ke[9]-1)/ke[5],ee=(ke[8]-1)/ke[0],ae=(_t[8]+1)/_t[0],Te=ut*ee,pe=ut*ae,Me=Pe/(-ee+ae),ft=Me*-ee;if(oe.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ft),q.translateZ(Me),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ke[10]===-1)q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let je=ut+Me,T=R+Me,y=Te-ft,V=pe+(Pe-ft),j=K*R/T*je,ue=re*R/T*je;q.projectionMatrix.makePerspective(y,V,j,ue,je,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Ne(q,oe){oe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(oe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let oe=q.near,Ie=q.far;_.texture!==null&&(_.depthNear>0&&(oe=_.depthNear),_.depthFar>0&&(Ie=_.depthFar)),z.near=S.near=E.near=oe,z.far=S.far=E.far=Ie,(H!==z.near||Z!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,Z=z.far),z.layers.mask=q.layers.mask|6,E.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;let Pe=q.parent,ke=z.cameras;Ne(z,Pe);for(let _t=0;_t<ke.length;_t++)Ne(ke[_t],Pe);ke.length===2?Ce(z,E,S):z.projectionMatrix.copy(E.projectionMatrix),at(q,z,Pe)};function at(q,oe,Ie){Ie===null?q.matrix.copy(oe.matrixWorld):(q.matrix.copy(Ie.matrixWorld),q.matrix.invert(),q.matrix.multiply(oe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=$o*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(q){return p[q]};let gt=null;function Be(q,oe){if(h=oe.getViewerPose(l||a),g=oe,h!==null){let Ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Pe=!1;Ie.length!==z.cameras.length&&(z.cameras.length=0,Pe=!0);for(let R=0;R<Ie.length;R++){let K=Ie[R],re=null;if(d!==null)re=d.getViewport(K);else{let ae=u.getViewSubImage(f,K);re=ae.viewport,R===0&&(e.setRenderTargetTextures(v,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(v))}let ee=L[R];ee===void 0&&(ee=new Si,ee.layers.enable(R),ee.viewport=new Bt,L[R]=ee),ee.matrix.fromArray(K.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(K.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(re.x,re.y,re.width,re.height),R===0&&(z.matrix.copy(ee.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Pe===!0&&z.cameras.push(ee)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let R=u.getDepthInformation(Ie[0]);R&&R.isValid&&R.texture&&_.init(R,s.renderState)}if(ke&&ke.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let R=0;R<Ie.length;R++){let K=Ie[R].camera;if(K){let re=p[K];re||(re=new al,p[K]=re);let ee=u.getCameraImage(K);re.sourceTexture=ee}}}}for(let Ie=0;Ie<I.length;Ie++){let Pe=P[Ie],ke=I[Ie];Pe!==null&&ke!==void 0&&ke.update(Pe,oe,l||a)}gt&&gt(q,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ve=new ng;Ve.setAnimationLoop(Be),this.setAnimationLoop=function(q){gt=q},this.dispose=function(){}}},ea=new vn,iT=new Jt;function nT(i,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,Ef(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,C,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(_,p):p.isMeshToonMaterial?(r(_,p),u(_,p)):p.isMeshPhongMaterial?(r(_,p),h(_,p)):p.isMeshStandardMaterial?(r(_,p),f(_,p),p.isMeshPhysicalMaterial&&d(_,p,v)):p.isMeshMatcapMaterial?(r(_,p),g(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),x(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?c(_,p,C,M):p.isSpriteMaterial?l(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===en&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===en&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let C=e.get(p),M=C.envMap,v=C.envMapRotation;M&&(_.envMap.value=M,ea.copy(v),ea.x*=-1,ea.y*=-1,ea.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ea.y*=-1,ea.z*=-1),_.envMapRotation.value.setFromMatrix4(iT.makeRotationFromEuler(ea)),_.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function c(_,p,C,M){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*C,_.scale.value=M*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function l(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function u(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function d(_,p,C){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=C.texture,_.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function x(_,p){let C=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(C.matrixWorld),_.nearDistance.value=C.shadow.camera.near,_.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sT(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,M){let v=M.program;n.uniformBlockBinding(C,v)}function l(C,M){let v=s[C.id];v===void 0&&(g(C),v=h(C),s[C.id]=v,C.addEventListener("dispose",_));let I=M.program;n.updateUBOMapping(C,I);let P=e.render.frame;r[C.id]!==P&&(f(C),r[C.id]=P)}function h(C){let M=u();C.__bindingPointIndex=M;let v=i.createBuffer(),I=C.__size,P=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){let M=s[C.id],v=C.uniforms,I=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,F=v.length;P<F;P++){let O=Array.isArray(v[P])?v[P]:[v[P]];for(let E=0,S=O.length;E<S;E++){let L=O[E];if(d(L,P,E,I)===!0){let z=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],Z=0;for(let J=0;J<H.length;J++){let X=H[J],fe=x(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,z+Z,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,Z),Z+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(C,M,v,I){let P=C.value,F=M+"_"+v;if(I[F]===void 0)return typeof P=="number"||typeof P=="boolean"?I[F]=P:I[F]=P.clone(),!0;{let O=I[F];if(typeof P=="number"||typeof P=="boolean"){if(O!==P)return I[F]=P,!0}else if(O.equals(P)===!1)return O.copy(P),!0}return!1}function g(C){let M=C.uniforms,v=0,I=16;for(let F=0,O=M.length;F<O;F++){let E=Array.isArray(M[F])?M[F]:[M[F]];for(let S=0,L=E.length;S<L;S++){let z=E[S],H=Array.isArray(z.value)?z.value:[z.value];for(let Z=0,J=H.length;Z<J;Z++){let X=H[Z],fe=x(X),Q=v%I,we=Q%fe.boundary,Ce=Q+we;v+=we,Ce!==0&&I-Ce<fe.storage&&(v+=I-Ce),z.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=fe.storage}}}let P=v%I;return P>0&&(v+=I-P),C.__size=v,C.__cache={},this}function x(C){let M={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(M.boundary=4,M.storage=4):C.isVector2?(M.boundary=8,M.storage=8):C.isVector3||C.isColor?(M.boundary=16,M.storage=12):C.isVector4?(M.boundary=16,M.storage=16):C.isMatrix3?(M.boundary=48,M.storage=48):C.isMatrix4?(M.boundary=64,M.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),M}function _(C){let M=C.target;M.removeEventListener("dispose",_);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let C in s)i.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Zh=class{constructor(e={}){let{canvas:t=E0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),_=null,p=null,C=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,I=!1;this._outputColorSpace=Di;let P=0,F=0,O=null,E=-1,S=null,L=new Bt,z=new Bt,H=null,Z=new Et(0),J=0,X=t.width,fe=t.height,Q=1,we=null,Ce=null,Ne=new Bt(0,0,X,fe),at=new Bt(0,0,X,fe),gt=!1,Be=new Ha,Ve=!1,q=!1,oe=new Jt,Ie=new N,Pe=new Bt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function ut(){return O===null?Q:1}let R=n;function K(b,B){return t.getContext(b,B)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eh}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",xe,!1),R===null){let B="webgl2";if(R=K(B,b),R===null)throw K(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let re,ee,ae,Te,pe,Me,ft,je,T,y,V,j,ue,te,de,ge,me,qe,_e,ze,$e,Xe,De,ot;function U(){re=new SM(R),re.init(),Xe=new QE(R,re),ee=new mM(R,re,e,Xe),ae=new ZE(R,re),ee.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),Te=new EM(R),pe=new BE,Me=new KE(R,re,ae,pe,ee,Xe,Te),ft=new gM(v),je=new bM(v),T=new I1(R),De=new fM(R,T),y=new wM(R,T,Te,De),V=new AM(R,y,T,Te),_e=new TM(R,ee,Me),ge=new _M(pe),j=new OE(v,ft,je,re,ee,De,ge),ue=new nT(v,pe),te=new zE,de=new XE(re),qe=new dM(v,ft,je,ae,V,d,c),me=new $E(v,V,ee),ot=new sT(R,Te,ee,ae),ze=new pM(R,re,Te),$e=new MM(R,re,Te),Te.programs=j.programs,v.capabilities=ee,v.extensions=re,v.properties=pe,v.renderLists=te,v.shadowMap=me,v.state=ae,v.info=Te}U();let be=new Gf(v,R);this.xr=be,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let b=re.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=re.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(b){b!==void 0&&(Q=b,this.setSize(X,fe,!1))},this.getSize=function(b){return b.set(X,fe)},this.setSize=function(b,B,Y=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,fe=B,t.width=Math.floor(b*Q),t.height=Math.floor(B*Q),Y===!0&&(t.style.width=b+"px",t.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(X*Q,fe*Q).floor()},this.setDrawingBufferSize=function(b,B,Y){X=b,fe=B,Q=Y,t.width=Math.floor(b*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Ne)},this.setViewport=function(b,B,Y,$){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,B,Y,$),ae.viewport(L.copy(Ne).multiplyScalar(Q).round())},this.getScissor=function(b){return b.copy(at)},this.setScissor=function(b,B,Y,$){b.isVector4?at.set(b.x,b.y,b.z,b.w):at.set(b,B,Y,$),ae.scissor(z.copy(at).multiplyScalar(Q).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(b){ae.setScissorTest(gt=b)},this.setOpaqueSort=function(b){we=b},this.setTransparentSort=function(b){Ce=b},this.getClearColor=function(b){return b.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,Y=!0){let $=0;if(b){let k=!1;if(O!==null){let ye=O.texture.format;k=ye===xh||ye===gh||ye===_h}if(k){let ye=O.texture.type,Ue=ye===Qn||ye===xr||ye===Ka||ye===eo||ye===ph||ye===mh,We=qe.getClearColor(),Oe=qe.getClearAlpha(),it=We.r,et=We.g,Ke=We.b;Ue?(g[0]=it,g[1]=et,g[2]=Ke,g[3]=Oe,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=it,x[1]=et,x[2]=Ke,x[3]=Oe,R.clearBufferiv(R.COLOR,0,x))}else $|=R.COLOR_BUFFER_BIT}B&&($|=R.DEPTH_BUFFER_BIT),Y&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),qe.dispose(),te.dispose(),de.dispose(),pe.dispose(),ft.dispose(),je.dispose(),V.dispose(),De.dispose(),ot.dispose(),j.dispose(),be.dispose(),be.removeEventListener("sessionstart",nn),be.removeEventListener("sessionend",ya),zt.stop()};function ve(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let b=Te.autoReset,B=me.enabled,Y=me.autoUpdate,$=me.needsUpdate,k=me.type;U(),Te.autoReset=b,me.enabled=B,me.autoUpdate=Y,me.needsUpdate=$,me.type=k}function xe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function le(b){let B=b.target;B.removeEventListener("dispose",le),Ye(B)}function Ye(b){Ze(b),pe.remove(b)}function Ze(b){let B=pe.get(b).programs;B!==void 0&&(B.forEach(function(Y){j.releaseProgram(Y)}),b.isShaderMaterial&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,Y,$,k,ye){B===null&&(B=ke);let Ue=k.isMesh&&k.matrixWorld.determinant()<0,We=Qs(b,B,Y,$,k);ae.setMaterial($,Ue);let Oe=Y.index,it=1;if($.wireframe===!0){if(Oe=y.getWireframeAttribute(Y),Oe===void 0)return;it=2}let et=Y.drawRange,Ke=Y.attributes.position,mt=et.start*it,Pt=(et.start+et.count)*it;ye!==null&&(mt=Math.max(mt,ye.start*it),Pt=Math.min(Pt,(ye.start+ye.count)*it)),Oe!==null?(mt=Math.max(mt,0),Pt=Math.min(Pt,Oe.count)):Ke!=null&&(mt=Math.max(mt,0),Pt=Math.min(Pt,Ke.count));let It=Pt-mt;if(It<0||It===1/0)return;De.setup(k,$,We,Y,Oe);let Dt,wt=ze;if(Oe!==null&&(Dt=T.get(Oe),wt=$e,wt.setIndex(Dt)),k.isMesh)$.wireframe===!0?(ae.setLineWidth($.wireframeLinewidth*ut()),wt.setMode(R.LINES)):wt.setMode(R.TRIANGLES);else if(k.isLine){let Je=$.linewidth;Je===void 0&&(Je=1),ae.setLineWidth(Je*ut()),k.isLineSegments?wt.setMode(R.LINES):k.isLineLoop?wt.setMode(R.LINE_LOOP):wt.setMode(R.LINE_STRIP)}else k.isPoints?wt.setMode(R.POINTS):k.isSprite&&wt.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Na("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))wt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Je=k._multiDrawStarts,Gt=k._multiDrawCounts,yt=k._multiDrawCount,Ut=Oe?T.get(Oe).bytesPerElement:1,mn=pe.get($).currentProgram.getUniforms();for(let Qt=0;Qt<yt;Qt++)mn.setValue(R,"_gl_DrawID",Qt),wt.render(Je[Qt]/Ut,Gt[Qt])}else if(k.isInstancedMesh)wt.renderInstances(mt,It,k.count);else if(Y.isInstancedBufferGeometry){let Je=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Gt=Math.min(Y.instanceCount,Je);wt.renderInstances(mt,It,Gt)}else wt.render(mt,It)};function Ct(b,B,Y){b.transparent===!0&&b.side===cn&&b.forceSinglePass===!1?(b.side=en,b.needsUpdate=!0,ni(b,B,Y),b.side=Us,b.needsUpdate=!0,ni(b,B,Y),b.side=cn):ni(b,B,Y)}this.compile=function(b,B,Y=null){Y===null&&(Y=b),p=de.get(Y),p.init(B),M.push(p),Y.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),b!==Y&&b.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let $=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ye=k.material;if(ye)if(Array.isArray(ye))for(let Ue=0;Ue<ye.length;Ue++){let We=ye[Ue];Ct(We,Y,k),$.add(We)}else Ct(ye,Y,k),$.add(ye)}),p=M.pop(),$},this.compileAsync=function(b,B,Y=null){let $=this.compile(b,B,Y);return new Promise(k=>{function ye(){if($.forEach(function(Ue){pe.get(Ue).currentProgram.isReady()&&$.delete(Ue)}),$.size===0){k(b);return}setTimeout(ye,10)}re.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let pt=null;function Ji(b){pt&&pt(b)}function nn(){zt.stop()}function ya(){zt.start()}let zt=new ng;zt.setAnimationLoop(Ji),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(b){pt=b,be.setAnimationLoop(b),b===null?zt.stop():zt.start()},be.addEventListener("sessionstart",nn),be.addEventListener("sessionend",ya),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(B),B=be.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,B,O),p=de.get(b,M.length),p.init(B),M.push(p),oe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Be.setFromProjectionMatrix(oe,Kn,B.reversedDepth),q=this.localClippingEnabled,Ve=ge.init(this.clippingPlanes,q),_=te.get(b,C.length),_.init(),C.push(_),be.enabled===!0&&be.isPresenting===!0){let ye=v.xr.getDepthSensingMesh();ye!==null&&fn(ye,B,-1/0,v.sortObjects)}fn(b,B,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(we,Ce),_t=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,_t&&qe.addToRenderList(_,b),this.info.render.frame++,Ve===!0&&ge.beginShadows();let Y=p.state.shadowsArray;me.render(Y,b,B),Ve===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=_.opaque,k=_.transmissive;if(p.setupLights(),B.isArrayCamera){let ye=B.cameras;if(k.length>0)for(let Ue=0,We=ye.length;Ue<We;Ue++){let Oe=ye[Ue];os($,k,b,Oe)}_t&&qe.render(b);for(let Ue=0,We=ye.length;Ue<We;Ue++){let Oe=ye[Ue];Rn(_,b,Oe,Oe.viewport)}}else k.length>0&&os($,k,b,B),_t&&qe.render(b),Rn(_,b,B);O!==null&&F===0&&(Me.updateMultisampleRenderTarget(O),Me.updateRenderTargetMipmap(O)),b.isScene===!0&&b.onAfterRender(v,b,B),De.resetDefaultState(),E=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],Ve===!0&&ge.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?_=C[C.length-1]:_=null};function fn(b,B,Y,$){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Be.intersectsSprite(b)){$&&Pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(oe);let Ue=V.update(b),We=b.material;We.visible&&_.push(b,Ue,We,Y,Pe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Be.intersectsObject(b))){let Ue=V.update(b),We=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pe.copy(b.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Pe.copy(Ue.boundingSphere.center)),Pe.applyMatrix4(b.matrixWorld).applyMatrix4(oe)),Array.isArray(We)){let Oe=Ue.groups;for(let it=0,et=Oe.length;it<et;it++){let Ke=Oe[it],mt=We[Ke.materialIndex];mt&&mt.visible&&_.push(b,Ue,mt,Y,Pe.z,Ke)}}else We.visible&&_.push(b,Ue,We,Y,Pe.z,null)}}let ye=b.children;for(let Ue=0,We=ye.length;Ue<We;Ue++)fn(ye[Ue],B,Y,$)}function Rn(b,B,Y,$){let k=b.opaque,ye=b.transmissive,Ue=b.transparent;p.setupLightsView(Y),Ve===!0&&ge.setGlobalState(v.clippingPlanes,Y),$&&ae.viewport(L.copy($)),k.length>0&&oi(k,B,Y),ye.length>0&&oi(ye,B,Y),Ue.length>0&&oi(Ue,B,Y),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function os(b,B,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new us(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Qa:Qn,minFilter:gr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let ye=p.state.transmissionRenderTarget[$.id],Ue=$.viewport||L;ye.setSize(Ue.z*v.transmissionResolutionScale,Ue.w*v.transmissionResolutionScale);let We=v.getRenderTarget(),Oe=v.getActiveCubeFace(),it=v.getActiveMipmapLevel();v.setRenderTarget(ye),v.getClearColor(Z),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),_t&&qe.render(Y);let et=v.toneMapping;v.toneMapping=ks;let Ke=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Ve===!0&&ge.setGlobalState(v.clippingPlanes,$),oi(b,Y,$),Me.updateMultisampleRenderTarget(ye),Me.updateRenderTargetMipmap(ye),re.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Pt=0,It=B.length;Pt<It;Pt++){let Dt=B[Pt],wt=Dt.object,Je=Dt.geometry,Gt=Dt.material,yt=Dt.group;if(Gt.side===cn&&wt.layers.test($.layers)){let Ut=Gt.side;Gt.side=en,Gt.needsUpdate=!0,sn(wt,Y,$,Je,Gt,yt),Gt.side=Ut,Gt.needsUpdate=!0,mt=!0}}mt===!0&&(Me.updateMultisampleRenderTarget(ye),Me.updateRenderTargetMipmap(ye))}v.setRenderTarget(We,Oe,it),v.setClearColor(Z,J),Ke!==void 0&&($.viewport=Ke),v.toneMapping=et}function oi(b,B,Y){let $=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ye=b.length;k<ye;k++){let Ue=b[k],We=Ue.object,Oe=Ue.geometry,it=Ue.group,et=Ue.material;et.allowOverride===!0&&$!==null&&(et=$),We.layers.test(Y.layers)&&sn(We,B,Y,Oe,et,it)}}function sn(b,B,Y,$,k,ye){b.onBeforeRender(v,B,Y,$,k,ye),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(v,B,Y,$,b,ye),k.transparent===!0&&k.side===cn&&k.forceSinglePass===!1?(k.side=en,k.needsUpdate=!0,v.renderBufferDirect(Y,B,$,k,b,ye),k.side=Us,k.needsUpdate=!0,v.renderBufferDirect(Y,B,$,k,b,ye),k.side=cn):v.renderBufferDirect(Y,B,$,k,b,ye),b.onAfterRender(v,B,Y,$,k,ye)}function ni(b,B,Y){B.isScene!==!0&&(B=ke);let $=pe.get(b),k=p.state.lights,ye=p.state.shadowsArray,Ue=k.state.version,We=j.getParameters(b,k.state,ye,B,Y),Oe=j.getProgramCacheKey(We),it=$.programs;$.environment=b.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(b.isMeshStandardMaterial?je:ft).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,it===void 0&&(b.addEventListener("dispose",le),it=new Map,$.programs=it);let et=it.get(Oe);if(et!==void 0){if($.currentProgram===et&&$.lightsStateVersion===Ue)return Pi(b,We),et}else We.uniforms=j.getUniforms(b),b.onBeforeCompile(We,v),et=j.acquireProgram(We,Oe),it.set(Oe,et),$.uniforms=We.uniforms;let Ke=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ke.clippingPlanes=ge.uniform),Pi(b,We),$.needsLights=pn(b),$.lightsStateVersion=Ue,$.needsLights&&(Ke.ambientLightColor.value=k.state.ambient,Ke.lightProbe.value=k.state.probe,Ke.directionalLights.value=k.state.directional,Ke.directionalLightShadows.value=k.state.directionalShadow,Ke.spotLights.value=k.state.spot,Ke.spotLightShadows.value=k.state.spotShadow,Ke.rectAreaLights.value=k.state.rectArea,Ke.ltc_1.value=k.state.rectAreaLTC1,Ke.ltc_2.value=k.state.rectAreaLTC2,Ke.pointLights.value=k.state.point,Ke.pointLightShadows.value=k.state.pointShadow,Ke.hemisphereLights.value=k.state.hemi,Ke.directionalShadowMap.value=k.state.directionalShadowMap,Ke.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ke.spotShadowMap.value=k.state.spotShadowMap,Ke.spotLightMatrix.value=k.state.spotLightMatrix,Ke.spotLightMap.value=k.state.spotLightMap,Ke.pointShadowMap.value=k.state.pointShadowMap,Ke.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=et,$.uniformsList=null,et}function Pn(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=ro.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Pi(b,B){let Y=pe.get(b);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Qs(b,B,Y,$,k){B.isScene!==!0&&(B=ke),Me.resetTextureUnits();let ye=B.fog,Ue=$.isMeshStandardMaterial?B.environment:null,We=O===null?v.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Yr,Oe=($.isMeshStandardMaterial?je:ft).get($.envMap||Ue),it=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,et=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ke=!!Y.morphAttributes.position,mt=!!Y.morphAttributes.normal,Pt=!!Y.morphAttributes.color,It=ks;$.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(It=v.toneMapping);let Dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wt=Dt!==void 0?Dt.length:0,Je=pe.get($),Gt=p.state.lights;if(Ve===!0&&(q===!0||b!==S)){let ei=b===S&&$.id===E;ge.setState($,b,ei)}let yt=!1;$.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Gt.state.version||Je.outputColorSpace!==We||k.isBatchedMesh&&Je.batching===!1||!k.isBatchedMesh&&Je.batching===!0||k.isBatchedMesh&&Je.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Je.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Je.instancing===!1||!k.isInstancedMesh&&Je.instancing===!0||k.isSkinnedMesh&&Je.skinning===!1||!k.isSkinnedMesh&&Je.skinning===!0||k.isInstancedMesh&&Je.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Je.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Je.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Je.instancingMorph===!1&&k.morphTexture!==null||Je.envMap!==Oe||$.fog===!0&&Je.fog!==ye||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ge.numPlanes||Je.numIntersection!==ge.numIntersection)||Je.vertexAlphas!==it||Je.vertexTangents!==et||Je.morphTargets!==Ke||Je.morphNormals!==mt||Je.morphColors!==Pt||Je.toneMapping!==It||Je.morphTargetsCount!==wt)&&(yt=!0):(yt=!0,Je.__version=$.version);let Ut=Je.currentProgram;yt===!0&&(Ut=ni($,B,k));let mn=!1,Qt=!1,Ui=!1,Lt=Ut.getUniforms(),fi=Je.uniforms;if(ae.useProgram(Ut.program)&&(mn=!0,Qt=!0,Ui=!0),$.id!==E&&(E=$.id,Qt=!0),mn||S!==b){ae.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Lt.setValue(R,"projectionMatrix",b.projectionMatrix),Lt.setValue(R,"viewMatrix",b.matrixWorldInverse);let si=Lt.map.cameraPosition;si!==void 0&&si.setValue(R,Ie.setFromMatrixPosition(b.matrixWorld)),ee.logarithmicDepthBuffer&&Lt.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Lt.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Qt=!0,Ui=!0)}if(k.isSkinnedMesh){Lt.setOptional(R,k,"bindMatrix"),Lt.setOptional(R,k,"bindMatrixInverse");let ei=k.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),Lt.setValue(R,"boneTexture",ei.boneTexture,Me))}k.isBatchedMesh&&(Lt.setOptional(R,k,"batchingTexture"),Lt.setValue(R,"batchingTexture",k._matricesTexture,Me),Lt.setOptional(R,k,"batchingIdTexture"),Lt.setValue(R,"batchingIdTexture",k._indirectTexture,Me),Lt.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&Lt.setValue(R,"batchingColorTexture",k._colorsTexture,Me));let Ii=Y.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&_e.update(k,Y,Ut),(Qt||Je.receiveShadow!==k.receiveShadow)&&(Je.receiveShadow=k.receiveShadow,Lt.setValue(R,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(fi.envMap.value=Oe,fi.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(fi.envMapIntensity.value=B.environmentIntensity),Qt&&(Lt.setValue(R,"toneMappingExposure",v.toneMappingExposure),Je.needsLights&&Fo(fi,Ui),ye&&$.fog===!0&&ue.refreshFogUniforms(fi,ye),ue.refreshMaterialUniforms(fi,$,Q,fe,p.state.transmissionRenderTarget[b.id]),ro.upload(R,Pn(Je),fi,Me)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ro.upload(R,Pn(Je),fi,Me),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Lt.setValue(R,"center",k.center),Lt.setValue(R,"modelViewMatrix",k.modelViewMatrix),Lt.setValue(R,"normalMatrix",k.normalMatrix),Lt.setValue(R,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let ei=$.uniformsGroups;for(let si=0,Zi=ei.length;si<Zi;si++){let vi=ei[si];ot.update(vi,Ut),ot.bind(vi,Ut)}}return Ut}function Fo(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function pn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,B,Y){let $=pe.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),pe.get(b.texture).__webglTexture=B,pe.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let Y=pe.get(b);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0};let ls=R.createFramebuffer();this.setRenderTarget=function(b,B=0,Y=0){O=b,P=B,F=Y;let $=!0,k=null,ye=!1,Ue=!1;if(b){let Oe=pe.get(b);if(Oe.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(Oe.__webglFramebuffer===void 0)Me.setupRenderTarget(b);else if(Oe.__hasExternalTextures)Me.rebindTextures(b,pe.get(b.texture).__webglTexture,pe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ke=b.depthTexture;if(Oe.__boundDepthTexture!==Ke){if(Ke!==null&&pe.has(Ke)&&(b.width!==Ke.image.width||b.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(b)}}let it=b.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Ue=!0);let et=pe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(et[B])?k=et[B][Y]:k=et[B],ye=!0):b.samples>0&&Me.useMultisampledRTT(b)===!1?k=pe.get(b).__webglMultisampledFramebuffer:Array.isArray(et)?k=et[Y]:k=et,L.copy(b.viewport),z.copy(b.scissor),H=b.scissorTest}else L.copy(Ne).multiplyScalar(Q).floor(),z.copy(at).multiplyScalar(Q).floor(),H=gt;if(Y!==0&&(k=ls),ae.bindFramebuffer(R.FRAMEBUFFER,k)&&$&&ae.drawBuffers(b,k),ae.viewport(L),ae.scissor(z),ae.setScissorTest(H),ye){let Oe=pe.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,Oe.__webglTexture,Y)}else if(Ue){let Oe=B;for(let it=0;it<b.textures.length;it++){let et=pe.get(b.textures[it]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+it,et.__webglTexture,Y,Oe)}}else if(b!==null&&Y!==0){let Oe=pe.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Oe.__webglTexture,Y)}E=-1},this.readRenderTargetPixels=function(b,B,Y,$,k,ye,Ue,We=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){ae.bindFramebuffer(R.FRAMEBUFFER,Oe);try{let it=b.textures[We],et=it.format,Ke=it.type;if(!ee.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-$&&Y>=0&&Y<=b.height-k&&(b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+We),R.readPixels(B,Y,$,k,Xe.convert(et),Xe.convert(Ke),ye))}finally{let it=O!==null?pe.get(O).__webglFramebuffer:null;ae.bindFramebuffer(R.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(b,B,Y,$,k,ye,Ue,We=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe)if(B>=0&&B<=b.width-$&&Y>=0&&Y<=b.height-k){ae.bindFramebuffer(R.FRAMEBUFFER,Oe);let it=b.textures[We],et=it.format,Ke=it.type;if(!ee.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,mt),R.bufferData(R.PIXEL_PACK_BUFFER,ye.byteLength,R.STREAM_READ),b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+We),R.readPixels(B,Y,$,k,Xe.convert(et),Xe.convert(Ke),0);let Pt=O!==null?pe.get(O).__webglFramebuffer:null;ae.bindFramebuffer(R.FRAMEBUFFER,Pt);let It=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await T0(R,It,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,mt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ye),R.deleteBuffer(mt),R.deleteSync(It),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,Y=0){let $=Math.pow(2,-Y),k=Math.floor(b.image.width*$),ye=Math.floor(b.image.height*$),Ue=B!==null?B.x:0,We=B!==null?B.y:0;Me.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,Ue,We,k,ye),ae.unbindTexture()};let jn=R.createFramebuffer(),As=R.createFramebuffer();this.copyTextureToTexture=function(b,B,Y=null,$=null,k=0,ye=null){ye===null&&(k!==0?(Na("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=k,k=0):ye=0);let Ue,We,Oe,it,et,Ke,mt,Pt,It,Dt=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(Y!==null)Ue=Y.max.x-Y.min.x,We=Y.max.y-Y.min.y,Oe=Y.isBox3?Y.max.z-Y.min.z:1,it=Y.min.x,et=Y.min.y,Ke=Y.isBox3?Y.min.z:0;else{let Ii=Math.pow(2,-k);Ue=Math.floor(Dt.width*Ii),We=Math.floor(Dt.height*Ii),b.isDataArrayTexture?Oe=Dt.depth:b.isData3DTexture?Oe=Math.floor(Dt.depth*Ii):Oe=1,it=0,et=0,Ke=0}$!==null?(mt=$.x,Pt=$.y,It=$.z):(mt=0,Pt=0,It=0);let wt=Xe.convert(B.format),Je=Xe.convert(B.type),Gt;B.isData3DTexture?(Me.setTexture3D(B,0),Gt=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Me.setTexture2DArray(B,0),Gt=R.TEXTURE_2D_ARRAY):(Me.setTexture2D(B,0),Gt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let yt=R.getParameter(R.UNPACK_ROW_LENGTH),Ut=R.getParameter(R.UNPACK_IMAGE_HEIGHT),mn=R.getParameter(R.UNPACK_SKIP_PIXELS),Qt=R.getParameter(R.UNPACK_SKIP_ROWS),Ui=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Dt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Dt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,it),R.pixelStorei(R.UNPACK_SKIP_ROWS,et),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ke);let Lt=b.isDataArrayTexture||b.isData3DTexture,fi=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let Ii=pe.get(b),ei=pe.get(B),si=pe.get(Ii.__renderTarget),Zi=pe.get(ei.__renderTarget);ae.bindFramebuffer(R.READ_FRAMEBUFFER,si.__webglFramebuffer),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let vi=0;vi<Oe;vi++)Lt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pe.get(b).__webglTexture,k,Ke+vi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pe.get(B).__webglTexture,ye,It+vi)),R.blitFramebuffer(it,et,Ue,We,mt,Pt,Ue,We,R.DEPTH_BUFFER_BIT,R.NEAREST);ae.bindFramebuffer(R.READ_FRAMEBUFFER,null),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||pe.has(b)){let Ii=pe.get(b),ei=pe.get(B);ae.bindFramebuffer(R.READ_FRAMEBUFFER,jn),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,As);for(let si=0;si<Oe;si++)Lt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ii.__webglTexture,k,Ke+si):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ii.__webglTexture,k),fi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ei.__webglTexture,ye,It+si):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ei.__webglTexture,ye),k!==0?R.blitFramebuffer(it,et,Ue,We,mt,Pt,Ue,We,R.COLOR_BUFFER_BIT,R.NEAREST):fi?R.copyTexSubImage3D(Gt,ye,mt,Pt,It+si,it,et,Ue,We):R.copyTexSubImage2D(Gt,ye,mt,Pt,it,et,Ue,We);ae.bindFramebuffer(R.READ_FRAMEBUFFER,null),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else fi?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Gt,ye,mt,Pt,It,Ue,We,Oe,wt,Je,Dt.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Gt,ye,mt,Pt,It,Ue,We,Oe,wt,Dt.data):R.texSubImage3D(Gt,ye,mt,Pt,It,Ue,We,Oe,wt,Je,Dt):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ye,mt,Pt,Ue,We,wt,Je,Dt.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ye,mt,Pt,Dt.width,Dt.height,wt,Dt.data):R.texSubImage2D(R.TEXTURE_2D,ye,mt,Pt,Ue,We,wt,Je,Dt);R.pixelStorei(R.UNPACK_ROW_LENGTH,yt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ut),R.pixelStorei(R.UNPACK_SKIP_PIXELS,mn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Qt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ui),ye===0&&B.generateMipmaps&&R.generateMipmap(Gt),ae.unbindTexture()},this.initRenderTarget=function(b){pe.get(b).__webglFramebuffer===void 0&&Me.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Me.setTextureCube(b,0):b.isData3DTexture?Me.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Me.setTexture2DArray(b,0):Me.setTexture2D(b,0),ae.unbindTexture()},this.resetState=function(){P=0,F=0,O=null,ae.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var ci=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]};function hi(i,e=0,t=e){let n=new sl(i);return n.colorSpace=Di,n.anisotropy=8,e&&(n.wrapS=n.wrapT=Fa,n.repeat.set(e,t)),n}var cg=7,On=()=>(cg=cg*16807%2147483647)/2147483647;function hg(){let[i,e]=ci(256,256);e.fillStyle="#76552c",e.fillRect(0,0,256,256);let t=(n,s)=>{for(let[r,a]of[[62,"#40281a"],[50,"#94642e"],[36,"#b39763"],[22,"#6a3a20"],[9,"#b39763"]])e.fillStyle=a,e.beginPath(),e.roundRect(n-r,s-r,r*2,r*2,r*.82),e.fill()};for(let[n,s]of[[64,64],[192,192],[64,320],[64,192],[192,64]])t(n,s);return i}function na(i="#7a4a26",e="#4d2a12",t=0){let[n,s]=ci(512,512);s.fillStyle=i,s.fillRect(0,0,512,512),s.strokeStyle=e;for(let r=0;r<150;r++){let a=On()*512,o=On()*14;s.globalAlpha=.05+On()*.2,s.lineWidth=.6+On()*2.4,s.beginPath(),s.moveTo(0,a),s.bezierCurveTo(170,a+o,340,a-o,512,a),s.stroke()}s.globalAlpha=.75,s.fillStyle="#1c0d05";for(let r=0;r<t;r++)s.fillRect(0,r*512/t,512,4);return n}function ug(){let[i,e]=ci(512,512);e.fillStyle="#7c3f17",e.fillRect(0,0,512,512);let t=["#a9581f","#c6752b","#5d2c10","#8d4a1c","#d08a3e"];e.lineWidth=2;for(let n=0;n<9e3;n++){let s=On()*512,r=On()*512,a=On()*6.3;e.strokeStyle=t[n%5],e.globalAlpha=.55,e.beginPath(),e.moveTo(s,r),e.lineTo(s+Math.cos(a)*8,r+Math.sin(a)*8),e.stroke()}return i}function dg(){let[i,e]=ci(512,512);[[256,"#3a1d0e"],[236,"#d9812a"],[196,"#f0d9a8"],[160,"#8e3b16"],[118,"#e3a63f"],[74,"#3a1d0e"],[36,"#d9812a"]].forEach(([t,n])=>{e.fillStyle=n,e.beginPath(),e.arc(256,256,t,0,7),e.fill()}),e.globalAlpha=.12;for(let t=0;t<5e3;t++)e.fillStyle=t%2?"#000":"#fff",e.fillRect(On()*512,On()*512,2,5);return i}function fg(i){let[e,t]=ci(256,320),n=t.createLinearGradient(0,0,0,320),s=i<5||i>=20?["#050a1c","#16244a"]:i<7?["#33406e","#f0a26a"]:i<17?["#4b93d1","#c9e4f2"]:i<19?["#46558f","#f28a4a"]:["#141c40","#7a4a62"];if(n.addColorStop(0,s[0]),n.addColorStop(1,s[1]),t.fillStyle=n,t.fillRect(0,0,256,320),i<5||i>=19)for(let r=0;r<60;r++)t.fillStyle=`rgba(255,255,255,${.3+On()*.7})`,t.fillRect(On()*256,On()*210,1.6,1.6);t.fillStyle=i<6||i>=19?"#04070f":"#2f4a2c",t.beginPath(),t.moveTo(0,320);for(let r=0;r<=256;r+=8)t.lineTo(r,262+Math.sin(r/17)*9+Math.sin(r/7)*5);return t.lineTo(256,320),t.fill(),e}function pg(i,e){let[t,n]=ci(380,500);n.fillStyle="#f0e4c4",n.fillRect(0,0,380,500),n.textAlign="center",n.fillStyle="#2c1a0f";let s=50;do n.font=`800 ${--s}px "Avenir Next Condensed", Arial, sans-serif`;while(s>20&&n.measureText(i.name.toUpperCase()).width>340);return n.fillText(i.name.toUpperCase(),190,70,340),Qh.forEach((r,a)=>{n.fillStyle=r,n.fillRect(0,96+a*8,380,6)}),e&&!i.own?n.drawImage(e,i.at%6*360,Math.floor(i.at/6)*270,360,270,20,146,340,255):(n.fillStyle="#c8452b",n.fillRect(20,146,340,255)),n.fillStyle="#2c1a0f",n.font='700 32px "Avenir Next Condensed", Arial, sans-serif',n.fillText(i.manual?"GAME MANUAL":"CONTROLS",190,458),t}function mg(i,e){let[t,n]=ci(256,256);n.textAlign="center",n.textBaseline="middle";for(let{n:s,label:r,turn:a}of i){let o=128-Math.sin(a)*104,c=128-Math.cos(a)*104;s===e&&(n.fillStyle="#ffb43c",n.beginPath(),n.arc(o,c,23,0,7),n.fill()),n.fillStyle=s===e?"#241006":"#f3e6c8",n.font=`800 ${r?25:34}px "Avenir Next", Arial, sans-serif`,n.fillText(r??s,o,c+1)}return t}function _g(){let[i,e]=ci(360,480);e.fillStyle="#c8452b",e.fillRect(0,0,360,480),e.textAlign="center",e.fillStyle="#fff1cf",e.font='900 78px "Avenir Next Condensed", Arial, sans-serif',e.fillText("WHAT'S ON",180,92,325),e.fillStyle="#17120f",e.beginPath(),e.roundRect(50,140,260,200,34),e.fill(),e.fillStyle="#b9d9cf",e.beginPath(),e.roundRect(68,158,176,164,28),e.fill(),e.fillStyle="#ffb43c";for(let t of[190,235])e.beginPath(),e.arc(277,t,15,0,7),e.fill();return e.fillStyle="#17120f",e.font="800 70px Georgia, serif",e.fillText("4-9",156,264),e.fillStyle="#fff1cf",e.font='700 34px "Avenir Next Condensed", Arial, sans-serif',e.fillText("FILMS AND CHANNELS",180,415,325),i}function gg(i,e,t){let[n,s]=ci(360,480),r=t?'900 74px "Avenir Next Condensed", Arial, sans-serif':"700 60px Georgia, serif";if(s.fillStyle=t?"#1f6f6a":"#e6dcc0",s.fillRect(0,0,360,480),s.textAlign="center",s.fillStyle=t?"#ffd891":"#221a14",s.font=r,s.fillText(i,180,78,330),t)["#c8452b","#e38b2c","#f0c04a"].forEach((a,o)=>{s.fillStyle=a,s.beginPath(),s.arc(180,320,130-o*34,0,7),s.fill()}),s.fillStyle="#17120f",s.fillRect(166,215,28,120),s.beginPath(),s.roundRect(100,325,160,80,12),s.fill(),s.fillStyle="#d6301a",s.beginPath(),s.arc(128,350,14,0,7),s.fill(),s.fillStyle="#ffd891",s.font='700 24px "Avenir Next Condensed", Arial, sans-serif',s.fillText(e,180,455,330);else{s.fillRect(20,100,320,3),s.font="700 36px Georgia, serif",s.fillText("WHO TAPS ON",180,148,320),s.fillText("A DEAD WIRE?",180,188,320),s.fillStyle="#8b8068",s.fillRect(20,210,205,130);for(let a=0;a<22;a++)for(let[o,c,l]of[[20,97,12],[128,97,12],[238,102,0]])a>=l&&s.fillRect(o,216+a*11,c-a*13%17,4)}return n}var Qh=["#c8452b","#e38b2c","#f0c04a","#3f8f86"];function xg({name:i,count:e}){let[t,n]=ci(360,384);n.drawImage(na("#9a5f30","#542c10"),0,0,360,384),n.strokeStyle="#3a1d0a",n.lineWidth=6,n.strokeRect(12,12,336,360),n.fillStyle="#b99a52",n.fillRect(24,44,312,200),n.fillStyle="#f3e6c8",n.fillRect(36,56,288,176),n.fillStyle="#2c1a0f",n.textAlign="center";let s=c=>`800 ${c}px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif`,r=i.toUpperCase().split(" "),a=[""];n.font=s(62);for(let c of r){let l=(a.at(-1)+" "+c).trim();n.measureText(l).width>268&&a.at(-1)?a.push(c):a[a.length-1]=l}let o=a.length>2?[a[0],a.slice(1).join(" ")]:a;return o.forEach((c,l)=>n.fillText(c,180,132+(l-(o.length-1)/2)*56,268)),n.font='600 32px "Avenir Next Condensed", Arial, sans-serif',n.fillText(e===1?"1 cartridge":`${e} cartridges`,180,218,268),t}function yg(i,e){let[t,n]=ci(864,120);if(n.fillStyle="#f3e6c8",n.fillRect(0,0,864,120),n.strokeStyle="#c8452b",n.lineWidth=6,n.strokeRect(9,9,846,102),n.fillStyle="#2c1a0f",n.textAlign="center",n.textBaseline="middle",n.font='800 62px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif',n.fillText(i.toUpperCase(),432,64,e?600:800),e){n.fillStyle="#c8452b";for(let s of[-1,1])n.beginPath(),n.moveTo(432+s*385,60),n.lineTo(432+s*345,34),n.lineTo(432+s*345,86),n.fill()}return t}function vg(i,e){if(i.blank){let[a,o]=ci(360,384);return o.fillStyle="#f7f1e1",o.fillRect(0,0,360,384),o.strokeStyle="#b9ac8f",o.lineWidth=3,o.setLineDash([14,10]),o.strokeRect(16,16,328,352),o.setLineDash([]),o.fillStyle="#23409a",o.textAlign="center",o.font='700 66px "Marker Felt", "Comic Sans MS", "Segoe Print", cursive',o.fillText("LOAD",180,102,300),o.fillText("YOUR OWN",180,176,300),o.strokeStyle="#c8452b",o.lineWidth=20,o.lineCap="round",o.beginPath(),o.moveTo(180,222),o.lineTo(180,332),o.moveTo(125,277),o.lineTo(235,277),o.stroke(),a}let[t,n]=ci(360,384);n.fillStyle="#14100d",n.fillRect(0,0,360,384),n.fillStyle="#f3e6c8";let s=38,r=(i.short??i.name).toUpperCase();do n.font=`800 ${--s}px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif`;while(s>17&&n.measureText(r).width>332);if(n.textBaseline="middle",n.fillText(r,14,42,332),Qh.forEach((a,o)=>{n.fillStyle=a,n.fillRect(0,78+o*7,360,5)}),e&&!i.own)n.drawImage(e,i.at%6*360,Math.floor(i.at/6)*270,360,270,0,110,360,270);else{let a=parseInt(i.id.slice(-2),16)||0;n.fillStyle=["#e9d9b4","#d9e0c4","#e6cdb8","#cddcdc"][a>>6],n.fillRect(0,110,360,270),Qh.map((o,c)=>Qh[(c+a)%4]).forEach((o,c)=>{n.strokeStyle=o,n.lineWidth=17,n.beginPath(),n.arc(180,390,190-c*24,Math.PI,0),n.stroke()}),n.fillStyle="#4a2a14",n.font='700 24px "Avenir Next Condensed", Arial, sans-serif',n.textAlign="center",n.fillText("YOUR OWN CARTRIDGE",180,150)}return t}var hn=matchMedia("(prefers-reduced-motion: reduce)"),At=(i,e,t)=>new N(i,e,t),bg=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,eu={couch:{at:At(.26,.93,0),wide:4.3,high:2.12,from:At(0,.2,1),tall:{at:At(0,.95,0),wide:1.5,high:1.9}},tv:{at:At(-.07,.905,.1),wide:1,high:.8,from:At(0,0,1),still:!0,tall:{at:At(-.09,.905,.1),wide:.86,high:.7}},full:{at:At(-.1,.905,.06),wide:.75,high:.59,from:At(0,0,1),still:!0},radio:{at:At(-.04,1.44,.05),wide:.95,high:.52,from:At(0,.05,1)},shelf:{at:At(1.7,1.17,-.3),wide:1.42,high:1.68,from:At(-.06,.02,1)},console:{at:At(0,.6,.75),wide:1.25,high:.95,from:At(0,.55,1),tall:{wide:.95}}},tu=6,Mn={w:.185,h:.205,d:.036};function Sg(i,e,t,n){n.forEach((D,G)=>{D.turn=2.2-G*4.4/(n.length-1)});let s=new Zh({canvas:i,antialias:!0,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=th,s.toneMapping=ch,s.toneMappingExposure=1.15;let r=new nl;r.background=new Et("#0d0705");let a=new Si(34,1,.05,20),o=[],c=[],l=D=>new $a({roughness:.75,...D}),h=(D,G,ne,m,A,w=r)=>{let W=new Li(D,G);return W.position.set(ne,m,A),W.castShadow=W.receiveShadow=!0,w.add(W),W},u=(D,G,ne,m,A,w,W,ce)=>h(new Un(D,G,ne),m,A,w,W,ce),f=(D,G,ne,m,A,w,W,ce=D)=>h(new Ga(D,ce,G,24),ne,m,A,w,W),d=(D,G,ne,m,A,w,W,ce,he=r)=>{let Re=new Os,Qe=D/2,Tt=G/2;Re.moveTo(-Qe+m,-Tt),Re.lineTo(Qe-m,-Tt),Re.quadraticCurveTo(Qe,-Tt,Qe,-Tt+m),Re.lineTo(Qe,Tt-m),Re.quadraticCurveTo(Qe,Tt,Qe-m,Tt),Re.lineTo(-Qe+m,Tt),Re.quadraticCurveTo(-Qe,Tt,-Qe,Tt-m),Re.lineTo(-Qe,-Tt+m),Re.quadraticCurveTo(-Qe,-Tt,-Qe+m,-Tt);let ht=new Ya(Re,{depth:ne-.02,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:3});return ht.translate(0,0,-(ne-.02)/2),h(ht,A,w,W,ce,he)},g=(D,G,ne,m,A,w,W,ce,he=r)=>{let Re=new Li(new Un(ne,m,A),new Ki({visible:!1}));return Re.position.set(w,W,ce),Re.userData={act:D,name:G},he.add(Re),c.push(Re),Re},x=hi(na()),_=l({map:x,roughness:.5}),p=l({color:"#17120f",roughness:.55}),C=l({color:"#d9ccb0",roughness:.6}),M=l({color:"#c9c4bb",roughness:.28,metalness:.85}),v=l({map:hi(na("#5a3217","#2c1406",8),1,1)});h(new wi(9,3.4),l({map:hi(hg(),15,5.7),roughness:.95}),0,1.7,-.55);let I=u(9,.62,.03,l({map:hi(na("#5a3217","#2c1406",0),5,1),roughness:.6}),0,.31,-.53);I.castShadow=!1,u(9,.035,.06,_,0,.635,-.52);let P=h(new wi(9,6),l({map:hi(ug(),7,5),roughness:1}),0,0,2.3);P.rotation.x=-Math.PI/2;let F=h(new Va(1.15,60),l({map:hi(dg()),roughness:1}),0,.006,1.1);F.rotation.x=-Math.PI/2;let O=new Ki;h(new wi(.72,.9),O,-1.72,1.55,-.535).castShadow=!1;for(let[D,G,ne,m]of[[.8,.05,0,.46],[.8,.05,0,-.46],[.05,.96,-.38,0],[.05,.96,.38,0],[.03,.9,0,0],[.72,.03,0,.08]])u(D,G,.05,C,-1.72+ne,1.55+m,-.52);let E=l({color:"#c2621d",roughness:1,side:cn}),S=[];for(let D of[-1,1]){let G=new wi(.34,1.3,40,1),ne=G.attributes.position;for(let A=0;A<ne.count;A++)ne.setZ(A,Math.sin(ne.getX(A)*95)*.022);G.computeVertexNormals();let m=h(G,E,-1.72+D*.52,1.46,-.46);m.userData.s=D,S.push(m)}g("curtains","The curtains",1.4,1.3,.04,-1.72,1.46,-.44);let L=new _r("#cfe2ff",0,3.2,1.5);L.position.set(-1.72,1.5,.1),r.add(L);let z=0,H=1;f(.012,1.5,M,-1.72,2.12,-.45).rotation.z=Math.PI/2;let Z=()=>{let D=(Date.now()/36e5+8)%24,G=hi(fg(D));H=D>=6&&D<18.5?1:.06,O.map?.dispose(),O.map=G,O.needsUpdate=!0};Z(),setInterval(Z,6e5),u(2.3,.4,.5,_,0,.3,-.24);for(let D of[-.75,0,.75])u(.7,.3,.02,v,D,.3,.015),f(.014,.03,M,D+.28,.3,.035).rotation.x=Math.PI/2;for(let D of[-1,1])for(let G of[-.4,-.06])f(.022,.12,p,D,.05,G,r,.013);let J=new Ht;J.position.set(0,.905,-.2),r.add(J),d(1.12,.76,.46,.05,_,0,0,0,J),d(.82,.66,.03,.06,p,-.1,0,.235,J),d(.2,.64,.03,.02,l({color:"#2a211b",roughness:.4}),.425,0,.235,J);for(let D of[-.4,.4])f(.02,.05,p,D,-.39,.1,J);let X=[.205,.035].map((D,G)=>{let ne=new Ht;return ne.position.set(.425,D,.27),J.add(ne),f(.047,.04,C,0,0,0,ne).rotation.x=Math.PI/2,u(.014,.082,.02,M,0,0,.026,ne),u(.012,.02,.006,l({color:"#d6301a"}),0,.029,.037,ne),g(G?"louder":"channel",G?"Volume":"Next channel",.09,.09,.1,0,0,0,ne),ne}),fe=new Ki({transparent:!0}),Q=h(new wi(.19,.19),fe,.425,.205,.262,J);Q.castShadow=Q.receiveShadow=!1;for(let D of n)g("tune:"+D.n,`Channel ${D.label??D.n}: ${D.name}`,.044,.044,.03,.425-Math.sin(D.turn)*.077,.205+Math.cos(D.turn)*.077,.27,J);let we=0;for(let D=0;D<8;D++)u(.14,.007,.01,p,.425,-.075-D*.02,.255,J);let Ce=(D,G,ne,m,A,w,W)=>{let[ce,he]=ci(64,64);he.fillStyle="#ffd891",he.beginPath(),he.arc(32,32,31,0,7),he.fill(),he.fillStyle="#241006",he.font="italic 800 50px Georgia, serif",he.textAlign="center",he.textBaseline="middle",he.fillText("i",30,34);let Re=h(new Va(ne,32),new Ki({map:hi(ce),transparent:!0}),m,A,w,W);Re.castShadow=!1,g(D,G,ne*2.6,ne*2.6,.03,m,A,w,W)};Ce("info:tv","About what is on",.03,.425,-.27,.262,J);let Ne=new wi(.76,.6,32,24),at=Ne.attributes.position;for(let D=0;D<at.count;D++){let G=at.getX(D)/.38,ne=at.getY(D)/.3;at.setZ(D,.022*(1-(G*G+ne*ne)/2))}let gt=hi(e);gt.generateMipmaps=!1,gt.minFilter=on;let Be=new bn({uniforms:{map:{value:gt},power:{value:0},snow:{value:0},time:{value:0},bar:{value:0},noise:{value:0},grey:{value:0}},vertexShader:"varying vec2 at; void main(){ at=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
    }`});h(Ne,Be,-.1,0,.253,J).castShadow=!1,g("screen","The television",.76,.6,.03,-.1,0,.26,J);let Ve=new _r("#fff",0,5,1.6);Ve.position.set(-.1,.9,.55),r.add(Ve);let q=new Ht;q.position.set(-.05,1.415,-.2),r.add(q),d(.66,.24,.2,.035,l({color:"#a8431c",roughness:.38}),0,0,0,q),d(.6,.19,.01,.02,C,0,0,.1,q);for(let D of[-.24,.24])f(.012,.025,p,D,-.12,0,q);let oe=hi(t);oe.generateMipmaps=!1,oe.minFilter=on;let Ie=new Ki({map:oe,toneMapped:!1});h(new wi(.42,.158),Ie,-.075,0,.1165,q).castShadow=!1,u(.436,.172,.008,p,-.075,0,.111,q);let Pe=new Ht;Pe.position.set(.22,.035,.125),q.add(Pe),f(.042,.03,p,0,0,0,Pe).rotation.x=Math.PI/2,u(.008,.035,.01,C,0,.018,.016,Pe);for(let D=0;D<5;D++)u(.1,.006,.008,p,.22,-.035-D*.012,.113,q);Ce("info:radio","About this song",.015,.277,.073,.118,q);let ke=f(.004,.5,M,.24,.33,-.06,q);ke.rotation.z=-.4,ke.position.x=.35,h(new fr(.011),M,.448,.56,-.06,q),g("radio","The radio",.66,.24,.24,0,0,0,q);let _t=[0,1,2].flatMap(D=>[-1,1].map(G=>{let ne=new Li(new ja(.4+D*.1,.005,8,40,.75),new Ki({color:"#ffc45a",transparent:!0,opacity:0,toneMapped:!1}));return ne.rotation.z=(G<0?Math.PI:0)-.375,ne.position.z=.02,ne.userData.i=D,q.add(ne),ne})),ut=new _r("#ffae4a",0,1.6,1.8);ut.position.set(0,.05,.35),q.add(ut);let R=new Ht;R.position.set(0,.36,1.02),r.add(R),d(2.14,.045,.62,.02,_,-.02,0,0,R);for(let D of[-.98,.94])for(let G of[-.24,.24])f(.022,.36,_,D,-.18,G,R,.014);let K=new Ht;K.position.set(-.04,.03,-.02),R.add(K);let re=new Os;[[-.19,0],[.2,0],[.2,.055],[.05,.075],[-.04,.125],[-.19,.125]].forEach(([D,G],ne)=>ne?re.lineTo(D,G):re.moveTo(D,G));let ee=new Ya(re,{depth:.68,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2});ee.translate(0,0,-.34),ee.rotateY(-Math.PI/2),h(ee,p,0,0,0,K),u(.68,.045,.012,l({map:hi(na("#9a5f30","#542c10"),2,.3),roughness:.4}),0,.03,.208,K);for(let D=0;D<9;D++)u(.66,.004,.006,l({color:"#2b2420"}),0,.077-D*.0019,.065+D*.0145,K);u(.24,.006,.06,l({color:"#050403"}),0,.13,-.085,K);let ae=["power","color","left","right","select","reset"],Te={power:"Power",color:"Colour or black and white",left:"Left difficulty",right:"Right difficulty",select:"Game select",reset:"Game reset"},pe=["POWER","COLOUR","LEFT","RIGHT","SELECT","RESET"],Me={};ae.forEach((D,G)=>{let ne=[-.29,-.23,-.165,.165,.23,.29][G],m=new Ht;m.position.set(ne,.128,-.105),K.add(m),f(.016,.008,M,0,0,0,m);let A=new Ht;m.add(A),f(.0065,.05,M,0,.026,0,A,.0045),A.rotation.x=-.42,Me[D]={lever:A,to:-.42},g("switch:"+D,Te[D],.06,.09,.13,0,.03,.02,m);let[w,W]=ci(128,32);W.fillStyle="#e8dcc0",W.font="700 23px Arial",W.textAlign="center",W.fillText(pe[G],64,24);let ce=h(new wi(.058,.0145),new Ki({map:hi(w),transparent:!0}),ne,.1275,-.062,K);ce.rotation.x=-Math.PI/2,ce.castShadow=!1});let ft=h(new fr(.006),new Ki({color:"#3a0a06",toneMapped:!1}),-.29,.13,-.15,K);g("console","The console",.68,.1,.25,0,.05,.11,K);let je=new Ht;je.position.set(-.56,.03,.08),R.add(je),d(.17,.17,.05,.012,p,0,.025,0,je).rotation.x=-Math.PI/2,h(new ja(.055,.005,8,32),l({color:"#b5371d"}),0,.052,.005,je).rotation.x=Math.PI/2;let T=f(.017,.016,l({color:"#d6301a",roughness:.35}),-.06,.056,-.06,je),y=new Ht;y.position.y=.05,je.add(y),f(.012,.14,p,0,.07,0,y,.019),h(new fr(.014),p,0,.14,0,y);for(let[D,G,ne,m,A,w,W,ce]of[["up","Push forward",.05,.14,.05,0,.13,0],["up","Push forward",.08,.05,.07,0,.06,-.085],["left","Left",.075,.06,.12,-.072,.045,.022],["right","Right",.075,.06,.16,.072,.045,0],["down","Pull back",.08,.075,.08,0,.035,.08],["fire","Fire",.056,.05,.056,-.062,.062,-.062]])g("joy:"+D,G,ne,m,A,w,W,ce,je);let V=[["up",0,-1,0],["down",0,1,Math.PI],["left",-1,0,Math.PI/2],["right",1,0,-Math.PI/2]].map(([D,G,ne,m])=>{let A=new Os;A.moveTo(0,.024),A.lineTo(.022,-.012),A.lineTo(-.022,-.012);let w=new Li(new _l(A),new Ki({color:"#ffd891",transparent:!0,opacity:0,toneMapped:!1}));return w.rotation.set(-Math.PI/2,0,m),w.position.set(G*.118,ne<0?.075:.03,ne*.118),w.userData.id=D,je.add(w),w}),j={x:0,z:0,vx:0,vz:0},ue=new Ht;ue.position.set(-.84,.095,.03),ue.rotation.set(-1,.1,.06),ue.visible=!1,R.add(ue);let te=l({roughness:.5}),de=l({color:"#e9dfc4"});h(new Un(.19,.25,.008),[de,de,de,de,te,de],0,0,0,ue),g("manual","Read the manual",.2,.26,.03,0,0,0,ue);let ge=null,me=new Ht;me.position.set(.87,.085,.05),me.rotation.set(-1.05,-.08,-.08),R.add(me),h(new Un(.17,.227,.008),[de,de,de,de,l({map:hi(_g()),roughness:.4}),de],0,0,0,me),g("guide","The TV guide",.18,.24,.03,0,0,0,me);let qe=(...D)=>h(new gl(new qa(D),40,.006,6),p,0,0,0);qe(At(-.5,.41,1.02),At(-.42,.395,.86),At(-.3,.39,.8),At(-.22,.42,.82)),qe(At(.2,.44,.82),At(.3,.4,.74),At(.42,.392,.8),At(.52,.41,.95)),qe(At(.6,.41,.95),At(.66,.39,.74),At(.72,.1,.62),At(.8,.02,.4),At(.98,.06,.1),At(1,.5,-.3));let _e=new Ht;_e.position.set(.555,.05,.05),_e.rotation.x=.25,R.add(_e),d(.3,.17,.05,.015,C,0,.012,0,_e).rotation.x=-Math.PI/2;let[ze,$e]=ci(512,256);$e.fillStyle="#d9ccb0",$e.fillRect(0,0,512,256),$e.fillStyle="#241a14",$e.font='800 50px "Avenir Next Condensed", Arial, sans-serif',$e.textAlign="center",["RADIO","TV","GAMES"].forEach((D,G)=>$e.fillText(D,92+G*164,50,150)),$e.font="700 24px Arial",$e.fillText("SWITCHBOX",256,234),$e.beginPath(),$e.roundRect(50,126,412,44,14),$e.fill();let Xe=h(new wi(.28,.14),l({map:hi(ze)}),0,.0385,0,_e);Xe.rotation.x=-Math.PI/2;let De=u(.03,.03,.034,l({color:"#d6301a",roughness:.35}),0,.05,.012,_e),ot={radio:-.09,tv:0,games:.09};for(let[D,G]of Object.entries(ot))g("turn:"+D,{radio:"Turn the switch to Radio",tv:"Turn the switch to TV",games:"Turn the switch to Games"}[D],.09,.07,.16,G,.04,0,_e);let U=new Ht;U.position.set(-1.12,0,.12),r.add(U),f(.15,.03,M,0,.015,0,U),f(.012,1.3,M,0,.65,0,U);let be=l({color:"#e0892f",emissive:"#e07a1e",emissiveIntensity:.9,side:cn});h(new Ga(.13,.22,.27,40,1,!0),be,0,1.36,0,U).castShadow=!1,g("lamp","The lamp",.36,.28,.3,0,1.36,0,U);let ve=new Za("#ffd3a0",9,7,1.15,.8,1.4);ve.position.set(-1,2.25,1.5),ve.target.position.set(.35,.5,-.1),ve.castShadow=!0,ve.shadow.mapSize.set(2048,2048),ve.shadow.bias=-4e-4,ve.shadow.normalBias=.02,r.add(ve,ve.target);let Ge=new _r("#ffb970",1.6,3,1.7);Ge.position.set(-1.12,1.4,.2),r.add(Ge);let xe=new yl("#ffd9a8","#3a1c0c",.55);r.add(xe);let le=new Ht;le.position.set(.86,.5,-.2),r.add(le),f(.075,.13,l({color:"#d98a2b"}),0,.065,0,le,.055);let Ye=l({color:"#3f6b2c",side:cn,roughness:.9});for(let D=0;D<15;D++){let G=new wi(.035,.32,1,8),ne=G.attributes.position;for(let A=0;A<ne.count;A++){let w=(ne.getY(A)+.16)/.32;ne.setX(A,ne.getX(A)*Math.sin(w*2.7+.35)),ne.setZ(A,w*w*.15),ne.setY(A,w*.3)}G.computeVertexNormals();let m=h(G,Ye,0,.12,0,le);m.rotation.y=D*2.4,m.scale.setScalar(.5+D*7%5*.11)}[["paper","The Daily Switch","All the news from every year at once",.3,.4,-.84,-.4],["magazine","Fire Button","MAKE YOUR OWN ATARI THINGS",.22,.293,-.76,-.1]].forEach(([D,G,ne,m,A,w,W],ce)=>{let he=new Ht;he.position.set(w,.5+A/2,W),he.rotation.set(-.2,.12-ce*.05,0),r.add(he);let Re=l({map:hi(gg(G,ne,!!ce)),roughness:ce?.4:.95}),Qe=l({color:"#cfc4a6"});h(new Un(m,A,ce?.006:.014),[Qe,Qe,Qe,Qe,Re,Qe],0,0,0,he),g("read:"+D,G,m,A,.03,0,0,0,he)});let Ze=new Ht;Ze.position.set(1.7,1.12,-.42),r.add(Ze);let Ct=new Za("#ffe2b4",7,4,.75,.9,1.5);Ct.position.set(1.7,2.35,1.25),Ct.target=Ze,r.add(Ct);let pt=new Map,Ji=l({color:"#1d1916",roughness:.6}),nn=l({color:"#cfc4ab",roughness:.6}),ya=l({color:"#23493f",roughness:1}),zt=l({map:hi(na("#9a5f30","#542c10")),roughness:.45}),fn=Mn.w+.025,Rn=Mn.h+.036,os=tu*fn+.05,oi=D=>D*Rn+.03,sn=0,ni=[],Pn=null,Pi=null,Qs=(D,G)=>{G.remove(D),D.traverse(ne=>ne.geometry?.dispose())};function Fo(D){if(D===sn)return;ni.forEach(ne=>Qs(ne,Ze)),ni=[],sn=D;let G=oi(D);for(let ne of[-1,1])ni.push(u(.025,G,.17,_,ne*os/2,0,0,Ze));for(let ne=0;ne<=sn;ne++)ni.push(u(os,.018,.17,_,0,G/2-ne*Rn-.008,0,Ze));ni.push(u(os,G,.01,v,0,0,-.08,Ze)),pn.position.y=G/2+.055,As.scale.y=G,eu.shelf.high=G+.2}let pn=new Ht,ls=l({roughness:.5});Ze.add(pn),u(.62,.1,.02,zt,0,0,.03,pn),h(new wi(.6,.0833),ls,0,0,.0412,pn).castShadow=!1;let jn=[-1,1].map(D=>g("shelf:"+D,D<0?"The shelf before":"The next shelf",.12,.11,.04,D*.25,0,.04,pn)),As=g("closed:","Close the drawer",os,1,.02,0,0,.13,Ze);As.userData.off=!0;let b=(D,G,ne,m)=>At((D%ne-(ne-1)/2)*fn,m/2-.02-(Math.floor(D/ne)+1)*Rn+.018+Mn.h/2,.015),B=D=>{D.art.map?.dispose(),D.art.map=D.art.emissiveMap=hi(D.cart.drawer?xg(D.cart):vg(D.cart,ge)),D.art.needsUpdate=!0,D.painted=D.cart.name+"|"+(D.cart.count??""),D.hit.userData.name=D.cart.drawer?`${D.cart.name}: ${D.cart.count===1?"1 cartridge":D.cart.count+" cartridges"}. Open the drawer`:D.cart.name};function Y(D){let G=pt.get(D.id);if(G)return G.cart=D,G.painted!==D.name+"|"+(D.count??"")&&B(G),G;let ne=new Ht,m=new $a({roughness:.45,emissive:"#ffffff",emissiveIntensity:.1}),A=D.drawer?.1:Mn.d;return r.add(ne),D.drawer?(u(Mn.w+.012,Mn.h+.008,A,zt,0,0,0,ne),h(new fr(.013,20,14),M,0,-.068,A/2+.014,ne)):d(Mn.w-.02,Mn.h-.02,Mn.d,.008,D.blank?nn:Ji,0,0,0,ne),h(new wi(Mn.w-.022,Mn.h-.03),m,0,0,A/2+.0012,ne).castShadow=!1,ne.position.copy(Ze.position),G={cart:D,g:ne,art:m,hit:g("cart:"+D.id,D.name,Mn.w,Mn.h,A+.02,0,0,0,ne),state:"shelf",home:null,t:1,match:!0,up:0,size:1},G.hit.userData.off=!0,pt.set(D.id,G),B(G),G}function $({name:D,items:G,drawer:ne,many:m}){Fo(Math.max(6,Math.ceil(G.length/tu)));let A=oi(sn),w=new Map([...pt].map(([he,Re])=>[he,Re.home])),W=Pn;ls.map?.dispose(),ls.map=hi(yg(D,m>1)),ls.needsUpdate=!0;for(let he of jn)he.userData.off=m<2;for(let he of pt.values())he.home=null,he.deep=!1;G.forEach((he,Re)=>{Y(he).home=b(Re,G.length,tu,A).add(Ze.position)});let ce=ne&&pt.get(ne.id)?.home;if(Pn=ne?.id??null,As.userData.off=!ne,Pi&&(Qs(Pi,r),Pi=null),ne){let he=ne.items.length,Re=he>15?tu:Math.max(3,Math.min(5,he)),Qe=Math.max(1,Math.ceil(he/Re)),Tt=Re*fn+.05,ht=oi(Qe);Pi=new Ht,Pi.position.copy(Ze.position),Pi.position.z+=.24,r.add(Pi),u(Tt,ht,.012,ya,0,0,-.03,Pi);for(let tt of[-1,1])u(.02,ht+.04,.07,zt,tt*(Tt+.02)/2,0,0,Pi),u(Tt+.04,.02,.07,zt,0,tt*(ht+.02)/2,0,Pi);ne.items.forEach((tt,Ot)=>{let Yt=Y(tt);Yt.home=b(Ot,he,Re,ht).add(Pi.position),Yt.deep=!0})}for(let[he,Re]of pt){if(Re.hit.userData.off=Re.state==="shelf"&&(!Re.home||!!ne&&!Re.deep),Re.state!=="shelf")continue;let Qe=w.get(he);if(Re.home&&!Qe)Re.deep&&ce&&Pn!==W?(Re.path=[ce.clone(),null],Re.t=hn.matches?1:0):(Re.t=1,Re.size=hn.matches?1:.7);else if(Re.home&&Qe&&Qe.distanceTo(Re.home)>.001)Re.path=[Re.g.position.clone(),null],Re.t=hn.matches?1:0;else if(!Re.home&&Qe){let Tt=!ne&&W&&Re.wasDeep&&pt.get(W)?.home;Tt&&!hn.matches?(Re.path=[Re.g.position.clone(),Tt.clone()],Re.t=0):(Re.t=1,Re.art.map?.dispose())}}for(let he of pt.values())he.wasDeep=he.deep}function k(D){let G=pt.get(D);G&&(Qs(G.g,r),G.art.map?.dispose(),G.art.dispose(),c.splice(c.indexOf(G.hit),1),pt.delete(D))}let ye=At(-.04,.36+.03+.18,1.02-.02-.085),Ue=ye.clone().add(At(0,.3,0)),We=new Fn,Oe=new Fn().setFromEuler(new vn(-.12,0,0));function it(D,G){let ne=pt.get(D);!ne||ne.state===G||(ne.path=[ne.g.position.clone(),...G==="slot"?[Ue,ye]:ne.state==="slot"?[Ue,null]:[null]],ne.state=G,ne.t=hn.matches?1:0,ne.hit.userData.off=G==="shelf"&&(!ne.home||!!Pn&&!ne.deep))}let et=D=>D.state==="held"?Ke():D.state==="slot"?ye:D.home??Ze.position,Ke=()=>{let D=Lt("shelf");return D.eye.clone().lerp(D.at,.5)},mt=1,Pt=1,It=0,Dt=0,wt="couch",Je=null,Gt=null,yt=1,Ut=At(0,0,0),mn=At(0,0,0),Qt=At(0,1,4),Ui=At(0,1,0);function Lt(D){let G=(mt-Dt)/Math.max(1,Pt-It),ne={...eu[D],...G<.95?eu[D].tall:{}},m=Math.tan(a.fov*Math.PI/360),A=Math.max(ne.high/2/m,ne.wide/2/(m*G));return{at:ne.at,eye:ne.at.clone().add(ne.from.clone().normalize().multiplyScalar(A)),still:ne.still}}function fi(){let D=It,G=innerWidth,ne=innerHeight;mt=G,Pt=ne,s.setPixelRatio(Math.min(devicePixelRatio,2)),s.setSize(G,ne,!1);let m=Math.max(120,ne-D);if(a.aspect=(G-Dt)/m,a.setViewOffset(G-Dt,m,0,0,G,ne),yt>=1){let A=Lt(wt);Qt.copy(A.eye),Ui.copy(A.at)}}function Ii(D){D!==wt&&(wt=D,Je={eye:Qt.clone(),aim:Ui.clone()},yt=hn.matches?1:0)}addEventListener("resize",fi),fi();let ei=new vl,si=new Le,Zi=null,vi=()=>{},qt=()=>{},va=D=>(si.set(D.clientX/innerWidth*2-1,1-D.clientY/innerHeight*2),ei.setFromCamera(si,a),ei.intersectObjects(c.filter(G=>!G.userData.off),!1)[0]?.object.userData??null);i.addEventListener("pointermove",D=>{Ut.set(D.clientX/innerWidth*2-1,1-D.clientY/innerHeight*2,0),D.pointerType==="mouse"&&(Zi=va(D),i.style.cursor=Zi?"pointer":"",qt(Zi,D.clientX,D.clientY))}),i.addEventListener("pointerleave",()=>{Zi=null,qt(null)});let Ni=D=>/^(switch|joy):/.test(D?.act??""),Cs=()=>{let D=je.localToWorld(At(0,.07,0)).project(a);return[(D.x+1)/2*innerWidth,(1-D.y)/2*innerHeight]};addEventListener("pointermove",D=>{let G=rn?.hit?.act??"";if(!G.startsWith("joy:")||G==="joy:fire"||Math.hypot(D.clientX-rn.x,D.clientY-rn.y)<14)return;let[ne,m]=Cs(),A=D.clientX-ne,w=D.clientY-m,W="joy:"+(Math.abs(A)>Math.abs(w)?A<0?"left":"right":w<0?"up":"down");W!==G&&(vi(G,!1),rn.hit={act:W},vi(W,!0))}),addEventListener("pointercancel",()=>{Ni(rn?.hit)&&vi(rn.hit.act,!1),rn=null});let rn=null;i.addEventListener("pointerdown",D=>{rn={x:D.clientX,y:D.clientY,hit:va(D)},Ni(rn.hit)&&vi(rn.hit.act,!0)}),addEventListener("pointerup",D=>{let G=rn;rn=null,G?.hit&&(Ni(G.hit)?vi(G.hit.act,!1):Math.hypot(D.clientX-G.x,D.clientY-G.y)<12&&vi(G.hit.act))});let vt={on:"tv",channel:4,volume:.7,power:0,wanted:1,snow:0,sound:0,night:!1,play:!1,joy:{x:0,y:0,fire:!1}},tc=ci(4,3)[0].getContext("2d",{willReadFrequently:!0}),ic=new Et("#888"),In=new Et,Uo=performance.now(),No=0,er=.4,Xt=(D,G,ne)=>D+(G-D)*Math.min(1,ne);return s.setAnimationLoop(D=>{if(vt.rest)return;let G=Math.min(.1,(D-Uo)/1e3);Uo=D;for(let w of o)w(G);if(vt.power=hn.matches?vt.wanted:vt.wanted>vt.power?Math.min(1,vt.power+G*2.2):Math.max(0,vt.power-G*2.4),vt.snow=Math.max(0,vt.snow-G*1.6),Be.uniforms.power.value=vt.power,Be.uniforms.snow.value=hn.matches?0:Math.min(1,vt.snow),Be.uniforms.time.value=D/1e3%100,Be.uniforms.bar.value=Xt(Be.uniforms.bar.value,vt.bar?1:0,G*4),Be.uniforms.noise.value=Xt(Be.uniforms.noise.value,vt.noise?1:0,G*4),Be.uniforms.grey.value=Xt(Be.uniforms.grey.value,vt.grey?1:0,G*6),vt.power>0&&(gt.needsUpdate=!0),oe.needsUpdate=!0,D-No>90&&vt.power>0){No=D,tc.drawImage(e,0,0,4,3);let w=tc.getImageData(0,0,4,3).data,W=0,ce=0,he=0;for(let Re=0;Re<48;Re+=4)W+=w[Re],ce+=w[Re+1],he+=w[Re+2];In.setRGB(W/3060,ce/3060,he/3060,Di),vt.grey&&In.setScalar(In.r*.2126+In.g*.7152+In.b*.0722),er=Math.max(In.r,In.g,In.b),er>.001&&In.multiplyScalar(1/er)}ic.lerp(In,Math.min(1,G*5)),Ve.color.copy(ic),Ve.intensity=Xt(Ve.intensity,vt.power*(.35+Math.sqrt(er)*(vt.night?4.6:3)),G*5);let ne=vt.night?.05:1;ve.intensity=Xt(ve.intensity,9*ne,G*4),Ct.intensity=Xt(Ct.intensity,wt==="shelf"?9:5*ne,G*4),Ge.intensity=Xt(Ge.intensity,1.6*(vt.night?0:1),G*4),xe.intensity=Xt(xe.intensity,vt.night?.13:.55,G*4),be.emissiveIntensity=Xt(be.emissiveIntensity,vt.night?.02:.9,G*5);let m=vt.on==="radio"||vt.play;ut.intensity=Xt(ut.intensity,m?.7+vt.sound*1.4:.05,G*6),Pe.rotation.z=Xt(Pe.rotation.z,m?-1.2:.9,G*5),vt.channel!==we&&(we=vt.channel,fe.map?.dispose(),fe.map=hi(mg(n,we)),fe.needsUpdate=!0),X[0].rotation.z=Xt(X[0].rotation.z,n.find(w=>w.n===we)?.turn??0,G*10),X[1].rotation.z=Xt(X[1].rotation.z,2.2-vt.volume*4.4,G*10),De.position.x=Xt(De.position.x,ot[vt.on],G*14);for(let w of _t){let W=(D/1500+w.userData.i/3)%1;w.scale.setScalar(.85+W*.35),w.material.opacity=vt.play&&m&&!hn.matches?Math.sin(W*Math.PI)*(.3+Math.min(.7,vt.sound*3)):0}for(let w of Object.values(Me))w.lever.rotation.x=Xt(w.lever.rotation.x,w.to,G*25);let A={z:-vt.joy.x*.34,x:-vt.joy.y*.34};for(let w of["x","z"]){if(hn.matches)j[w]=A[w];else for(let W=0;W<4;W++)j["v"+w]+=((A[w]-j[w])*900-j["v"+w]*(A[w]?30:9))*(G/4),j[w]+=j["v"+w]*(G/4);j[w]=Math.max(-.5,Math.min(.5,j[w])),y.rotation[w]=j[w]}T.position.y=vt.joy.fire?.049:.056;for(let w of V){let{x:W,y:ce}=vt.joy,he={up:ce>0,down:ce<0,left:W<0,right:W>0}[w.userData.id],Re=Zi?.act.startsWith("joy:");w.material.opacity=Xt(w.material.opacity,he||Zi?.act==="joy:"+w.userData.id?1:Re?.45:0,G*14),w.material.color.set(he?"#ff6a3c":"#ffd891")}z=hn.matches?+!!vt.shut:Xt(z,vt.shut?1:0,G*3.2);for(let w of S){let W=w.userData.s,ce=.34+z*.37;w.scale.x=ce/.34,w.position.x=-1.72+W*(.69-ce/2)}L.intensity=Xt(L.intensity,H*(1-z)*(vt.night?1.5:.7),G*4),ue.visible&&ue.scale.setScalar(Xt(ue.scale.x,1,G*5));for(let w of pt.values()){if(w.g.visible=w.state!=="shelf"||!!w.home||w.t<1,!w.g.visible)continue;w.size=Xt(w.size,1,G*9),w.g.scale.setScalar(w.size);let W=et(w);if(w.t<1){w.t=Math.min(1,w.t+G/(w.path.length>2?1.5:.65));let ce=w.path.length-1,he=w.t*ce,Re=Math.min(ce-1,Math.floor(he));w.g.position.lerpVectors(w.path[Re]??W,w.path[Re+1]??W,bg(he-Re))}else{let ce=w.state==="shelf"&&(Zi?.act==="cart:"+w.cart.id||w.pick)?.09:0;w.up=Xt(w.up,ce,G*12),w.g.position.copy(W),w.g.position.z+=w.up}w.state==="held"&&!hn.matches?w.g.rotation.y=Math.sin(D/1100)*.13:w.g.quaternion.slerp(w.state==="slot"?Oe:We,Math.min(1,G*8)),w.dim=Xt(w.dim??1,w.state!=="shelf"?1:w.match?Pn&&!w.deep?.22:1:.13,G*8),w.art.color.setScalar(w.dim),w.art.emissiveIntensity=Xt(w.art.emissiveIntensity,w.state==="held"?.6:.1*w.dim,G*6)}if(yt<1){yt=Math.min(1,yt+G/1.1);let w=Lt(wt),W=bg(yt);Qt.lerpVectors(Je.eye,w.eye,W),Ui.lerpVectors(Je.aim,w.at,W)}else{let w=Lt(wt);Qt.copy(w.eye),Ui.copy(w.at)}mn.lerp(hn.matches||eu[wt].still?At(0,0,0):Ut,Math.min(1,G*3)),a.position.copy(Qt),a.position.x+=mn.x*.1,a.position.y+=mn.y*.05,a.lookAt(Ui),s.render(r,a)}),{state:vt,look:Ii,arrange:$,made:Y,forget:k,send:it,get view(){return wt},act:D=>vi=D,over:D=>qt=D,foot:D=>{Math.abs(D-It)>2&&(It=D,fi())},every:D=>o.push(D),flip:(D,G)=>Me[D].to=G?.42:-.42,power:D=>ft.material.color.set(D?"#ff3b22":"#3a0a06"),side:D=>{D!==Dt&&(Dt=D,Je={eye:Qt.clone(),aim:Ui.clone()},fi(),yt=hn.matches?1:.35)},booklet:D=>{ue.visible=!!D,D&&(te.map?.dispose(),te.map=hi(pg(D,ge)),te.needsUpdate=!0,ue.scale.setScalar(.01))},dress:D=>{ge=D;for(let G of pt.values())!G.cart.own&&!G.cart.drawer&&B(G)},show:D=>{for(let[G,ne]of pt)ne.match=!D||D.has(G)},point:D=>{for(let[G,ne]of pt)ne.pick=G===D},where:D=>{let G=c.find(m=>m.userData.act===D),ne=G.getWorldPosition(At(0,0,0)).project(a);return[(ne.x+1)/2*innerWidth,(1-ne.y)/2*innerHeight]},info:()=>s.info.render}}var iu=(i,e,t,n,s,r=1)=>{let a=n+s+t*i/8;return{wide:i,lines:e,tall:t,paper:n,inks:s,turns:r,row:a,size:a*e/t*r}},wg={"two-tone":iu(96,116,2,1,1),"four-own":iu(96,116,2,1,1,2),"fine-cells":iu(80,96,1,0,10),"fine-four":iu(80,96,1,0,10,2)},qf=3579545/3/152;function Mg(i,e,t,n,s){let r=0,a=Math.floor(s/i.tall)*i.row,o=s%i.tall*i.wide+n;for(let c=0;c<2;c++){let l=t+c%i.turns*(i.size/i.turns)+a,h=i.paper?e[l]>>1:0,u=e[l+i.paper+i.inks+(o>>3)]>>7-(o&7)&1;r=r*16384+(u?e[l+i.paper+(n>>3)%i.inks]>>1:h)*128+h}return r}var rT=i=>[i>>21,i>>14&127,i>>7&127,i&127];function Eg(i){let e=i.map(n=>n.map(s=>(s/255)**2.2)),t=new Map;return n=>{let s=t.get(n);if(!s){let r=rT(n);t.size>1e5&&t.clear(),t.set(n,s=[0,1,2].map(a=>Math.round(255*(r.reduce((o,c)=>o+e[c][a],0)/4)**(1/2.2))))}return s}}var Cl=864e5,Rl=36e5;function nu({rate:i,zone:e,sessions:t,films:n},s){let r=((s+e*Rl)%Cl+Cl)%Cl,a=t.length-1;t.forEach((d,g)=>{r>=d.from*Rl&&(a=g)}),r<t[0].from*Rl&&(a=t.length-1);let o=t[a],c=(r-o.from*Rl+Cl)%Cl,l=s-c+((t[(a+1)%t.length].from-o.from+24)%24||24)*Rl,h=o.films.reduce((d,g)=>d+n[g].pictures,0),u=Math.floor(c/1e3*i),f=u%h;for(let d=0;d<o.films.length;d++){let g=o.films[d];if(f<n[g].pictures)return{film:g,picture:f,place:d,session:a,ends:l,next:o.films[(d+1)%o.films.length],turn:`${a}:${u-f}`};f-=n[g].pictures}}var Tg=[[0,0,0],[74,74,74],[111,111,111],[142,142,142],[170,170,170],[192,192,192],[214,214,214],[236,236,236],[72,72,0],[105,105,15],[134,134,29],[162,162,42],[187,187,53],[210,210,64],[232,232,74],[252,252,84],[124,44,0],[144,72,17],[162,98,33],[180,122,48],[195,144,61],[210,164,74],[223,183,85],[236,200,96],[144,28,0],[163,57,21],[181,83,40],[198,108,58],[213,130,74],[227,151,89],[240,170,103],[252,188,116],[148,0,0],[167,26,26],[184,50,50],[200,72,72],[214,92,92],[228,111,111],[240,128,128],[252,144,144],[132,0,100],[151,25,122],[168,48,143],[184,70,162],[198,89,179],[212,108,195],[224,124,210],[236,140,224],[80,0,132],[104,25,154],[125,48,173],[146,70,192],[164,89,208],[181,108,224],[197,124,238],[212,140,252],[20,0,144],[51,26,163],[78,50,181],[104,72,198],[127,92,213],[149,111,227],[169,128,240],[188,144,252],[0,0,148],[24,26,167],[45,50,184],[66,72,200],[84,92,214],[101,111,228],[117,128,240],[132,144,252],[0,28,136],[24,59,157],[45,87,176],[66,114,194],[84,138,210],[101,160,225],[117,181,239],[132,200,252],[0,48,100],[24,80,128],[45,109,152],[66,136,176],[84,160,197],[101,183,217],[117,204,235],[132,224,252],[0,64,48],[24,98,78],[45,129,105],[66,158,130],[84,184,153],[101,209,174],[117,231,194],[132,252,212],[0,68,0],[26,102,26],[50,132,50],[72,160,72],[92,186,92],[111,210,111],[128,232,128],[144,252,144],[20,60,0],[53,95,24],[82,126,45],[110,156,66],[135,183,84],[158,208,101],[180,231,117],[200,252,132],[48,56,0],[80,89,22],[109,118,43],[136,146,62],[160,171,79],[183,194,95],[204,216,110],[224,236,124],[72,44,0],[105,77,20],[134,106,38],[162,134,56],[187,159,71],[210,182,86],[232,204,99],[252,224,112]];function Ag(){let i=document.createElement("video");i.playsInline=i.muted=!0,i.crossOrigin="anonymous",i.preload="auto";let e="",t=0,n=0,s=!1;return{video:i,keep(r,a,o){let c=performance.now();if((r!==e||i.error&&c-t>3e3)&&(e=r,t=c,n=0,i.src=r),i.error||(o&&(i.volume=o),i.muted===!!o&&(i.muted=!o),i.paused&&!i.ended&&!s&&(s=!0,i.play().catch(()=>{i.muted=!0}).finally(()=>{setTimeout(()=>s=!1,300)})),i.readyState<1))return!1;let l=a-i.currentTime;if(Math.abs(l)>.6)!i.seeking&&c-n>1500&&a<i.duration-.1&&(n=c,i.currentTime=Math.max(0,a+.1));else{let h=Math.abs(l)>.05?1+Math.max(-.06,Math.min(.06,l/3)):1;i.playbackRate!==h&&(i.playbackRate=h)}return i.readyState>1&&!i.seeking},stop(){e&&(e="",i.pause(),i.removeAttribute("src"),i.load())}}}var lo="https://picture-house.retroverse.studio",ms=[{n:3,label:"2/3",name:"Games"},{n:4,look:"two-tone",name:"Two-tone"},{n:5,look:"four-own",name:"Four-tone"},{n:6,look:"fine-cells",name:"Fine cells"},{n:7,look:"fine-four",name:"Fine cells, four tones"},{n:8,look:"test-card",name:"Test card"},{n:9,look:"film",name:"Original"}],ru=new Image;ru.src="testcard.png";var ca=()=>oa==="test-card",au=Ag(),$f=i=>oa==="film"&&!!i?.original,Ig=()=>Fg(oa==="film"?"fine-cells":oa),Dg=0,Lg=i=>!Wt?.screens?.length||Wt.screens.some(e=>e.id===i),aT={"four-own":"two-tone","fine-four":"fine-cells"},Fg=i=>Lg(i)?i:aT[i]??i,Ug=i=>i==="fine-cells"&&!Lg(i)?"moviecart":i,Ng=()=>{let i=br();return!i||!$f(i.film)?(au.stop(),!1):au.keep(`${lo}/originals/${i.film.id}.mp4?v=${la}`,(i.picture+Pl()%864e5/1e3*Wt.rate%1)/Wt.rate,Dg)},Og=(i,e)=>{Dg=e,i?Ng():au.stop()},oa="two-tone",Jf=i=>{oa=i},Bg=()=>oa,kg=i=>i==="test-card"?"Colour bars, greys and a circle, for setting up your television. Drawn by an Atari 2600.":i==="film"?"The film itself, as it was made, at the same moment as the other channels.":Wt?.screens?.find(e=>e.id===Ug(Fg(i)))?.about??"",jf=4,zg=240,oT=Eg(Tg),Wt=null,Hg=0,vr=null,la=null,su="",sa=null,yr=new Map,oo=document.createElement("canvas"),Cg=oo.getContext("2d"),ra=new Map,Pl=()=>Date.now()+Hg;async function Vg(){let i=async s=>{let r=await fetch(lo+s,{cache:"no-store"});if(!r.ok)throw new Error(s+" "+r.status);return r.json()},e=Date.now(),t=await i("/now"),n=Date.now();if(Hg=t.time-(e+n)/2,la!==t.version){let s=await i("/programme.json");Wt={...s,zone:s.zone.hours},la=t.version,ra.clear(),yr.clear(),aa()}}function Gg(i){if(!yr.has(i)){let e={data:null};yr.set(i,e),yr.size>10&&yr.delete(yr.keys().next().value),fetch(lo+i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).then(t=>{e.data=new Uint8Array(t)}).catch(()=>setTimeout(()=>yr.delete(i),3e3))}return yr.get(i).data}var Xf=(i,e)=>Gg(`/reels/${Ug(Ig())}/${i.id}.reel?from=${e-e%zg}&v=${la}`),Rg=i=>Gg(`/reels/sound/${i.id}.snd?v=${la}`),ou=i=>i.title+(i.year&&!i.guide?`, ${i.year}`:"");function br(){if(!Wt)return null;let i=nu(Wt,Pl()),e=Wt.films[i.film];return{film:e,next:Wt.films[i.next],picture:i.picture,left:(e.pictures-i.picture)/Wt.rate,show:Wt.sessions[i.session].name}}var Yf=null,Pg=null;async function Wg(){if(!Yf||Pg!==la){let i=la,e=await fetch(lo+"/stories.json",{cache:"no-store"});if(!e.ok)throw new Error("stories "+e.status);Yf=await e.json(),Pg=i}return Yf}function qg(i=14){if(!Wt)return[];let e=[],t=Pl();for(let n=0;n<i*3&&e.length<i;n++){let s=nu(Wt,t),r=Wt.films[s.film],a=t-s.picture/Wt.rate*1e3,o=Math.min(s.ends,a+r.pictures/Wt.rate*1e3);(!r.guide||!e.length)&&e.push({film:r,starts:a,stops:o,show:Wt.sessions[s.session].name}),t=o+40}return e}function Xg(i,e,t){if(ca())return!ru.complete||!ru.naturalWidth?!1:(i.imageSmoothingEnabled=!1,i.fillStyle="#000",i.fillRect(0,0,e,t),i.drawImage(ru,0,t*.045,e,t*.91),!0);let n=br(),s=wg[Ig()];if(!n)return!1;if($f(n.film))return Ng()?(i.imageSmoothingEnabled=!0,i.drawImage(au.video,0,0,e,t),su="",!0):!1;let r=Xf(n.film,n.picture),a=n.picture+8*Wt.rate;a<n.film.pictures?Xf(n.film,a):Xf(n.next,0);let o=oa+n.film.id+":"+n.picture;if(r&&o!==su){su=o,(!sa||oo.width!==s.wide||oo.height!==s.lines)&&(oo.width=s.wide,oo.height=s.lines,sa=Cg.createImageData(s.wide,s.lines));for(let c=0,l=0;c<s.lines;c++)for(let h=0;h<s.wide;h++,l+=4){let u=oT(Mg(s,r,n.picture%zg*s.size,h,c));sa.data[l]=u[0],sa.data[l+1]=u[1],sa.data[l+2]=u[2],sa.data[l+3]=255}Cg.putImageData(sa,0,0)}return su?(i.imageSmoothingEnabled=!1,i.drawImage(oo,0,0,e,t),!0):!1}function aa(){vr&&(vr.node.stop(),vr=null)}function lT(i,e,t){if(ra.has(e))return ra.get(e);let n=Math.floor((e.pictures/Wt.rate-jf)*qf),s=qf/i.sampleRate,r=i.createBuffer(1,Math.floor(n/s),i.sampleRate),a=r.getChannelData(0);for(let o=0;o<a.length;o++){let c=Math.floor(o*s);a[o]=((t[c>>1]>>(c&1?0:4)&15)-7.5)/7.5}return ra.size>3&&ra.delete(ra.keys().next().value),ra.set(e,r),r}function Yg(i,e){if(!Wt||i?.state!=="running")return aa();let t=nu(Wt,Pl()),n=Wt.films[t.film],s=Wt.films[t.next];if($f(n))return aa();s.sound&&Rg(s);let r=(t.picture+Pl()%864e5/1e3*Wt.rate%1)/Wt.rate-jf;vr&&(vr.film!==n||Math.abs(i.currentTime-vr.from-r)>.12)&&aa();let a=n.sound&&Rg(n);if(vr||!a||r>n.pictures/Wt.rate-jf-.1)return;let o=i.createBufferSource();o.buffer=lT(i,n,a),o.connect(e),o.start(i.currentTime+Math.max(0,-r),Math.max(0,r)),vr={film:n,from:i.currentTime-r,node:o}}var Il=["Swirl","Silk","Julia","Mandala","Ribbons","Deep dive","Lava lamp"];var jg=[0,.7,.8,.45,0,.8,.35],Dl=512,hT=`#version 300 es
in vec2 at; out vec2 uv; void main() { uv = at * .5 + .5; gl_Position = vec4(at, 0., 1.); }`,$g=`#version 300 es
precision highp float; in vec2 uv; out vec4 ink; uniform sampler2D before, sound; uniform vec2 size; uniform float t, bass, mid, high, beat, soft, drift, melt, k, folds; uniform int a, b;
#define TAU 6.2831853
float wave(float x) { return texture(sound, vec2(x, .5)).r; }
float ends(float x) { return smoothstep(0., .12, x) * smoothstep(1., .88, x); }
mat2 turn(float x) { float c = cos(x), s = sin(x); return mat2(c, -s, s, c); }
vec3 pal(float x) { return mix(vec3(.5), vec3(.76, .72, .78), soft) + mix(.5, .24, soft) * cos(TAU * (x + vec3(0., .33, .67) + drift)); }`,uT=`${$g}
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
void main() { vec2 p = (uv * 2. - 1.) * vec2(size.x / size.y, 1.); vec3 c = one(a, p); if (melt > 0.) c = mix(c, one(b, p), melt); ink = vec4(clamp(c, 0., 1.), 1.); }`,dT=`${$g} uniform float scope;
void main() {
  vec3 c = texture(before, uv).rgb; float y = wave(uv.x) * .42 * ends(uv.x), rise = (wave(uv.x + .004) * ends(uv.x + .004) - wave(uv.x - .004) * ends(uv.x - .004)) * .42 / (.016 * size.x / size.y), d = abs(uv.y * 2. - 1. - y) / sqrt(1. + rise * rise);
  c = mix(c, vec3(1., .98, .94), clamp(smoothstep(.009, .003, d) * .95 + .008 / (d + .012) * .55, 0., 1.) * scope); c *= 1. - .3 * dot(uv - .5, uv - .5) * 2.;
  ink = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + fract(t)) * 43758.5453) - .5) / 160., 1.);
}`;function Jg(i,e){let t=i.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!t)return null;let n=matchMedia("(prefers-reduced-motion: reduce)"),s=!!t.getExtension("EXT_color_buffer_float")||!!t.getExtension("EXT_color_buffer_half_float"),r=Be=>{let Ve=t.createProgram();for(let[oe,Ie]of[[t.VERTEX_SHADER,hT],[t.FRAGMENT_SHADER,Be]]){let Pe=t.createShader(oe);if(t.shaderSource(Pe,Ie),t.compileShader(Pe),!t.getShaderParameter(Pe,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(Pe));t.attachShader(Ve,Pe)}t.bindAttribLocation(Ve,0,"at"),t.linkProgram(Ve);let q={};return{p:Ve,at:oe=>q[oe]??=t.getUniformLocation(Ve,oe)}},a=r(uT),o=r(dT);t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let c=()=>{let Be=t.createTexture();t.bindTexture(t.TEXTURE_2D,Be);for(let[Ve,q]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,Ve,q);return Be},l=new Float32Array(Dl),h=c(),u=[0,1].map(()=>({x:c(),f:t.createFramebuffer()})),f=new Uint8Array(1024),d=new Uint8Array(512),g=1,x=0,_=0,p=0,C=0,M=Math.random()*200,v=Math.random(),I=0,P=0,F=0,O=.3,E=0,S=1.5,L=0,z=0,H=0,Z=0,J=6,X=0,fe=()=>{};function Q(){let Be=Math.min(devicePixelRatio||1,2),Ve=Math.round(innerWidth*Be),q=Math.round(innerHeight*Be);(i.width!==Ve||i.height!==q)&&(i.width=Ve,i.height=q);let oe=Math.min(1,1500/Math.max(Ve,q))*g,Ie=Math.max(2,Math.round(Ve*oe)),Pe=Math.max(2,Math.round(q*oe));if(!(Ie===x&&Pe===_)){x=Ie,_=Pe;for(let{x:ke,f:_t}of u)t.bindTexture(t.TEXTURE_2D,ke),s?t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,x,_,0,t.RGBA,t.HALF_FLOAT,null):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,x,_,0,t.RGBA,t.UNSIGNED_BYTE,null),t.bindFramebuffer(t.FRAMEBUFFER,_t),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ke,0),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT)}}function we(Be,Ve){let q=e(),oe=(K,re,ee,ae)=>K+(re-K)*(1-Math.exp(-Be*(re>K?ee:ae))),Ie=.25+.15*Math.sin(Ve*.9),Pe=.25+.1*Math.sin(Ve*.61),ke=.15;if(q){q.getByteTimeDomainData(f),q.getByteFrequencyData(d);let K=(re,ee)=>{let ae=0;for(let Te=re;Te<ee;Te++)ae+=d[Te];return ae/(ee-re)/255};Ie=K(1,6),Pe=K(6,60),ke=K(60,220)}let _t=0,ut=.02;if(q){for(let K=1;K<480;K++)if(f[K-1]<128&&f[K]>=128){_t=K;break}for(let K of f)ut=Math.max(ut,Math.abs(K-128)/128);S+=(Math.min(7,.8/ut)-S)*Math.min(1,Be*3)}let R=Array.from({length:Dl},(K,re)=>q?(f[_t+re]-128)/128*S:.35*Math.sin(re*.05+Ve*1.4)*Math.sin(re*.011-Ve*.5));for(let K=0;K<Dl;K++){let re=0,ee=0;for(let ae=Math.max(0,K-11);ae<=Math.min(Dl-1,K+11);ae++)re+=R[ae],ee++;l[K]+=(re/ee-l[K])*(1-Math.exp(-Be*16))}O=oe(O,Ie,.8,.8),E=oe(E,Math.max(0,Math.min(1,(Ie-O)*5)),9,2.5),I=oe(I,Ie,8,3),P=oe(P,Pe,6,3),F=oe(F,ke,6,3)}function Ce(Be,Ve,q){t.useProgram(Be.p),t.bindFramebuffer(t.FRAMEBUFFER,Ve?.f??null);let[oe,Ie]=Ve?[x,_]:[i.width,i.height];t.viewport(0,0,oe,Ie),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,h),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,q.x),t.uniform1i(Be.at("before"),0),t.uniform1i(Be.at("sound"),1),t.uniform2f(Be.at("size"),oe,Ie);let Pe=H*H*(3-2*H),ke={t:M,bass:I,mid:P,high:F,beat:E,drift:v,folds:J,melt:Pe,k:Math.min(3,Ne*60),soft:.5+.5*Math.sin(M*.045),scope:jg[L]*(1-Pe)+jg[z]*Pe};for(let _t in ke)t.uniform1f(Be.at(_t),ke[_t]);t.uniform1i(Be.at("a"),L),t.uniform1i(Be.at("b"),z),t.drawArrays(t.TRIANGLES,0,3)}let Ne=1/60;function at(Be){p=requestAnimationFrame(at);let Ve=(Be-C)/1e3;C=Be,Ne=Math.min(.1,Math.max(.001,Ve)),Q(),we(Ne,Be/1e3);let q=n.matches?.3:1;M+=Ne*q*(.55+1.1*P+.5*E),v+=Ne*q*(.008+.02*E),X=Ve>.024&&Ve<.5?X+1:Math.max(0,X-.5),X>40&&g>.35&&(g*=.75,X=0),Z+=Ne,H>0||z!==L?(H=Math.min(1,H+Ne/4),H>=1&&(L=z,H=0,Z=0)):Z>26&&gt(0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,h),t.texImage2D(t.TEXTURE_2D,0,t.R16F,Dl,1,0,t.RED,t.FLOAT,l),Ce(a,u[1],u[0]),u.reverse(),Ce(o,null,u[0])}function gt(Be){H>.5&&(L=z);let Ve=Il.length;if(z=Be?(z+Be+Ve)%Ve:(L+1+Math.floor(Math.random()*(Ve-1)))%Ve,z===L){H=0;return}H=.001,z===3&&(J=[5,6,8,10][Math.floor(Math.random()*4)]),fe(Il[z])}return{next:gt,start(Be){fe=Be,!p&&(C=performance.now(),Z=0,X=0,p=requestAnimationFrame(at),fe(Il[z]))},stop(){cancelAnimationFrame(p),p=0},set(Be){L=z=Be,H=0,Z=0,fe(Il[Be])},state:()=>({name:Il[z],running:!!p,fine:g,wide:x,bass:I,mid:P,beat:E,melt:H})}}var Kg="https://radio.retroverse.studio",Qg="https://switchbox-radio.retroverse.studio/",fT=[[2,"Test Pattern"],[6,"Breakfast"],[10,"Music"],[12,"Afternoon"],[18,"Cartridge Classics"],[21,"Late Night"]],Zf=36e5,En=new Audio;En.crossOrigin="anonymous";En.preload="none";var tn=null,ha=null,co=null,Fl=0,Ul=!1;async function ex(){try{let i=await fetch(Kg+"/np/now-playing.json",{cache:"no-store"});if(!i.ok)throw 0;let e=await i.json();tn=e.now&&Date.now()/1e3-e.now.started<1200?e:null}catch{tn=null}return tn}function tx(i,e){return ha||(ha=i.createAnalyser(),ha.fftSize=1024,co=new Uint8Array(ha.fftSize),i.createMediaElementSource(En).connect(ha).connect(e)),Ul=!0,En.src=Kg+"/live",En.play().catch(()=>{Ul=!1})}function Nl(){Ul=!1,En.src&&(En.pause(),En.removeAttribute("src"),En.load())}var Sr=()=>Ul&&!En.paused&&En.readyState>2,Qf=()=>Ul&&!Sr(),ix=()=>Sr()?ha:null,ep=()=>Fl;function nx(){let i=Math.floor((Date.now()+8*Zf)/864e5)*864e5-8*Zf,e=[0,1].flatMap(n=>fT.map(([s,r])=>({name:r,starts:i+(n*24+s)*Zf}))),t=e.findIndex(n=>n.starts>Date.now());return e.slice(t,t+3)}var Zg='"Avenir Next Condensed", "Arial Narrow", Arial, sans-serif',Ll=0,Kf=1.5;function sx(i,e,t,n,s){if(i.fillStyle=s?"#1b0d02":"#0b0602",i.fillRect(0,0,e,t),i.textBaseline="middle",i.fillStyle=s?"#ffb43c":"#5b3510",i.font=`700 25px ${Zg}`,i.fillText("SWITCHBOX RADIO",18,26),i.textAlign="right",i.fillText(s?Sr()?(tn?.show??"ON AIR").toUpperCase():Qf()?"TUNING IN":"READY":"OFF",e-18,26),i.textAlign="left",!s){Fl=0;return}let r=tn?.now,a=r?[r.title,r.game].filter(Boolean).join("   \xB7   "):"The station is not answering";i.font=`800 42px ${Zg}`,i.fillStyle="#ffd891";let o=i.measureText(a).width,c=e-36;i.save(),i.beginPath(),i.rect(18,44,c,56),i.clip(),o<=c?(Ll=0,i.fillText(a,18,73)):(Ll=(Ll+n*42)%(o+90),i.fillText(a,18-Ll,73),i.fillText(a,18-Ll+o+90,73)),i.restore(),i.strokeStyle="rgba(255,180,60,.16)",i.lineWidth=1,i.beginPath();for(let u=18;u<e;u+=43)i.moveTo(u,106),i.lineTo(u,t-10);for(let u of[106,142,t-14])i.moveTo(18,u),i.lineTo(e-18,u);i.stroke();let l=142,h=0;if(i.strokeStyle="#ffb43c",i.shadowColor="#ff8a1c",i.shadowBlur=9,i.lineWidth=3,i.beginPath(),Sr()){ha.getByteTimeDomainData(co);let u=0;for(let g=1;g<400;g++)if(co[g-1]<128&&co[g]>=128){u=g;break}let f=560,d=.02;for(let g of co)d=Math.max(d,Math.abs(g-128)/128);Kf+=(Math.min(9,.85/d)-Kf)*.06;for(let g=0;g<f;g++){let x=(co[u+g]-128)/128;h+=x*x;let _=18+g/(f-1)*c,p=l-Math.max(-1,Math.min(1,x*Kf))*33;g?i.lineTo(_,p):i.moveTo(_,p)}Fl=Math.max(Math.sqrt(h/f),Fl*.9)}else Fl=0,i.moveTo(18,l),i.lineTo(e-18,l);i.stroke(),i.shadowBlur=0}var $m={};xd($m,{flip:()=>Kl,isRunning:()=>qm,pause:()=>Io,press:()=>Xm,resume:()=>Zl,screen:()=>Wm,start:()=>Ym,stop:()=>Jl,volume:()=>jm});var zP=Eb(jv(),1),HP=i=>{let e=i;for(;e&&typeof e!="function";)e=e.Stellerator??e.default;return e},VP=HP(zP),jl=document.getElementById("tube"),GP=jl.getContext.bind(jl);jl.getContext=(i,e)=>GP(i,{...e,preserveDrawingBuffer:!0});var Jv=new EventTarget,WP={left:37,right:39,up:38,down:40,fire:32,left2:74,right2:76,up2:73,down2:75,fire2:66},Es=null,$l=!1,$v=Promise.resolve(),fd=i=>$v=$v.catch(()=>{}).then(i),Wm=jl,qm=()=>$l,Xm=(i,e)=>{let t=new Event(e?"keydown":"keyup");Object.assign(t,{keyCode:WP[i],shiftKey:!1,ctrlKey:!1,altKey:!1}),Jv.dispatchEvent(t)},Ym=(i,e,t,n,s="ntsc",r=!1)=>fd(async()=>{if(Es??=new VP(jl,"emulator-worker.js",{keyboardTarget:Jv,fullscreenViaKeyboard:!1,pauseViaKeyboard:!1,resetViaKeyboard:!1,enableGamepad:!0,enableTouch:!1,tvEmulation:"composite",scalingMode:"qis",phosphorLevel:.5,scanlineLevel:0}),Es.setVolume(t),await Es.run(i,s,{...e&&{cartridgeType:e},...r&&s!=="ntsc"&&{frameStart:20}})==="error")throw Es.lastError()??new Error("The cartridge would not start.");$l=!0,Es.resize();for(let o of["color","left","right"])Kl(o,n[o])}),Jl=()=>fd(async()=>{$l=!1,await Es?.stop()}),Io=()=>fd(()=>$l&&Es.pause()),Zl=()=>fd(()=>$l&&Es.resume()),jm=i=>Es?.setVolume(i);function Kl(i,e){let t=Es?.getControlPanel();t&&{color:()=>t.color().toggle(!e),left:()=>t.difficultyPlayer1().toggle(!e),right:()=>t.difficultyPlayer2().toggle(!e),select:()=>t.select().toggle(e),reset:()=>t.reset().toggle(e)}[i]?.()}var Br="retroverse",Jm="yours";var qP={"two-voices":"Two Voices","deep-six":"The Deep Six",labs:"Hands-on Labs",keepers:"Keepers",fortune:"The Fortune Machines"},XP=i=>"drawer-"+i,Ri=i=>i.startsWith("drawer-"),Ql=i=>i.startsWith("own-"),Do=(i,e)=>typeof i=="string"&&i.trim()?i.trim().slice(0,40):e,Zv=(i,e)=>{let t=1;for(;e(i+t);)t++;return i+t},ji=(i,e)=>i.shelves.find(t=>t.id===e);function Yn(i,e){let t=r=>i.shelves.find(a=>a.items.includes(r)),n=t(e);if(n)return{shelf:n.id,drawer:null};let s=Object.keys(i.drawers).find(r=>i.drawers[r].items.includes(e));return s?{shelf:t(s)?.id,drawer:s}:null}var ec=(i,e)=>e.drawer?i.drawers[e.drawer]:ji(i,e.shelf),Kv=i=>i.shelves.flatMap(e=>e.items.flatMap(t=>Ri(t)?i.drawers[t].items:[t]));function Or(i,e){for(let t of[...i.shelves,...Object.values(i.drawers)])t.items=t.items.filter(n=>n!==e);i.hidden=i.hidden.filter(t=>t!==e)}function Lo(i,e){let t={id:Zv("shelf-",n=>ji(i,n)),name:Do(e,"Shelf "+(i.shelves.length+1)),items:[]};return i.shelves.push(t),t}function kr(i,e,t){let n=e.name.replace(/ \d+$/,""),s=+(e.name.match(/ (\d+)$/)?.[1]??1),r=e,a=s;for(;r.items.length>=47;){let o=`${n} ${++a}`;r=i.shelves.find(c=>c.name===o)??Lo(i,o)}return r.items.push(t),r}function pd(i,e,t){Or(i,e);let n=Ql(e)?Jm:Br,s=Ql(e)?"Your cartridges":"RetroVerse",r=t[e],a=r&&XP(r),o=()=>ji(i,n)??i.shelves.find(c=>c.items.length<47)??Lo(i,s);if(a&&(i.drawers[a]||(i.drawers[a]={name:qP[r]??r,items:[]},kr(i,o(),a)),i.drawers[a].items.length<48)){i.drawers[a].items.push(e);return}kr(i,o(),e)}var Zm=i=>Object.fromEntries(i.filter(e=>e.set).map(e=>[e.id,e.set])),Km=(i,e=[])=>md({shelves:[{id:Br,name:"RetroVerse",items:[]},{id:Jm,name:"Your cartridges",items:[]}],drawers:{},hidden:[]},i,e);function md(i,e,t=[]){let n=new Set([...e.map(u=>u.id),...t]),s=new Set,r=Zm(e),a=u=>Array.isArray(u)?u:[],o=u=>a(u).filter(f=>n.has(f)&&!s.has(f)&&s.add(f)),c={shelves:[],drawers:{},hidden:o(i?.hidden)},l=i?.drawers&&typeof i.drawers=="object"?i.drawers:{},h=[];for(let u of a(i?.shelves)){if(!u||typeof u.id!="string"||ji(c,u.id))continue;let f=[];for(let x of a(u.items))typeof x=="string"&&(Ri(x)?Object.hasOwn(l,x)&&l[x]&&!c.drawers[x]&&(c.drawers[x]={name:Do(l[x].name,"Drawer"),items:o(l[x].items)},h.push(...c.drawers[x].items.splice(48)),f.push(x)):f.push(...o([x])));let d=f.splice(47),g={id:u.id,name:Do(u.name,"Shelf"),items:f};c.shelves.push(g),d.length&&h.push(...d.map(x=>[x,g]))}c.shelves.length||c.shelves.push({id:Br,name:"RetroVerse",items:[]});for(let u of h)Array.isArray(u)?kr(c,u[1],u[0]):pd(c,u,r);for(let u of n)s.has(u)||pd(c,u,r);return c}var Qv=(i,e)=>e.shelf!==Br&&ji(i,e.shelf)||ji(i,Jm)||i.shelves.find(t=>t.id!==Br)||Lo(i,"Your cartridges");function eb(i,e,t){return Or(i,e),kr(i,t,e)}function Qm(i,e,t){let n=Zv("drawer-own-",s=>i.drawers[s]);return i.drawers[n]={name:Do(t,"Drawer"),items:[]},kr(i,e,n),n}function tb(i,e,t){let n=0;if(!Ri(t)){let r=ji(i,t);if(!r)return e.length;for(let a of e)r.items.includes(a)||(Or(i,a),kr(i,r,a));return 0}let s=i.drawers[t];if(!s)return e.length;for(let r of e.filter(a=>a!==t)){let a=Ri(r)?[...i.drawers[r].items]:[r];for(let o of a)s.items.includes(o)||(s.items.length>=48?n++:(Or(i,o),s.items.push(o)));Ri(r)&&!i.drawers[r].items.length&&(Or(i,r),delete i.drawers[r])}return n}function ib(i,e,t){let n=ec(i,t);n.items=[...n.items.filter(s=>e.includes(s)),...n.items.filter(s=>!e.includes(s))]}function nb(i,e,t){let n=ec(i,e);n.items=[...n.items].sort((s,r)=>t(s).localeCompare(t(r),void 0,{numeric:!0,sensitivity:"base"}))}function sb(i,e){for(let t of e){let n=Ri(t)?[...i.drawers[t].items]:[t];Or(i,t),Ri(t)&&delete i.drawers[t];for(let s of n)Or(i,s),i.hidden.push(s)}}var e_=(i,e,t)=>{for(let n of e)pd(i,n,Zm(t))},rb=(i,e)=>Or(i,e);function ab(i,e,t){let n=Ri(e)?i.drawers[e]:ji(i,e);n&&(n.name=Do(t,n.name))}function ob(i,e,t){if(Ri(e)){let r=ji(i,Yn(i,e).shelf),a=r.items.indexOf(e),o=i.drawers[e].items;r.items.splice(a,1,...o),delete i.drawers[e];for(let c of r.items.splice(47))kr(i,r,c);return!0}if(i.shelves.length<2)return!1;let n=ji(i,e);i.shelves=i.shelves.filter(r=>r!==n);let s=Zm(t);for(let r of n.items)Ri(r)?kr(i,i.shelves[0],r):pd(i,r,s);return!0}var YP=i=>{let e="";for(let t=0;t<i.length;t+=32768)e+=String.fromCharCode(...i.subarray(t,t+32768));return btoa(e)},jP=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),t_=i=>i>=1024&&i<=1<<20;async function i_(i){return"own-"+[...new Uint8Array(await crypto.subtle.digest("SHA-256",i)).subarray(0,8)].map(t=>t.toString(16).padStart(2,"0")).join("")}var lb=(i,e)=>JSON.stringify({switchbox:1,saved:new Date().toISOString(),layout:i,roms:e.map(({id:t,name:n,bytes:s})=>({id:t,name:n,data:YP(s)}))});async function cb(i){let e;try{e=JSON.parse(i)}catch{throw new Error("not a shelf")}if(e?.switchbox!==1||!Array.isArray(e.layout?.shelves))throw new Error("not a shelf");let t=[],n=new Map;for(let a of Array.isArray(e.roms)?e.roms:[])try{let o=jP(a.data);if(!t_(o.length))continue;let c=await i_(o);typeof a.id=="string"&&n.set(a.id,c),t.push({id:c,name:Do(a.name,"My cartridge"),bytes:o})}catch{}let s=a=>Array.isArray(a)?a.map(o=>n.get(o)??o):[];return{layout:{shelves:e.layout.shelves.map(a=>({...a,items:s(a?.items)})),drawers:Object.fromEntries(Object.entries(e.layout.drawers??{}).map(([a,o])=>[a,{...o,items:s(o?.items)}])),hidden:s(e.layout.hidden)},roms:t}}function hb(i){let e=i.replace(/\.[^.]*$/,"").replace(/_+/g," ").replace(/\s*[([].*$/,"");return/\s/.test(e.trim())||(e=e.replace(/-+/g," ")),e=e.replace(/^(.*), (The|A|An)$/i,"$2 $1").replace(/\s+/g," ").trim(),e.slice(0,40).trim()||"My cartridge"}var db=null,fb=!1,ub=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)}),JP=()=>new Promise((i,e)=>{let t=indexedDB.open("switchbox",1);t.onupgradeneeded=()=>{t.result.createObjectStore("roms",{keyPath:"id"}),t.result.createObjectStore("things")},t.onsuccess=()=>i(t.result),t.onerror=t.onblocked=()=>e(t.error)}),n_=(i,e)=>new Promise((t,n)=>{if(!fb)return n(new Error("nothing is kept"));let s=db.transaction(i,"readwrite");e(s.objectStore(i)),s.oncomplete=()=>t(),s.onerror=s.onabort=()=>n(s.error)});async function pb(){let i=new Promise((e,t)=>setTimeout(()=>t(new Error("too slow")),4e3));try{return await Promise.race([i,(async()=>{let e=await JP(),t=e.transaction(["roms","things"]),[n,s]=await Promise.all([ub(t.objectStore("roms").getAll()),ub(t.objectStore("things").get("layout"))]);return db=e,{roms:n,layout:s}})()]).then(e=>(fb=!0,e))}catch(e){return console.warn("keep",e),{roms:[],layout:null}}}var mb=i=>n_("things",e=>e.put(i,"layout")),_d=({id:i,name:e,bytes:t})=>n_("roms",n=>n.put({id:i,name:e,bytes:t})),_b=i=>n_("roms",e=>e.delete(i)),s_=()=>navigator.storage?.persist?.().catch(()=>{});var Ae=i=>document.getElementById(i),ie=(i,e="",t={},...n)=>{let s=Object.assign(document.createElement(i),{textContent:e},t);return n.length&&s.append(...n),s},Ts=i=>/^https:\/\//.test(i??"")?i:null,$i=(i,e)=>ie("a",i,{href:e,target:"_blank",rel:"noopener"}),St=(i,e,t)=>ie("button",i,{type:"button",onclick:e,className:t?"main":""}),r_=i=>new Date(i).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),[KP,yi]=ci(640,480),[QP,eI]=ci(512,192),Cn=Ae("stage"),Ee;try{Ee=Sg(Cn,KP,QP,ms)}catch(i){console.warn(i),document.body.classList.add("plain"),Ae("flat").hidden=!1}Ee&&tI();function tI(){let i="tv",e=!1,t=.7,n=.7,s=!1,r=null,a=null,o=[],c=null,l=null,h=!1,u="",f=0,d=!1,g=!0,x=null,_="couch",p={color:!0,left:!1,right:!1};function C(){if(!r){r=new AudioContext,a={tv:r.createGain(),radio:r.createGain(),tone:r.createGain()};let m=r.createBiquadFilter();m.frequency.value=5e3,a.tv.connect(m).connect(r.destination),a.radio.connect(r.destination),a.tone.connect(r.destination),v()}r.resume()}let M=(m=t)=>x==="trailer"||x==="tune"?0:m;function v(){Ee.state.volume=i==="radio"?n:t,a&&(a.tv.gain.value=e?M()*.6:0,a.radio.gain.value=M(n),a.tone.gain.value=M()),jm(M()*.7)}let I=null;function P(m){if(m&&!I){C();let A=r.createOscillator(),w=r.createGain();A.type="square",A.frequency.value=3579545/114/32,w.gain.value=.08,A.connect(w).connect(a.tone),A.start(),I=A}else!m&&I&&(I.stop(),I=null)}setInterval(()=>{I&&!(i==="tv"&&ca()&&g)&&(P(!1),H()),i==="tv"&&e&&g&&!ca()?Yg(r,a?.tv):aa(),Og(i==="tv"&&g,e?M()*.6:0)},200);let F=()=>Sr()||Qf(),O=()=>{C(),F()||tx(r,a.radio)};function E(m){s=m,Ae("along").querySelector("input").checked=m,i!=="radio"&&(m?(O(),Me("radio")):(Nl(),x==="song"&&Ut())),H()}Ae("along").querySelector("input").onchange=m=>E(m.target.checked),Ae("onair").onclick=()=>qt("song");function S(m,A,w){Ae("title").textContent!==m&&(Ae("title").textContent=m),Ae("about").textContent!==A&&(Ae("about").textContent=A);let W=w.map(he=>he.textContent+(he.href??"")).join("|");if(Ae("do").dataset.key===W)return;let ce=[...Ae("do").children].indexOf(document.activeElement);Ae("do").dataset.key=W,Ae("do").replaceChildren(...w),ce>=0&&Ae("do").children[Math.min(ce,w.length-1)]?.focus()}let L=()=>["tv","radio","console"].includes(Ee.view)?St("Sit back",()=>ut("couch")):St("Move closer",()=>ut(i==="radio"?"radio":"tv")),z=m=>{let A=w=>(w??"").replace(/[?#].*$/,"").replace(/\/$/,"");return/^https:\/\/two-voices\./.test(m?.link??"")?o.find(w=>w.set==="two-voices"&&w.tags.includes(m.title))??o.find(w=>w.set==="two-voices"):o.find(w=>w.name===m?.game)??o.find(w=>w.page&&A(w.page)===A(m?.link))};function H(){(x==="info"||x==="song")&&vi()!==Lt&&Ni(),document.body.dataset.on=i,document.body.dataset.view=Ee.view,Ae("finder").hidden=!d||!!c,Ae("now").hidden=Ae("do").hidden=d&&!c,Ae("switches").hidden=!(i==="games"&&l&&!d),Ae("mix").hidden=d,Ae("volume").hidden=i==="radio",Ae("air").hidden=i!=="radio"&&!s;let m=s&&i!=="radio"&&tn?.now?.title;Ae("onair").hidden=!m,m&&Ae("onair").textContent!=="\u266A "+m&&(Ae("onair").textContent="\u266A "+m,Ae("onair").setAttribute("aria-label","On the radio: "+m)),Ae("channels").hidden=i!=="tv"||d||!!c;for(let A of Ae("channels").children)A.setAttribute("aria-pressed",+A.dataset.n===Ee.state.channel);if(Ae("pad").hidden=!(i==="games"&&l&&!d&&g&&!x&&matchMedia("(pointer: coarse)").matches),c)return S(c.name,c.line,[St("Plug it in",()=>j(c),!0),St(c.manual?"Read the manual":"Controls",()=>qt(c.manual?"manual":"controls")),...c.page?[$i("The game\u2019s page",c.page)]:[],St(c.own?"Rename or move":"Move or hide",()=>{let A=c.id;y(),os(A)}),St("Put it back",y)]);if(!d){if(i==="radio"){let A=tn?.now,w=z(A),W=F();return S(A?.title??"Switchbox Radio",A?[`${tn.show}.`,A.about].filter(Boolean).join(" "):"The station is not answering just now.",[St(W?"Radio off":"Radio on",()=>{W?Nl():O(),H()},!W),...w?[St(`Play ${w.name}`,()=>T(w.id),W)]:[],...A?[St("About this song",()=>qt("info"))]:[],St("What\u2019s on",()=>qt("radio")),St("Full screen",q),L()])}if(i==="tv"&&g&&ca())return S("Test card",`Channel ${ee().n}. Colour bars, greys and a circle, drawn by an Atari 2600.`,[St(I?"Tone off":"Tone on",()=>{P(!I),H()}),St("About this card",()=>qt("info")),St("TV guide",()=>qt("tv")),St("Picture",()=>qt("picture")),St("Full screen",q),L()]);if(i==="tv"){let A=g&&br();if(!A)return S(g?"Switchbox TV":"The television is off",u||(g?"Warming up\u2026":""),g?[]:[St("Turn it on",()=>ft(!0),!0)]);let w=Math.ceil(A.left);return S(ou(A.film),`Channel ${ee().n}, ${ee().name}. ${A.show}. Next: ${A.next.title}, in ${Math.floor(w/60)}:${String(w%60).padStart(2,"0")}`,[St(e?"Sound off":"Sound on",()=>{C(),e=!e,v(),H()},!e),...A.film.guide?[]:[St("About this film",()=>qt("info"))],St("TV guide",()=>qt("tv")),St("Picture",()=>qt("picture")),St("Full screen",q),...Ts(A.film.page)?[$i("Watch the original",A.film.page)]:[],L()])}if(!l)return S("No cartridge",u||"Take one off the shelf.",[St("Find a cartridge",()=>R(),!0)]);S(l.name,u||(g?h?"Loading\u2026":matchMedia("(pointer: coarse)").matches?l.line:"Arrow keys move, Space fires. "+l.line:"The console is off."),[St("Another cartridge",()=>R(),!!u),...l.manual?[St("Manual",()=>qt("manual"))]:[],St("Controls",()=>qt("controls")),St("Picture",()=>qt("picture")),St("Full screen",q),...Ee.view==="console"?[]:[St("See the console",()=>ut("console"))],L(),St("Take it out",V),...l.page?[$i("The game\u2019s page",l.page)]:[]])}}let Z=!1;function J(m){Z=m,document.body.classList.toggle("bare",m),Ae("fold").textContent=m?"Show the bar":"Hide the bar",Ae("fold").setAttribute("aria-expanded",!m),oe()}Ae("fold").onclick=m=>{J(!Z),m.detail&&Cn.focus({preventScroll:!0})};let X=!1,fe=!1,Q=0;function we(m){m!=="shelf"&&ve(),X&&m!=="full"&&(X=!1,document.body.classList.remove("full","lit"),Ee.state.rest&&(Ee.state.rest=!1,Ce?.stop()),document.fullscreenElement&&document.exitFullscreen(),fe=!1),Ee.look(m)}let Ce=null,Ne=0,at="",gt=()=>ut(i==="radio"?"radio":"tv");function Be(){if(!X||i!=="radio")return;let m=tn?.now;Ae("song").textContent=m?.title??"Switchbox Radio",Ae("song-from").textContent=[m?.game,at].filter(Boolean).join("  \xB7  "),Ae("sleeve").classList.add("up"),clearTimeout(Ne),Ne=setTimeout(()=>Ae("sleeve").classList.remove("up"),6e3)}function Ve(){O();try{Ce??=Jg(Ae("lights"),ix)}catch(m){console.warn("patterns",m)}return Ce?(Ee.state.rest=!0,document.body.classList.add("lit"),Ce.start(m=>{at=m,Be()}),!0):!1}Ae("lights").addEventListener("click",()=>Ce?.next(1)),Ae("next").onclick=()=>Ce?.next(1);async function q(){if(Ut(),X=!0,i!=="radio")we("full");else if(!Ve()){X=!1;return}document.body.classList.add("full"),oe(),H(),Cn.focus({preventScroll:!0});try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),fe=!0,X||document.exitFullscreen()}catch{fe=!1}}document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&fe&&X&&gt()});function oe(){document.body.classList.remove("idle"),clearTimeout(Q),(X||Z)&&(Q=setTimeout(()=>(X||Z)&&document.body.classList.add("idle"),2500))}addEventListener("pointermove",oe),addEventListener("pointerdown",oe),Ae("leave").onclick=gt;let Ie={ntsc:["NTSC","America and Japan. Our games are made for it."],pal:["PAL","Australia and most of Europe. The same game in other colours."],secam:["SECAM","France. The console could show only eight colours."]},Pe="ntsc";try{let m=JSON.parse(localStorage.getItem("picture")??"{}");Ee.state.bar=!!m.bar,Ee.state.noise=!!m.noise,Ee.state.grey=!!m.grey,Ie[m.standard]&&(Pe=m.standard)}catch{}function ke(){try{localStorage.setItem("picture",JSON.stringify({bar:Ee.state.bar,noise:Ee.state.noise,grey:Ee.state.grey,standard:Pe}))}catch{}}function _t(){let m=(w,W,ce)=>{let he=ie("input","",{type:"checkbox",checked:!!Ee.state[w],onchange:()=>{Ee.state[w]=he.checked,ke()}});return ie("label","",{className:"pick"},he,ie("span","",{},ie("b",W),ie("small",ce)))},A=([w,[W,ce]])=>{let he=ie("input","",{type:"radio",name:"standard",checked:Pe===w,onchange:()=>{Pe=w,ke(),i==="games"&&l&&g&&(Ee.state.snow=1.2,te(l))}});return ie("label","",{className:"pick"},he,ie("span","",{},ie("b",W),ie("small",ce)))};return[m("grey","Black and white","As on a set from before colour, for the films and the games."),m("bar","Rolling bar","The dark band you see when a camera films an old television."),m("noise","Noisy picture","Snow, ghosts and wobble, as from a poor aerial."),ie("h3","The kind of television, for games"),...Object.entries(Ie).map(A),ie("p","Changing this starts the game again. If a ROM of your own has odd colours, try PAL.",{className:"note"}),ie("p","",{className:"links"},St("Full screen",q))]}function ut(m){we(m),m!=="shelf"&&(_=m),H()}function R(m=!0){d=!0,Ae("note").textContent="",Ut(),we("shelf"),H(),k(),m&&matchMedia("(pointer: fine)").matches&&Ae("find").focus({preventScroll:!0})}function K(){d=!1,c&&(Ee.send(c.id,"shelf"),c=null),Ee.point(null),ut(i==="radio"?"couch":_)}function re(m){if(m===3){i!=="games"&&pe("games",!0);return}let A=ms.find(w=>w.n===m);if(Jf(A.look),Ee.state.channel=m,i!=="tv")return pe("tv",!0);C(),g||ft(!0),Ee.state.snow=1.2,f=performance.now(),ae(),x==="tv"&&Ni(),H()}let ee=()=>ms.find(m=>m.look===Bg()),ae=()=>history.replaceState(null,"",i==="tv"&&ee().n!==4?"#tv/"+ee().look:"#"+i),Te=m=>{let A=ms.findIndex(W=>W.n===(i==="games"?3:ee().n)),w=ms.length;re(i==="radio"?ee().n:ms[(A+m+w)%w].n)};Ae("channels").append(...ms.map(m=>{let A=St("",()=>re(m.n));return A.dataset.n=m.n,A.append(ie("b",m.label??String(m.n))," "+m.name),A}));function pe(m,A){A&&(C(),m==="tv"&&(e=!0)),(c||d)&&(c&&Ee.send(c.id,"shelf"),c=null,d=!1,Ee.point(null)),i=m,g=!0,u="",Ee.state.on=m,document.querySelector(`input[value=${m}]`).checked=!0,Ee.state.wanted=m==="radio"?0:1,Ee.state.snow=1.5,f=performance.now(),x!=="help"&&Ut(),m==="radio"?(Me("radio"),A&&O()):s?A&&O():Nl(),m==="games"?(Ee.power(!!l),l&&Zl()):(Io(),Ee.power(!1)),m==="tv"&&Me("tv"),v(),m==="games"&&!l?R(!1):ut(m==="radio"?A?"radio":"couch":m==="games"||Ee.view==="tv"?"tv":"couch"),m!=="radio"&&(Ee.state.channel=m==="games"?3:ee().n),ae(),H()}async function Me(m){if(m==="radio"){let A=tn?.now?.title;await ex(),tn?.now?.title!==A&&Be()}else try{await Vg(),u=""}catch{!br()&&i==="tv"&&(u="No signal. The picture house is not answering just now.")}H()}function ft(m){g=m,Ee.state.wanted=m?1:0,i==="games"&&(Ee.power(m&&!!l),m&&l?te(l):Jl()),H()}let je={id:"blank",name:"Load your own ROM",own:!0,blank:!0};function T(m){if(m===je.id){if(!d)return R();Ae("own").querySelector("input").click();return}if(Ri(m))return be(m);let A=o.find(w=>w.id===m);if(A){if(A===l){d=!1,i!=="games"?pe("games",!0):ut("tv");return}c&&c!==A&&Ee.send(c.id,"shelf"),c=A,d=!0,Ut(),Ee.point(null),Ee.made(A),we("shelf"),U(m),Ee.send(m,"held"),H(),Ae("do").querySelector("button")?.focus({preventScroll:!0})}}function y(){Ee.send(c.id,"shelf"),c=null,H(),k()}function V(){let{id:m}=l;Jl(),Ee.power(!1),Ee.send(m,"shelf"),Ee.booklet(null),l=null,u="",R(!1),U(m)}async function j(m){C(),c&&c!==m&&Ee.send(c.id,"shelf"),c=null,d=!1,l&&l!==m&&Ee.send(l.id,"shelf"),i==="tv"&&aa(),s?O():Nl(),Jl(),Ut(),Ee.booklet(null),i="games",Ee.state.on="games",Ee.state.channel=3,document.querySelector("input[value=games]").checked=!0,Ee.state.wanted=0,Ee.power(!1),l=m,v(),g=!0,h=!0,u="",Ee.send(m.id,"slot"),ut("console"),m.own||history.replaceState(null,"","#play/"+m.id),Cn.focus({preventScroll:!0}),await Promise.all([ue(m).catch(()=>{}),new Promise(A=>setTimeout(A,1650))]),!(l!==m||i!=="games")&&(Ee.power(!0),Ee.booklet(m),Ee.state.wanted=1,Ee.state.snow=1.3,await te(m),l===m&&i==="games"&&!d&&(await new Promise(A=>setTimeout(A,500)),l===m&&i==="games"&&!d&&ut("tv")))}async function ue(m){if(m.bytes)return m.bytes;let A=await fetch(m.rom);if(!A.ok)throw new Error(`${m.rom} ${A.status}`);return m.bytes=new Uint8Array(await A.arrayBuffer())}async function te(m){h=!0,u="",H();try{let A=await ue(m);if(l!==m)return;await Ym(A,m.type,t*.7,p,Pe,!m.own),i!=="games"&&Io()}catch(A){console.warn(m.id,A),l===m&&(u=m.own?"The console could not run this file. Is it an Atari 2600 ROM?":"This cartridge would not start here. Try the game\u2019s page.")}l===m&&(h=!1),H()}let de=null,ge=[],me={shelf:Br,drawer:null},qe=!1,_e=()=>{},ze=new Promise(m=>_e=m),$e="They are kept in this browser, on this device, and go if you clear its data. To be safe, save your shelves to a file: Tidy, then Save shelves.",Xe=m=>m===je.id?je:Ri(m)?{id:m,drawer:!0,name:de.drawers[m].name,count:de.drawers[m].items.length}:o.find(A=>A.id===m);function De(){if(!de)return;ji(de,me.shelf)||(me={shelf:de.shelves[0].id,drawer:null}),me.drawer&&Yn(de,me.drawer)?.shelf!==me.shelf&&(me={...me,drawer:null});let m=ji(de,me.shelf);Ee.arrange({name:m.name,items:[je,...m.items.map(Xe)],drawer:me.drawer?{...Xe(me.drawer),items:de.drawers[me.drawer].items.map(Xe)}:null,many:de.shelves.length}),k(),x==="tidy"&&Ni()}function ot(m){me=m,Ee.point(null),Ae("note").textContent="",De(),Ae("names").scrollLeft=0}function U(m){let A=de&&Yn(de,m);A&&(A.shelf!==me.shelf||A.drawer!==me.drawer)&&ot(A)}function be(m){let A=de&&Yn(de,m);A&&(c&&(Ee.send(c.id,"shelf"),c=null),d||R(!1),ot(me.drawer===m?A:{shelf:A.shelf,drawer:m}),H())}function ve(){me.drawer&&ot({shelf:me.shelf,drawer:null})}function Ge(m){if(!de)return;c&&y();let A=de.shelves.findIndex(W=>W.id===me.shelf),w=de.shelves.length;d||R(!1),ot({shelf:de.shelves[(A+m+w)%w].id,drawer:null})}let xe="This browser would not keep that, so it will be gone when you close the page. Save your shelves to a file: Tidy, then Save shelves.",le=m=>Ae("note").textContent=m;async function Ye(){if(!qe)try{await mb(de)}catch(m){console.warn("keep",m),le(xe)}}let Ze=({id:m,name:A,bytes:w})=>({id:m,name:A,bytes:w,line:"Your own cartridge. It is kept in this browser, and sent nowhere.",own:!0,genre:[],players:"12",tags:""}),Ct=()=>o.filter(m=>m.own),pt=m=>m.then(()=>!0,()=>!1);async function Ji(m){if(m=[...m],!m.length)return;await ze;let A=m.find(ht=>/\.json$/i.test(ht.name));if(A)return nn(A);let w=Qv(de,me),W=[],ce=[],he=0,Re=0;for(let ht of m){if(!t_(ht.size)){he++;continue}let tt=new Uint8Array(await ht.arrayBuffer()),Ot=await i_(tt),Yt=o.find(_n=>_n.id===Ot);Yt||(Yt=Ze({id:Ot,name:hb(ht.name),bytes:tt}),o.push(Yt),ce.push(pt(_d(Yt))),Re++),Yn(de,Ot)||eb(de,Ot,w),W.includes(Yt)||W.push(Yt)}let Qe="An Atari 2600 ROM is 1K to 1024K.";if(!W.length)return R(!1),le(`${he===1?"That is not a cartridge.":"Those are not cartridges."} ${Qe}`);Re&&s_();let Tt=(await Promise.all(ce)).every(Boolean);if(De(),Ye(),W.length===1&&!he)return U(W[0].id),Ut(),j(W[0]);c&&y(),R(!1),U(W[0].id),le(`${W.length===1?"1 cartridge is":W.length+" cartridges are"} on ${ji(de,Yn(de,W[0].id).shelf).name}${new Set(W.map(ht=>Yn(de,ht.id).shelf)).size>1?" and the shelves after it":""}${he?`, and ${he} could not be used. ${Qe}`:"."} ${Tt?$e:xe}`)}async function nn(m){let A;try{A=await cb(await m.text())}catch{return R(!1),le("That file does not hold saved shelves.")}let w=[];for(let ce of A.roms){let he=o.find(Re=>Re.id===ce.id);he?he.name=ce.name:o.push(Ze(ce)),w.push(pt(_d(ce)))}w.length&&s_(),de=md(A.layout,ge,Ct().map(ce=>ce.id));let W=(await Promise.all(w)).every(Boolean);c&&y(),R(!1),ot({shelf:de.shelves[0].id,drawer:null}),Ye(),le(W?`Your shelves are back: ${de.shelves.length} of them${A.roms.length?`, with ${A.roms.length} of your own ROMs`:""}.`:xe)}function ya(){let m=ie("a","",{href:URL.createObjectURL(new Blob([lb(de,Ct())],{type:"application/json"})),download:`switchbox-shelves-${new Date().toLocaleDateString("sv")}.json`});m.click(),setTimeout(()=>URL.revokeObjectURL(m.href),6e4)}let zt=new Set,fn="",Rn="";function os(m){d||R(!1),c&&y(),zt.clear(),Rn="",m&&(U(m),zt.add(m),Ql(m)&&(Rn=m)),x!=="tidy"?qt("tidy"):Ni()}let oi=m=>{m(),fn="",De(),Ye()},sn=(m,A)=>(m.dataset.f=A,m),ni=(m,A,w)=>sn(St(A,w),m),Pn=(m,A,w,W)=>ni(m,fn===m?w:A,()=>{fn===m?W():(fn=m,Ni())}),Pi=(m,A,w,W)=>{let ce=sn(ie("input","",{type:"text",value:w,maxLength:40}),m);return ce.onchange=()=>W(ce.value),ce.onkeydown=he=>{he.key==="Enter"&&ce.blur()},ie("label","",{className:"field"},ie("span",A),ce)},Qs=(m,A,w,W)=>{let ce=sn(ie("select","",{},...w.map(([he,Re])=>ie("option",Re,{value:he,selected:he===W}))),m);return[ie("label","",{className:"field"},ie("span",A),ce),ce]};function Fo(){let m=de,A=ec(m,me),w=!!me.drawer,W=me.drawer??me.shelf,ce=w?"drawer":"shelf",he=m.shelves.flatMap(dt=>[[dt.id,dt.name],...dt.items.filter(Ri).map(li=>[li,`${dt.name}: ${m.drawers[li].name} drawer`])]);for(let dt of zt)A.items.includes(dt)||zt.delete(dt);let[Re,Qe]=Qs("look","Looking at",he,W);Qe.onchange=()=>ot(Ri(Qe.value)?{shelf:Yn(m,Qe.value).shelf,drawer:Qe.value}:{shelf:Qe.value,drawer:null});let Tt=dt=>{let li=Xe(dt),u_=sn(ie("input","",{type:"checkbox",checked:zt.has(dt),onchange:()=>{u_.checked?zt.add(dt):zt.delete(dt),fn="",Ni()}}),"tick "+dt);return Rn===dt?ie("li","",{},Pi("name "+dt,"New name",li.name,yb=>{Rn="";let gd=yb.trim().slice(0,40);gd&&gd!==li.name&&(li.name=gd,_d(li).catch(()=>le(xe))),De(),Ni()})):ie("li","",{},ie("label","",{},u_,ie("span",li.name+(li.drawer?` (drawer, ${li.count})`:""))),...li.own?[ni("rename "+dt,"Rename",()=>{Rn=dt,Ni(),Ae("panel").querySelector(`[data-f="name ${dt}"]`)?.select()})]:[])},ht=[...zt],tt=ht.filter(Ql),Ot=ht.length>0,Yt=sn(ie("input","",{type:"checkbox",checked:Ot&&ht.length===A.items.length,onchange:()=>{Yt.checked?A.items.forEach(dt=>zt.add(dt)):zt.clear(),Ni()}}),"all"),[_n,tr]=Qs("dest",`Move ${Ot?ht.length:"the ticked ones"} to`,[...he.filter(([dt])=>dt!==W&&!zt.has(dt)).sort(([dt],[li])=>Ri(dt)-Ri(li)),["+shelf","A new shelf"],["+drawer","A new drawer on this shelf"]]),a_=ni("move","Move",()=>{let dt=0;oi(()=>{let li=tr.value==="+shelf"?Lo(m).id:tr.value==="+drawer"?Qm(m,ji(m,me.shelf)):tr.value;dt=tb(m,ht,li),zt.clear(),tr.value[0]==="+"&&(me=Ri(li)?{shelf:Yn(m,li).shelf,drawer:li}:{shelf:li,drawer:null})}),dt&&le(`The drawer is full, so ${dt} stayed where they were.`)}),gb=l&&tt.includes(l.id),o_=tt.filter(dt=>dt!==l?.id),xb=Pn("delete",`Delete ${tt.length===1?"your ROM":tt.length+" of your ROMs"}`,"Delete for good? Press again",()=>{oi(()=>{for(let dt of o_)rb(m,dt),o=o.filter(li=>li.id!==dt),zt.delete(dt),_b(dt).catch(()=>{})});for(let dt of o_)Ee.forget(dt);gb&&le(`${l.name} is in the console. Take it out first.`)}),l_=ni("hide","Hide",()=>oi(()=>{sb(m,ht),zt.clear()})),c_=ni("front","Put first",()=>oi(()=>ib(m,ht,me)));for(let dt of[a_,l_,c_,tr])dt.disabled=!Ot;let h_=sn(ie("input","",{type:"file",accept:".json,application/json",onchange:()=>Ji(h_.files)}),"load");return[Re,Pi("box name",`Name of this ${ce}`,A.name,dt=>oi(()=>ab(m,W,dt))),ie("p","",{className:"links"},ni("new shelf","Add a shelf",()=>oi(()=>{me={shelf:Lo(m).id,drawer:null}})),ni("new drawer","Add a drawer",()=>oi(()=>{Qm(m,ji(m,me.shelf))})),ni("sort","Sort by name",()=>oi(()=>nb(m,me,dt=>Xe(dt).name))),...w||m.shelves.length>1?[Pn("away",`Remove this ${ce}`,A.items.length?w?"Put its cartridges on the shelf? Press again":"Its cartridges go to the other shelves. Press again":"Remove it? Press again",()=>oi(()=>ob(m,W,ge)))]:[]),...A.items.length?[ie("ul","",{className:"ticks"},ie("li","",{},ie("label","",{},Yt,ie("b","All of them"))),...A.items.map(Tt)),_n,ie("p","",{className:"links"},a_,c_,l_,...tt.length?[xb]:[])]:[ie("p",`This ${ce} is empty.`)],...m.hidden.length?[ie("h3","Hidden"),ie("ul","",{className:"ticks"},...m.hidden.map(dt=>ie("li","",{},ie("span",Xe(dt).name),ni("show "+dt,"Bring back",()=>oi(()=>e_(m,[dt],ge)))))),...m.hidden.length>1?[ie("p","",{className:"links"},ni("show all","Bring them all back",()=>oi(()=>e_(m,[...m.hidden],ge))))]:[]]:[],ie("h3","Keep a copy"),ie("p","Your shelves and your own ROMs are kept in this browser, on this device. They are sent nowhere. If you clear the browser\u2019s data they go, and some browsers clear away pages you have not visited for a while. Save shelves puts it all in one file, ROMs included, that you can load here or on another device."),ie("p","",{className:"links"},ni("save","Save shelves",ya),ie("label","Load shelves",{className:"button file"},h_),Pn("reset","Start again","Put it all back as it came? Press again",()=>oi(()=>{de=Km(ge,Ct().map(dt=>dt.id)),me={shelf:Br,drawer:null},zt.clear()}))),ie("p","Start again brings back every RetroVerse cartridge and removes the shelves and drawers you made. It keeps your ROMs, on Your cartridges.",{className:"note"})]}let pn=(m,...A)=>A.some(w=>m.genre.includes(w)),ls=[["Something quick",m=>pn(m,"arcade")],["Somewhere to go",m=>pn(m,"adventure","open-world")],["Something to build",m=>pn(m,"building","management","strategy")],["Something to work out",m=>pn(m,"puzzle","lab","life")],["Two players",m=>/2/.test(m.players)],["Sing along",m=>pn(m,"music")]],jn=new Set;function As(){let m=Ae("find").value.toLowerCase().split(/\s+/).filter(Boolean),A=w=>m.length>0&&m.every(W=>w.name.toLowerCase().includes(W));return Kv(de).map(Xe).filter(w=>{let W=`${w.name} ${w.line} ${w.tags} ${w.genre.join(" ")}`.toLowerCase(),ce=[...jn].filter(he=>he!==4);return m.every(he=>W.includes(he))&&(!ce.length||ce.some(he=>ls[he][1](w)))&&(!jn.has(4)||ls[4][1](w))}).sort((w,W)=>A(W)-A(w))}let b=()=>!!Ae("find").value.trim()||jn.size>0,B=()=>ec(de,me).items.map(Xe),Y=()=>b()?As():B().filter(m=>!m.drawer),$=m=>{let A=Yn(de,m);return A?.drawer&&A.drawer!==me.drawer?A.drawer:m};function k(){if(!de)return;let m=b()?As():null;Ee.show(m&&d?new Set([je.id,...m.flatMap(w=>[w.id,$(w.id)])]):null),Ae("lucky").disabled=!Y().length,Ae("tabs").replaceChildren(...de.shelves.map(w=>{let W=m?.filter(he=>Yn(de,he.id).shelf===w.id).length,ce=St(w.name+(m?` (${W})`:""),()=>ot({shelf:w.id,drawer:null}));return ce.setAttribute("aria-pressed",w.id===me.shelf),ce}));let A=w=>{let W=St(w.drawer?`${w.name} drawer (${w.count})`:me.drawer&&!m?w.short??w.name:w.name,()=>T(w.id));W.onpointerenter=W.onfocus=()=>Ee.point($(w.id)),W.onpointerleave=W.onblur=()=>Ee.point(null);let ce=ie("li","",{},W);return ce.dataset.id=w.id,ce};Ae("names").replaceChildren(...m?m.map(A):[...me.drawer?[ie("li","",{},St("Close the drawer",ve))]:[A(je)],...B().map(A)]),Ae("names").dataset.none=m&&!m.length?"Nothing on your shelves matches that.":""}Ae("moods").append(...ls.map(([m],A)=>{let w=St(m,()=>{jn.has(A)?jn.delete(A):jn.add(A),w.setAttribute("aria-pressed",jn.has(A)),k()});return w.setAttribute("aria-pressed","false"),w})),Ae("lucky").disabled=!0;let ye=null;Ae("lucky").onclick=async()=>{let m=Y().filter(W=>W!==ye&&W!==l),A=m.length?m:Y(),w=A[Math.floor(Math.random()*A.length)];if(w){if(ye=w,Ae("lucky").disabled=!0,!matchMedia("(prefers-reduced-motion: reduce)").matches)for(let W=0;W<9&&(Ee.point($(A[Math.floor(Math.random()*A.length)].id)),await new Promise(ce=>setTimeout(ce,60+W*14)),!(!d||c));W++);Ae("lucky").disabled=!1,d&&!c&&T(w.id)}},Ae("find").oninput=k,Ae("finder").onsubmit=m=>{m.preventDefault();let A=de&&b()?As():[];A.length&&T(A[0].id)};let Ue=Ae("own").querySelector("input");Ue.onchange=()=>{Ji(Ue.files),Ue.value=""},Ae("tidy").onclick=()=>x==="tidy"?Ut():os(),addEventListener("dragover",m=>{m.preventDefault(),document.body.classList.add("drop")}),addEventListener("dragleave",m=>{m.relatedTarget||document.body.classList.remove("drop")}),addEventListener("drop",m=>{m.preventDefault(),document.body.classList.remove("drop"),Ji(m.dataTransfer.files)});let We={};function Oe(m,A){if(m==="power"){if(A){if(i!=="games")return pe("games",!0);if(!l)return R();ft(!g)}}else if(m==="select"||m==="reset"){Ee.flip(m,A),Kl(m,A);return}else A&&(p[m]=!p[m],Kl(m,p[m]));it()}function it(){Ee.flip("power",i==="games"&&g&&!!l);for(let m of["color","left","right"])Ee.flip(m,p[m]);We.power&&(We.power.textContent=g?"Power on":"Power off",We.color.textContent=p.color?"Colour":"Black and white",We.left.textContent="Left "+(p.left?"A":"B"),We.right.textContent="Right "+(p.right?"A":"B"))}for(let m of["power","color","left","right","select","reset"]){let A=We[m]=ie("button",{select:"Select",reset:"Reset"}[m]??"",{type:"button"});(m==="left"||m==="right")&&(A.title="Difficulty: A is harder"),m==="select"||m==="reset"?(A.onpointerdown=()=>Oe(m,!0),A.onpointerup=A.onpointerleave=A.onpointercancel=()=>Oe(m,!1),A.onclick=w=>{w.detail?Cn.focus({preventScroll:!0}):(Oe(m,!0),setTimeout(()=>Oe(m,!1),120))}):A.onclick=w=>{Oe(m,!0),w.detail&&Cn.focus({preventScroll:!0})},Ae("switches").append(A)}it();let et={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",Space:"fire",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",KeyJ:"left2",KeyL:"right2",KeyI:"up2",KeyK:"down2",KeyB:"fire2"},Ke=Ee.state.joy,mt={};function Pt(m,A){for(let w of document.querySelectorAll(`#panel [data-k="${m}"]`))w.classList.toggle("down",A)}function It(m,A){mt[m]=A,Pt(m,A),Ke.x=(mt.right?1:0)-(mt.left?1:0),Ke.y=(mt.up?1:0)-(mt.down?1:0),Ke.fire=!!mt.fire,Xm(m,A)}let Dt=()=>i==="games"&&l&&!d&&(!x||si(x))&&[Cn,document.body].includes(document.activeElement);addEventListener("keydown",m=>{if(m.key==="Escape"){x?Ut():c?y():d&&me.drawer?ve():d?K():X?gt():ut("couch");return}if(X&&i==="radio"&&["ArrowRight","ArrowLeft","Space"].includes(m.code)&&m.target.tagName!=="BUTTON"){m.preventDefault(),m.repeat||Ce?.next(m.code==="ArrowLeft"?-1:1);return}if(m.code==="KeyF"&&!d&&!m.metaKey&&!m.ctrlKey&&!m.altKey&&[Cn,document.body].includes(document.activeElement))return X?gt():q();if(m.code==="KeyH"&&!X&&!m.repeat&&!m.metaKey&&!m.ctrlKey&&!m.altKey&&[Cn,document.body].includes(document.activeElement))return J(!Z);if(m.code==="KeyR"&&i!=="radio"&&!d&&!m.repeat&&!m.metaKey&&!m.ctrlKey&&!m.altKey&&[Cn,document.body].includes(document.activeElement))return E(!s);if(i!=="radio"&&/^Digit[2-9]$/.test(m.code)&&[Cn,document.body].includes(document.activeElement)&&!d&&!m.metaKey&&!m.ctrlKey&&!m.altKey)return re(Math.max(3,+m.code[5]));if(!Dt()||m.metaKey||m.ctrlKey||m.altKey)return;let A={F1:"select",F2:"reset"}[m.code];(A||et[m.code])&&m.preventDefault(),!m.repeat&&(A?(Oe(A,!0),Pt(A,!0)):et[m.code]&&It(et[m.code],!0))}),addEventListener("keyup",m=>{let A={F1:"select",F2:"reset"}[m.code];A?(Pt(A,!1),Oe(A,!1)):mt[et[m.code]]&&It(et[m.code],!1)}),addEventListener("blur",()=>{for(let m in mt)mt[m]&&It(m,!1)});let wt=Ae("pad"),Je=new Map,Gt=m=>document.elementFromPoint(m.clientX,m.clientY)?.closest("[data-key]")?.dataset.key,yt=(m,A)=>{let w=Je.get(m.pointerId);w!==A&&(w&&It(w,!1),A?(Je.set(m.pointerId,A),It(A,!0)):Je.delete(m.pointerId))};wt.addEventListener("pointerdown",m=>{m.preventDefault(),m.target.releasePointerCapture?.(m.pointerId),yt(m,Gt(m))}),wt.addEventListener("pointermove",m=>{if(Je.has(m.pointerId)){let A=Gt(m);A&&yt(m,A)}});for(let m of["pointerup","pointercancel"])addEventListener(m,A=>Je.has(A.pointerId)&&yt(A,null));wt.addEventListener("contextmenu",m=>m.preventDefault());function Ut(){x&&(Ui&&Zl(),Ui=!1,(x==="trailer"||x==="tune")&&(Ae("panel-body").querySelector("video, audio")?.pause(),Ae("panel-body").replaceChildren()),x=null,v(),Ee.side(0),Ae("panel").className="",Ae("panel").hidden=!0,H())}let mn=()=>Math.ceil(ge.length/6),Qt=null,Ui=!1,Lt="",fi=m=>m==="paper"||m==="magazine",Ii=m=>fi(m)||m==="trailer",ei=new Map,si=m=>innerWidth>1e3&&!Ii(m),Zi=()=>c??l,vi=()=>i==="radio"||x==="song"?"song:"+tn?.now?.title:ca()?"card":"film:"+br()?.film.id;function qt(m){if(x===m)return Ut();x&&Ut(),m==="info"&&i==="games"&&(m=Zi()?.manual?"manual":"controls"),x=m,m==="tv"&&!br()&&Me("tv").then(()=>x==="tv"&&Ni()),Ae("panel").className=Ii(m)?"read "+m:m==="song"?"info":m,Ee.side(si(m)?m==="manual"?560:430:0),!si(m)&&i==="games"&&l&&g&&(Ui=!0,Io()),Ae("panel").hidden=!1,Ni(),si(m)&&i==="games"&&l&&!d&&m==="controls"?Cn.focus({preventScroll:!0}):Ae("panel-name").focus({preventScroll:!0}),Ae("panel").scrollTop=0,H()}let va=(m,A,w,W=[],ce="")=>ie("li","",{className:ce},ie("time",m),ie("div","",{},ie("b",A),...w?[ie("p",w)]:[],...W.length?[ie("p","",{className:"links"},...W)]:[]));function Ni(){let m=Ae("panel-body"),A=w=>Ae("panel-name").textContent=w;if(fi(x)&&tc(x,m,A),x==="picture"&&(A("Picture"),m.replaceChildren(..._t())),(x==="info"||x==="song")&&vt(m,A),x==="manual"){let w=Zi();if(!w?.manual)return Ut();A(w.name);let W=ie("iframe","",{src:w.manual,title:`${w.name}: the manual`,sandbox:"allow-popups"+(w.manual.startsWith("https:")?" allow-scripts allow-same-origin":"")});m.replaceChildren(W)}if(x==="controls"){let w=Zi();A("Controls"),m.replaceChildren(...rn(w))}if(x==="tidy"){A("Tidy the shelves");let w=document.activeElement?.dataset?.f;m.replaceChildren(...Fo()),w&&[...m.querySelectorAll("[data-f]")].find(W=>W.dataset.f===w)?.focus({preventScroll:!0})}if(x==="trailer"&&(A("The trailer"),ic(m),v()),x==="tune"&&(A("One at a Time"),In(m),v()),x==="help"&&(A("About Switchbox"),m.replaceChildren(Ae("help-text").content.cloneNode(!0))),x==="tv"){A("TV guide");let w="",W=ie("ul","",{className:"chans"},...ms.map(Qe=>{let Tt=St("",()=>re(Qe.n));return Tt.append(ie("b",Qe.label??String(Qe.n)),ie("span",Qe.name)),Tt.setAttribute("aria-pressed",Qe.n===Ee.state.channel&&i!=="radio"),ie("li","",{},Tt,ie("p",Qe.look?kg(Qe.look):"The console. Put a cartridge in and play."))})),ce=qg().flatMap((Qe,Tt)=>{let ht=Qe.show!==w?[ie("li",Qe.show,{className:"show"})]:[];return w=Qe.show,[...ht,va(Tt?r_(Qe.starts):"Now",ou(Qe.film),Qe.film.by??"",Ts(Qe.film.page)?[$i("Watch the original",Qe.film.page)]:[],Tt?"":"live")]}),he=!ce.length&&[ie("p",u||"Fetching the programme\u2026")],Re=[ie("h3","Channels"),ie("p","Channels 4 to 7 show the same film at the same moment, on four different screens. An ordinary cartridge can show the first two, and the others need special hardware. Channel 8 is a test card. Channel 9 is the original film, at that same moment."),W];m.replaceChildren(ie("h3","What\u2019s on"),ie("p","Switchbox TV, showing The All-Day Picture House. Times are yours."),...he||[ie("ol","",{className:"list"},...ce)],...Re,ie("p","",{},$i("The whole programme, and four ways to see it",lo)))}if(x==="radio"){A("Switchbox Radio");let w=tn,W=(ce,he)=>{let Re=z(ce);return va(he?"Now":r_(ce.started*1e3),ce.title,[ce.game,ce.about].filter(Boolean).join(". "),[...Re?[St("Play the game",()=>T(Re.id))]:[],...Ts(ce.link)?[$i(Re?"Its page":"More about it",ce.link)]:[],...Ts(ce.lyrics)?[$i("Lyrics",ce.lyrics)]:[]],he?"live":"")};m.replaceChildren(ie("ol","",{className:"list"},...w?[W(w.now,!0)]:[],ie("li","Coming up",{className:"show"}),...nx().map(ce=>va(r_(ce.starts),ce.name,"")),ie("li","Just played",{className:"show"}),...(w?.played??[]).map(ce=>W(ce))),ie("p","",{},$i("The station\u2019s page",Qg)))}}let Cs=(m,A,w="")=>{let W=ie("kbd",A,{className:"cap "+w});return W.dataset.k=m,W};function rn(m){let A=w=>ie("div","",{className:"keys"},ie("div","",{className:"dirs"},Cs("up"+w,w?"I":"\u25B2\uFE0E","u"),Cs("left"+w,w?"J":"\u25C0\uFE0E","l"),Cs("down"+w,w?"K":"\u25BC\uFE0E","d"),Cs("right"+w,w?"L":"\u25B6\uFE0E","r")),ie("div","",{className:"fires"},Cs("fire"+w,w?"B":"Space",w?"":"wide"),ie("span","Fire")));return[ie("p","The joystick",{className:"kind"}),A(""),...m&&/2/.test(m.players)?[ie("p","Second player",{className:"kind"}),A("2")]:[],ie("div","",{className:"keys sw"},Cs("select","F1"),ie("span","Select"),Cs("reset","F2"),ie("span","Reset"),ie("kbd","Esc",{className:"cap"}),ie("span","Sit back")),ie("p","W A S D and a gamepad work too. On a Mac laptop, hold Fn for F1 and F2.",{className:"note"}),...m?.keys?.length?[ie("h3",m.name),ie("dl","",{className:"does"},...m.keys.flatMap(([w,W])=>[ie("dt",w),ie("dd",W)]))]:[],...m?.id==="spell-caster"?[ie("p","You can also speak your spells, on the game\u2019s own page.")]:[],ie("p","",{className:"links"},...m?.manual?[St("Read the manual",()=>qt("manual"))]:[],...m?.page?[$i("The game\u2019s page",m.page)]:[])]}async function vt(m,A){Lt=vi();let w=Lt,W=i==="tv"&&x!=="song",ce=()=>(x==="info"||x==="song")&&Lt===w;if(W&&ca()){A("Test card");let tt=(Ot,Yt)=>[ie("h3",Ot),ie("p",Yt)];return m.replaceChildren(ie("p","Television stations showed a card like this when there was nothing on, so that people could set up their televisions. This one is a real Atari 2600 cartridge. The console has no memory for a picture, so it draws every line as the beam goes past."),...tt("The colour bars and the greys","The background, changed as the beam crosses. From the left: white, yellow, cyan, green, magenta, red, blue and black. Below them are all eight of the console\u2019s greys, black included."),...tt("The grid and the edge blocks","The playfield, 40 blocks across. The grid shows whether the picture is straight, and the edges whether any of it is lost."),...tt("The circle","The two missiles, one for each side, moved a little on every line. If it looks like an egg, the picture is stretched."),...tt("The centre line","The ball."),...tt("The name and the stripes","The two players, each shown three times and changed in the middle of the line. A poor television runs the finest stripes together."),...tt("The tone","About 1,000 beats a second. On the cartridge, the fire button turns it on and off."),ie("p","",{className:"links"},ie("a","Download the cartridge",{href:"testcard.bin",download:"switchbox-test-card.bin"}),$i("How it is made","https://github.com/retroverse-studios/switchbox/tree/main/testcard")))}if(W){let tt=br()?.film;if(!tt)return A("Nothing is on");if(A(ou(tt)),tt.guide)return m.replaceChildren(ie("p","This is the picture house telling you what is coming up."));let Ot={};try{Ot=await Wg()}catch{}if(!ce())return;let Yt=Ot[tt.id]??{story:tt.about};m.replaceChildren(ie("p",tt.by?"By "+tt.by:"",{className:"by"}),...[["",Yt.story],["The story behind it",Yt.back],["What we show",Yt.here]].flatMap(([_n,tr])=>tr?[..._n?[ie("h3",_n)]:[],ie("p",tr)]:[]),...tt.sound?[ie("p",`The sound: ${tt.sound}.`,{className:"note"})]:[],ie("p","",{className:"links"},...Ts(tt.page)?[$i("Watch the original",tt.page)]:[],...(Yt.more??[]).filter(_n=>Ts(_n[1])).map(_n=>$i(_n[0],_n[1]))));return}let he=tn?.now;if(!he)return A("Nothing is on"),m.replaceChildren();let Re=z(he);A(he.title);let Qe=[...Ts(he.image)?[ie("img","",{src:he.image,alt:he.game?`A picture from ${he.game}`:"",className:"art"})]:[],ie("p",[he.game,he.about].filter(Boolean).join(". ")),ie("p","",{className:"links"},...Re?[St(`Play ${Re.name}`,()=>T(Re.id))]:[],...Ts(he.link)?[$i(Re?"The game\u2019s page":"More about it",he.link)]:[])];if(m.replaceChildren(...Qe),!Ts(he.lyrics))return;if(!ei.has(he.lyrics))try{let tt=new DOMParser().parseFromString(await(await fetch(he.lyrics)).text(),"text/html");for(let Ot of tt.querySelectorAll("br"))Ot.replaceWith(`
`);ei.set(he.lyrics,[...tt.querySelectorAll(".doc p")].map(Ot=>({head:!!Ot.querySelector("strong")&&Ot.textContent===Ot.querySelector("strong").textContent,text:Ot.textContent.replace(/ *\n+ */g,`
`).trim()})).filter(Ot=>Ot.text&&!/^Listen, or download/.test(Ot.text)))}catch{ei.set(he.lyrics,[])}if(!ce())return;let Tt=ei.get(he.lyrics),ht=Tt.findIndex(tt=>tt.head);m.replaceChildren(...Qe,...ht>0?Tt.slice(0,ht).map(tt=>ie("p",tt.text)):[],...ht>=0?[ie("h3","The words"),...Tt.slice(ht).map(tt=>ie("p",tt.text,{className:tt.head?"kind":"verse"}))]:[],ie("p","",{className:"links"},$i("The song\u2019s page",he.lyrics)))}async function tc(m,A,w){try{Qt??=await(await fetch("papers.json")).json()}catch{w("It has not been delivered"),A.replaceChildren();return}if(x!==m)return;let W=Qt[m],ce=ht=>o.find(tt=>tt.id===ht);w(W.name);let he=ht=>{let tt=ce(ht.cart);return ie("p","",{className:"links"},...tt?[St(`Play ${tt.name}`,()=>T(tt.id))]:[],...Ts(ht.link)?[$i(ht.go,ht.link)]:tt?.page?[$i("The game\u2019s page",tt.page)]:[])},Re=(ht,tt)=>{let Ot=ce(ht.cart),Yt=Ot&&ie("div","",{className:"pic"});return Yt&&(Yt.style.backgroundPosition=`${Ot.at%6*20}% ${Math.floor(Ot.at/6)*100/Math.max(1,mn()-1)}%`),Yt&&(Yt.style.backgroundSize=`600% ${mn()*100}%`),ie("article","",{className:tt?"":"lead"},ie("p",ht.kind,{className:"kind"}),ie("h3",ht.title),...ht.by?[ie("p",ht.by,{className:"by"})]:[],...Yt?[Yt]:[],...ht.text.map(_n=>ie("p",_n)),he(ht))},Qe=ht=>ie("aside","",{className:"ad"},ie("h3",ht.title),ie("p",ht.text),he(ht)),Tt=W.stories.map(Re);(W.ads??[]).forEach((ht,tt)=>Tt.splice(2+tt*2+tt,0,Qe(ht))),A.replaceChildren(ie("p",[W.line,W.issue,W.price].filter(Boolean).join("  \xB7  "),{className:"mast"}),ie("div","",{className:"pages"},...Tt),ie("p",W.small,{className:"small"}))}function ic(m){let A=ie("video","",{controls:!0,playsInline:!0,poster:"trailer/switchbox.jpg",src:"trailer/switchbox.mp4",volume:t,onended:Ut});A.append(ie("track","",{kind:"captions",src:"trailer/switchbox.vtt",srclang:"en",label:"English"}));let w=ie("a","All the trailers",{href:"https://2600.retroverse.studio/trailers.html",target:"_blank",rel:"noopener"});m.replaceChildren(A,ie("p","The room was recorded in this page. The song is Pole Ten, by Third Voice. The song, the music and the voice were made with generative AI models. ",{className:"small"},w)),A.play().catch(()=>{})}function In(m){let A=ie("audio","",{controls:!0,src:"song/one-at-a-time.mp3",volume:t,onended:Ut}),w=(W,ce)=>ie("a",W,{href:ce,target:"_blank",rel:"noopener"});m.replaceChildren(ie("p","The room\u2019s own song: the radio, the television and the console, one at a time."),A,ie("p","",{className:"links"},ie("a","Download the MP3",{href:"song/one-at-a-time.mp3",download:""}),w("The words","https://third-voice.retroverse.studio/lyrics-switchbox.html"),w("More songs","https://third-voice.retroverse.studio/workshop.html")),ie("p","The words, the music and the singing were made with generative AI models. It is free to share, under CC BY-NC-SA 4.0.",{className:"note"})),A.play().catch(()=>{})}for(let m of["paper","magazine","trailer","tune"])Ae(m).onclick=()=>qt(m);Ae("help").onclick=()=>qt("help"),Ae("panel").querySelector(".shut").onclick=Ut,Ee.act((m,A)=>{let[w,W]=m.split(":");if(w==="switch")return Oe(W,A);if(w==="joy")return It(W,A);if(w==="read")return qt(W);if(w==="manual")return qt(l?.manual?"manual":"controls");if(w==="curtains"){Ee.state.shut=!Ee.state.shut;return}if(w==="info")return W==="radio"&&i!=="radio"&&s?qt("song"):(W==="radio"&&i!=="radio"?pe("radio",!0):W==="tv"&&i==="radio"&&pe("tv",!0),qt("info"));if(w==="cart")return c?.id===W?j(c):T(W);if(w==="shelf")return Ge(+W);if(w==="closed")return ve();if(d)return K();if(w==="turn")return pe(W,!0);if(w==="channel")return Te(1);if(w==="tune")return re(+W);if(w==="guide")return qt("tv");if(w==="lamp"){Ee.state.night=!Ee.state.night;return}if(w==="louder"){C();let ce=he=>he>.95?0:Math.min(1,he+.2);i==="radio"?No(ce(n)):Uo(ce(t));return}if(w==="radio")return i==="radio"?ut(Ee.view==="radio"?"couch":"radio"):pe("radio",!0);if(w==="screen")return i==="radio"?pe("tv",!0):X?void 0:Ee.view==="tv"?i==="games"&&l?void 0:ut("couch"):ut("tv");if(w==="console")return i==="games"&&l?ut(Ee.view==="console"?"tv":"console"):pe("games",!0)}),Ee.over((m,A,w)=>{let W=Ae("tip"),ce=m?.act.split(":")[0],he=m?ce==="screen"?i==="radio"?"Turn the television on":Ee.view==="tv"?"Sit back":"Move closer":ce==="curtains"?Ee.state.shut?"Open the curtains":"Close the curtains":m.name:"";W.textContent=he,W.classList.toggle("up",!!he&&!(ce==="screen"&&["tv","full"].includes(Ee.view))),he&&(W.style.transform=`translate(${Math.min(A+14,innerWidth-W.offsetWidth-10)}px, ${w+18}px)`)}),Cn.addEventListener("pointerdown",()=>Ae("tip").classList.remove("up"));function Uo(m){t=m,Ae("volume").querySelector("input").value=Math.round(m*100),v()}Ae("volume").querySelector("input").oninput=m=>{C(),Uo(m.target.value/100)};function No(m){n=m,Ae("air").querySelector("input").value=Math.round(m*100),v()}Ae("air").querySelector("input").oninput=m=>{C(),No(m.target.value/100)};for(let m of document.querySelectorAll("input[name=on]"))m.addEventListener("change",()=>pe(m.value,!0));for(let m of["playing","pause","error","waiting"])En.addEventListener(m,H);let er=(m,A)=>{yi.fillStyle="#11235e",yi.fillRect(0,0,640,480),yi.textAlign="center",yi.fillStyle="#f3e6c8",yi.font='800 46px "Avenir Next Condensed", Arial, sans-serif',yi.fillText(m,320,230,560),yi.font='600 27px "Avenir Next Condensed", Arial, sans-serif',yi.fillText(A,320,282,560)},Xt=0;Ee.every(m=>{if(Ee.state.play=Sr(),Ee.state.sound=ep(),sx(eI,512,192,m,i==="radio"||F()),i==="tv"){Xg(yi,640,480)||er("SWITCHBOX TV",u?"NO SIGNAL":"WARMING UP");let A=performance.now()-f;if(A<4200){yi.globalAlpha=Math.min(1,(4200-A)/500),yi.textAlign="left",yi.font="800 34px Menlo, monospace",yi.fillStyle="#000";let w=`${ee().n}  ${ee().name.toUpperCase()}`;yi.fillText(w,43,65),yi.fillStyle="#6dff7c",yi.fillText(w,40,62),yi.globalAlpha=1}}else i==="games"&&(l&&qm()&&!h?(yi.imageSmoothingEnabled=!0,yi.drawImage(Wm,0,0,640,480)):l?er(l.name.toUpperCase(),u?"WILL NOT START":"LOADING"):er("NO CARTRIDGE","TAKE ONE OFF THE SHELF"));(Xt+=m)>.5&&(Xt=0,H())}),setInterval(()=>{(i==="radio"||s)&&Me("radio"),x==="tv"&&Ni()},1e4),setInterval(()=>{i==="tv"&&Me("tv")},6e4),document.addEventListener("visibilitychange",()=>{i==="games"&&l&&g&&(document.hidden?Io():Zl())}),new ResizeObserver(()=>{Ee.foot(Ae("bar").offsetHeight),document.body.style.setProperty("--foot",Ae("bar").offsetHeight+"px")}).observe(Ae("bar")),window.switchbox={room:Ee,play:$m,get lights(){return Ce},state:()=>({at:me,layout:de,on:i,view:Ee.view,inserted:l?.id,held:c?.id,starting:h,trouble:u,loud:e,full:X,bare:Z,along:s,airVolume:n,gains:a&&{tv:a.tv.gain.value,radio:a.radio.gain.value},lights:Ce?.state(),standard:Pe,powered:g,volume:t,shelf:d,sound:ep(),radio:Sr()})};let D=location.hash.slice(1).replace("tv/moviecart","tv/fine-cells"),[G,ne]=D.split("/");G==="tv"&&ne&&ms.some(m=>m.look===ne)&&Jf(ne),v(),pe(["radio","games"].includes(G)?G:"tv",!1),Ee.arrange({name:"RetroVerse",items:[je],many:1}),Promise.all([fetch("games.json").then(m=>m.json()).catch(m=>(console.warn(m),qe=!0,[])),pb()]).then(([m,A])=>{ge=m.map((ce,he)=>({...ce,at:he})),o=[...ge,...A.roms.map(Ze)];let w=Ct().map(ce=>ce.id);if(de=A.layout&&!qe?md(A.layout,ge,w):Km(ge,w),_e(),De(),qe){le("The shelf would not load. Your own cartridges are here.");return}let W=new Image;W.onload=()=>Ee.dress(W),W.src="labels.jpg?"+[...m.map(ce=>ce.id).join()].reduce((ce,he)=>ce*31+he.charCodeAt(0)>>>0,7).toString(36),G==="play"&&ge.some(ce=>ce.id===ne)&&T(ne)})}})();
/*! For license information please see app.js.LEGAL.txt */
