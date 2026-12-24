(()=>{var ub=Object.create;var ec=Object.defineProperty;var db=Object.getOwnPropertyDescriptor;var fb=Object.getOwnPropertyNames;var pb=Object.getPrototypeOf,mb=Object.prototype.hasOwnProperty;var a_=(i,e)=>()=>(i&&(e=i(i=0)),e);var Me=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),xd=(i,e)=>{for(var t in e)ec(i,t,{get:e[t],enumerable:!0})},o_=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of fb(e))!mb.call(i,s)&&s!==t&&ec(i,s,{get:()=>e[s],enumerable:!(n=db(e,s))||n.enumerable});return i};var _b=(i,e,t)=>(t=i!=null?ub(pb(i)):{},o_(e||!i||!i.__esModule?ec(t,"default",{value:i,enumerable:!0}):t,i)),at=i=>o_(ec({},"__esModule",{value:!0}),i);var ot={};xd(ot,{__addDisposableResource:()=>Sx,__assign:()=>lu,__asyncDelegator:()=>px,__asyncGenerator:()=>fx,__asyncValues:()=>mx,__await:()=>lo,__awaiter:()=>ox,__classPrivateFieldGet:()=>yx,__classPrivateFieldIn:()=>bx,__classPrivateFieldSet:()=>vx,__createBinding:()=>hu,__decorate:()=>ex,__disposeResources:()=>wx,__esDecorate:()=>ix,__exportStar:()=>cx,__extends:()=>Kg,__generator:()=>lx,__importDefault:()=>xx,__importStar:()=>gx,__makeTemplateObject:()=>_x,__metadata:()=>ax,__param:()=>tx,__propKey:()=>sx,__read:()=>ip,__rest:()=>Qg,__rewriteRelativeImportExtension:()=>Mx,__runInitializers:()=>nx,__setFunctionName:()=>rx,__spread:()=>hx,__spreadArray:()=>dx,__spreadArrays:()=>ux,__values:()=>cu,default:()=>lT});function Kg(i,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");ep(i,e);function t(){this.constructor=i}i.prototype=e===null?Object.create(e):(t.prototype=e.prototype,new t)}function Qg(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t}function ex(i,e,t,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,n);else for(var o=i.length-1;o>=0;o--)(a=i[o])&&(r=(s<3?a(r):s>3?a(e,t,r):a(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r}function tx(i,e){return function(t,n){e(t,n,i)}}function ix(i,e,t,n,s,r){function a(p){if(p!==void 0&&typeof p!="function")throw new TypeError("Function expected");return p}for(var o=n.kind,c=o==="getter"?"get":o==="setter"?"set":"value",l=!e&&i?n.static?i:i.prototype:null,u=e||(l?Object.getOwnPropertyDescriptor(l,n.name):{}),h,d=!1,f=t.length-1;f>=0;f--){var _={};for(var y in n)_[y]=y==="access"?{}:n[y];for(var y in n.access)_.access[y]=n.access[y];_.addInitializer=function(p){if(d)throw new TypeError("Cannot add initializers after decoration has completed");r.push(a(p||null))};var m=(0,t[f])(o==="accessor"?{get:u.get,set:u.set}:u[c],_);if(o==="accessor"){if(m===void 0)continue;if(m===null||typeof m!="object")throw new TypeError("Object expected");(h=a(m.get))&&(u.get=h),(h=a(m.set))&&(u.set=h),(h=a(m.init))&&s.unshift(h)}else(h=a(m))&&(o==="field"?s.unshift(h):u[c]=h)}l&&Object.defineProperty(l,n.name,u),d=!0}function nx(i,e,t){for(var n=arguments.length>2,s=0;s<e.length;s++)t=n?e[s].call(i,t):e[s].call(i);return n?t:void 0}function sx(i){return typeof i=="symbol"?i:"".concat(i)}function rx(i,e,t){return typeof e=="symbol"&&(e=e.description?"[".concat(e.description,"]"):""),Object.defineProperty(i,"name",{configurable:!0,value:t?"".concat(t," ",e):e})}function ax(i,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,e)}function ox(i,e,t,n){function s(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(u){try{l(n.next(u))}catch(h){a(h)}}function c(u){try{l(n.throw(u))}catch(h){a(h)}}function l(u){u.done?r(u.value):s(u.value).then(o,c)}l((n=n.apply(i,e||[])).next())})}function lx(i,e){var t={label:0,sent:function(){if(r[0]&1)throw r[1];return r[1]},trys:[],ops:[]},n,s,r,a=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return a.next=o(0),a.throw=o(1),a.return=o(2),typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function o(l){return function(u){return c([l,u])}}function c(l){if(n)throw new TypeError("Generator is already executing.");for(;a&&(a=0,l[0]&&(t=0)),t;)try{if(n=1,s&&(r=l[0]&2?s.return:l[0]?s.throw||((r=s.return)&&r.call(s),0):s.next)&&!(r=r.call(s,l[1])).done)return r;switch(s=0,r&&(l=[l[0]&2,r.value]),l[0]){case 0:case 1:r=l;break;case 4:return t.label++,{value:l[1],done:!1};case 5:t.label++,s=l[1],l=[0];continue;case 7:l=t.ops.pop(),t.trys.pop();continue;default:if(r=t.trys,!(r=r.length>0&&r[r.length-1])&&(l[0]===6||l[0]===2)){t=0;continue}if(l[0]===3&&(!r||l[1]>r[0]&&l[1]<r[3])){t.label=l[1];break}if(l[0]===6&&t.label<r[1]){t.label=r[1],r=l;break}if(r&&t.label<r[2]){t.label=r[2],t.ops.push(l);break}r[2]&&t.ops.pop(),t.trys.pop();continue}l=e.call(i,t)}catch(u){l=[6,u],s=0}finally{n=r=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}}function cx(i,e){for(var t in i)t!=="default"&&!Object.prototype.hasOwnProperty.call(e,t)&&hu(e,i,t)}function cu(i){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&i[e],n=0;if(t)return t.call(i);if(i&&typeof i.length=="number")return{next:function(){return i&&n>=i.length&&(i=void 0),{value:i&&i[n++],done:!i}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function ip(i,e){var t=typeof Symbol=="function"&&i[Symbol.iterator];if(!t)return i;var n=t.call(i),s,r=[],a;try{for(;(e===void 0||e-- >0)&&!(s=n.next()).done;)r.push(s.value)}catch(o){a={error:o}}finally{try{s&&!s.done&&(t=n.return)&&t.call(n)}finally{if(a)throw a.error}}return r}function hx(){for(var i=[],e=0;e<arguments.length;e++)i=i.concat(ip(arguments[e]));return i}function ux(){for(var i=0,e=0,t=arguments.length;e<t;e++)i+=arguments[e].length;for(var n=Array(i),s=0,e=0;e<t;e++)for(var r=arguments[e],a=0,o=r.length;a<o;a++,s++)n[s]=r[a];return n}function dx(i,e,t){if(t||arguments.length===2)for(var n=0,s=e.length,r;n<s;n++)(r||!(n in e))&&(r||(r=Array.prototype.slice.call(e,0,n)),r[n]=e[n]);return i.concat(r||Array.prototype.slice.call(e))}function lo(i){return this instanceof lo?(this.v=i,this):new lo(i)}function fx(i,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t.apply(i,e||[]),s,r=[];return s=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),o("next"),o("throw"),o("return",a),s[Symbol.asyncIterator]=function(){return this},s;function a(f){return function(_){return Promise.resolve(_).then(f,h)}}function o(f,_){n[f]&&(s[f]=function(y){return new Promise(function(m,p){r.push([f,y,m,p])>1||c(f,y)})},_&&(s[f]=_(s[f])))}function c(f,_){try{l(n[f](_))}catch(y){d(r[0][3],y)}}function l(f){f.value instanceof lo?Promise.resolve(f.value.v).then(u,h):d(r[0][2],f)}function u(f){c("next",f)}function h(f){c("throw",f)}function d(f,_){f(_),r.shift(),r.length&&c(r[0][0],r[0][1])}}function px(i){var e,t;return e={},n("next"),n("throw",function(s){throw s}),n("return"),e[Symbol.iterator]=function(){return this},e;function n(s,r){e[s]=i[s]?function(a){return(t=!t)?{value:lo(i[s](a)),done:!1}:r?r(a):a}:r}}function mx(i){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=i[Symbol.asyncIterator],t;return e?e.call(i):(i=typeof cu=="function"?cu(i):i[Symbol.iterator](),t={},n("next"),n("throw"),n("return"),t[Symbol.asyncIterator]=function(){return this},t);function n(r){t[r]=i[r]&&function(a){return new Promise(function(o,c){a=i[r](a),s(o,c,a.done,a.value)})}}function s(r,a,o,c){Promise.resolve(c).then(function(l){r({value:l,done:o})},a)}}function _x(i,e){return Object.defineProperty?Object.defineProperty(i,"raw",{value:e}):i.raw=e,i}function gx(i){if(i&&i.__esModule)return i;var e={};if(i!=null)for(var t=tp(i),n=0;n<t.length;n++)t[n]!=="default"&&hu(e,i,t[n]);return aT(e,i),e}function xx(i){return i&&i.__esModule?i:{default:i}}function yx(i,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?i!==e||!n:!e.has(i))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(i):n?n.value:e.get(i)}function vx(i,e,t,n,s){if(n==="m")throw new TypeError("Private method is not writable");if(n==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?i!==e||!s:!e.has(i))throw new TypeError("Cannot write private member to an object whose class did not declare it");return n==="a"?s.call(i,t):s?s.value=t:e.set(i,t),t}function bx(i,e){if(e===null||typeof e!="object"&&typeof e!="function")throw new TypeError("Cannot use 'in' operator on non-object");return typeof i=="function"?e===i:i.has(e)}function Sx(i,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var n,s;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");n=e[Symbol.asyncDispose]}if(n===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");n=e[Symbol.dispose],t&&(s=n)}if(typeof n!="function")throw new TypeError("Object not disposable.");s&&(n=function(){try{s.call(this)}catch(r){return Promise.reject(r)}}),i.stack.push({value:e,dispose:n,async:t})}else t&&i.stack.push({async:!0});return e}function wx(i){function e(r){i.error=i.hasError?new oT(r,i.error,"An error was suppressed during disposal."):r,i.hasError=!0}var t,n=0;function s(){for(;t=i.stack.pop();)try{if(!t.async&&n===1)return n=0,i.stack.push(t),Promise.resolve().then(s);if(t.dispose){var r=t.dispose.call(t.value);if(t.async)return n|=2,Promise.resolve(r).then(s,function(a){return e(a),s()})}else n|=1}catch(a){e(a)}if(n===1)return i.hasError?Promise.reject(i.error):Promise.resolve();if(i.hasError)throw i.error}return s()}function Mx(i,e,t,n){if(typeof i=="string"&&/^\.\.?\//.test(i)){if(t)for(var s in t){var r=i.slice(-s.length);if(r===s||n&&r.toLowerCase()===s.toLowerCase()){var a=t[s];return a===s?i:i.slice(0,-s.length)+a}}return i.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i,function(o,c,l,u,h){return c?e?".jsx":".js":l&&(!u||!h)?o:l+u+"."+h.toLowerCase()+"js"})}return i}var ep,lu,hu,aT,tp,oT,lT,lt=a_(()=>{ep=function(i,e){return ep=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(t,n){t.__proto__=n}||function(t,n){for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(t[s]=n[s])},ep(i,e)};lu=function(){return lu=Object.assign||function(e){for(var t,n=1,s=arguments.length;n<s;n++){t=arguments[n];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},lu.apply(this,arguments)};hu=Object.create?function(i,e,t,n){n===void 0&&(n=t);var s=Object.getOwnPropertyDescriptor(e,t);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[t]}}),Object.defineProperty(i,n,s)}:function(i,e,t,n){n===void 0&&(n=t),i[n]=e[t]};aT=Object.create?function(i,e){Object.defineProperty(i,"default",{enumerable:!0,value:e})}:function(i,e){i.default=e},tp=function(i){return tp=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},tp(i)};oT=typeof SuppressedError=="function"?SuppressedError:function(i,e,t){var n=new Error(t);return n.name="SuppressedError",n.error=i,n.suppressed=e,n};lT={__extends:Kg,__assign:lu,__rest:Qg,__decorate:ex,__param:tx,__esDecorate:ix,__runInitializers:nx,__propKey:sx,__setFunctionName:rx,__metadata:ax,__awaiter:ox,__generator:lx,__createBinding:hu,__exportStar:cx,__values:cu,__read:ip,__spread:hx,__spreadArrays:ux,__spreadArray:dx,__await:lo,__asyncGenerator:fx,__asyncDelegator:px,__asyncValues:mx,__makeTemplateObject:_x,__importStar:gx,__importDefault:xx,__classPrivateFieldGet:yx,__classPrivateFieldSet:vx,__classPrivateFieldIn:bx,__addDisposableResource:Sx,__disposeResources:wx,__rewriteRelativeImportExtension:Mx}});var Fl=Me(yr=>{"use strict";Object.defineProperty(yr,"__esModule",{value:!0});yr.E_CANCELED=yr.E_ALREADY_LOCKED=yr.E_TIMEOUT=void 0;yr.E_TIMEOUT=new Error("timeout while waiting for mutex to become available");yr.E_ALREADY_LOCKED=new Error("mutex already locked");yr.E_CANCELED=new Error("request for lock canceled")});var sp=Me(np=>{"use strict";Object.defineProperty(np,"__esModule",{value:!0});var Ex=(lt(),at(ot)),cT=Fl(),hT=function(){function i(e,t){t===void 0&&(t=cT.E_CANCELED),this._value=e,this._cancelError=t,this._weightedQueues=[],this._weightedWaiters=[]}return i.prototype.acquire=function(e){var t=this;if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));return new Promise(function(n,s){t._weightedQueues[e-1]||(t._weightedQueues[e-1]=[]),t._weightedQueues[e-1].push({resolve:n,reject:s}),t._dispatch()})},i.prototype.runExclusive=function(e,t){return t===void 0&&(t=1),Ex.__awaiter(this,void 0,void 0,function(){var n,s,r;return Ex.__generator(this,function(a){switch(a.label){case 0:return[4,this.acquire(t)];case 1:n=a.sent(),s=n[0],r=n[1],a.label=2;case 2:return a.trys.push([2,,4,5]),[4,e(s)];case 3:return[2,a.sent()];case 4:return r(),[7];case 5:return[2]}})})},i.prototype.waitForUnlock=function(e){var t=this;if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));return new Promise(function(n){t._weightedWaiters[e-1]||(t._weightedWaiters[e-1]=[]),t._weightedWaiters[e-1].push(n),t._dispatch()})},i.prototype.isLocked=function(){return this._value<=0},i.prototype.getValue=function(){return this._value},i.prototype.setValue=function(e){this._value=e,this._dispatch()},i.prototype.release=function(e){if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));this._value+=e,this._dispatch()},i.prototype.cancel=function(){var e=this;this._weightedQueues.forEach(function(t){return t.forEach(function(n){return n.reject(e._cancelError)})}),this._weightedQueues=[]},i.prototype._dispatch=function(){for(var e,t=this._value;t>0;t--){var n=(e=this._weightedQueues[t-1])===null||e===void 0?void 0:e.shift();if(n){var s=this._value,r=t;this._value-=t,t=this._value+1,n.resolve([s,this._newReleaser(r)])}}this._drainUnlockWaiters()},i.prototype._newReleaser=function(e){var t=this,n=!1;return function(){n||(n=!0,t.release(e))}},i.prototype._drainUnlockWaiters=function(){for(var e=this._value;e>0;e--)this._weightedWaiters[e-1]&&(this._weightedWaiters[e-1].forEach(function(t){return t()}),this._weightedWaiters[e-1]=[])},i}();np.default=hT});var Ax=Me(rp=>{"use strict";Object.defineProperty(rp,"__esModule",{value:!0});var Tx=(lt(),at(ot)),uT=sp(),dT=function(){function i(e){this._semaphore=new uT.default(1,e)}return i.prototype.acquire=function(){return Tx.__awaiter(this,void 0,void 0,function(){var e,t;return Tx.__generator(this,function(n){switch(n.label){case 0:return[4,this._semaphore.acquire()];case 1:return e=n.sent(),t=e[1],[2,t]}})})},i.prototype.runExclusive=function(e){return this._semaphore.runExclusive(function(){return e()})},i.prototype.isLocked=function(){return this._semaphore.isLocked()},i.prototype.waitForUnlock=function(){return this._semaphore.waitForUnlock()},i.prototype.release=function(){this._semaphore.isLocked()&&this._semaphore.release()},i.prototype.cancel=function(){return this._semaphore.cancel()},i}();rp.default=dT});var ap=Me(du=>{"use strict";Object.defineProperty(du,"__esModule",{value:!0});du.withTimeout=void 0;var uu=(lt(),at(ot)),fT=Fl();function pT(i,e,t){var n=this;return t===void 0&&(t=fT.E_TIMEOUT),{acquire:function(s){if(s!==void 0&&s<=0)throw new Error("invalid weight ".concat(s,": must be positive"));return new Promise(function(r,a){return uu.__awaiter(n,void 0,void 0,function(){var o,c,l,u,h;return uu.__generator(this,function(d){switch(d.label){case 0:o=!1,c=setTimeout(function(){o=!0,a(t)},e),d.label=1;case 1:return d.trys.push([1,3,,4]),[4,i.acquire(s)];case 2:return l=d.sent(),o?(u=Array.isArray(l)?l[1]:l,u()):(clearTimeout(c),r(l)),[3,4];case 3:return h=d.sent(),o||(clearTimeout(c),a(h)),[3,4];case 4:return[2]}})})})},runExclusive:function(s,r){return uu.__awaiter(this,void 0,void 0,function(){var a,o;return uu.__generator(this,function(c){switch(c.label){case 0:a=function(){},c.label=1;case 1:return c.trys.push([1,,7,8]),[4,this.acquire(r)];case 2:return o=c.sent(),Array.isArray(o)?(a=o[1],[4,s(o[0])]):[3,4];case 3:return[2,c.sent()];case 4:return a=o,[4,s()];case 5:return[2,c.sent()];case 6:return[3,8];case 7:return a(),[7];case 8:return[2]}})})},release:function(s){i.release(s)},cancel:function(){return i.cancel()},waitForUnlock:function(s){if(s!==void 0&&s<=0)throw new Error("invalid weight ".concat(s,": must be positive"));return new Promise(function(r,a){var o=setTimeout(function(){return a(t)},e);i.waitForUnlock(s).then(function(){clearTimeout(o),r()})})},isLocked:function(){return i.isLocked()},getValue:function(){return i.getValue()},setValue:function(s){return i.setValue(s)}}}du.withTimeout=pT});var Cx=Me(fu=>{"use strict";Object.defineProperty(fu,"__esModule",{value:!0});fu.tryAcquire=void 0;var mT=Fl(),_T=ap();function gT(i,e){return e===void 0&&(e=mT.E_ALREADY_LOCKED),(0,_T.withTimeout)(i,0,e)}fu.tryAcquire=gT});var pu=Me($n=>{"use strict";Object.defineProperty($n,"__esModule",{value:!0});$n.tryAcquire=$n.withTimeout=$n.Semaphore=$n.Mutex=void 0;var xT=(lt(),at(ot)),yT=Ax();Object.defineProperty($n,"Mutex",{enumerable:!0,get:function(){return yT.default}});var vT=sp();Object.defineProperty($n,"Semaphore",{enumerable:!0,get:function(){return vT.default}});var bT=ap();Object.defineProperty($n,"withTimeout",{enumerable:!0,get:function(){return bT.withTimeout}});var ST=Cx();Object.defineProperty($n,"tryAcquire",{enumerable:!0,get:function(){return ST.tryAcquire}});xT.__exportStar(Fl(),$n)});var Rx=Me(op=>{"use strict";Object.defineProperty(op,"__esModule",{value:!0});var Ul=[];Ul[0]=function(){return function(){}};Ul[1]=function(i,e){return typeof e>"u"?i:function(n){i(n,e)}};function wT(i){return Ul[i]||(Ul[i]=MT(i)),Ul[i]}function MT(i){for(var e="return function dispatcher"+i+`(payload) {
`,t=[],n=[],s=0;s<i;s++)t.push("cb"+s),n.push("ctx"+s),e+="    cb"+s+"(payload, ctx"+s+`);
`;return e+="};",new(Function.bind.apply(Function,[void 0].concat(t.concat(n),[e])))}var ET=function(){function i(){this.hasHandlers=!1,this._handlers=[],this._contexts=[],this._createDispatcher()}return i.prototype.addHandler=function(e,t){return this.isHandlerAttached(e,t)||(this._handlers.push(e),this._contexts.push(t),this._createDispatcher(),this._updateHasHandlers()),this},i.prototype.removeHandler=function(e,t){var n=this._getHandlerIndex(e,t);return typeof n<"u"&&(this._handlers.splice(n,1),this._contexts.splice(n,1),this._createDispatcher(),this._updateHasHandlers()),this},i.prototype.isHandlerAttached=function(e,t){return typeof this._getHandlerIndex(e,t)<"u"},i.prototype._updateHasHandlers=function(){this.hasHandlers=!!this._handlers.length},i.prototype._getHandlerIndex=function(e,t){var n=this._handlers.length,s;for(s=0;s<n&&!(this._handlers[s]===e&&this._contexts[s]===t);s++);return s<n?s:void 0},i.prototype._createDispatcher=function(){this.dispatch=wT(this._handlers.length).apply(this,this._handlers.concat(this._contexts))},i}();op.default=ET});var Ei=Me(lp=>{"use strict";Object.defineProperty(lp,"__esModule",{value:!0});var TT=Rx();lp.Event=TT.default});var _u=Me(mu=>{"use strict";Object.defineProperty(mu,"__esModule",{value:!0});mu.default=void 0;var cp;(function(i){let e;(function(t){t.stopped="stopped",t.running="running",t.paused="paused",t.error="error"})(e=i.State||(i.State={}))})(cp||(cp={}));mu.default=cp});var Lx=Me(up=>{"use strict";Object.defineProperty(up,"__esModule",{value:!0});var AT=Ei(),Px="resolve_transaction",Ix="reject_transaction",Dx="error",hp=function(){function i(e,t){t===void 0&&(t=0),this._dispatch=e,this._rpcTimeout=t,this.error=new AT.Event,this._rpcHandlers={},this._signalHandlers={},this._pendingTransactions={},this._nextTransactionId=0}return i.prototype.dispatch=function(e){var t=e;switch(t.type){case i.MessageType.signal:return this._handleSignal(t);case i.MessageType.rpc:return this._handeRpc(t);case i.MessageType.internal:return this._handleInternal(t);default:this._raiseError("invalid message type "+t.type)}},i.prototype.rpc=function(e,t,n){var s=this,r=this._nextTransactionId++;return this._dispatch({type:i.MessageType.rpc,transactionId:r,id:e,payload:t},n||void 0),new Promise(function(a,o){var c=s._pendingTransactions[r]={id:r,resolve:a,reject:o};s._rpcTimeout>0&&(s._pendingTransactions[r].timeoutHandle=setTimeout(function(){return s._transactionTimeout(c)},s._rpcTimeout))})},i.prototype.signal=function(e,t,n){return this._dispatch({type:i.MessageType.signal,id:e,payload:t},n||void 0),this},i.prototype.registerRpcHandler=function(e,t){if(this._rpcHandlers[e])throw new Error("rpc handler for "+e+" already registered");return this._rpcHandlers[e]=t,this},i.prototype.registerSignalHandler=function(e,t){return this._signalHandlers[e]||(this._signalHandlers[e]=[]),this._signalHandlers[e].push(t),this},i.prototype.deregisterRpcHandler=function(e,t){return this._rpcHandlers[e]&&delete this._rpcHandlers[e],this},i.prototype.deregisterSignalHandler=function(e,t){return this._signalHandlers[e]&&(this._signalHandlers[e]=this._signalHandlers[e].filter(function(n){return t!==n})),this},i.prototype._raiseError=function(e){this.error.dispatch(new Error(e)),this._dispatch({type:i.MessageType.internal,id:Dx,payload:e})},i.prototype._handleSignal=function(e){if(!this._signalHandlers[e.id])return this._raiseError("invalid signal "+e.id);this._signalHandlers[e.id].forEach(function(t){return t(e.payload)})},i.prototype._handeRpc=function(e){var t=this;if(!this._rpcHandlers[e.id])return this._raiseError("invalid rpc "+e.id);Promise.resolve(this._rpcHandlers[e.id](e.payload)).then(function(n){return t._dispatch({type:i.MessageType.internal,id:Px,transactionId:e.transactionId,payload:n})},function(n){return t._dispatch({type:i.MessageType.internal,id:Ix,transactionId:e.transactionId,payload:n})})},i.prototype._handleInternal=function(e){var t=typeof e.transactionId<"u"?this._pendingTransactions[e.transactionId]:void 0;switch(e.id){case Px:if(!t||typeof e.transactionId>"u")return this._raiseError("no pending transaction with id "+e.transactionId);t.resolve(e.payload),this._clearTransaction(this._pendingTransactions[e.transactionId]);break;case Ix:if(!t||typeof e.transactionId>"u")return this._raiseError("no pending transaction with id "+e.transactionId);this._pendingTransactions[e.transactionId].reject(e.payload),this._clearTransaction(this._pendingTransactions[e.transactionId]);break;case Dx:this.error.dispatch(new Error("remote error: "+e.payload));break;default:this._raiseError("unhandled internal message "+e.id);break}},i.prototype._transactionTimeout=function(e){e.reject("transaction timed out"),this._raiseError("transaction "+e.id+" timed out"),delete this._pendingTransactions[e.id]},i.prototype._clearTransaction=function(e){typeof e.timeoutHandle<"u"&&clearTimeout(e.timeoutHandle),delete this._pendingTransactions[e.id]},i}();(function(i){var e;(function(t){t[t.signal=0]="signal",t[t.rpc=1]="rpc",t[t.internal=2]="internal"})(e=i.MessageType||(i.MessageType={}))})(hp||(hp={}));up.default=hp});var Fx=Me(dp=>{"use strict";Object.defineProperty(dp,"__esModule",{value:!0});var CT=Lx();dp.RpcProvider=CT.default});var Ux=Me(gu=>{"use strict";Object.defineProperty(gu,"__esModule",{value:!0});gu.default=void 0;var fp=class{constructor(e,t,n,s,r){if(this._videoProxy=e,this._controlProxy=t,this._waveformChannels=n,this._pcmChannel=s,this._asyncIOProxy=r,this._config=null,this._waveformChannels.length!==2)throw new Error(`invalid channel count ${this._waveformChannels.length}`)}setConfig(e){this._config=e}getConfig(){return this._config}getVideo(){return this._videoProxy}getJoystick(e){return this._controlProxy.getJoystick(e)}getControlPanel(){return this._controlProxy.getControlPanel()}getPaddle(e){return this._controlProxy.getPaddle(e)}getWaveformChannels(){return this._waveformChannels}getPCMChannel(){return this._pcmChannel}getVideoProxy(){return this._videoProxy}getAsyncIO(){return this._asyncIOProxy}};gu.default=fp});var Nx=Me(xu=>{"use strict";Object.defineProperty(xu,"__esModule",{value:!0});xu.default=void 0;var pp=class{constructor(e,t,n){this._value=e,this._releaseCB=t,this._disposeCB=n,this._isAvailable=!1,this._isDisposed=!1}adopt(e){this._value=e}get(){return this._value}release(){this._releaseCB(this)}dispose(){this._disposeCB(this)}};xu.default=pp});var _p=Me(yu=>{"use strict";Object.defineProperty(yu,"__esModule",{value:!0});yu.default=void 0;var RT=(lt(),at(ot)),Ox=Ei(),PT=RT.__importDefault(Nx()),mp=class{constructor(e){this._factory=e,this.event={release:new Ox.Event,dispose:new Ox.Event},this._pool=[],this._poolSize=0}get(){let e;if(this._poolSize===0){let t=this._factory();e=new PT.default(t,n=>this._releaseMember(n),n=>this._disposeMember(n))}else e=this._pool[--this._poolSize],e._isAvailable=!1;return e}_releaseMember(e){if(e._isAvailable)throw new Error("Trying to release an already released pool member");if(e._isDisposed)throw new Error("Trying to release an already disposed pool member");let t=this._poolSize++;this._pool[t]=e,e._isAvailable=!0,e._poolPosition=t,this.event.release.dispatch(e.get())}_disposeMember(e){if(e._isDisposed)throw new Error("Trying to dispose of an already disposed pool member");e._isAvailable&&(this._poolSize>1&&(this._pool[e._poolPosition]=this._pool[this._poolSize-1]),this._poolSize--),e._isDisposed=!0,this.event.dispose.dispatch(e.get())}};yu.default=mp});var ha=Me(vr=>{"use strict";Object.defineProperty(vr,"__esModule",{value:!0});vr.SIGNAL_TYPE=vr.RPC_TYPE=void 0;vr.RPC_TYPE={emulationPause:"emulation/pause",emulationReset:"emulation/reset",emulationResume:"emulation/resume",emulationSetRateLimit:"emulation/setRateLimit",emulationStart:"emulation/start",emulationStop:"emulation/stop",emulationFetchLastError:"emulation/fetchLastError",getVideoParameters:"video/getParameters",getWaveformAudioParameters:i=>`audio/waveform/getParameters/${i}`,getPCMAudioParameters:i=>`audio/pcm/getParameters/${i}`,setup:"/setup"};Object.freeze(vr.RPC_TYPE);vr.SIGNAL_TYPE={emulationError:"emulation/error",emulationFrequencyUpdate:"emulation/frequencyUpdate",videoNewFrame:"video/newFrame",videoReturnSurface:"video/returnSurface",controlStateUpdate:"control/stateUpdate",waveformAudioVolumeChange:"audio/waveform/volumeChange",waveformAudioBufferChange:"audio/waveform/bufferChange",pcmAudioNewFrame:i=>`audio/pcm/newFrame/${i}`,pcmAudioTogglePause:i=>`audio/pcm/togglePause/${i}`,pcmAudioReturnFrame:i=>`audio/pcm/returnFrame/${i}`,audioStop:"audio/stop",messageFromAsyncIO:"asyncIO/messageFrom",messageToAsyncIO:"asyncIO/messageTo"};Object.freeze(vr.SIGNAL_TYPE)});var kx=Me(vu=>{"use strict";Object.defineProperty(vu,"__esModule",{value:!0});vu.default=void 0;var Bx=(lt(),at(ot)),IT=Ei(),DT=Bx.__importDefault(_p()),gp=ha(),xp=class i{constructor(e){this._rpc=e,this.newFrame=new IT.Event,this._framePool=new DT.default(()=>null),this._frameMap=null,this._active=!1,this._width=0,this._height=0,this._framePool.event.release.addHandler(i._onDisposeFrame,this)}init(){this._rpc.registerSignalHandler(gp.SIGNAL_TYPE.videoNewFrame,this._onNewFrame.bind(this))}start(){return Bx.__awaiter(this,void 0,void 0,function*(){this._active&&this.stop();let e=yield this._rpc.rpc(gp.RPC_TYPE.getVideoParameters);this._active=!0,this._width=e.width,this._height=e.height,this._frameMap=new WeakMap})}stop(){this._active=!1}getWidth(){return this._width}getHeight(){return this._height}static _onDisposeFrame(e,t){if(!t._active)return;if(!t._frameMap.has(e)){console.warn("unknown imageData returned to proxy");return}let n=t._frameMap.get(e);t._frameMap.delete(e),t._rpc.signal(gp.SIGNAL_TYPE.videoReturnSurface,{id:n,buffer:e.data.buffer},[e.data.buffer])}_onNewFrame(e){if(!this._active){console.warn("video proxy deactivated: ignoring frame");return}if(this._width!==e.width||this._height!==e.height){console.warn("surface dimensions do not match; ignoring frame");return}let t=this._framePool.get(),n=new ImageData(new Uint8ClampedArray(e.buffer),e.width,e.height);t.adopt(n),this._frameMap.set(n,e.id),this.newFrame.dispatch(t)}};vu.default=xp});var bu=Me(vp=>{"use strict";Object.defineProperty(vp,"__esModule",{value:!0});var zx=Ei(),yp=class{constructor(e=!1){this._state=e,this.stateChanged=new zx.Event,this.beforeRead=new zx.Event}read(){return this.beforeRead.dispatch(this),this._state}peek(){return this._state}toggle(e){this._state!==e&&(this._state=e,this.stateChanged.dispatch(e))}};vp.default=yp});var Hx=Me(Sp=>{"use strict";Object.defineProperty(Sp,"__esModule",{value:!0});var LT=(lt(),at(ot)),Nl=LT.__importDefault(bu()),bp=class{constructor(){this._left=new Nl.default,this._right=new Nl.default,this._up=new Nl.default,this._down=new Nl.default,this._fire=new Nl.default}getLeft(){return this._left}getRight(){return this._right}getUp(){return this._up}getDown(){return this._down}getFire(){return this._fire}};Sp.default=bp});var Vx=Me(Su=>{"use strict";Object.defineProperty(Su,"__esModule",{value:!0});Su.default=void 0;var FT=(lt(),at(ot)),Ol=FT.__importDefault(bu()),wp=class{constructor(){this._selectSwitch=new Ol.default,this._resetButton=new Ol.default,this._colorSwitch=new Ol.default,this._difficutlyP0=new Ol.default,this._difficutlyP1=new Ol.default}getSelectSwitch(){return this._selectSwitch}getResetButton(){return this._resetButton}getColorSwitch(){return this._colorSwitch}getDifficultySwitchP0(){return this._difficutlyP0}getDifficultySwitchP1(){return this._difficutlyP1}};Su.default=wp});var Gx=Me(Ep=>{"use strict";Object.defineProperty(Ep,"__esModule",{value:!0});var UT=(lt(),at(ot)),NT=Ei(),OT=UT.__importDefault(bu()),Mp=class{constructor(){this.valueChanged=new NT.Event,this._fireSwitch=new OT.default,this._value=.5}setValue(e){this._value=e,this.valueChanged.dispatch(e)}getValue(){return this._value}getFire(){return this._fireSwitch}};Ep.default=Mp});var Wx=Me(wu=>{"use strict";Object.defineProperty(wu,"__esModule",{value:!0});wu.default=void 0;var Ap=(lt(),at(ot)),BT=Ap.__importDefault(Hx()),kT=Ap.__importDefault(Vx()),zT=Ap.__importDefault(Gx()),HT=ha(),Tp=class i{constructor(e){this._rpc=e,this._joysticks=new Array(2),this._paddles=new Array(4),this._controlPanel=new kT.default;for(let t=0;t<2;t++)this._joysticks[t]=new BT.default;for(let t=0;t<4;t++)this._paddles[t]=new zT.default}sendUpdate(){this._rpc.signal(HT.SIGNAL_TYPE.controlStateUpdate,{joystickState:this._joysticks.map(i._joystickState),paddleState:this._paddles.map(i._paddleState),controlPanelState:i._controlPanelState(this._controlPanel)})}getJoystick(e){if(e<0||e>1)throw new Error(`invalid joystick index ${e}`);return this._joysticks[e]}getControlPanel(){return this._controlPanel}getPaddle(e){if(e<0||e>3)throw new Error(`invalid paddle index ${e}`);return this._paddles[e]}static _joystickState(e){return{up:e.getUp().read(),down:e.getDown().read(),left:e.getLeft().read(),right:e.getRight().read(),fire:e.getFire().read()}}static _paddleState(e){return{value:e.getValue(),fire:e.getFire().read()}}static _controlPanelState(e){return{difficulty0:e.getDifficultySwitchP0().read(),difficulty1:e.getDifficultySwitchP1().read(),select:e.getSelectSwitch().read(),reset:e.getResetButton().read(),color:e.getColorSwitch().read()}}};wu.default=Tp});var ii=Me(Mu=>{"use strict";Object.defineProperty(Mu,"__esModule",{value:!0});Mu.default=void 0;var Cp;(function(i){class e{constructor(){this.a=0,this.x=0,this.y=0,this.s=0,this.p=0,this.flags=0,this.irq=!1,this.nmi=!1}}i.State=e})(Cp||(Cp={}));Mu.default=Cp});var hi=Me(Pp=>{"use strict";Object.defineProperty(Pp,"__esModule",{value:!0});var Rp=class{constructor(){this.cycleType=0,this.address=0,this.value=0,this.pollInterrupts=!1,this.nextStep=null}read(e,t){return this.cycleType=0,this.address=t,this.nextStep=e,this}write(e,t,n){return this.cycleType=1,this.address=t,this.value=n,this.nextStep=e,this}poll(e){return this.pollInterrupts=e,this}};Pp.default=Rp});var ui=Me(co=>{"use strict";Object.defineProperty(co,"__esModule",{value:!0});co.Immutable=co.freezeImmutables=void 0;var Eu=Symbol("immutable properties");function VT(i){let e=i[Eu];if(e)for(let t of e)Object.defineProperty(i,t,{writable:!1,configurable:!1})}co.freezeImmutables=VT;function GT(i,e){i[Eu]||Object.defineProperty(i,Eu,{value:[],writable:!1,enumerable:!1}),i[Eu].push(e)}co.Immutable=GT});var qx=Me(Tu=>{"use strict";Object.defineProperty(Tu,"__esModule",{value:!0});Tu.boot=void 0;var ni=(lt(),at(ot)),WT=ni.__importDefault(ii()),qT=ni.__importDefault(hi()),Jn=ui(),Sn=class{constructor(e){this.reset=()=>this._result.read(this._pre1Step,255),this._pre1Step=()=>this._result.read(this._pre2Step,255),this._pre2Step=()=>this._result.read(this._stack1Step,256),this._stack1Step=()=>this._result.read(this._stack2Step,511),this._stack2Step=()=>(this._state.s=253,this._result.read(this._stack3Step,510)),this._stack3Step=()=>this._result.read(this._readTargetLoStep,65532),this._readTargetLoStep=t=>(this._targetAddress=t,this._result.read(this._readTargetHiStep,65533)),this._readTargetHiStep=t=>(this._targetAddress|=t<<8,this._state.p=this._targetAddress,null),this._targetAddress=0,this._result=new qT.default,this._state=e,(0,Jn.freezeImmutables)(this)}};ni.__decorate([Jn.Immutable,ni.__metadata("design:type",Object)],Sn.prototype,"reset",void 0);ni.__decorate([Jn.Immutable,ni.__metadata("design:type",Object)],Sn.prototype,"_pre1Step",void 0);ni.__decorate([Jn.Immutable,ni.__metadata("design:type",Object)],Sn.prototype,"_pre2Step",void 0);ni.__decorate([Jn.Immutable,ni.__metadata("design:type",Object)],Sn.prototype,"_stack1Step",void 0);ni.__decorate([Jn.Immutable,ni.__metadata("design:type",Object)],Sn.prototype,"_stack2Step",void 0);ni.__decorate([Jn.Immutable,ni.__metadata("design:type",Object)],Sn.prototype,"_stack3Step",void 0);ni.__decorate([Jn.Immutable,ni.__metadata("design:type",Object)],Sn.prototype,"_readTargetLoStep",void 0);ni.__decorate([Jn.Immutable,ni.__metadata("design:type",Object)],Sn.prototype,"_readTargetHiStep",void 0);ni.__decorate([Jn.Immutable,ni.__metadata("design:type",Object)],Sn.prototype,"_result",void 0);ni.__decorate([Jn.Immutable,ni.__metadata("design:type",WT.default.State)],Sn.prototype,"_state",void 0);var XT=i=>new Sn(i);Tu.boot=XT});var Xx=Me(br=>{"use strict";Object.defineProperty(br,"__esModule",{value:!0});br.nmi=br.irq=br.brk=void 0;var Kt=(lt(),at(ot)),YT=Kt.__importDefault(ii()),jT=Kt.__importDefault(hi()),Dn=ui(),Hi=class{constructor(e,t,n){this.reset=()=>this._result.read(this._dummyRead,this._state.p),this._dummyRead=()=>(this._isBrk&&(this._state.p=this._state.p+1&65535),this._result.write(this._pushPch,256+this._state.s,this._state.p>>>8)),this._pushPch=()=>(this._state.s=this._state.s-1&255,this._result.write(this._pushPcl,256+this._state.s,this._state.p&255).poll(!0)),this._pushPcl=()=>(this._state.s=this._state.s-1&255,this._vector=this._state.nmi?65530:this._defaultVector,this._result.write(this._pushFlags,256+this._state.s,this._isBrk?this._state.flags|16:this._state.flags&-17)),this._pushFlags=()=>(this._state.s=this._state.s-1&255,this._result.read(this._fetchPcl,this._vector)),this._fetchPcl=s=>(this._state.flags|=4,this._state.p=s,this._result.read(this._fetchPch,++this._vector)),this._fetchPch=s=>(this._state.p=this._state.p|s<<8,this._state.nmi=this._state.irq=!1,null),this._vector=0,this._result=new jT.default,this._state=e,this._defaultVector=t,this._isBrk=n,(0,Dn.freezeImmutables)(this)}};Kt.__decorate([Dn.Immutable,Kt.__metadata("design:type",Object)],Hi.prototype,"reset",void 0);Kt.__decorate([Dn.Immutable,Kt.__metadata("design:type",Object)],Hi.prototype,"_dummyRead",void 0);Kt.__decorate([Dn.Immutable,Kt.__metadata("design:type",Object)],Hi.prototype,"_pushPch",void 0);Kt.__decorate([Dn.Immutable,Kt.__metadata("design:type",Object)],Hi.prototype,"_pushPcl",void 0);Kt.__decorate([Dn.Immutable,Kt.__metadata("design:type",Object)],Hi.prototype,"_pushFlags",void 0);Kt.__decorate([Dn.Immutable,Kt.__metadata("design:type",Object)],Hi.prototype,"_fetchPcl",void 0);Kt.__decorate([Dn.Immutable,Kt.__metadata("design:type",Object)],Hi.prototype,"_fetchPch",void 0);Kt.__decorate([Dn.Immutable,Kt.__metadata("design:type",Object)],Hi.prototype,"_result",void 0);Kt.__decorate([Dn.Immutable,Kt.__metadata("design:type",YT.default.State)],Hi.prototype,"_state",void 0);Kt.__decorate([Dn.Immutable,Kt.__metadata("design:type",Number)],Hi.prototype,"_defaultVector",void 0);Kt.__decorate([Dn.Immutable,Kt.__metadata("design:type",Boolean)],Hi.prototype,"_isBrk",void 0);var $T=i=>new Hi(i,65534,!0);br.brk=$T;var JT=i=>new Hi(i,65534,!1);br.irq=JT;var ZT=i=>new Hi(i,65530,!1);br.nmi=ZT});var Dp=Me(hs=>{"use strict";Object.defineProperty(hs,"__esModule",{value:!0});hs.irq=hs.nmi=hs.brk=hs.boot=void 0;var KT=qx();Object.defineProperty(hs,"boot",{enumerable:!0,get:function(){return KT.boot}});var Ip=Xx();Object.defineProperty(hs,"brk",{enumerable:!0,get:function(){return Ip.brk}});Object.defineProperty(hs,"nmi",{enumerable:!0,get:function(){return Ip.nmi}});Object.defineProperty(hs,"irq",{enumerable:!0,get:function(){return Ip.irq}})});var Lp=Me(ho=>{"use strict";Object.defineProperty(ho,"__esModule",{value:!0});ho.default=void 0;var ks=class{constructor(e,t,n=t){this.operation=e,this.addressingMode=t,this.effectiveAddressingMode=n}getSize(){switch(this.effectiveAddressingMode){case 1:case 2:case 6:case 9:case 8:case 11:case 5:return 2;case 3:case 7:case 10:case 4:return 3;default:return 1}}};ho.default=ks;(function(i){let e;(function(t){t[t.adc=0]="adc",t[t.and=1]="and",t[t.asl=2]="asl",t[t.bcc=3]="bcc",t[t.bcs=4]="bcs",t[t.beq=5]="beq",t[t.bit=6]="bit",t[t.bmi=7]="bmi",t[t.bne=8]="bne",t[t.bpl=9]="bpl",t[t.brk=10]="brk",t[t.bvc=11]="bvc",t[t.bvs=12]="bvs",t[t.clc=13]="clc",t[t.cld=14]="cld",t[t.cli=15]="cli",t[t.clv=16]="clv",t[t.cmp=17]="cmp",t[t.cpx=18]="cpx",t[t.cpy=19]="cpy",t[t.dec=20]="dec",t[t.dex=21]="dex",t[t.dey=22]="dey",t[t.eor=23]="eor",t[t.inc=24]="inc",t[t.inx=25]="inx",t[t.iny=26]="iny",t[t.jmp=27]="jmp",t[t.jsr=28]="jsr",t[t.lda=29]="lda",t[t.ldx=30]="ldx",t[t.ldy=31]="ldy",t[t.lsr=32]="lsr",t[t.nop=33]="nop",t[t.ora=34]="ora",t[t.pha=35]="pha",t[t.php=36]="php",t[t.pla=37]="pla",t[t.plp=38]="plp",t[t.rol=39]="rol",t[t.ror=40]="ror",t[t.rti=41]="rti",t[t.rts=42]="rts",t[t.sbc=43]="sbc",t[t.sec=44]="sec",t[t.sed=45]="sed",t[t.sei=46]="sei",t[t.sta=47]="sta",t[t.stx=48]="stx",t[t.sty=49]="sty",t[t.tax=50]="tax",t[t.tay=51]="tay",t[t.tsx=52]="tsx",t[t.txa=53]="txa",t[t.txs=54]="txs",t[t.tya=55]="tya",t[t.dop=56]="dop",t[t.top=57]="top",t[t.alr=58]="alr",t[t.axs=59]="axs",t[t.dcp=60]="dcp",t[t.lax=61]="lax",t[t.arr=62]="arr",t[t.slo=63]="slo",t[t.aax=64]="aax",t[t.lar=65]="lar",t[t.isc=66]="isc",t[t.aac=67]="aac",t[t.atx=68]="atx",t[t.rra=69]="rra",t[t.rla=70]="rla",t[t.invalid=71]="invalid"})(e=i.OperationMap||(i.OperationMap={})),i.opcodes=new Array(256)})(ks||(ks={}));ho.default=ks;(function(i){let e;(function(t){for(let o=0;o<256;o++)i.opcodes[o]=new i(71,12);let n,s,r;for(let o=0;o<8;o++){switch(o){case 0:n=34;break;case 1:n=1;break;case 2:n=23;break;case 3:n=0;break;case 4:n=47;break;case 5:n=29;break;case 6:n=17;break;case 7:n=43;break}for(let c=0;c<8;c++){switch(c){case 0:s=8;break;case 1:s=2;break;case 2:s=1;break;case 3:s=3;break;case 4:s=11;break;case 5:s=6;break;case 6:s=10;break;case 7:s=7;break}n===47&&s===1&&(s=12),n!==71&&s!==12&&(r=o<<5|c<<2|1,i.opcodes[r]=new i(n,s))}}function a(o,c,l,u){if(i.opcodes[o].operation!==71)throw new Error("entry for opcode "+o+" already exists");i.opcodes[o]=new i(c,l,u)}a(6,2,2),a(10,2,0),a(14,2,3),a(22,2,6),a(30,2,7),a(38,39,2),a(42,39,0),a(46,39,3),a(54,39,6),a(62,39,7),a(70,32,2),a(74,32,0),a(78,32,3),a(86,32,6),a(94,32,7),a(102,40,2),a(106,40,0),a(110,40,3),a(118,40,6),a(126,40,7),a(134,48,2),a(142,48,3),a(150,48,9),a(162,30,1),a(166,30,2),a(174,30,3),a(182,30,9),a(190,30,10),a(198,20,2),a(206,20,3),a(214,20,6),a(222,20,7),a(230,24,2),a(238,24,3),a(246,24,6),a(254,24,7),a(36,6,2),a(44,6,3),a(76,27,3),a(108,27,4),a(132,49,2),a(140,49,3),a(148,49,6),a(160,31,1),a(164,31,2),a(172,31,3),a(180,31,6),a(188,31,7),a(192,19,1),a(196,19,2),a(204,19,3),a(224,18,1),a(228,18,2),a(236,18,3),a(16,9,5),a(48,7,5),a(80,11,5),a(112,12,5),a(144,3,5),a(176,4,5),a(208,8,5),a(240,5,5),a(0,10,0),a(32,28,0,3),a(64,41,0),a(96,42,0),a(8,36,0),a(40,38,0),a(72,35,0),a(104,37,0),a(136,22,0),a(168,51,0),a(200,26,0),a(232,25,0),a(24,13,0),a(56,44,0),a(88,15,0),a(120,46,0),a(152,55,0),a(184,16,0),a(216,14,0),a(248,45,0),a(138,53,0),a(154,54,0),a(170,50,0),a(186,52,0),a(202,21,0),a(234,33,0),a(26,33,0),a(58,33,0),a(90,33,0),a(122,33,0),a(218,33,0),a(250,33,0),a(4,56,2),a(20,56,6),a(52,56,6),a(68,56,2),a(84,56,6),a(100,56,2),a(116,56,6),a(128,56,1),a(130,56,1),a(137,56,1),a(194,56,1),a(212,56,6),a(226,56,1),a(244,56,6),a(12,57,3),a(28,57,7),a(60,57,7),a(92,57,7),a(124,57,7),a(220,57,7),a(252,57,7),a(235,43,1),a(75,58,1),a(203,59,1),a(199,60,2),a(215,60,6),a(207,60,3),a(223,60,7),a(219,60,10),a(195,60,8),a(211,60,11),a(167,61,2),a(183,61,9),a(175,61,3),a(191,61,10),a(163,61,8),a(179,61,11),a(107,62,1),a(7,63,2),a(23,63,6),a(15,63,3),a(31,63,7),a(27,63,10),a(3,63,8),a(19,63,11),a(135,64,2),a(151,64,9),a(131,64,8),a(143,64,3),a(187,65,10),a(231,66,2),a(247,66,6),a(239,66,3),a(255,66,7),a(251,66,10),a(227,66,8),a(243,66,11),a(11,67,1),a(43,67,1),a(171,68,1),a(103,69,2),a(119,69,6),a(111,69,3),a(127,69,7),a(123,69,10),a(99,69,8),a(115,69,11),a(39,70,2),a(55,70,6),a(47,70,3),a(63,70,7),a(59,70,10),a(35,70,8),a(51,70,11)})(e=i.__init||(i.__init={}))})(ks||(ks={}));ho.default=ks});var Yx=Me(Au=>{"use strict";Object.defineProperty(Au,"__esModule",{value:!0});Au.absolute=void 0;var hn=(lt(),at(ot)),QT=hn.__importDefault(ii()),eA=hn.__importDefault(hi()),ua=ui(),zs=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchLo,this._state.p),this._fetchLo=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._result.read(this._fetchHi,this._state.p)),this._fetchHi=n=>(this._operand|=n<<8,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new eA.default,this._state=e,this._next=t,(0,ua.freezeImmutables)(this)}};hn.__decorate([ua.Immutable,hn.__metadata("design:type",Object)],zs.prototype,"reset",void 0);hn.__decorate([ua.Immutable,hn.__metadata("design:type",Object)],zs.prototype,"_fetchLo",void 0);hn.__decorate([ua.Immutable,hn.__metadata("design:type",Object)],zs.prototype,"_fetchHi",void 0);hn.__decorate([ua.Immutable,hn.__metadata("design:type",Object)],zs.prototype,"_result",void 0);hn.__decorate([ua.Immutable,hn.__metadata("design:type",QT.default.State)],zs.prototype,"_state",void 0);hn.__decorate([ua.Immutable,hn.__metadata("design:type",Function)],zs.prototype,"_next",void 0);var tA=(i,e)=>new zs(i,e);Au.absolute=tA});var jx=Me(uo=>{"use strict";Object.defineProperty(uo,"__esModule",{value:!0});uo.absoluteY=uo.absoluteX=void 0;var Vt=(lt(),at(ot)),Fp=Vt.__importDefault(ii()),iA=Vt.__importDefault(hi()),Ln=ui(),Fi=class i{constructor(e,t,n=()=>null,s=!1){this.reset=()=>this._result.read(this._fetchLo,this._state.p),this._fetchLo=r=>(this._operand=r,this._state.p=this._state.p+1&65535,this._result.read(this._fetchHi,this._state.p)),this._fetchHi=r=>{this._operand|=r<<8,this._state.p=this._state.p+1&65535;let a=this._indexExtractor(this._state);return this._carry=(this._operand&255)+a>255,this._operand=this._operand&65280|this._operand+a&255,this._carry||this._writeOp?this._result.read(this._dereferenceAndCarry,this._operand):this._next(this._operand,this._state)},this._dereferenceAndCarry=r=>(this._carry&&(this._operand=this._operand+256&65535),this._next(this._operand,this._state)),this._operand=0,this._carry=!1,this._result=new iA.default,this._state=e,this._indexExtractor=t,this._next=n,this._writeOp=s,(0,Ln.freezeImmutables)(this)}static absoluteX(e,t,n){return new i(e,s=>s.x,t,n)}static absoluteY(e,t,n){return new i(e,s=>s.y,t,n)}};Vt.__decorate([Ln.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"reset",void 0);Vt.__decorate([Ln.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_fetchLo",void 0);Vt.__decorate([Ln.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_fetchHi",void 0);Vt.__decorate([Ln.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_dereferenceAndCarry",void 0);Vt.__decorate([Ln.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_result",void 0);Vt.__decorate([Ln.Immutable,Vt.__metadata("design:type",Fp.default.State)],Fi.prototype,"_state",void 0);Vt.__decorate([Ln.Immutable,Vt.__metadata("design:type",Function)],Fi.prototype,"_indexExtractor",void 0);Vt.__decorate([Ln.Immutable,Vt.__metadata("design:type",Function)],Fi.prototype,"_next",void 0);Vt.__decorate([Ln.Immutable,Vt.__metadata("design:type",Boolean)],Fi.prototype,"_writeOp",void 0);Vt.__decorate([Ln.Immutable,Vt.__metadata("design:type",Function),Vt.__metadata("design:paramtypes",[Fp.default.State,Function,Boolean]),Vt.__metadata("design:returntype",Fi)],Fi,"absoluteX",null);Vt.__decorate([Ln.Immutable,Vt.__metadata("design:type",Function),Vt.__metadata("design:paramtypes",[Fp.default.State,Function,Boolean]),Vt.__metadata("design:returntype",Fi)],Fi,"absoluteY",null);var nA=(i,e,t)=>Fi.absoluteX(i,e,t);uo.absoluteX=nA;var sA=(i,e,t)=>Fi.absoluteY(i,e,t);uo.absoluteY=sA});var $x=Me(Cu=>{"use strict";Object.defineProperty(Cu,"__esModule",{value:!0});Cu.dereference=void 0;var Fn=(lt(),at(ot)),rA=Fn.__importDefault(hi()),fo=ui(),aA=Fn.__importDefault(ii()),Sr=class{constructor(e,t=()=>null){this.reset=n=>this._result.read(this._dereference,n),this._dereference=n=>this._next(n,this._state),this._result=new rA.default,this._next=t,this._state=e,(0,fo.freezeImmutables)(this)}};Fn.__decorate([fo.Immutable,Fn.__metadata("design:type",Object)],Sr.prototype,"reset",void 0);Fn.__decorate([fo.Immutable,Fn.__metadata("design:type",Object)],Sr.prototype,"_dereference",void 0);Fn.__decorate([fo.Immutable,Fn.__metadata("design:type",Object)],Sr.prototype,"_result",void 0);Fn.__decorate([fo.Immutable,Fn.__metadata("design:type",aA.default.State)],Sr.prototype,"_state",void 0);Fn.__decorate([fo.Immutable,Fn.__metadata("design:type",Function)],Sr.prototype,"_next",void 0);var oA=(i,e)=>new Sr(i,e);Cu.dereference=oA});var Jx=Me(Ru=>{"use strict";Object.defineProperty(Ru,"__esModule",{value:!0});Ru.immediate=void 0;var Un=(lt(),at(ot)),lA=Un.__importDefault(ii()),cA=Un.__importDefault(hi()),po=ui(),wr=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchOperand,this._state.p),this._fetchOperand=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new cA.default,this._state=e,this._next=t,(0,po.freezeImmutables)(this)}};Un.__decorate([po.Immutable,Un.__metadata("design:type",Object)],wr.prototype,"reset",void 0);Un.__decorate([po.Immutable,Un.__metadata("design:type",Object)],wr.prototype,"_fetchOperand",void 0);Un.__decorate([po.Immutable,Un.__metadata("design:type",Object)],wr.prototype,"_result",void 0);Un.__decorate([po.Immutable,Un.__metadata("design:type",lA.default.State)],wr.prototype,"_state",void 0);Un.__decorate([po.Immutable,Un.__metadata("design:type",Function)],wr.prototype,"_next",void 0);var hA=(i,e)=>new wr(i,e);Ru.immediate=hA});var Zx=Me(Pu=>{"use strict";Object.defineProperty(Pu,"__esModule",{value:!0});Pu.indexedIndirectX=void 0;var Ti=(lt(),at(ot)),uA=Ti.__importDefault(ii()),dA=Ti.__importDefault(hi()),Hs=ui(),Zn=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=n=>(this._address=n,this._state.p=this._state.p+1&65535,this._result.read(this._addIndex,this._address)),this._addIndex=n=>(this._address=this._address+this._state.x&255,this._result.read(this._fetchLo,this._address)),this._fetchLo=n=>(this._operand=n,this._address=this._address+1&255,this._result.read(this._fetchHi,this._address)),this._fetchHi=n=>(this._operand|=n<<8,this._next(this._operand,this._state)),this._operand=0,this._address=0,this._result=new dA.default,this._state=e,this._next=t,(0,Hs.freezeImmutables)(this)}};Ti.__decorate([Hs.Immutable,Ti.__metadata("design:type",Object)],Zn.prototype,"reset",void 0);Ti.__decorate([Hs.Immutable,Ti.__metadata("design:type",Object)],Zn.prototype,"_fetchAddress",void 0);Ti.__decorate([Hs.Immutable,Ti.__metadata("design:type",Object)],Zn.prototype,"_addIndex",void 0);Ti.__decorate([Hs.Immutable,Ti.__metadata("design:type",Object)],Zn.prototype,"_fetchLo",void 0);Ti.__decorate([Hs.Immutable,Ti.__metadata("design:type",Object)],Zn.prototype,"_fetchHi",void 0);Ti.__decorate([Hs.Immutable,Ti.__metadata("design:type",Object)],Zn.prototype,"_result",void 0);Ti.__decorate([Hs.Immutable,Ti.__metadata("design:type",uA.default.State)],Zn.prototype,"_state",void 0);Ti.__decorate([Hs.Immutable,Ti.__metadata("design:type",Function)],Zn.prototype,"_next",void 0);var fA=(i,e)=>new Zn(i,e);Pu.indexedIndirectX=fA});var Kx=Me(Iu=>{"use strict";Object.defineProperty(Iu,"__esModule",{value:!0});Iu.indirectIndexedY=void 0;var fi=(lt(),at(ot)),pA=fi.__importDefault(ii()),mA=fi.__importDefault(hi()),us=ui(),Nn=class{constructor(e,t=()=>null,n){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=s=>(this._address=s,this._state.p=this._state.p+1&65535,this._result.read(this._fetchLo,this._address)),this._fetchLo=s=>(this._operand=s,this._address=this._address+1&255,this._result.read(this._fetchHi,this._address)),this._fetchHi=s=>(this._operand|=s<<8,this._carry=(this._operand&255)+this._state.y>255,this._operand=this._operand&65280|this._operand+this._state.y&255,this._carry||this._writeOp?this._result.read(this._dereferenceAndCarry,this._operand):this._next(this._operand,this._state)),this._dereferenceAndCarry=s=>(this._carry&&(this._operand=this._operand+256&65535),this._next(this._operand,this._state)),this._operand=0,this._address=0,this._carry=!1,this._result=new mA.default,this._state=e,this._next=t,this._writeOp=n,(0,us.freezeImmutables)(this)}};fi.__decorate([us.Immutable,fi.__metadata("design:type",Object)],Nn.prototype,"reset",void 0);fi.__decorate([us.Immutable,fi.__metadata("design:type",Object)],Nn.prototype,"_fetchAddress",void 0);fi.__decorate([us.Immutable,fi.__metadata("design:type",Object)],Nn.prototype,"_fetchLo",void 0);fi.__decorate([us.Immutable,fi.__metadata("design:type",Object)],Nn.prototype,"_fetchHi",void 0);fi.__decorate([us.Immutable,fi.__metadata("design:type",Object)],Nn.prototype,"_dereferenceAndCarry",void 0);fi.__decorate([us.Immutable,fi.__metadata("design:type",Object)],Nn.prototype,"_result",void 0);fi.__decorate([us.Immutable,fi.__metadata("design:type",pA.default.State)],Nn.prototype,"_state",void 0);fi.__decorate([us.Immutable,fi.__metadata("design:type",Function)],Nn.prototype,"_next",void 0);fi.__decorate([us.Immutable,fi.__metadata("design:type",Boolean)],Nn.prototype,"_writeOp",void 0);var _A=(i,e,t)=>new Nn(i,e,t);Iu.indirectIndexedY=_A});var Qx=Me(Du=>{"use strict";Object.defineProperty(Du,"__esModule",{value:!0});Du.zeroPage=void 0;var On=(lt(),at(ot)),gA=On.__importDefault(ii()),xA=On.__importDefault(hi()),mo=ui(),Mr=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new xA.default,this._state=e,this._next=t,(0,mo.freezeImmutables)(this)}};On.__decorate([mo.Immutable,On.__metadata("design:type",Object)],Mr.prototype,"reset",void 0);On.__decorate([mo.Immutable,On.__metadata("design:type",Object)],Mr.prototype,"_fetchAddress",void 0);On.__decorate([mo.Immutable,On.__metadata("design:type",Object)],Mr.prototype,"_result",void 0);On.__decorate([mo.Immutable,On.__metadata("design:type",gA.default.State)],Mr.prototype,"_state",void 0);On.__decorate([mo.Immutable,On.__metadata("design:type",Function)],Mr.prototype,"_next",void 0);var yA=(i,e)=>new Mr(i,e);Du.zeroPage=yA});var ey=Me(_o=>{"use strict";Object.defineProperty(_o,"__esModule",{value:!0});_o.zeroPageY=_o.zeroPageX=void 0;var Vi=(lt(),at(ot)),vA=Vi.__importDefault(ii()),bA=Vi.__importDefault(hi()),Er=ui(),Kn=class i{constructor(e,t,n){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=s=>(this._operand=s,this._state.p=this._state.p+1&65535,this._result.read(this._addIndex,this._operand)),this._addIndex=s=>(this._operand=this._operand+this._indexExtractor(this._state)&255,this._next(this._operand,this._state)),this._operand=0,this._result=new bA.default,this._state=e,this._indexExtractor=t,this._next=n,(0,Er.freezeImmutables)(this)}static zeroPageX(e,t=()=>null){return new i(e,n=>n.x,t)}static zeroPageY(e,t=()=>null){return new i(e,n=>n.y,t)}};Vi.__decorate([Er.Immutable,Vi.__metadata("design:type",Object)],Kn.prototype,"reset",void 0);Vi.__decorate([Er.Immutable,Vi.__metadata("design:type",Object)],Kn.prototype,"_fetchAddress",void 0);Vi.__decorate([Er.Immutable,Vi.__metadata("design:type",Object)],Kn.prototype,"_addIndex",void 0);Vi.__decorate([Er.Immutable,Vi.__metadata("design:type",Object)],Kn.prototype,"_result",void 0);Vi.__decorate([Er.Immutable,Vi.__metadata("design:type",vA.default.State)],Kn.prototype,"_state",void 0);Vi.__decorate([Er.Immutable,Vi.__metadata("design:type",Function)],Kn.prototype,"_next",void 0);Vi.__decorate([Er.Immutable,Vi.__metadata("design:type",Function)],Kn.prototype,"_indexExtractor",void 0);var SA=(i,e)=>Kn.zeroPageX(i,e);_o.zeroPageX=SA;var wA=(i,e)=>Kn.zeroPageY(i,e);_o.zeroPageY=wA});var ny=Me(si=>{"use strict";Object.defineProperty(si,"__esModule",{value:!0});si.zeroPageY=si.zeroPageX=si.zeroPage=si.indirectIndexedY=si.indexedIndirectX=si.immediate=si.dereference=si.absoluteY=si.absoluteX=si.absolute=void 0;var MA=Yx();Object.defineProperty(si,"absolute",{enumerable:!0,get:function(){return MA.absolute}});var ty=jx();Object.defineProperty(si,"absoluteX",{enumerable:!0,get:function(){return ty.absoluteX}});Object.defineProperty(si,"absoluteY",{enumerable:!0,get:function(){return ty.absoluteY}});var EA=$x();Object.defineProperty(si,"dereference",{enumerable:!0,get:function(){return EA.dereference}});var TA=Jx();Object.defineProperty(si,"immediate",{enumerable:!0,get:function(){return TA.immediate}});var AA=Zx();Object.defineProperty(si,"indexedIndirectX",{enumerable:!0,get:function(){return AA.indexedIndirectX}});var CA=Kx();Object.defineProperty(si,"indirectIndexedY",{enumerable:!0,get:function(){return CA.indirectIndexedY}});var RA=Qx();Object.defineProperty(si,"zeroPage",{enumerable:!0,get:function(){return RA.zeroPage}});var iy=ey();Object.defineProperty(si,"zeroPageX",{enumerable:!0,get:function(){return iy.zeroPageX}});Object.defineProperty(si,"zeroPageY",{enumerable:!0,get:function(){return iy.zeroPageY}})});var sy=Me(Lu=>{"use strict";Object.defineProperty(Lu,"__esModule",{value:!0});Lu.branch=void 0;var Gi=(lt(),at(ot)),PA=Gi.__importDefault(ii()),IA=Gi.__importDefault(hi()),Tr=ui(),ds=class{constructor(e,t){this.reset=()=>this._result.read(this._fetchTarget,this._state.p).poll(!0),this._fetchTarget=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._predicate(this._state.flags)?this._result.read(this._firstDummyRead,this._state.p):null),this._firstDummyRead=n=>(this._target=this._state.p+(this._operand&128?this._operand-256:this._operand)&65535,(this._target&65280)===(this._state.p&65280)?(this._state.p=this._target,null):this._result.read(this._secondDummyRead,this._state.p&65280|this._target&255).poll(!0)),this._secondDummyRead=n=>(this._state.p=this._target,null),this._target=0,this._operand=0,this._result=new IA.default,this._state=e,this._predicate=t,(0,Tr.freezeImmutables)(this)}};Gi.__decorate([Tr.Immutable,Gi.__metadata("design:type",Object)],ds.prototype,"reset",void 0);Gi.__decorate([Tr.Immutable,Gi.__metadata("design:type",Object)],ds.prototype,"_fetchTarget",void 0);Gi.__decorate([Tr.Immutable,Gi.__metadata("design:type",Object)],ds.prototype,"_firstDummyRead",void 0);Gi.__decorate([Tr.Immutable,Gi.__metadata("design:type",Object)],ds.prototype,"_secondDummyRead",void 0);Gi.__decorate([Tr.Immutable,Gi.__metadata("design:type",Object)],ds.prototype,"_result",void 0);Gi.__decorate([Tr.Immutable,Gi.__metadata("design:type",PA.default.State)],ds.prototype,"_state",void 0);Gi.__decorate([Tr.Immutable,Gi.__metadata("design:type",Function)],ds.prototype,"_predicate",void 0);var DA=(i,e)=>new ds(i,e);Lu.branch=DA});var ry=Me(Fu=>{"use strict";Object.defineProperty(Fu,"__esModule",{value:!0});Fu.jsr=void 0;var Wi=(lt(),at(ot)),LA=Wi.__importDefault(ii()),FA=Wi.__importDefault(hi()),Ar=ui(),fs=class{constructor(e){this.reset=()=>this._result.read(this._fetchPcl,this._state.p),this._fetchPcl=t=>(this._addressLo=t,this._state.p=this._state.p+1&65535,this._result.read(this._dummyStackRead,256+this._state.s)),this._dummyStackRead=()=>this._result.write(this._pushPch,256+this._state.s,this._state.p>>>8),this._pushPch=()=>(this._state.s=this._state.s-1&255,this._result.write(this._pushPcl,256+this._state.s,this._state.p&255)),this._pushPcl=()=>(this._state.s=this._state.s-1&255,this._result.read(this._fetchPch,this._state.p)),this._fetchPch=t=>(this._state.p=this._addressLo|t<<8,null),this._addressLo=0,this._result=new FA.default,this._state=e,(0,Ar.freezeImmutables)(this)}};Wi.__decorate([Ar.Immutable,Wi.__metadata("design:type",Object)],fs.prototype,"_fetchPcl",void 0);Wi.__decorate([Ar.Immutable,Wi.__metadata("design:type",Object)],fs.prototype,"_dummyStackRead",void 0);Wi.__decorate([Ar.Immutable,Wi.__metadata("design:type",Object)],fs.prototype,"_pushPch",void 0);Wi.__decorate([Ar.Immutable,Wi.__metadata("design:type",Object)],fs.prototype,"_pushPcl",void 0);Wi.__decorate([Ar.Immutable,Wi.__metadata("design:type",Object)],fs.prototype,"_fetchPch",void 0);Wi.__decorate([Ar.Immutable,Wi.__metadata("design:type",Object)],fs.prototype,"_result",void 0);Wi.__decorate([Ar.Immutable,Wi.__metadata("design:type",LA.default.State)],fs.prototype,"_state",void 0);var UA=i=>new fs(i);Fu.jsr=UA});var ay=Me(Uu=>{"use strict";Object.defineProperty(Uu,"__esModule",{value:!0});Uu.readModifyWrite=void 0;var qi=(lt(),at(ot)),NA=qi.__importDefault(ii()),OA=qi.__importDefault(hi()),Cr=ui(),ps=class{constructor(e,t){this.reset=n=>(this._address=n,this._result.read(this._read,n)),this._read=n=>(this._operand=n,this._result.write(this._dummyWrite,this._address,this._operand)),this._dummyWrite=n=>this._result.write(this._write,this._address,this._operation(this._operand,this._state)),this._write=()=>null,this._result=new OA.default,this._state=e,this._operation=t,(0,Cr.freezeImmutables)(this)}};qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Object)],ps.prototype,"reset",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Object)],ps.prototype,"_read",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Object)],ps.prototype,"_dummyWrite",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Object)],ps.prototype,"_write",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Object)],ps.prototype,"_result",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",NA.default.State)],ps.prototype,"_state",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Function)],ps.prototype,"_operation",void 0);var BA=(i,e)=>new ps(i,e);Uu.readModifyWrite=BA});var oy=Me(Nu=>{"use strict";Object.defineProperty(Nu,"__esModule",{value:!0});Nu.rts=void 0;var Ai=(lt(),at(ot)),kA=Ai.__importDefault(ii()),zA=Ai.__importDefault(hi()),Vs=ui(),Qn=class{constructor(e){this.reset=()=>this._result.read(this._dummyOperandRead,this._state.p),this._dummyOperandRead=()=>this._result.read(this._dummyStackRead,256+this._state.s),this._dummyStackRead=()=>(this._state.s=this._state.s+1&255,this._result.read(this._popPcl,256+this._state.s)),this._popPcl=t=>(this._state.p=this._state.p&65280|t,this._state.s=this._state.s+1&255,this._result.read(this._popPch,256+this._state.s)),this._popPch=t=>(this._state.p=this._state.p&255|t<<8,this._result.read(this._incrementP,this._state.p)),this._incrementP=()=>(this._state.p=this._state.p+1&65535,null),this._result=new zA.default,this._state=e,(0,Vs.freezeImmutables)(this)}};Ai.__decorate([Vs.Immutable,Ai.__metadata("design:type",Object)],Qn.prototype,"reset",void 0);Ai.__decorate([Vs.Immutable,Ai.__metadata("design:type",Object)],Qn.prototype,"_dummyOperandRead",void 0);Ai.__decorate([Vs.Immutable,Ai.__metadata("design:type",Object)],Qn.prototype,"_dummyStackRead",void 0);Ai.__decorate([Vs.Immutable,Ai.__metadata("design:type",Object)],Qn.prototype,"_popPcl",void 0);Ai.__decorate([Vs.Immutable,Ai.__metadata("design:type",Object)],Qn.prototype,"_popPch",void 0);Ai.__decorate([Vs.Immutable,Ai.__metadata("design:type",Object)],Qn.prototype,"_incrementP",void 0);Ai.__decorate([Vs.Immutable,Ai.__metadata("design:type",Object)],Qn.prototype,"_result",void 0);Ai.__decorate([Vs.Immutable,Ai.__metadata("design:type",kA.default.State)],Qn.prototype,"_state",void 0);var HA=i=>new Qn(i);Nu.rts=HA});var ly=Me(Ou=>{"use strict";Object.defineProperty(Ou,"__esModule",{value:!0});Ou.nullaryOneCycle=void 0;var Bn=(lt(),at(ot)),VA=Bn.__importDefault(ii()),GA=Bn.__importDefault(hi()),go=ui(),Rr=class{constructor(e,t){this.reset=()=>this._result.read(this._executeOperation,this._state.p).poll(!0),this._executeOperation=()=>(this._operation(this._state),null),this._result=new GA.default,this._state=e,this._operation=t,(0,go.freezeImmutables)(this)}};Bn.__decorate([go.Immutable,Bn.__metadata("design:type",Object)],Rr.prototype,"reset",void 0);Bn.__decorate([go.Immutable,Bn.__metadata("design:type",Object)],Rr.prototype,"_executeOperation",void 0);Bn.__decorate([go.Immutable,Bn.__metadata("design:type",Object)],Rr.prototype,"_result",void 0);Bn.__decorate([go.Immutable,Bn.__metadata("design:type",VA.default.State)],Rr.prototype,"_state",void 0);Bn.__decorate([go.Immutable,Bn.__metadata("design:type",Function)],Rr.prototype,"_operation",void 0);var WA=(i,e)=>new Rr(i,e);Ou.nullaryOneCycle=WA});var cy=Me(Bu=>{"use strict";Object.defineProperty(Bu,"__esModule",{value:!0});Bu.pull=void 0;var Xi=(lt(),at(ot)),Pr=ui(),qA=Xi.__importDefault(hi()),XA=Xi.__importDefault(ii()),ms=class{constructor(e,t){this.reset=()=>this._result.read(this._dummyRead,this._state.p).poll(!0),this._dummyRead=()=>this._result.read(this._incrementS,256+this._state.s),this._incrementS=()=>(this._state.s=this._state.s+1&255,this._result.read(this._pull,256+this._state.s)),this._pull=n=>(this._operation(this._state,n),null),this._result=new qA.default,this._state=e,this._operation=t,(0,Pr.freezeImmutables)(this)}};Xi.__decorate([Pr.Immutable,Xi.__metadata("design:type",Object)],ms.prototype,"reset",void 0);Xi.__decorate([Pr.Immutable,Xi.__metadata("design:type",Object)],ms.prototype,"_dummyRead",void 0);Xi.__decorate([Pr.Immutable,Xi.__metadata("design:type",Object)],ms.prototype,"_incrementS",void 0);Xi.__decorate([Pr.Immutable,Xi.__metadata("design:type",Object)],ms.prototype,"_pull",void 0);Xi.__decorate([Pr.Immutable,Xi.__metadata("design:type",Object)],ms.prototype,"_result",void 0);Xi.__decorate([Pr.Immutable,Xi.__metadata("design:type",XA.default.State)],ms.prototype,"_state",void 0);Xi.__decorate([Pr.Immutable,Xi.__metadata("design:type",Function)],ms.prototype,"_operation",void 0);var YA=(i,e)=>new ms(i,e);Bu.pull=YA});var hy=Me(ku=>{"use strict";Object.defineProperty(ku,"__esModule",{value:!0});ku.push=void 0;var un=(lt(),at(ot)),da=ui(),jA=un.__importDefault(ii()),$A=un.__importDefault(hi()),Gs=class{constructor(e,t){this.reset=()=>this._result.read(this._dummyRead,this._state.p),this._dummyRead=()=>this._result.write(this._push,256+this._state.s,this._operation(this._state)),this._push=()=>(this._state.s=this._state.s-1&255,null),this._result=new $A.default,this._state=e,this._operation=t,(0,da.freezeImmutables)(this)}};un.__decorate([da.Immutable,un.__metadata("design:type",Object)],Gs.prototype,"reset",void 0);un.__decorate([da.Immutable,un.__metadata("design:type",Object)],Gs.prototype,"_dummyRead",void 0);un.__decorate([da.Immutable,un.__metadata("design:type",Object)],Gs.prototype,"_push",void 0);un.__decorate([da.Immutable,un.__metadata("design:type",Object)],Gs.prototype,"_result",void 0);un.__decorate([da.Immutable,un.__metadata("design:type",jA.default.State)],Gs.prototype,"_state",void 0);un.__decorate([da.Immutable,un.__metadata("design:type",Function)],Gs.prototype,"_operation",void 0);var JA=(i,e)=>new Gs(i,e);ku.push=JA});var uy=Me(zu=>{"use strict";Object.defineProperty(zu,"__esModule",{value:!0});zu.rti=void 0;var Ci=(lt(),at(ot)),ZA=Ci.__importDefault(ii()),KA=Ci.__importDefault(hi()),Ws=ui(),es=class{constructor(e){this.reset=()=>this._result.read(this._dummyOperandRead,this._state.p),this._dummyOperandRead=()=>this._result.read(this._dummyStackRead,256+this._state.s),this._dummyStackRead=()=>(this._state.s=this._state.s+1&255,this._result.read(this._popP,256+this._state.s)),this._popP=t=>(this._state.flags=(t|32)&-17,this._state.s=this._state.s+1&255,this._result.read(this._popPcl,256+this._state.s)),this._popPcl=t=>(this._state.p=this._state.p&65280|t,this._state.s=this._state.s+1&255,this._result.read(this._popPch,256+this._state.s)),this._popPch=t=>(this._state.p=this._state.p&255|t<<8,null),this._result=new KA.default,this._state=e,(0,Ws.freezeImmutables)(this)}};Ci.__decorate([Ws.Immutable,Ci.__metadata("design:type",Object)],es.prototype,"reset",void 0);Ci.__decorate([Ws.Immutable,Ci.__metadata("design:type",Object)],es.prototype,"_dummyOperandRead",void 0);Ci.__decorate([Ws.Immutable,Ci.__metadata("design:type",Object)],es.prototype,"_dummyStackRead",void 0);Ci.__decorate([Ws.Immutable,Ci.__metadata("design:type",Object)],es.prototype,"_popP",void 0);Ci.__decorate([Ws.Immutable,Ci.__metadata("design:type",Object)],es.prototype,"_popPcl",void 0);Ci.__decorate([Ws.Immutable,Ci.__metadata("design:type",Object)],es.prototype,"_popPch",void 0);Ci.__decorate([Ws.Immutable,Ci.__metadata("design:type",Object)],es.prototype,"_result",void 0);Ci.__decorate([Ws.Immutable,Ci.__metadata("design:type",ZA.default.State)],es.prototype,"_state",void 0);var QA=i=>new es(i);zu.rti=QA});var dy=Me(Hu=>{"use strict";Object.defineProperty(Hu,"__esModule",{value:!0});Hu.write=void 0;var _s=(lt(),at(ot)),e2=_s.__importDefault(ii()),t2=_s.__importDefault(hi()),Bl=ui(),fa=class{constructor(e,t){this.reset=n=>this._result.write(()=>null,n,this._operation(this._state)),this._result=new t2.default,this._state=e,this._operation=t,(0,Bl.freezeImmutables)(this)}};_s.__decorate([Bl.Immutable,_s.__metadata("design:type",Object)],fa.prototype,"reset",void 0);_s.__decorate([Bl.Immutable,_s.__metadata("design:type",Object)],fa.prototype,"_result",void 0);_s.__decorate([Bl.Immutable,_s.__metadata("design:type",e2.default.State)],fa.prototype,"_state",void 0);_s.__decorate([Bl.Immutable,_s.__metadata("design:type",Function)],fa.prototype,"_operation",void 0);var i2=(i,e)=>new fa(i,e);Hu.write=i2});var fy=Me(pi=>{"use strict";Object.defineProperty(pi,"__esModule",{value:!0});pi.write=pi.rti=pi.push=pi.pull=pi.nullaryOneCycle=pi.rts=pi.readModifyWrite=pi.jsr=pi.branch=void 0;var n2=sy();Object.defineProperty(pi,"branch",{enumerable:!0,get:function(){return n2.branch}});var s2=ry();Object.defineProperty(pi,"jsr",{enumerable:!0,get:function(){return s2.jsr}});var r2=ay();Object.defineProperty(pi,"readModifyWrite",{enumerable:!0,get:function(){return r2.readModifyWrite}});var a2=oy();Object.defineProperty(pi,"rts",{enumerable:!0,get:function(){return a2.rts}});var o2=ly();Object.defineProperty(pi,"nullaryOneCycle",{enumerable:!0,get:function(){return o2.nullaryOneCycle}});var l2=cy();Object.defineProperty(pi,"pull",{enumerable:!0,get:function(){return l2.pull}});var c2=hy();Object.defineProperty(pi,"push",{enumerable:!0,get:function(){return c2.push}});var h2=uy();Object.defineProperty(pi,"rti",{enumerable:!0,get:function(){return h2.rti}});var u2=dy();Object.defineProperty(pi,"write",{enumerable:!0,get:function(){return u2.write}})});var _y=Me(ht=>{"use strict";Object.defineProperty(ht,"__esModule",{value:!0});ht.aac=ht.isc=ht.aax=ht.slo=ht.rla=ht.rra=ht.axs=ht.dcp=ht.alr=ht.arr=ht.rorRmw=ht.rorImmediate=ht.rolRmw=ht.rolImmediate=ht.lsrRmw=ht.lsrImmediate=ht.sbc=ht.cmp=ht.bit=ht.aslRmw=ht.aslImmediate=ht.adc=ht.genUnary=ht.genNullary=ht.genRmw=void 0;function pa(i,e){e.flags=e.flags&-131|i&128|(i?0:2)}function d2(i,e,t){let n=t(i);return pa(n,e),n}ht.genRmw=d2;function f2(i,e){pa(e(i),i)}ht.genNullary=f2;function p2(i,e,t){return pa(t(i,e),e),null}ht.genUnary=p2;function py(i,e){if(e.flags&8){let t=(i&15)+(e.a&15)+(e.flags&1),n=(i>>>4)+(e.a>>>4)+(t>9?1:0);e.a=t%10|n%10<<4,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|(n>9?1:0)}else{let t=e.a+i+(e.flags&1),n=t&255;e.flags=e.flags&-196|n&128|(n?0:2)|t>>>8|(~(i^e.a)&(n^i)&128)>>>1,e.a=n}return null}ht.adc=py;function m2(i){let e=i.a;i.a=i.a<<1&255,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}ht.aslImmediate=m2;function _2(i,e){let t=i<<1&255;return e.flags=e.flags&-132|t&128|(t?0:2)|i>>>7,t}ht.aslRmw=_2;function g2(i,e){return e.flags=e.flags&-195|i&192|(i&e.a?0:2),null}ht.bit=g2;function x2(i,e,t){let n=t(e)+(~i&255)+1;e.flags=e.flags&-132|n&128|(n&255?0:2)|n>>>8}ht.cmp=x2;function my(i,e){if(e.flags&8){let t=(e.a&15)-(i&15)-(~e.flags&1),n=(e.a>>>4)-(i>>>4)-(t<0?1:0);e.a=(t<0?10+t:t)|(n<0?10+n:n)<<4,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|(n<0?0:1)}else{i=~i&255;let t=e.a+i+(e.flags&1),n=t&255;e.flags=e.flags&-196|n&128|(n?0:2)|t>>>8|(~(i^e.a)&(n^i)&128)>>>1,e.a=n}return null}ht.sbc=my;function y2(i){let e=i.a;i.a=i.a>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}ht.lsrImmediate=y2;function v2(i,e){let t=i>>>1;return e.flags=e.flags&-132|t&128|(t?0:2)|i&1,t}ht.lsrRmw=v2;function b2(i){let e=i.a;i.a=i.a<<1&255|i.flags&1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}ht.rolImmediate=b2;function S2(i,e){let t=i<<1&255|e.flags&1;return e.flags=e.flags&-132|t&128|(t?0:2)|i>>>7,t}ht.rolRmw=S2;function w2(i){let e=i.a;i.a=i.a>>>1|(i.flags&1)<<7,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}ht.rorImmediate=w2;function M2(i,e){let t=i>>>1|(e.flags&1)<<7;return e.flags=e.flags&-132|t&128|(t?0:2)|i&1,t}ht.rorRmw=M2;function E2(i,e){e.a=(e.a&i)>>>1|(e.flags&1?128:0),e.flags=e.flags&-196|(e.a&64)>>>6|(e.a?0:2)|e.a&128|e.a&64^(e.a&32)<<1}ht.arr=E2;function T2(i,e){let t=e.a&i;return e.a=t>>>1,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|t&1,null}ht.alr=T2;function A2(i,e){let t=i+255&255,n=e.a+(~t&255)+1;return e.flags=e.flags&-132|n&128|(n&255?0:2)|n>>>8,t}ht.dcp=A2;function C2(i,e){let t=(e.a&e.x)+(~i&255)+1;return e.x=t&255,e.flags=e.flags&-132|e.x&128|(e.x&255?0:2)|t>>>8,null}ht.axs=C2;function R2(i,e){let t=i>>>1|(e.flags&1)<<7;return e.flags=e.flags&-2|i&1,py(t,e),t}ht.rra=R2;function P2(i,e){let t=i<<1&255|e.flags&1;return e.flags=e.flags&-2|i>>>7,pa(e.a&=t,e),t}ht.rla=P2;function I2(i,e){e.flags=e.flags&-2|i>>>7;let t=i<<1&255;return e.a=e.a|t,pa(e.a,e),t}ht.slo=I2;function D2(i){let e=i.a&i.x;return pa(e,i),e}ht.aax=D2;function L2(i,e){let t=i+1&255;return my(t,e),t}ht.isc=L2;function F2(i,e){return e.a&=i,pa(e.a,e),e.flags=e.flags&-2|(e.a&128)>>>7,null}ht.aac=F2});var gy=Me(Vu=>{"use strict";Object.defineProperty(Vu,"__esModule",{value:!0});Vu.indirect=void 0;var Ri=(lt(),at(ot)),U2=Ri.__importDefault(ii()),N2=Ri.__importDefault(hi()),qs=ui(),ts=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddressLo,this._state.p),this._fetchAddressLo=n=>(this._address=n,this._state.p=this._state.p+1&65535,this._result.read(this._fetchAddressHi,this._state.p)),this._fetchAddressHi=n=>(this._address|=n<<8,this._state.p=this._state.p+1&65535,this._result.read(this._fetchLo,this._address)),this._fetchLo=n=>(this._operand=n,(this._address&255)===255?this._address&=65280:this._address=this._address+1&65535,this._result.read(this._fetchHi,this._address)),this._fetchHi=n=>(this._operand|=n<<8,this._next(this._operand,this._state)),this._operand=0,this._address=0,this._result=new N2.default,this._state=e,this._next=t,(0,qs.freezeImmutables)(this)}};Ri.__decorate([qs.Immutable,Ri.__metadata("design:type",Object)],ts.prototype,"reset",void 0);Ri.__decorate([qs.Immutable,Ri.__metadata("design:type",Object)],ts.prototype,"_fetchAddressLo",void 0);Ri.__decorate([qs.Immutable,Ri.__metadata("design:type",Object)],ts.prototype,"_fetchAddressHi",void 0);Ri.__decorate([qs.Immutable,Ri.__metadata("design:type",Object)],ts.prototype,"_fetchLo",void 0);Ri.__decorate([qs.Immutable,Ri.__metadata("design:type",Object)],ts.prototype,"_fetchHi",void 0);Ri.__decorate([qs.Immutable,Ri.__metadata("design:type",Object)],ts.prototype,"_result",void 0);Ri.__decorate([qs.Immutable,Ri.__metadata("design:type",U2.default.State)],ts.prototype,"_state",void 0);Ri.__decorate([qs.Immutable,Ri.__metadata("design:type",Function)],ts.prototype,"_next",void 0);var O2=(i,e)=>new ts(i,e);Vu.indirect=O2});var yy=Me(Np=>{"use strict";Object.defineProperty(Np,"__esModule",{value:!0});var xy=(lt(),at(ot)),B2=xy.__importDefault(Lp()),gs=ny(),ut=fy(),St=xy.__importStar(_y()),k2=gy(),z2=Dp(),Up=class{constructor(e){this._state=e}compile(e){let t=B2.default.opcodes[e];switch(t.operation){case 0:return this._createAddressing(t.addressingMode,St.adc,{deref:!0});case 1:return this._createAddressing(t.addressingMode,(n,s)=>St.genUnary(n,s,(r,a)=>a.a=a.a&r),{deref:!0});case 2:return t.addressingMode===0?(0,ut.nullaryOneCycle)(this._state,St.aslImmediate):this._createAddressing(t.addressingMode,(0,ut.readModifyWrite)(this._state,St.aslRmw).reset,{writeOp:!0});case 6:return this._createAddressing(t.addressingMode,St.bit,{deref:!0});case 10:return(0,z2.brk)(this._state);case 17:return this._createAddressing(t.addressingMode,(n,s)=>(St.cmp(n,s,r=>r.a),null),{deref:!0});case 18:return this._createAddressing(t.addressingMode,(n,s)=>(St.cmp(n,s,r=>r.x),null),{deref:!0});case 19:return this._createAddressing(t.addressingMode,(n,s)=>(St.cmp(n,s,r=>r.y),null),{deref:!0});case 20:return this._createAddressing(t.addressingMode,(0,ut.readModifyWrite)(this._state,(n,s)=>St.genRmw(n,s,r=>r-1&255)).reset,{writeOp:!0});case 21:return(0,ut.nullaryOneCycle)(this._state,n=>St.genNullary(n,s=>s.x=s.x-1&255));case 22:return(0,ut.nullaryOneCycle)(this._state,n=>St.genNullary(n,s=>s.y=s.y-1&255));case 24:return this._createAddressing(t.addressingMode,(0,ut.readModifyWrite)(this._state,(n,s)=>St.genRmw(n,s,r=>r+1&255)).reset,{writeOp:!0});case 25:return(0,ut.nullaryOneCycle)(this._state,n=>St.genNullary(n,s=>s.x=s.x+1&255));case 26:return(0,ut.nullaryOneCycle)(this._state,n=>St.genNullary(n,s=>s.y=s.y+1&255));case 23:return this._createAddressing(t.addressingMode,(n,s)=>St.genUnary(n,s,(r,a)=>a.a=a.a^r),{deref:!0});case 27:return this._createAddressing(t.addressingMode,(n,s)=>(s.p=n,null));case 28:return(0,ut.jsr)(this._state);case 29:return this._createAddressing(t.addressingMode,(n,s)=>St.genUnary(n,s,(r,a)=>a.a=r),{deref:!0});case 30:return this._createAddressing(t.addressingMode,(n,s)=>St.genUnary(n,s,(r,a)=>a.x=r),{deref:!0});case 31:return this._createAddressing(t.addressingMode,(n,s)=>St.genUnary(n,s,(r,a)=>a.y=r),{deref:!0});case 32:return t.addressingMode===0?(0,ut.nullaryOneCycle)(this._state,St.lsrImmediate):this._createAddressing(t.addressingMode,(0,ut.readModifyWrite)(this._state,St.lsrRmw).reset,{writeOp:!0});case 33:return(0,ut.nullaryOneCycle)(this._state,()=>{});case 34:return this._createAddressing(t.addressingMode,(n,s)=>St.genUnary(n,s,(r,a)=>a.a|=r),{deref:!0});case 35:return(0,ut.push)(this._state,n=>n.a);case 36:return(0,ut.push)(this._state,n=>n.flags|16);case 37:return(0,ut.pull)(this._state,(n,s)=>St.genNullary(n,r=>r.a=s));case 38:return(0,ut.pull)(this._state,(n,s)=>n.flags=(s|32)&-17);case 39:return t.addressingMode===0?(0,ut.nullaryOneCycle)(this._state,St.rolImmediate):this._createAddressing(t.addressingMode,(0,ut.readModifyWrite)(this._state,St.rolRmw).reset,{writeOp:!0});case 40:return t.addressingMode===0?(0,ut.nullaryOneCycle)(this._state,St.rorImmediate):this._createAddressing(t.addressingMode,(0,ut.readModifyWrite)(this._state,St.rorRmw).reset,{writeOp:!0});case 41:return(0,ut.rti)(this._state);case 42:return(0,ut.rts)(this._state);case 43:return this._createAddressing(t.addressingMode,St.sbc,{deref:!0});case 48:return this._createAddressing(t.addressingMode,(0,ut.write)(this._state,n=>n.x).reset,{writeOp:!0});case 49:return this._createAddressing(t.addressingMode,(0,ut.write)(this._state,n=>n.y).reset,{writeOp:!0});case 50:return(0,ut.nullaryOneCycle)(this._state,n=>St.genNullary(n,s=>s.x=s.a));case 51:return(0,ut.nullaryOneCycle)(this._state,n=>St.genNullary(n,s=>s.y=s.a));case 52:return(0,ut.nullaryOneCycle)(this._state,n=>St.genNullary(n,s=>s.x=s.s));case 53:return(0,ut.nullaryOneCycle)(this._state,n=>St.genNullary(n,s=>s.a=s.x));case 54:return(0,ut.nullaryOneCycle)(this._state,n=>n.s=n.x);case 55:return(0,ut.nullaryOneCycle)(this._state,n=>St.genNullary(n,s=>s.a=s.y));case 3:return(0,ut.branch)(this._state,n=>(n&1)===0);case 4:return(0,ut.branch)(this._state,n=>(n&1)>0);case 8:return(0,ut.branch)(this._state,n=>(n&2)===0);case 5:return(0,ut.branch)(this._state,n=>(n&2)>0);case 9:return(0,ut.branch)(this._state,n=>(n&128)===0);case 7:return(0,ut.branch)(this._state,n=>(n&128)>0);case 11:return(0,ut.branch)(this._state,n=>(n&64)===0);case 12:return(0,ut.branch)(this._state,n=>(n&64)>0);case 44:return(0,ut.nullaryOneCycle)(this._state,n=>n.flags|=1);case 45:return(0,ut.nullaryOneCycle)(this._state,n=>n.flags|=8);case 46:return(0,ut.nullaryOneCycle)(this._state,n=>n.flags|=4);case 47:return this._createAddressing(t.addressingMode,(0,ut.write)(this._state,n=>n.a).reset,{writeOp:!0});case 13:return(0,ut.nullaryOneCycle)(this._state,n=>n.flags&=-2);case 14:return(0,ut.nullaryOneCycle)(this._state,n=>n.flags&=-9);case 15:return(0,ut.nullaryOneCycle)(this._state,n=>n.flags&=-5);case 16:return(0,ut.nullaryOneCycle)(this._state,n=>n.flags&=-65);case 56:case 57:return this._createAddressing(t.addressingMode,()=>null,{deref:!0});case 67:return this._createAddressing(t.addressingMode,St.aac);case 64:return this._createAddressing(t.addressingMode,(0,ut.write)(this._state,St.aax).reset,{writeOp:!0});case 58:return this._createAddressing(t.addressingMode,St.alr,{deref:!0});case 62:return this._createAddressing(t.addressingMode,(n,s)=>(St.arr(n,s),null),{deref:!0});case 59:return this._createAddressing(t.addressingMode,St.axs,{deref:!0});case 68:return this._createAddressing(t.addressingMode,(n,s)=>St.genUnary(n,s,(r,a)=>a.x=a.a=a.a&r),{deref:!0});case 60:return this._createAddressing(t.addressingMode,(0,ut.readModifyWrite)(this._state,St.dcp).reset,{writeOp:!0});case 66:return this._createAddressing(t.addressingMode,(0,ut.readModifyWrite)(this._state,St.isc).reset,{writeOp:!0});case 61:return this._createAddressing(t.addressingMode,(n,s)=>St.genUnary(n,s,(r,a)=>a.a=a.x=r),{deref:!0});case 65:return this._createAddressing(t.addressingMode,(n,s)=>St.genUnary(n,s,(r,a)=>a.s=a.x=a.a=a.s&r),{deref:!0});case 70:return this._createAddressing(t.addressingMode,(0,ut.readModifyWrite)(this._state,St.rla).reset,{writeOp:!0});case 69:return this._createAddressing(t.addressingMode,(0,ut.readModifyWrite)(this._state,St.rra).reset,{writeOp:!0});case 63:return this._createAddressing(t.addressingMode,(0,ut.readModifyWrite)(this._state,St.slo).reset,{writeOp:!0});default:return null}}_createAddressing(e,t,{deref:n=!1,writeOp:s=!1}={}){switch(n&&e!==1&&(t=(0,gs.dereference)(this._state,t).reset),e){case 1:return(0,gs.immediate)(this._state,t);case 2:return(0,gs.zeroPage)(this._state,t);case 3:return(0,gs.absolute)(this._state,t);case 6:return(0,gs.zeroPageX)(this._state,t);case 9:return(0,gs.zeroPageY)(this._state,t);case 7:return(0,gs.absoluteX)(this._state,t,s);case 10:return(0,gs.absoluteY)(this._state,t,s);case 8:return(0,gs.indexedIndirectX)(this._state,t);case 11:return(0,gs.indirectIndexedY)(this._state,t,s);case 4:return(0,k2.indirect)(this._state,t);default:throw new Error(`invalid addressing mode ${e}`)}}};Np.default=Up});var by=Me(kp=>{"use strict";Object.defineProperty(kp,"__esModule",{value:!0});var vy=(lt(),at(ot)),H2=vy.__importDefault(ii()),Op=Dp(),V2=vy.__importDefault(yy()),Bp=class{constructor(e,t){this._bus=e,this._rng=t,this.executionState=0,this.state=new H2.default.State,this._invalidInstructionCallback=null,this._interruptPending=!1,this._nmiPending=!1,this._halt=!1,this._pollInterruptsAfterLastInstruction=!1,this._lastInstructionPointer=0,this._operations=new Array(255),this._opBoot=(0,Op.boot)(this.state),this._opIrq=(0,Op.irq)(this.state),this._opNmi=(0,Op.nmi)(this.state);let n=new V2.default(this.state);for(let s=0;s<256;s++)this._operations[s]=n.compile(s);this.reset()}reset(){return this.state.a=this._rng?this._rng.int(255):0,this.state.x=this._rng?this._rng.int(255):0,this.state.y=this._rng?this._rng.int(255):0,this.state.s=253,this.state.p=this._rng?this._rng.int(65535):0,this.state.flags=(this._rng?this._rng.int(255):0)|4|32|16,this.state.irq=!1,this.state.nmi=!1,this.executionState=0,this._interruptPending=!1,this._nmiPending=!1,this._halt=!1,this._lastResult=this._opBoot.reset(void 0),this._lastInstructionPointer=0,this}setInterrupt(e){return this._interruptPending=e,this}isInterrupt(){return this._interruptPending}nmi(){return this._nmiPending=!0,this}halt(){return this._halt=!0,this}resume(){return this._halt=!1,this}isHalt(){return this._halt}setInvalidInstructionCallback(e){return this._invalidInstructionCallback=e,this}getInvalidInstructionCallback(){return this._invalidInstructionCallback}getLastInstructionPointer(){return this._lastInstructionPointer}cycle(){if(this._halt&&(!this._lastResult||this._lastResult.cycleType===0))return this;if(this.executionState===1)return this._fetch(),this;let e;switch(this._lastResult.cycleType){case 0:e=this._bus.read(this._lastResult.address);break;case 1:e=this._lastResult.value,this._bus.write(this._lastResult.address,e);break;default:throw new Error("invalid cycle type")}return this._lastResult.pollInterrupts&&(this._pollInterrupts(),this._lastResult.pollInterrupts=!1,this._pollInterruptsAfterLastInstruction=!1),this._lastResult=this._lastResult.nextStep(e),this._lastResult===null&&(this.executionState=1),this}_fetch(){this._pollInterruptsAfterLastInstruction&&this._pollInterrupts(),this._lastInstructionPointer=this.state.p;let e,t=this._bus.read(this.state.p);if(this.state.nmi?(e=this._opNmi,this._pollInterruptsAfterLastInstruction=!1):this.state.irq?(e=this._opIrq,this._pollInterruptsAfterLastInstruction=!1):(e=this._operations[t],this.state.p=this.state.p+1&65535,this._pollInterruptsAfterLastInstruction=!0),!e){this._invalidInstructionCallback&&this._invalidInstructionCallback(this);return}this.executionState=2,this._lastResult=e.reset(void 0)}_pollInterrupts(){if(this.state.irq=!1,this._nmiPending){this.state.nmi=!0,this._nmiPending=!1;return}this._interruptPending&&!this.state.nmi&&!(this.state.flags&4)&&(this.state.irq=!0)}};kp.default=Bp});var Ty=Me(re=>{"use strict";Object.defineProperty(re,"__esModule",{value:!0});re.opTxa=re.opTsx=re.opTay=re.opTax=re.opSty=re.opStx=re.opSta=re.opSei=re.opSed=re.opSec=re.opSbc=re.opRts=re.opRti=re.opRorMem=re.opRorAcc=re.opRolMem=re.opRolAcc=re.opPla=re.opPha=re.opPlp=re.opPhp=re.opOra=re.opNop=re.opLsrMem=re.opLsrAcc=re.opLdy=re.opLdx=re.opLda=re.opJsr=re.opJmp=re.opIny=re.opInx=re.opInc=re.opDey=re.opEor=re.opDex=re.opDec=re.opCpy=re.opCpx=re.opCmp=re.opClv=re.opCli=re.opCld=re.opClc=re.opBrk=re.opBit=re.opAslMem=re.opAslAcc=re.opAnd=re.opAdc=void 0;re.opRla=re.opRra=re.opAtx=re.opAac=re.opIsc=re.opLar=re.opAax=re.opSlo=re.opArr=re.opLax=re.opDcp=re.opAxs=re.opAlr=re.opTya=re.opTxs=void 0;function Sy(i,e){i.s=i.s+1&255,i.flags=(e.read(256+i.s)|32)&-17}function Qt(i,e){i.flags=i.flags&-131|e&128|(e?0:2)}function wy(i,e,t){if(i.flags&8){let n=(t&15)+(i.a&15)+(i.flags&1),s=(t>>>4)+(i.a>>>4)+(n>9?1:0);i.a=n%10|s%10<<4,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|(s>9?1:0)}else{let n=i.a+t+(i.flags&1),s=n&255;i.flags=i.flags&-196|s&128|(s?0:2)|n>>>8|(~(t^i.a)&(s^t)&128)>>>1,i.a=s}}re.opAdc=wy;function My(i,e,t){i.a&=t,Qt(i,i.a)}re.opAnd=My;function G2(i){let e=i.a;i.a=i.a<<1&255,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}re.opAslAcc=G2;function W2(i,e,t){let n=e.read(t),s=n<<1&255;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n>>>7}re.opAslMem=W2;function q2(i,e,t){i.flags=i.flags&-195|t&192|(t&i.a?0:2)}re.opBit=q2;function X2(i,e){let t=i.p+1&65535,n=65534;i.nmi&&(n=65530,i.nmi=!1),i.nmi=i.irq=!1,e.write(i.s+256,t>>>8&255),i.s=i.s+255&255,e.write(i.s+256,t&255),i.s=i.s+255&255,e.write(i.s+256,i.flags|16),i.s=i.s+255&255,i.flags|=4,i.p=e.readWord(n)}re.opBrk=X2;function Y2(i){i.flags&=-2}re.opClc=Y2;function j2(i){i.flags&=-9}re.opCld=j2;function $2(i){i.flags&=-5}re.opCli=$2;function J2(i){i.flags&=-65}re.opClv=J2;function Z2(i,e,t){let n=i.a+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}re.opCmp=Z2;function K2(i,e,t){let n=i.x+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}re.opCpx=K2;function Q2(i,e,t){let n=i.y+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}re.opCpy=Q2;function eC(i,e,t){let n=e.read(t)+255&255;e.write(t,n),Qt(i,n)}re.opDec=eC;function tC(i){i.x=i.x+255&255,Qt(i,i.x)}re.opDex=tC;function iC(i,e,t){i.a=i.a^t,Qt(i,i.a)}re.opEor=iC;function nC(i){i.y=i.y+255&255,Qt(i,i.y)}re.opDey=nC;function sC(i,e,t){let n=e.read(t)+1&255;e.write(t,n),Qt(i,n)}re.opInc=sC;function rC(i){i.x=i.x+1&255,Qt(i,i.x)}re.opInx=rC;function aC(i){i.y=i.y+1&255,Qt(i,i.y)}re.opIny=aC;function oC(i,e,t){i.p=t}re.opJmp=oC;function lC(i,e,t){let n=i.p+1&65535,s=e.read(i.p);e.read(256+i.s),e.write(256+i.s,n>>>8),i.s=i.s+255&255,e.write(256+i.s,n&255),i.s=i.s+255&255,i.p=s|e.read(i.p+1&65535)<<8}re.opJsr=lC;function cC(i,e,t,n){i.a=n===1?t:e.read(t),Qt(i,i.a)}re.opLda=cC;function hC(i,e,t,n){i.x=n===1?t:e.read(t),Qt(i,i.x)}re.opLdx=hC;function uC(i,e,t,n){i.y=n===1?t:e.read(t),Qt(i,i.y)}re.opLdy=uC;function dC(i){let e=i.a;i.a=i.a>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}re.opLsrAcc=dC;function fC(i,e,t){let n=e.read(t),s=n>>>1;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n&1}re.opLsrMem=fC;function pC(){}re.opNop=pC;function mC(i,e,t){i.a|=t,Qt(i,i.a)}re.opOra=mC;function _C(i,e){e.write(256+i.s,i.flags|16),i.s=i.s+255&255}re.opPhp=_C;function gC(i,e){Sy(i,e)}re.opPlp=gC;function xC(i,e){e.write(256+i.s,i.a),i.s=i.s+255&255}re.opPha=xC;function yC(i,e){i.s=i.s+1&255,i.a=e.read(256+i.s),Qt(i,i.a)}re.opPla=yC;function vC(i){let e=i.a;i.a=i.a<<1&255|i.flags&1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}re.opRolAcc=vC;function bC(i,e,t){let n=e.read(t),s=n<<1&255|i.flags&1;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n>>>7}re.opRolMem=bC;function SC(i){let e=i.a;i.a=i.a>>>1|(i.flags&1)<<7,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}re.opRorAcc=SC;function wC(i,e,t){let n=e.read(t),s=n>>>1|(i.flags&1)<<7;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n&1}re.opRorMem=wC;function MC(i,e){let t;Sy(i,e),i.s=i.s+1&255,t=e.read(256+i.s),i.s=i.s+1&255,t|=e.read(256+i.s)<<8,i.p=t}re.opRti=MC;function EC(i,e){let t;e.read(256+i.s),i.s=i.s+1&255,t=e.read(256+i.s),i.s=i.s+1&255,t+=e.read(256+i.s)<<8,i.p=t+1&65535}re.opRts=EC;function Ey(i,e,t){if(i.flags&8){let n=(i.a&15)-(t&15)-(~i.flags&1),s=(i.a>>>4)-(t>>>4)-(n<0?1:0);i.a=(n<0?10+n:n)|(s<0?10+s:s)<<4,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|(s<0?0:1)}else{t=~t&255;let n=i.a+t+(i.flags&1),s=n&255;i.flags=i.flags&-196|s&128|(s?0:2)|n>>>8|(~(t^i.a)&(s^t)&128)>>>1,i.a=s}}re.opSbc=Ey;function TC(i){i.flags|=1}re.opSec=TC;function AC(i){i.flags|=8}re.opSed=AC;function CC(i){i.flags|=4}re.opSei=CC;function RC(i,e,t){e.write(t,i.a)}re.opSta=RC;function PC(i,e,t){e.write(t,i.x)}re.opStx=PC;function IC(i,e,t){e.write(t,i.y)}re.opSty=IC;function DC(i){i.x=i.a,Qt(i,i.a)}re.opTax=DC;function LC(i){i.y=i.a,Qt(i,i.a)}re.opTay=LC;function FC(i){i.x=i.s,Qt(i,i.x)}re.opTsx=FC;function UC(i){i.a=i.x,Qt(i,i.a)}re.opTxa=UC;function NC(i){i.s=i.x}re.opTxs=NC;function OC(i){i.a=i.y,Qt(i,i.a)}re.opTya=OC;function BC(i,e,t){let n=i.a&t;i.a=n>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|n&1}re.opAlr=BC;function kC(i,e,t){let n=(i.a&i.x)+(~t&255)+1;i.x=n&255,i.flags=i.flags&-132|i.x&128|(i.x&255?0:2)|n>>>8}re.opAxs=kC;function zC(i,e,t){let n=e.read(t)+255&255;e.write(t,n);let s=i.a+(~n&255)+1;i.flags=i.flags&-132|s&128|(s&255?0:2)|s>>>8}re.opDcp=zC;function HC(i,e,t){i.a=t,i.x=t,Qt(i,t)}re.opLax=HC;function VC(i,e,t){i.a=(i.a&t)>>>1|(i.flags&1?128:0),i.flags=i.flags&-196|(i.a&64)>>>6|(i.a?0:2)|i.a&128|i.a&64^(i.a&32)<<1}re.opArr=VC;function GC(i,e,t){let n=e.read(t);i.flags=i.flags&-2|n>>>7,n=n<<1&255,e.write(t,n),i.a=i.a|n,Qt(i,i.a)}re.opSlo=GC;function WC(i,e,t){let n=i.x&i.a;e.write(t,n),Qt(i,n)}re.opAax=WC;function qC(i,e,t){i.s=i.a=i.x=i.s&t,Qt(i,i.a)}re.opLar=qC;function XC(i,e,t){let n=e.read(t)+1&255;e.write(t,n),Ey(i,e,n)}re.opIsc=XC;function YC(i,e,t){i.a&=t,Qt(i,i.a),i.flags=i.flags&-2|(i.a&128)>>>7}re.opAac=YC;function jC(i,e,t){i.a&=t,i.x=i.a,Qt(i,i.a)}re.opAtx=jC;function $C(i,e,t){let n=e.read(t),s=n>>>1|(i.flags&1)<<7;e.write(t,s),i.flags=i.flags&-2|n&1,wy(i,e,s)}re.opRra=$C;function JC(i,e,t){let n=e.read(t),s=n<<1&255|i.flags&1;e.write(t,s),i.flags=i.flags&-2|n>>>7,My(i,e,s)}re.opRla=JC});var Iy=Me(xs=>{"use strict";Object.defineProperty(xs,"__esModule",{value:!0});xs.default=xs.opNmi=xs.opIrq=xs.opBoot=void 0;var Hp=(lt(),at(ot)),ZC=Hp.__importDefault(Lp()),KC=Hp.__importDefault(ii()),Le=Hp.__importStar(Ty());function Ay(i,e){i.p=e.readWord(65532)}xs.opBoot=Ay;function Cy(i,e,t){let n=i.p;i.nmi&&(t=65530),i.nmi=i.irq=!1,e.write(i.s+256,n>>>8&255),i.s=i.s+255&255,e.write(i.s+256,n&255),i.s=i.s+255&255,e.write(i.s+256,i.flags&-17),i.s=i.s+255&255,i.flags|=4,i.p=e.readWord(t)}function Ry(i,e){Cy(i,e,65534)}xs.opIrq=Ry;function Py(i,e){Cy(i,e,65530)}xs.opNmi=Py;var zp=class{constructor(e,t){this._bus=e,this._rng=t,this.executionState=0,this.state=new KC.default.State,this._opCycles=0,this._instructionCallback=null,this._invalidInstructionCallback=null,this._interruptPending=!1,this._nmiPending=!1,this._interuptCheck=0,this._halted=!1,this._operand=0,this._lastInstructionPointer=0,this._currentAddressingMode=12,this._dereference=!1,this.reset()}setInterrupt(e){return this._interruptPending=e,this}isInterrupt(){return this._interruptPending}nmi(){return this._nmiPending=!0,this}halt(){return this._halted=!0,this}resume(){return this._halted=!1,this}isHalt(){return this._halted}setInvalidInstructionCallback(e){return this._invalidInstructionCallback=e,this}getInvalidInstructionCallback(){return this._invalidInstructionCallback}getLastInstructionPointer(){return this._lastInstructionPointer}reset(){return this.state.a=this._rng?this._rng.int(255):0,this.state.x=this._rng?this._rng.int(255):0,this.state.y=this._rng?this._rng.int(255):0,this.state.s=253,this.state.p=this._rng?this._rng.int(65535):0,this.state.flags=(this._rng?this._rng.int(255):0)|4|32|16,this.state.irq=!1,this.state.nmi=!1,this.executionState=0,this._opCycles=7,this._interruptPending=!1,this._nmiPending=!1,this._instructionCallback=Ay,this}cycle(){if(this._halted)return this;switch(this.executionState){case 0:case 2:--this._opCycles===0&&(this._dereference&&(this._operand=this._bus.read(this._operand)),this._interuptCheck===1&&this._checkForInterrupts(),this._instructionCallback(this.state,this._bus,this._operand,this._currentAddressingMode),this.executionState=1,this._interuptCheck===0&&this._checkForInterrupts());break;case 1:if(this.state.nmi)return this._instructionCallback=Py,this._opCycles=6,this.state.nmi=this.state.irq=!1,this._interuptCheck=1,this.executionState=2,this;if(this.state.irq)return this._instructionCallback=Ry,this._opCycles=6,this.state.nmi=this.state.irq=!1,this._interuptCheck=1,this.executionState=2,this;this._fetch();break}return this}_fetch(){let e=ZC.default.opcodes[this._bus.read(this.state.p)],t=e.addressingMode,n=!1,s=!1;switch(this._lastInstructionPointer=this.state.p,this._currentAddressingMode=t,this._interuptCheck=0,e.operation){case 0:this._opCycles=0,this._instructionCallback=Le.opAdc,n=!0;break;case 1:this._opCycles=0,this._instructionCallback=Le.opAnd,n=!0;break;case 2:t===0?(this._opCycles=1,this._instructionCallback=Le.opAslAcc):(this._opCycles=3,this._instructionCallback=Le.opAslMem,s=!0);break;case 3:this.state.flags&1?(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Le.opJmp,this._opCycles=0);break;case 4:this.state.flags&1?(this._instructionCallback=Le.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 5:this.state.flags&2?(this._instructionCallback=Le.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 6:this._opCycles=0,this._instructionCallback=Le.opBit,n=!0;break;case 7:this.state.flags&128?(this._instructionCallback=Le.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 8:this.state.flags&2?(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Le.opJmp,this._opCycles=0);break;case 9:this.state.flags&128?(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Le.opJmp,this._opCycles=0);break;case 11:this.state.flags&64?(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Le.opJmp,this._opCycles=0);break;case 12:this.state.flags&64?(this._instructionCallback=Le.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Le.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 10:this._opCycles=6,this._instructionCallback=Le.opBrk,this._interuptCheck=1;break;case 13:this._opCycles=1,this._instructionCallback=Le.opClc;break;case 14:this._opCycles=1,this._instructionCallback=Le.opCld;break;case 15:this._opCycles=1,this._instructionCallback=Le.opCli,this._interuptCheck=1;break;case 16:this._opCycles=1,this._instructionCallback=Le.opClv;break;case 17:this._opCycles=0,this._instructionCallback=Le.opCmp,n=!0;break;case 18:this._opCycles=0,this._instructionCallback=Le.opCpx,n=!0;break;case 19:this._opCycles=0,this._instructionCallback=Le.opCpy,n=!0;break;case 20:this._opCycles=3,this._instructionCallback=Le.opDec,s=!0;break;case 21:this._opCycles=1,this._instructionCallback=Le.opDex;break;case 22:this._opCycles=1,this._instructionCallback=Le.opDey;break;case 23:this._opCycles=0,this._instructionCallback=Le.opEor,n=!0;break;case 24:this._opCycles=3,this._instructionCallback=Le.opInc,s=!0;break;case 25:this._opCycles=1,this._instructionCallback=Le.opInx;break;case 26:this._opCycles=1,this._instructionCallback=Le.opIny;break;case 27:this._opCycles=0,this._instructionCallback=Le.opJmp;break;case 28:this._opCycles=5,this._instructionCallback=Le.opJsr;break;case 29:this._opCycles=t===1?0:1,this._instructionCallback=Le.opLda;break;case 30:this._opCycles=t===1?0:1,this._instructionCallback=Le.opLdx;break;case 31:this._opCycles=t===1?0:1,this._instructionCallback=Le.opLdy;break;case 32:t===0?(this._opCycles=1,this._instructionCallback=Le.opLsrAcc):(this._opCycles=3,this._instructionCallback=Le.opLsrMem,s=!0);break;case 33:this._opCycles=1,this._instructionCallback=Le.opNop;break;case 56:case 57:this._opCycles=0,n=!0,this._instructionCallback=Le.opNop;break;case 34:this._opCycles=0,this._instructionCallback=Le.opOra,n=!0;break;case 36:this._opCycles=2,this._instructionCallback=Le.opPhp;break;case 35:this._opCycles=2,this._instructionCallback=Le.opPha;break;case 37:this._opCycles=3,this._instructionCallback=Le.opPla;break;case 38:this._opCycles=3,this._instructionCallback=Le.opPlp,this._interuptCheck=1;break;case 39:t===0?(this._opCycles=1,this._instructionCallback=Le.opRolAcc):(this._opCycles=3,this._instructionCallback=Le.opRolMem,s=!0);break;case 40:t===0?(this._opCycles=1,this._instructionCallback=Le.opRorAcc):(this._opCycles=3,this._instructionCallback=Le.opRorMem,s=!0);break;case 41:this._opCycles=5,this._instructionCallback=Le.opRti;break;case 42:this._opCycles=5,this._instructionCallback=Le.opRts;break;case 43:this._opCycles=0,this._instructionCallback=Le.opSbc,n=!0;break;case 44:this._opCycles=1,this._instructionCallback=Le.opSec;break;case 45:this._opCycles=1,this._instructionCallback=Le.opSed;break;case 46:this._opCycles=1,this._instructionCallback=Le.opSei,this._interuptCheck=1;break;case 47:this._opCycles=1,this._instructionCallback=Le.opSta,s=!0;break;case 48:this._opCycles=1,this._instructionCallback=Le.opStx,s=!0;break;case 49:this._opCycles=1,this._instructionCallback=Le.opSty,s=!0;break;case 50:this._opCycles=1,this._instructionCallback=Le.opTax;break;case 51:this._opCycles=1,this._instructionCallback=Le.opTay;break;case 52:this._opCycles=1,this._instructionCallback=Le.opTsx;break;case 53:this._opCycles=1,this._instructionCallback=Le.opTxa;break;case 54:this._opCycles=1,this._instructionCallback=Le.opTxs;break;case 55:this._opCycles=1,this._instructionCallback=Le.opTya;break;case 62:this._opCycles=0,this._instructionCallback=Le.opArr;break;case 58:this._opCycles=0,this._instructionCallback=Le.opAlr;break;case 59:this._opCycles=0,this._instructionCallback=Le.opAxs;break;case 60:this._opCycles=3,this._instructionCallback=Le.opDcp,s=!0;break;case 61:this._opCycles=0,this._instructionCallback=Le.opLax,n=!0;break;case 63:this._opCycles=3,this._instructionCallback=Le.opSlo,s=!0,n=!1;break;case 64:this._opCycles=1,this._instructionCallback=Le.opAax;break;case 65:this._opCycles=0,this._instructionCallback=Le.opLar,n=!0;break;case 66:this._opCycles=3,this._instructionCallback=Le.opIsc,s=!0;break;case 67:this._opCycles=0,this._instructionCallback=Le.opAac;break;case 68:this._opCycles=0,this._instructionCallback=Le.opAtx;break;case 69:this._opCycles=3,n=!1,s=!0,this._instructionCallback=Le.opRra;break;case 70:this._opCycles=3,n=!1,s=!0,this._instructionCallback=Le.opRla;break;default:this._invalidInstructionCallback&&this._invalidInstructionCallback(this);return}this.state.p=this.state.p+1&65535;let r,a;switch(t){case 1:this._operand=this._bus.read(this.state.p),n=!1,this.state.p=this.state.p+1&65535,this._opCycles++;break;case 2:this._operand=this._bus.read(this.state.p),this.state.p=this.state.p+1&65535,this._opCycles++;break;case 3:this._operand=this._bus.readWord(this.state.p),this.state.p=this.state.p+2&65535,this._opCycles+=2;break;case 4:r=this._bus.readWord(this.state.p),(r&255)===255?this._operand=this._bus.read(r)+(this._bus.read(r&65280)<<8):this._operand=this._bus.readWord(r),this.state.p=this.state.p+2&65535,this._opCycles+=4;break;case 5:r=this._bus.read(this.state.p),r=r&128?-(~(r-1)&255):r,this._operand=this.state.p+r+65537&65535,this.state.p=this.state.p+1&65535,this._opCycles+=(this._operand&65280)!==(this.state.p&65280)?3:2;break;case 6:a=this._bus.read(this.state.p),this._bus.read(a),this._operand=a+this.state.x&255,this.state.p=this.state.p+1&65535,this._opCycles+=2;break;case 7:r=this._bus.readWord(this.state.p),this._operand=r+this.state.x&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(this._operand&65280)!==(r&65280)?3:2,this.state.p=this.state.p+2&65535;break;case 9:a=this._bus.read(this.state.p),this._bus.read(a),this._operand=a+this.state.y&255,this.state.p=this.state.p+1&65535,this._opCycles+=2;break;case 10:r=this._bus.readWord(this.state.p),this._operand=r+this.state.y&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(this._operand&65280)!==(r&65280)?3:2,this.state.p=this.state.p+2&65535;break;case 8:a=this._bus.read(this.state.p),this._bus.read(a),r=a+this.state.x&255,r===255?this._operand=this._bus.read(255)+(this._bus.read(0)<<8):this._operand=this._bus.readWord(r),this._opCycles+=4,this.state.p=this.state.p+1&65535;break;case 11:r=this._bus.read(this.state.p),r===255?r=this._bus.read(255)+(this._bus.read(0)<<8):r=this._bus.readWord(r),this._operand=r+this.state.y&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(r&65280)!==(this._operand&65280)?4:3,this.state.p=this.state.p+1&65535;break}this._dereference=n,n&&this._opCycles++,this.executionState=2}_checkForInterrupts(){this._nmiPending&&(this.state.irq=!1,this.state.nmi=!0,this._nmiPending=!1),this._interruptPending&&!this.state.nmi&&!(this.state.flags&4)&&(this.state.irq=!0)}};xs.default=zp});var Gp=Me(Vp=>{"use strict";Object.defineProperty(Vp,"__esModule",{value:!0});var Dy=(lt(),at(ot)),QC=Dy.__importDefault(by()),eR=Dy.__importDefault(Iy()),kl=class i{constructor(e){this._type=e}create(e,t){switch(this._type){case i.Type.stateMachine:return new QC.default(e,t);case i.Type.batchedAccess:return new eR.default(e,t);default:throw new Error("invalid CPU type")}}};(function(i){let e;(function(t){t[t.stateMachine=0]="stateMachine",t[t.batchedAccess=1]="batchedAccess"})(e=i.Type||(i.Type={}))})(kl||(kl={}));Vp.default=kl});var qp=Me(Gu=>{"use strict";Object.defineProperty(Gu,"__esModule",{value:!0});Gu.default=void 0;var tR=(lt(),at(ot)),iR=tR.__importDefault(Gp()),Wp;(function(i){function e(n={}){return Object.assign({tvMode:0,enableAudio:!0,randomSeed:-1,emulatePaddles:!0,frameStart:-1,pcmAudio:!1,cpuType:iR.default.Type.stateMachine},n)}i.create=e;function t(n){switch(n.tvMode){case 0:return 262*228*60;case 1:case 2:return 312*228*50}}i.getClockHz=t})(Wp||(Wp={}));Gu.default=Wp});var Ly=Me(Wu=>{"use strict";Object.defineProperty(Wu,"__esModule",{value:!0});Wu.default=void 0;var Xp=class{constructor(e,t){this._content=e,this._sampleRate=t}getLength(){return this._content.length}getContent(){return this._content}getSampleRate(){return this._sampleRate}replaceUnderlyingBuffer(e){this._content=e}};Wu.default=Xp});var Yp=Me(ma=>{"use strict";Object.defineProperty(ma,"__esModule",{value:!0});ma.decode=ma.__init=void 0;var nR="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Xu=new Uint8Array(256),sR;(function(i){let e;for(e=0;e<256;e++)Xu[e]=255;for(e=0;e<64;e++)Xu[nR.charCodeAt(e)]=e;Xu[61]=0})(sR=ma.__init||(ma.__init={}));function qu(i,e){let t=Xu[i.charCodeAt(e)];if(t>63)throw new Error('invalid base64 character "'+i[e]+'" at index '+e);return t}function rR(i,e){return(qu(i,e)<<18)+(qu(i,e+1)<<12)+(qu(i,e+2)<<6)+qu(i,e+3)}function aR(i){let e=0,t=i.length-1;for(;t>=0&&i[t--]==="=";)e++;return e}function oR(i){if(i.length%4!==0)throw new Error("invalid base64 data --- char count mismatch");let e=i.length/4,t=e*3-aR(i),n=new Uint8Array(t),s=0;for(let r=0;r<e;r++){let a=rR(i,r*4);for(let o=0;o<3&&s<t;o++)n[s++]=a>>>8*(2-o)&255}return n}ma.decode=oR});var ky=Me(Yu=>{"use strict";Object.defineProperty(Yu,"__esModule",{value:!0});Yu.default=void 0;var By=(lt(),at(ot)),lR=By.__importDefault(qp()),cR=By.__importDefault(Ly()),xo=Yp(),jp=(0,xo.decode)("AQEPAQEBAQEBAQEBAwMDAQ=="),Fy=new Int8Array([1]),zl=new Int8Array([1,1]),$p=new Int8Array([16,15]),Uy=(0,xo.decode)("AQICAQEBBAM="),Ny=(0,xo.decode)("AQIBAQICBQQCAQMBAQEBBA=="),hR=(0,xo.decode)("AQQBAwIEAQIDAgEBAQEBAQIEAgEEAQECAgEDAgEDAQEBBAEBAQECAQECBgECAgECAQIBAQIBBgIBAgIBAQEBAgICAgcCAwICAQEBAwIBAQIBAQcBAQMBAQIDAwEBAQICAQECAgQDBQEDAQEFAgEBAQIBAgEDAQIFAQECAQEBBQEBAQEBAQEBBgEBAQIBAQEBBAIBAQMBAwYDAgMBAQIBAgQBAQEDAQEBAQMBAgEEAgIDBAEBBAECAQICAgEBBAMBBAQJBQQBBQMBAQMCAgIBBQECAQEBAgMBAgEBAwQCBQICAQIDAQEBAQECAQMDAwIBAgEBAQEBAwMBAgIDAQMBCA=="),uR=(0,xo.decode)("BQYEBQoFAwcECgYDBgQJBg=="),dR=(0,xo.decode)("AgMCAQQBBgoCBAIBAQQFCQMDBAEBAQgFBQUEAQEBCAQCCAMDAQEHBAIHBQEDAQcEAQQIAgEDBAcBAwcDAgEGBgICBAUDAgYGAQMDAgUDBwMEAwICAgUJAwEFAwECAgsFAQUDAQECDAUBAgUCAQEMBgECBQECAQoGAwICBAECBgo="),Oy=[Fy,Uy,Uy,dR,zl,zl,$p,Ny,hR,Ny,$p,Fy,zl,zl,$p,uR],Jp=class{constructor(e){this._config=e}setConfig(e){this._config=e}getKey(e,t){return Oy[e]===zl&&jp[e]*(t+1)===1?0:e<<5|t}getBuffer(e){let t=e>>>5&15,n=e&31,s=Oy[t],r=0;for(let d=0;d<s.length;d++)r+=s[d];r=r*jp[t]*(n+1);let a=new Float32Array(r),o=lR.default.getClockHz(this._config)/114,c=0,l=0,u=0,h=!0;for(let d=0;d<r;d++)c++,c===jp[t]*(n+1)&&(c=0,l++,l===s[u]&&(u++,l=0,s.length===u&&(u=0)),h=!(u&1)),a[d]=h?1:-1;return new cR.default(a,o)}};Yu.default=Jp});var Hy=Me($u=>{"use strict";Object.defineProperty($u,"__esModule",{value:!0});$u.default=void 0;var zy=(lt(),at(ot)),Zp=Ei(),fR=zy.__importDefault(ky()),ju=ha(),Kp=class{constructor(e,t){this._index=e,this._rpc=t,this.bufferChanged=new Zp.Event,this.volumeChanged=new Zp.Event,this.stop=new Zp.Event,this._toneGenerator=new fR.default,this._volume=0}init(){return this._rpc.registerSignalHandler(ju.SIGNAL_TYPE.waveformAudioBufferChange,this._onBufferChangeSignal.bind(this)).registerSignalHandler(ju.SIGNAL_TYPE.waveformAudioVolumeChange,this._onVolumeChangeSignal.bind(this)).registerSignalHandler(ju.SIGNAL_TYPE.audioStop,this._onStopSignal.bind(this)),this}start(e){return zy.__awaiter(this,void 0,void 0,function*(){let t=yield this._rpc.rpc(ju.RPC_TYPE.getWaveformAudioParameters(this._index));this._toneGenerator.setConfig(e),this.setVolume(t.volume)})}setVolume(e){return this._volume=e,this}getVolume(){return this._volume}getBuffer(e){return this._toneGenerator.getBuffer(e)}_onVolumeChangeSignal(e){e.index===this._index&&(this._volume=e.value,this.volumeChanged.dispatch(this._volume))}_onBufferChangeSignal(e){e.index===this._index&&this.bufferChanged.dispatch(e.key)}_onStopSignal(e){e===this._index&&this.stop.dispatch(void 0)}};$u.default=Kp});var Wy=Me(Zu=>{"use strict";Object.defineProperty(Zu,"__esModule",{value:!0});Zu.default=void 0;var Gy=(lt(),at(ot)),Vy=Ei(),pR=Gy.__importDefault(_p()),Ju=ha(),Qp=class i{constructor(e,t){this._index=e,this._rpc=t,this.newFrame=new Vy.Event,this.togglePause=new Vy.Event,this._sampleRate=0,this._frameSize=0,this._paused=!1,this._framePool=new pR.default(()=>null),this._frameMap=new WeakMap,this._enabled=!1,this._signalReturnFrame="",this._framePool.event.release.addHandler(i._onReleaseFragment,this),this._signalReturnFrame=Ju.SIGNAL_TYPE.pcmAudioReturnFrame(this._index)}init(){return this._rpc.registerSignalHandler(Ju.SIGNAL_TYPE.pcmAudioNewFrame(this._index),this._onNewFrame.bind(this)).registerSignalHandler(Ju.SIGNAL_TYPE.pcmAudioTogglePause(this._index),this._onTogglePause.bind(this)),this}start(){return Gy.__awaiter(this,void 0,void 0,function*(){if(this._enabled)return;let e=yield this._rpc.rpc(Ju.RPC_TYPE.getPCMAudioParameters(this._index));this._sampleRate=e.sampleRate,this._frameSize=e.frameSize,this._paused=e.paused,this._enabled=!0})}stop(){this._enabled=!1}isPaused(){return this._paused}getSampleRate(){return this._sampleRate}getFrameSize(){return this._frameSize}static _onReleaseFragment(e,t){t._frameMap.has(e)&&t._rpc.signal(t._signalReturnFrame,{id:t._frameMap.get(e),buffer:e.buffer},[e.buffer])}_onNewFrame(e){if(!this._enabled)return;let t=this._framePool.get(),n=new Float32Array(e.buffer);t.adopt(n),this._frameMap.set(n,e.id),this.newFrame.dispatch(t)}_onTogglePause(e){e.paused!==this._paused&&(this._paused=e.paused,this.togglePause.dispatch(this._paused))}};Zu.default=Qp});var Xy=Me(tm=>{"use strict";Object.defineProperty(tm,"__esModule",{value:!0});var qy=ha(),mR=Ei(),em=class{constructor(e){this._rpc=e,this.message=new mR.Event}init(){this._rpc.registerSignalHandler(qy.SIGNAL_TYPE.messageFromAsyncIO,e=>this.message.dispatch(e))}send(e){this._rpc.signal(qy.SIGNAL_TYPE.messageToAsyncIO,Array.from(e))}};tm.default=em});var jy=Me(Ku=>{"use strict";Object.defineProperty(Ku,"__esModule",{value:!0});Ku.default=void 0;var kn=(lt(),at(ot)),Yy=Ei(),_R=Fx(),Xs=kn.__importDefault(_u()),gR=kn.__importDefault(Ux()),xR=kn.__importDefault(kx()),yR=kn.__importDefault(Wx()),vR=kn.__importDefault(Hy()),bR=kn.__importDefault(Wy()),SR=pu(),Ys=ha(),wR=kn.__importDefault(Xy()),MR=25,im=class{constructor(e){this._stellaWorkerUri=e,this.stateChanged=new Yy.Event,this.frequencyUpdate=new Yy.Event,this._rateLimitEnforced=!0,this._mutex=new SR.Mutex,this._worker=null,this._rpc=null,this._state=Xs.default.State.stopped,this._lastError=null,this._emulationContext=null,this._frequency=0,this._waveformChannels=new Array(2),this._pcmChannel=null,this._controlProxy=null,this._controlProxyUpdateHandle=null,this._proxyState=0,this._savedConfig=null}init(){return kn.__awaiter(this,void 0,void 0,function*(){this._worker=new Worker(this._stellaWorkerUri),this._rpc=new _R.RpcProvider((s,r)=>this._worker.postMessage(s,r)),this._pcmChannel=new bR.default(0,this._rpc).init();for(let s=0;s<2;s++)this._waveformChannels[s]=new vR.default(s,this._rpc).init();let e=new xR.default(this._rpc),t=new yR.default(this._rpc),n=new wR.default(this._rpc);n.init(),e.init(),this._emulationContext=new gR.default(e,t,this._waveformChannels,this._pcmChannel,n),this._worker.onmessage=s=>this._rpc.dispatch(s.data),this._rpc.registerSignalHandler(Ys.SIGNAL_TYPE.emulationFrequencyUpdate,this._onFrequencyUpdate.bind(this)).registerSignalHandler(Ys.SIGNAL_TYPE.emulationError,this._onEmulationError.bind(this)),this._controlProxy=t})}start(e,t,n){return kn.__awaiter(this,void 0,void 0,function*(){return yield this.stop(),this._mutex.runExclusive(()=>kn.__awaiter(this,void 0,void 0,function*(){let s=yield this._rpc.rpc(Ys.RPC_TYPE.emulationStart,{buffer:e,config:t,cartridgeType:n});return s===Xs.default.State.paused?(this._savedConfig=t,this._emulationContext.setConfig(t),yield this._startProxies(t)):this._savedConfig=null,this._applyState(s)}))})}pause(){return this._mutex.runExclusive(()=>this._rpc.rpc(Ys.RPC_TYPE.emulationPause).then(e=>(this._pauseProxies(),this._applyState(e))))}stop(){return this._mutex.runExclusive(()=>this._rpc.rpc(Ys.RPC_TYPE.emulationStop).then(e=>(this._stopProxies(),this._applyState(e))))}reset(){return this._mutex.runExclusive(()=>kn.__awaiter(this,void 0,void 0,function*(){let e=yield this._rpc.rpc(Ys.RPC_TYPE.emulationReset);return this._state===Xs.default.State.error&&(e===Xs.default.State.running||e===Xs.default.State.paused)&&this._savedConfig&&(yield this._startProxies(this._savedConfig)),this._applyState(e)}))}resume(){return this._mutex.runExclusive(()=>this._rpc.rpc(Ys.RPC_TYPE.emulationResume).then(e=>(this._resumeProxies(),this._applyState(e))))}setRateLimit(e){return this._rateLimitEnforced=e,this._rpc.rpc(Ys.RPC_TYPE.emulationSetRateLimit,e)}getFrequency(){return this._frequency}getRateLimit(){return this._rateLimitEnforced}getState(){return this._state}getLastError(){return this._lastError}getEmulationContext(){switch(this._state){case Xs.default.State.running:case Xs.default.State.paused:return this._emulationContext;default:return null}}_fetchLastError(){return this._rpc.rpc(Ys.RPC_TYPE.emulationFetchLastError).then(e=>e?new Error(e):null)}_applyState(e){return e===Xs.default.State.error?this._fetchLastError().then(t=>(this._state=e,this._lastError=t,this._stopProxies(),this.stateChanged.dispatch(e),e)):(this._state=e,this.stateChanged.dispatch(e),e)}_onFrequencyUpdate(e){this._frequency=e,this.frequencyUpdate.dispatch(this._frequency)}_onEmulationError(e){this._lastError=new Error(e||""),this._stopProxies(),this._state=Xs.default.State.error,this.stateChanged.dispatch(this._state)}_startProxies(e){return kn.__awaiter(this,void 0,void 0,function*(){yield this._emulationContext.getVideoProxy().start();for(let t=0;t<this._waveformChannels.length;t++)yield this._waveformChannels[t].start(e);yield this._pcmChannel.start(),this._startControlUpdates(),this._proxyState=1})}_stopProxies(){this._proxyState!==0&&(this._emulationContext.getVideoProxy().stop(),this._pcmChannel.stop(),this._stopControlUpdates(),this._proxyState=0)}_pauseProxies(){this._proxyState===1&&(this._stopControlUpdates(),this._proxyState=2)}_resumeProxies(){this._proxyState===2&&(this._startControlUpdates(),this._proxyState=1)}_startControlUpdates(){this._controlProxyUpdateHandle===null&&(this._controlProxyUpdateHandle=setInterval(()=>this._controlProxy.sendUpdate(),MR))}_stopControlUpdates(){this._controlProxyUpdateHandle!==null&&(clearInterval(this._controlProxyUpdateHandle),this._controlProxyUpdateHandle=null)}};Ku.default=im});var Jy=Me(Hl=>{"use strict";Object.defineProperty(Hl,"__esModule",{value:!0});Hl.default=void 0;var ER=(lt(),at(ot)),$y=ER.__importDefault(_u()),yo=class i{constructor(){this._drivers=new Map,this._driversBound=!1}bind(e){return this._driversBound?this:(this._emulationService=e,this._shouldBindDrivers()&&this._bindDrivers(),this._emulationService.stateChanged.addHandler(i._onEmuStateChange,this),this)}unbind(){return this._emulationService?(this._unbindDrivers(),this._emulationService.stateChanged.removeHandler(i._onEmuStateChange,this),this._emulationService=null,this):this}addDriver(e,t){return this._drivers.set(e,new i.DriverContext(e,t)),this._driversBound&&t(this._emulationService.getEmulationContext(),e),this}removeDriver(e){return this._drivers.get(e)?(e.unbind(),this._drivers.delete(e),this):this}static _onEmuStateChange(e,t){t._shouldBindDrivers(e)?t._bindDrivers():t._unbindDrivers()}_shouldBindDrivers(e=this._emulationService?this._emulationService.getState():void 0){return this._emulationService&&(e===$y.default.State.running||e===$y.default.State.paused)}_bindDrivers(){this._driversBound||(this._drivers.forEach(e=>e.binder(this._emulationService.getEmulationContext(),e.driver)),this._driversBound=!0)}_unbindDrivers(){this._driversBound&&(this._drivers.forEach(e=>e.driver.unbind()),this._driversBound=!1)}};Hl.default=yo;(function(i){class e{constructor(n,s){this.driver=n,this.binder=s}}i.DriverContext=e})(yo||(yo={}));Hl.default=yo});var bo=Me(Ir=>{"use strict";Object.defineProperty(Ir,"__esModule",{value:!0});Ir.fsh=Ir.vsh=void 0;function vo(i){return`precision ${i.highpInVsh?"highp":"mediump"} float;`}function TR(i){return`precision ${i.highpInVsh?"highp":"mediump"} float;`}var AR;(function(i){let e;(function(t){t.source=n=>`
            ${TR(n)}

            attribute vec2 a_VertexPosition;
            attribute vec2 a_TextureCoordinate;

            varying vec2 v_TextureCoordinate;

            void main() {
                v_TextureCoordinate = a_TextureCoordinate;
                gl_Position = vec4(a_VertexPosition, 0, 1);
            }
        `})(e=i.plain||(i.plain={}))})(AR=Ir.vsh||(Ir.vsh={}));var CR;(function(i){let e;(function(o){o.source=c=>`
            ${vo(c)}

            varying vec2 v_TextureCoordinate;

            uniform sampler2D u_Sampler0;

            void main() {
                gl_FragColor = vec4(texture2D(u_Sampler0, v_TextureCoordinate).rgb, 1.0);
            }
        `})(e=i.blit||(i.blit={}));let t;(function(o){o.source=c=>`
            ${vo(c)}

            varying vec2 v_TextureCoordinate;

            uniform sampler2D u_Sampler0;
            uniform float u_Gamma;

            void main() {
                vec4 texel = texture2D(u_Sampler0, v_TextureCoordinate);

                gl_FragColor = vec4(pow(texel.rgb, vec3(u_Gamma)), 1.);
            }
        `})(t=i.blitWithGamma||(i.blitWithGamma={}));let n;(function(o){o.source=c=>`
            ${vo(c)}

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
            ${vo(c)}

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
        `})(s=i.ntscPass1||(i.ntscPass1={}));let r;(function(o){let c=[1202e-8,22146e-9,13155e-9,1202e-8,49979e-9,11394e-8,12215e-8,5612e-9,170516e-9,237199e-9,16964e-8,285688e-9,984574e-9,.002018683,.002002275,-909882e-9,-.007049081,-.01322286,-.012606931,.00246086,.035868225,.084016453,.1355635,.175261268,.190176552],l=[118847e-9,271306e-9,502642e-9,930833e-9,.001451013,.002064744,.002700432,.003241276,.003524948,-.003350284,-.002491729,-721149e-9,.002164659,.006313635,.011789103,.01854566,.026414396,.03510071,.044196567,.053207202,.061590275,.068803602,.074356193,.077856564,.079052396];function u(h,d){return h.floatTextures||h.halfFloatTextures?`${d}.rgb`:`unpack(${d})`}o.source=h=>`
            ${vo(h)}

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

            ${h.floatTextures||h.halfFloatTextures?"":`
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
                    ${u(h,"texture2D(u_Sampler0, vec2(x, v_TextureCoordinate.y))")};
            }

            void main() {
                float one_x = 1.0 / 960.0;
                vec3 signal = vec3(0.0);

                ${new Array(24).fill(0).map((d,f)=>`
                signal +=
                    (fetch_offset(${f-24}) + fetch_offset(${24-f})) *
                        vec3(${c[f]}, ${l[f]}, ${l[f]});
                `).join(`
`)}

                signal += ${u(h,"texture2D(u_Sampler0, v_TextureCoordinate)")} *
                    vec3(${c[24]}, ${l[24]}, ${l[24]});

                vec3 rgb = yiq2rgb(signal);
                gl_FragColor = vec4(rgb, 1.0);
            }
        `})(r=i.ntscPass2||(i.ntscPass2={}));let a;(function(o){o.source=c=>`
            ${vo(c)}

            uniform sampler2D u_Sampler0;
            uniform float u_Level;
            uniform float u_Height;

            varying vec2 v_TextureCoordinate;

            void main() {
                vec3 texel = texture2D(u_Sampler0, v_TextureCoordinate).rgb;

                gl_FragColor = vec4(
                    (step(1.0, mod(v_TextureCoordinate.y * u_Height, 2.0)) * (1.0 - u_Level) + u_Level) * texel, 1.0);
            }
        `})(a=i.scanlines||(i.scanlines={}))})(CR=Ir.fsh||(Ir.fsh={}))});var So=Me(sm=>{"use strict";Object.defineProperty(sm,"__esModule",{value:!0});function Zy(i,e,t){let n=i.createShader(e);if(i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw new Error(`failed to compile shader:

${i.getShaderInfoLog(n)}

${t}`);return n}var nm=class i{constructor(e,t,n,s){this._gl=e,this._program=t,this._vsh=n,this._fsh=s,this._attributeLocations=new Map,this._uniformLocations=new Map}static compile(e,t,n,s={a_VertexPosition:0}){let r=Zy(e,e.VERTEX_SHADER,t),a=Zy(e,e.FRAGMENT_SHADER,n),o=e.createProgram();for(let c of Object.keys(s))e.bindAttribLocation(o,s[c],c);if(e.attachShader(o,r),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(`failed to link program:

${e.getProgramInfoLog(o)}`);return new i(e,o,r,a)}delete(){let e=this._gl;e.deleteProgram(this._program),e.deleteShader(this._vsh),e.deleteShader(this._fsh)}use(){this._gl.useProgram(this._program)}getAttribLocation(e){if(!this._attributeLocations.has(e)){let t=this._gl.getAttribLocation(this._program,e);if(t<0)throw new Error(`invalid attribute ${e}`);this._attributeLocations.set(e,t)}return this._attributeLocations.get(e)}getUniformLocation(e){if(!this._uniformLocations.has(e)){let t=this._gl.getUniformLocation(this._program,e);if(t===null)throw new Error(`invalid uniform ${e}`);this._uniformLocations.set(e,t)}return this._uniformLocations.get(e)}bindVertexAttribArray(e,t,n,s,r,a,o){let c=this._gl;c.bindBuffer(c.ARRAY_BUFFER,t),c.vertexAttribPointer(this.getAttribLocation(e),n,s,r,a,o),c.enableVertexAttribArray(this.getAttribLocation(e))}uniform1i(e,t){this._gl.uniform1i(this.getUniformLocation(e),t)}uniform1f(e,t){this._gl.uniform1f(this.getUniformLocation(e),t)}};sm.default=nm});var Qy=Me(am=>{"use strict";Object.defineProperty(am,"__esModule",{value:!0});var RR=(lt(),at(ot)),PR=RR.__importDefault(So()),Ky=bo(),rm=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._texture0=null,this._texture1=null,this._framebuffer=null,this._program=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=PR.default.compile(e,Ky.vsh.plain.source(this._capabilities),Ky.fsh.phosphor.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler_NewImage",0),this._program.uniform1i("u_Sampler_PreviousImage",1),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture0&&e.deleteTexture(this._texture0),this._texture1&&e.deleteTexture(this._texture1),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this._texture0),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture1,0),t.viewport(0,0,this._width,this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4);let n=this._texture1;this._texture1=this._texture0,this._texture0=n}getWidth(){return this._width}getHeight(){return this._height}getTexture(){return this._texture0}resize(e,t){if(!this._initialized)return;this._width=e,this._height=t;let n=this._gl;this._texture0&&n.deleteTexture(this._texture0),this._texture1&&n.deleteTexture(this._texture1),this._texture0=n.createTexture(),this._texture1=n.createTexture(),n.bindFramebuffer(n.FRAMEBUFFER,this._framebuffer),n.viewport(0,0,e,t),n.clearColor(0,0,0,1),n.activeTexture(n.TEXTURE0);for(let s of[this._texture0,this._texture1])n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,s,0),n.clear(n.COLOR_BUFFER_BIT)}configure(e){this._initialized&&(this._program.use(),this._program.uniform1f("u_PhosphorLevel",e))}};am.default=rm});var tv=Me(lm=>{"use strict";Object.defineProperty(lm,"__esModule",{value:!0});var IR=(lt(),at(ot)),ev=IR.__importDefault(So()),Qu=bo(),om=class{constructor(e,t){this._gl=e,this._capabilities=t,this._height=0,this._programPass1=null,this._programPass2=null,this._targetPass1=null,this._targetPass2=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;e.getExtension("WEBGL_color_buffer_float"),e.getExtension("OES_texture_float"),this._programPass1=ev.default.compile(e,Qu.vsh.plain.source(this._capabilities),Qu.fsh.ntscPass1.source(this._capabilities)),this._programPass2=ev.default.compile(e,Qu.vsh.plain.source(this._capabilities),Qu.fsh.ntscPass2.source(this._capabilities)),this._programPass1.use(),this._programPass1.uniform1i("u_Sampler0",0),this._programPass2.use(),this._programPass2.uniform1i("u_Sampler0",0),this._framebuffer=e.createFramebuffer(),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._programPass1.delete(),this._programPass2.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteTexture(this._targetPass1),e.deleteTexture(this._targetPass2),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._initialized=!1}render(e){this._pass(e,this._targetPass1,this._programPass1,960),this._pass(this._targetPass1,this._targetPass2,this._programPass2,480)}getWidth(){return 480}getHeight(){return this._height}getTexture(){return this._targetPass2}resize(e,t){if(!this._initialized)return;if(e!==160)throw new Error("NTSC postprocessor supports only for width = 160");this._height=t;let n=this._gl;this._targetPass1&&n.deleteTexture(this._targetPass1),this._targetPass2&&n.deleteTexture(this._targetPass2),this._targetPass1=n.createTexture(),this._targetPass2=n.createTexture(),n.activeTexture(n.TEXTURE0);for(let s of[this._targetPass1,this._targetPass2])n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,s===this._targetPass2?480:960,t,0,n.RGBA,s===this._targetPass1?this._textureType():n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR)}configure(e){this._initialized&&(this._programPass1.use(),e==="composite"?(this._programPass1.uniform1f("u_Artifacting",1),this._programPass1.uniform1f("u_Fringing",1)):(this._programPass1.uniform1f("u_Artifacting",0),this._programPass1.uniform1f("u_Fringing",0)))}_pass(e,t,n,s){let r=this._gl;n.use(),n.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,r.FLOAT,!1,0,0),n.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,r.FLOAT,!1,0,0),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.bindFramebuffer(r.FRAMEBUFFER,this._framebuffer),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0),r.viewport(0,0,s,this._height),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_STRIP,0,4)}_textureType(){let e=this._gl;return this._capabilities.floatTextures?e.FLOAT:this._capabilities.halfFloatTextures?e.getExtension("OES_texture_half_float").HALF_FLOAT_OES:e.UNSIGNED_BYTE}};lm.default=om});var nv=Me(hm=>{"use strict";Object.defineProperty(hm,"__esModule",{value:!0});var DR=(lt(),at(ot)),LR=DR.__importDefault(So()),iv=bo(),cm=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._texture=null,this._program=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=LR.default.compile(e,iv.vsh.plain.source(this._capabilities),iv.fsh.scanlines.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler0",0),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture&&e.deleteTexture(this._texture),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture,0),t.viewport(0,0,this._width,2*this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4)}getWidth(){return this._width}getHeight(){return 2*this._height}getTexture(){return this._texture}resize(e,t){if(!this._initialized)return;this._width=e,this._height=t;let n=this._gl;this._texture&&n.deleteTexture(this._texture),this._texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this._texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,2*t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),this._program.use(),this._program.uniform1f("u_Height",2*this._height)}configure(e){this._initialized&&(this._program.use(),this._program.uniform1f("u_Level",1-e))}};hm.default=cm});var rv=Me(dm=>{"use strict";Object.defineProperty(dm,"__esModule",{value:!0});var FR=(lt(),at(ot)),UR=FR.__importDefault(So()),sv=bo(),um=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._widthFrom=0,this._heightFrom=0,this._widthTo=0,this._heightTo=0,this._texture=null,this._program=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=UR.default.compile(e,sv.vsh.plain.source(this._capabilities),sv.fsh.blit.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler0",0),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture&&e.deleteTexture(this._texture),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture,0),t.viewport(0,0,this._width,this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4)}getWidth(){return this._width}getHeight(){return this._height}getTexture(){return this._texture}resize(e,t){this._widthFrom=e,this._heightFrom=t,this._reconfigure()}configure(e,t){this._widthTo=e,this._heightTo=t,this._reconfigure()}_reconfigure(){if(this._widthFrom<=0||this._heightFrom<=0||this._widthTo<=0||this._heightTo<=0||!this._initialized)return;this._width=this._widthTo>this._widthFrom?Math.floor(this._widthTo/this._widthFrom)*this._widthFrom:this._widthFrom,this._height=this._heightTo>this._heightFrom?Math.floor(this._heightTo/this._heightFrom)*this._heightFrom:this._heightFrom;let e=this._gl;this._texture&&e.deleteTexture(this._texture),this._texture=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,this._width,this._height,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}};dm.default=um});var pm=Me(ed=>{"use strict";Object.defineProperty(ed,"__esModule",{value:!0});ed.default=void 0;var NR=Ei(),fm=class{constructor(e){this._capacity=e,this.evict=new NR.Event,this._size=0,this._index=0,this._buffer=new Array(this._capacity);for(let t=0;t<this._capacity;t++)this._buffer[t]=null}size(){return this._size}pop(){if(this._size===0)return;let e=this._buffer[this._index];return this._buffer[this._index]=null,this._index=(this._index+1)%this._capacity,this._size--,e}push(e){return this._size===this._capacity&&this.evict.dispatch(this.pop()),this._buffer[(this._index+this._size++)%this._capacity]=e,this}forEach(e){for(let t=0;t<this._size;t++)e(this._buffer[(this._index+t)%this._capacity]);return this}clear(){for(let e=0;e<this._capacity;e++)this._buffer[e]=null;return this._size=0,this._index=0,this}capacity(){return this._capacity}};ed.default=fm});var lv=Me(td=>{"use strict";Object.defineProperty(td,"__esModule",{value:!0});td.detect=void 0;function ov(i,e){let t=i.createTexture(),n=i.createFramebuffer();i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,t),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,64,64,0,i.RGBA,e,null),i.bindFramebuffer(i.FRAMEBUFFER,n),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,t,0);let s=i.checkFramebufferStatus(i.FRAMEBUFFER);return i.deleteFramebuffer(n),i.deleteTexture(t),s===i.FRAMEBUFFER_COMPLETE}function OR(i){return i.getExtension("WEBGL_color_buffer_float"),i.getExtension("OES_texture_float")?ov(i,i.FLOAT):!1}function BR(i){i.getExtension("EXT_color_buffer_half_float");let e=i.getExtension("OES_texture_half_float");return e?ov(i,e.HALF_FLOAT_OES):!1}function av(i,e,t){let n=i.getShaderPrecisionFormat(e,t);return!!n&&n.precision>0}function kR(i=null){if(!i){let e=document.createElement("canvas");e.width=64,e.height=64,i=e.getContext("webgl")||e.getContext("experimental-webgl")}return i?{floatTextures:OR(i),halfFloatTextures:BR(i),highpInFsh:av(i,i.FRAGMENT_SHADER,i.HIGH_FLOAT),highpInVsh:av(i,i.VERTEX_SHADER,i.HIGH_FLOAT)}:null}td.detect=kR});var hv=Me(_m=>{"use strict";Object.defineProperty(_m,"__esModule",{value:!0});var wo=(lt(),at(ot)),cv=bo(),zR=wo.__importDefault(So()),HR=wo.__importDefault(Qy()),VR=wo.__importDefault(tv()),GR=wo.__importDefault(nv()),WR=wo.__importDefault(rv()),qR=wo.__importDefault(pm()),XR=lv(),YR=5,mm=class i{constructor(e,t={}){this._canvas=e,this._onContextLost=s=>{s.preventDefault(),this._gl=null,this._mainProgram=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._sourceTexture=null,this._phosphorProcessor=null,this._ntscProcessor=null,this._integerScalingProcessor=null,this._scanlineProcessor=null,this._processors=[]},this._onContextRestored=()=>{this._getRenderingContext(),this.init()},this._config=null,this._gl=null,this._video=null,this._capabilities=null,this._mainProgram=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._sourceTexture=null,this._anmiationFrameHandle=0,this._phosphorProcessor=null,this._ntscProcessor=null,this._scanlineProcessor=null,this._integerScalingProcessor=null,this._processors=[],this._pendingFrames=new qR.default(3),this._consecutiveUnderflows=0,this._hasFrame=!1;let n={gamma:1,scalingMode:"qis",phosphorLevel:.5,scanlineLevel:.2,tvEmulation:"composite"};this._config=Object.assign(Object.assign({},n),t),this._getRenderingContext(),this._canvas.addEventListener("webglcontextlost",this._onContextLost),this._canvas.addEventListener("webglcontextrestored",this._onContextRestored),this._pendingFrames.evict.addHandler(s=>s.release())}init(){return this._gl?(this._phosphorProcessor=new HR.default(this._gl,this._capabilities),this._ntscProcessor=new VR.default(this._gl,this._capabilities),this._scanlineProcessor=new GR.default(this._gl,this._capabilities),this._integerScalingProcessor=new WR.default(this._gl,this._capabilities),this._updateCanvasSize(),this._mainProgram=zR.default.compile(this._gl,cv.vsh.plain.source(this._capabilities),cv.fsh.blitWithGamma.source(this._capabilities)),this._mainProgram.use(),this._mainProgram.uniform1i("u_Sampler0",0),this._createVertexCoordinateBuffer(),this._createTextureCoordinateBuffer(),this._configureSourceTexture(),this._applyConfiguration(),this):this}close(){let e=this._gl;if(this._cancelDraw(),this.unbind(),e)return this._mainProgram.delete(),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),e.deleteTexture(this._sourceTexture),this._ntscProcessor.destroy(),this._phosphorProcessor.destroy(),this._scanlineProcessor.destroy(),this._integerScalingProcessor.destroy(),this;this._canvas.removeEventListener("webglcontextlost",this._onContextLost),this._canvas.removeEventListener("webglcontextrestored",this._onContextRestored),this._pendingFrames.forEach(t=>t.release())}resize(e,t){return this._updateCanvasSize(e,t),this._updateVertexBuffer(),this._video&&(this._configureProcessors(),this._scheduleDraw()),this._hasFrame&&this._draw(),this}getCanvas(){return this._canvas}bind(e){return this._video?this:(this._video=e,this._video.newFrame.addHandler(i._frameHandler,this),this._configureProcessors(),this._scheduleDraw(),this)}unbind(){return this._video?(this._cancelDraw(),this._video.newFrame.removeHandler(i._frameHandler,this),this._video=null,this._pendingFrames.forEach(e=>e.release()),this._pendingFrames.clear(),this):this}getConfig(){return this._config}updateConfig(e){return this}static _frameHandler(e,t){t._pendingFrames.size()===t._pendingFrames.capacity()&&(t._pendingFrames.forEach(n=>n.release()),t._pendingFrames.clear()),t._pendingFrames.push(e),t._scheduleDraw()}_getRenderingContext(){let e={alpha:!1,depth:!1,antialias:!1};if(this._gl=this._canvas.getContext("webgl",e)||this._canvas.getContext("experimental-webgl",e),!this._gl)throw new Error("unable to acquire webgl context");this._capabilities=(0,XR.detect)(this._gl)}_scheduleDraw(){this._anmiationFrameHandle===0&&(this._anmiationFrameHandle=requestAnimationFrame(()=>this._onAnimationFrame()))}_cancelDraw(){this._anmiationFrameHandle!==0&&cancelAnimationFrame(this._anmiationFrameHandle),this._anmiationFrameHandle=0}_onAnimationFrame(){let e=this._gl;if(this._anmiationFrameHandle=0,this._pendingFrames.size()===0){this._consecutiveUnderflows++<=YR&&this._scheduleDraw();return}this._consecutiveUnderflows=0,this._scheduleDraw();let t=this._pendingFrames.pop();e&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._sourceTexture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t.get()),t.release(),this._hasFrame=!0,this._draw())}_draw(){if(!this._gl)return;let e=this._gl,t=this._sourceTexture;for(let n of this._processors)n.render(t),t=n.getTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,this._config.scalingMode==="none"?e.NEAREST:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,this._config.scalingMode==="none"?e.NEAREST:e.LINEAR),this._mainProgram.use(),this._mainProgram.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,e.FLOAT,!1,0,0),this._mainProgram.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,e.FLOAT,!1,0,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_STRIP,0,4)}_createVertexCoordinateBuffer(){if(!this._gl)return;let e=this._gl,t=e.drawingBufferWidth,n=e.drawingBufferHeight,s=t>0?2/t:1,r=n>0?2/n:1,a,o,c,l;4/3*n<=t?(o=2,a=4/3*n*s,l=1,c=Math.floor(-4/3*n)/2*s):(o=t/(4/3)*r,a=2,l=Math.floor(t/(4/3))/2*r,c=-1);let u=[c+a,l,c,l,c+a,l-o,c,l-o];this._vertexCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(u),e.STATIC_DRAW)}_updateVertexBuffer(){this._gl&&(this._gl.deleteBuffer(this._vertexCoordinateBuffer),this._createVertexCoordinateBuffer())}_createTextureCoordinateBuffer(){if(!this._gl)return;let e=this._gl,t=[1,1,0,1,1,0,0,0];this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t),e.STATIC_DRAW)}_updateCanvasSize(e,t){(typeof e>"u"||typeof t>"u")&&(e=this.getCanvas().clientWidth,t=this.getCanvas().clientHeight);let n=window.devicePixelRatio||1;this.getCanvas().width=e*n,this.getCanvas().height=t*n}_configureSourceTexture(){if(!this._gl)return;let e=this._gl;this._sourceTexture||(this._sourceTexture=e.createTexture()),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._sourceTexture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,1)}_configureProcessors(){if(!this._video||!this._gl)return;switch(this._phosphorProcessor.configure(this._config.phosphorLevel),this._scanlineProcessor.configure(this._config.scanlineLevel),this._integerScalingProcessor.configure(this._gl.drawingBufferWidth,this._gl.drawingBufferHeight),this._config.tvEmulation){case"composite":this._ntscProcessor.configure("composite");break;case"svideo":this._ntscProcessor.configure("svideo");break}let e=this._video.getWidth(),t=this._video.getHeight();for(let n of this._processors)n.resize(e,t),e=n.getWidth(),t=n.getHeight()}_applyConfiguration(){this._gl&&(this._mainProgram.use(),this._mainProgram.uniform1f("u_Gamma",this._config.gamma),this._processors=[],this._config.tvEmulation!=="none"&&(this._ntscProcessor.init(),this._processors.push(this._ntscProcessor)),this._config.phosphorLevel>0&&(this._phosphorProcessor.init(),this._processors.push(this._phosphorProcessor)),this._config.scanlineLevel>0&&(this._scanlineProcessor.init(),this._processors.push(this._scanlineProcessor)),this._config.scalingMode==="qis"&&(this._integerScalingProcessor.init(),this._processors.push(this._integerScalingProcessor)),this._configureProcessors())}};_m.default=mm});var uv=Me(id=>{"use strict";Object.defineProperty(id,"__esModule",{value:!0});id.default=void 0;var gm=class i{constructor(e){this._cache=e,this._context=null,this._source=null,this._gain=null,this._audio=null,this._volume=0,this._masterVolume=1}init(e,t){this._context=e,this._gain=this._context.createGain(),this._gain.connect(t)}bind(e){this._audio||(this._audio=e,this._volume=this._audio.getVolume(),this._updateGain(),this._audio.volumeChanged.addHandler(i._onVolumeChanged,this),this._audio.bufferChanged.addHandler(i._onBufferChanged,this),this._audio.stop.addHandler(i._onStop,this))}unbind(){this._audio&&(this._audio.volumeChanged.removeHandler(i._onVolumeChanged,this),this._audio.bufferChanged.removeHandler(i._onBufferChanged,this),this._audio.stop.removeHandler(i._onStop,this),this._source&&(this._source.stop(),this._source=null),this._audio=null)}setMasterVolume(e){this._masterVolume=e,this._updateGain()}static _onVolumeChanged(e,t){t._volume=e,t._updateGain()}static _onBufferChanged(e,t){if(!t._cache.has(e)){let r=t._audio.getBuffer(e),a=t._context.createBuffer(1,r.getLength(),r.getSampleRate());a.getChannelData(0).set(r.getContent()),t._cache.set(e,a)}let n=t._cache.get(e),s=t._context.createBufferSource();t._source&&t._source.stop(),s.loop=!0,s.buffer=n,s.connect(t._gain),s.start(),t._source=s}static _onStop(e,t){t._source&&(t._source.stop(),t._source=null)}_updateGain(){this._gain.gain.value=this._volume*this._masterVolume}};id.default=gm});var dv=Me(nd=>{"use strict";Object.defineProperty(nd,"__esModule",{value:!0});nd.default=void 0;var xm=class{constructor(){this._buffer=new Float32Array(2),this._fractionalIndex=0,this._needsData=!1,this._ratio=0,this.reset(1,1)}reset(e,t){this._ratio=e/t,this._needsData=!1,this._fractionalIndex=0;for(let n=0;n<2;n++)this._buffer[n]=0}get(){let e=(1-this._fractionalIndex)*this._buffer[0]+this._fractionalIndex*this._buffer[1];return this._fractionalIndex+=this._ratio,this._fractionalIndex>1&&(this._fractionalIndex-=1,this._needsData=!0),e}push(e){this._buffer[0]=this._buffer[1],this._buffer[1]=e,this._needsData=!1}needsData(){return this._needsData}};nd.default=xm});var pv=Me(sd=>{"use strict";Object.defineProperty(sd,"__esModule",{value:!0});sd.default=void 0;var fv=(lt(),at(ot)),jR=fv.__importDefault(pm()),$R=fv.__importDefault(dv()),ym=class i{constructor(e=1024){this._hostFragmentSize=e,this._outputSampleRate=0,this._bufferSize=0,this._volume=1,this._gain=null,this._processor=null,this._bufferUnderrun=!1,this._fragmentRing=null,this._fragmentSize=0,this._inputSampleRate=0,this._fragmentIndex=0,this._currentFragment=null,this._lastFragment=null,this._resampler=new $R.default}init(e,t){this._outputSampleRate=e.sampleRate,this._gain=e.createGain(),this._gain.gain.value=this._volume,this._gain.connect(t),this._processor=e.createScriptProcessor(this._hostFragmentSize,1,1),this._bufferSize=this._processor.bufferSize,this._processor.connect(this._gain),this._processor.onaudioprocess=s=>this._processAudio(s),e.createBuffer(1,1,e.sampleRate).getChannelData(0).set([0])}bind(e){this.unbind(),this._audio=e,this._fragmentSize=e.getFrameSize(),this._inputSampleRate=e.getSampleRate(),this._fragmentIndex=0,this._lastFragment=null,this._bufferUnderrun=!0,this._fragmentRing=new jR.default(Math.ceil(4*this._bufferSize/this._outputSampleRate/this._fragmentSize*this._inputSampleRate)),this._fragmentRing.evict.addHandler(t=>t.release()),this._audio.newFrame.addHandler(i._onNewFragment,this),this._resampler.reset(this._inputSampleRate,this._outputSampleRate)}unbind(){this._audio&&(this._audio.newFrame.removeHandler(i._onNewFragment,this),this._lastFragment&&(this._lastFragment.release(),this._lastFragment=null),this._currentFragment&&(this._currentFragment.release(),this._currentFragment=null),this._fragmentRing&&(this._fragmentRing.forEach(e=>e.release()),this._fragmentRing.clear(),this._fragmentRing=null))}setMasterVolume(e){this._volume=e}static _onNewFragment(e,t){t._fragmentRing.push(e),t._currentFragment||(t._currentFragment=t._fragmentRing.pop(),t._fragmentIndex=0)}_processAudio(e){if(!this._audio)return;let t=e.outputBuffer.getChannelData(0),n=0,s=a=>{let o=this._lastFragment&&this._lastFragment.get();for(;n<a;)this._resampler.needsData()&&(this._resampler.push(this._audio&&this._audio.isPaused()||!o?0:o[this._fragmentIndex++]*this._volume),this._fragmentIndex>=this._fragmentSize&&(this._fragmentIndex=0)),t[n++]=this._resampler.get()};this._currentFragment&&this._bufferUnderrun&&(s(this._bufferSize>>>1),this._bufferUnderrun=!1);let r=this._currentFragment&&this._currentFragment.get();for(;n<this._bufferSize&&this._currentFragment;)this._resampler.needsData()&&(this._resampler.push(r[this._fragmentIndex++]*this._volume),this._fragmentIndex>=this._fragmentSize&&(this._fragmentIndex=0,this._lastFragment&&this._lastFragment.release(),this._lastFragment=this._currentFragment,this._currentFragment=this._fragmentRing.pop(),r=this._currentFragment&&this._currentFragment.get())),t[n++]=this._resampler.get();n<this._bufferSize&&(this._bufferUnderrun=!0),s(this._bufferSize)}};sd.default=ym});var xv=Me(od=>{"use strict";Object.defineProperty(od,"__esModule",{value:!0});od.default=void 0;var Mo=(lt(),at(ot)),gv=pu(),JR=Mo.__importDefault(uv()),ZR=Mo.__importDefault(pv()),Vl=["touchstart","click","keydown"],mv=window.AudioContext||window.webkitAudioContext;function rd(i,e=500){return new Promise(t=>{i.then(()=>t()),setTimeout(t,e)})}var ad=class{constructor(){if(this._interactionListener=()=>{let e=this.context;this.interactionRequired=!1,Vl.forEach(t=>document.removeEventListener(t,this._interactionListener)),this.mutex.runExclusive(()=>Mo.__awaiter(this,void 0,void 0,function*(){return yield rd(e.resume()),new Promise(t=>setTimeout(()=>Mo.__awaiter(this,void 0,void 0,function*(){yield rd(e.suspend()),t()}),100))}))},this.mutex=new gv.Mutex,this.context=null,this.interactionRequired=!0,!!mv){this.context=new mv;try{this.context.destination.channelCount=1}catch{console.warn("audio driver: failed to set channel count")}Vl.forEach(e=>document.addEventListener(e,this._interactionListener))}}stopListening(){Vl.forEach(e=>document.removeEventListener(e,this._interactionListener))}},_v=new ad,vm=class{constructor(e=0,t=0,n){this._touchListener=()=>{Vl.forEach(s=>document.removeEventListener(s,this._touchListener,!0)),this._context&&(this._context.resume(),setTimeout(()=>{this._mutex.runExclusive(()=>this._suspended?this._context.suspend():this._context.resume())},10))},this._context=null,this._merger=null,this._waveformChannels=null,this._pcmChannels=null,this._channels=null,this._cache=new Map,this._mutex=new gv.Mutex,this._suspended=!0,this._isBound=!1,this._waveformChannels=new Array(e),this._pcmChannels=new Array(t);for(let s=0;s<e;s++)this._waveformChannels[s]=new JR.default(this._cache);for(let s=0;s<t;s++)this._pcmChannels[s]=new ZR.default(n);this._channels=[...this._waveformChannels,...this._pcmChannels]}init(){let e=_v;_v=new ad,this._context=e.context,e.stopListening(),this._mutex=e.mutex,e.interactionRequired&&Vl.forEach(t=>document.addEventListener(t,this._touchListener,!0)),this._merger=this._context.createChannelMerger(this._channels.length),this._merger.connect(this._context.destination),this._channels.forEach(t=>t.init(this._context,this._merger))}bind(e=[],t=[]){if(!this._isBound){if(e.length!==this._waveformChannels.length)throw new Error(`invalid number of waveform sources: expected ${this._waveformChannels.length}, got ${e.length}`);if(t.length!==this._pcmChannels.length)throw new Error(`invalid number of waveform sources: expected ${this._pcmChannels.length}, got ${t.length}`);this._waveformChannels.forEach((n,s)=>n.bind(e[s])),this._pcmChannels.forEach((n,s)=>n.bind(t[s])),this._isBound=!0,this.resume()}}unbind(){this._isBound&&(this._channels.forEach(e=>e.unbind()),this._isBound=!1,this.pause())}setMasterVolume(e,t){this._channels[e].setMasterVolume(t)}pause(){return this._mutex.runExclusive(()=>Mo.__awaiter(this,void 0,void 0,function*(){this._suspended||(this._suspended=!0,yield rd(this._context.suspend()))}))}resume(){return this._mutex.runExclusive(()=>Mo.__awaiter(this,void 0,void 0,function*(){this._suspended&&(this._suspended=!1,yield rd(this._context.resume()))}))}close(){this._mutex.runExclusive(()=>this._context.close())}};od.default=vm});var vv=Me(ld=>{"use strict";Object.defineProperty(ld,"__esModule",{value:!0});ld.default=void 0;var bm=(lt(),at(ot)),yv=bm.__importDefault(xv()),Sm=class{constructor(e){this._fragmentSize=e,this._pcmAudio=!1,this._volume=1}init(){}bind(e,t){if(!this._channels){this._channels=[...t],(!this._driver||this._pcmAudio!==e)&&(this._driver&&this._driver.close(),this._driver=e?new yv.default(0,this._channels.length,this._fragmentSize):new yv.default(this._channels.length,0,this._fragmentSize),this._driver.init()),e?this._driver.bind([],this._channels):this._driver.bind(this._channels,[]);for(let n=0;n<this._channels.length;n++)this._driver.setMasterVolume(n,this._volume);this._pcmAudio=e}}unbind(){this._channels&&(this._driver.unbind(),this._channels=null)}setMasterVolume(e){if(this._volume=e,this._channels)for(let t=0;t<this._channels.length;t++)this._driver.setMasterVolume(t,this._volume)}getMasterVolume(){return this._volume}pause(){return bm.__awaiter(this,void 0,void 0,function*(){this._driver&&(yield this._driver.pause())})}resume(){return bm.__awaiter(this,void 0,void 0,function*(){this._driver&&(yield this._driver.resume())})}};ld.default=Sm});var bv=Me(Gl=>{"use strict";Object.defineProperty(Gl,"__esModule",{value:!0});Gl.default=void 0;var wm=Ei();function zn(i){return{type:0,swtch:i}}function Mm(i){return{type:1,trigger:i}}var Eo=class i{constructor(e,t=i.defaultMappings){this._target=e,this.toggleFullscreen=new wm.Event,this.hardReset=new wm.Event,this.togglePause=new wm.Event,this._keydownListener=null,this._keyupListener=null,this._joystick0=null,this._joystick1=null,this._controlPanel=null,this._dispatchTable={},this._compiledMappings=new Map,this._compileMappings(t)}bind(e,t,n){this._joystick0||(this._joystick0=e,this._joystick1=t,this._controlPanel=n,this._updateActionTable(),this._keydownListener=s=>{if(!this._compiledMappings.has(s.keyCode))return;let r=(s.shiftKey?4:0)|(s.ctrlKey?1:0)|(s.altKey?2:0);if(!this._compiledMappings.get(s.keyCode).has(r))return;let a=this._compiledMappings.get(s.keyCode).get(r);if(typeof a<"u"){s.preventDefault();let o=this._dispatchTable[a];switch(o.type){case 0:o.swtch.toggle(!0);break;case 1:o.trigger.dispatch(void 0);break;default:}}},this._keyupListener=s=>{if(this._compiledMappings.has(s.keyCode))for(let r of this._compiledMappings.get(s.keyCode).values()){s.preventDefault();let a=this._dispatchTable[r];switch(a.type){case 0:a.swtch.toggle(!1);break;default:}}},this._target.addEventListener("keydown",this._keydownListener),this._target.addEventListener("keyup",this._keyupListener))}unbind(){this._joystick0&&(this._target.removeEventListener("keydown",this._keydownListener),this._target.removeEventListener("keyup",this._keyupListener),this._joystick0=this._joystick1=this._controlPanel=null,this._keydownListener=this._keyupListener=null)}_updateActionTable(){this._dispatchTable[12]=Mm(this.toggleFullscreen),this._dispatchTable[13]=Mm(this.hardReset),this._dispatchTable[14]=Mm(this.togglePause),this._dispatchTable[0]=zn(this._controlPanel.getSelectSwitch()),this._dispatchTable[1]=zn(this._controlPanel.getResetButton()),this._dispatchTable[2]=zn(this._joystick0.getLeft()),this._dispatchTable[3]=zn(this._joystick0.getRight()),this._dispatchTable[4]=zn(this._joystick0.getUp()),this._dispatchTable[5]=zn(this._joystick0.getDown()),this._dispatchTable[10]=zn(this._joystick0.getFire()),this._dispatchTable[6]=zn(this._joystick1.getLeft()),this._dispatchTable[7]=zn(this._joystick1.getRight()),this._dispatchTable[8]=zn(this._joystick1.getUp()),this._dispatchTable[9]=zn(this._joystick1.getDown()),this._dispatchTable[11]=zn(this._joystick1.getFire())}_compileMappings(e){let t=(n,s,r)=>{if(r&-8)throw new Error(`invalid modifier set ${r}`);this._compiledMappings.has(s)||this._compiledMappings.set(s,new Map),this._compiledMappings.get(s).set(r,n)};e.forEach(n=>{let s=n.action;(Array.isArray(n.spec)?n.spec:[n.spec]).forEach(a=>t(s,typeof a=="object"?a.keycode:a,typeof a=="object"?a.modifiers:0))})}};Gl.default=Eo;(function(i){i.defaultMappings=[{action:0,spec:{keycode:32,modifiers:4}},{action:1,spec:{keycode:13,modifiers:4}},{action:2,spec:[65,37]},{action:3,spec:[68,39]},{action:4,spec:[87,38]},{action:5,spec:[83,40]},{action:10,spec:[32,86]},{action:6,spec:74},{action:7,spec:76},{action:8,spec:73},{action:9,spec:75},{action:11,spec:66},{action:12,spec:13},{action:13,spec:{keycode:82,modifiers:4}},{action:14,spec:80}]})(Eo||(Eo={}));Gl.default=Eo});var Sv=Me(Tm=>{"use strict";Object.defineProperty(Tm,"__esModule",{value:!0});var KR=Ei(),Em=class{constructor(e=500,t=200){this._maxTapLength=e,this._timeout=t,this.trigger=new KR.Event,this._dispatch=!1,this._touching=!1,this._lastTouchEligible=!1,this._lastTouchStart=0,this._lastTouchEnd=0}startTouch(){this._lastTouchStart=Date.now(),!this._touching&&(this._touching=!0,this._dispatch=this._lastTouchEligible&&this._lastTouchStart-this._lastTouchEnd<this._timeout)}endTouch(){this._lastTouchEnd=Date.now(),this._dispatch&&(this._dispatch=!1,this.trigger.dispatch(void 0)),this._touching&&(this._touching=!1,this._lastTouchEligible=this._lastTouchStart-this._lastTouchEnd<this._maxTapLength)}cancelTouch(){this.endTouch(),this._lastTouchEligible=!1}isDispatching(){return this._dispatch}};Tm.default=Em});var wv=Me(Rm=>{"use strict";Object.defineProperty(Rm,"__esModule",{value:!0});var QR=(lt(),at(ot)),eP=Ei(),tP=QR.__importDefault(Sv()),Am=class{constructor(e,t=15,n=!1){this._canvas=e,this._joystickSensitivity=t,this._leftHanded=n,this._onTouchStart=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=new Cm(s.changedTouches.item(r),this._canvas),o=a.touch.identifier;if((this._leftHanded?a.x>.5:a.x<=.5)?a.y<=.5?a.type="alt":a.type=this._isAlt?"pause":"fire":a.y<=.5?a.type=this._isAlt?"select":"joystick":a.type=this._isAlt?"reset":"joystick",!(this._pendingTouches.has(o)||this._pendingTouches.has(a.type)))switch(this._pendingTouches.set(o,a),this._pendingTouches.set(a.type,a),a.type){case"alt":this._isAlt=!0,this._fullscreenDoubleTapDetector.startTouch();break;case"fire":this._joystick.getFire().toggle(!0);break;case"pause":this.togglePause.dispatch(void 0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"select":this._select.toggle(!0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"reset":this._reset.toggle(!0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"joystick":break;default:throw new Error("invalid touch type")}}s.preventDefault()},this._onTouchEnd=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=this._pendingTouches.get(s.changedTouches.item(r).identifier);if(a){switch(a.type){case"alt":this._isAlt=!1,this._fullscreenDoubleTapDetector.endTouch();break;case"fire":this._joystick.getFire().toggle(!1);break;case"select":this._select.toggle(!1);break;case"reset":this._reset.toggle(!1);break;case"joystick":this._joystick.getDown().toggle(!1),this._joystick.getUp().toggle(!1),this._joystick.getLeft().toggle(!1),this._joystick.getRight().toggle(!1);break;case"pause":break;default:throw new Error("invalid touch type")}this._pendingTouches.delete(a.type),this._pendingTouches.delete(a.touch.identifier)}}s.preventDefault()},this._onTouchMove=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=s.changedTouches.item(r),o=this._pendingTouches.get(a.identifier);if(!o||o.type!=="joystick")continue;let c=a.clientX-o.x0,l=a.clientY-o.y0,u=Math.sqrt(c*c+l*l),h=Math.abs(l/u),d=Math.abs(c/u),f=u>this._joystickSensitivity;this._joystick.getLeft().toggle(f&&c<0&&d>.5),this._joystick.getRight().toggle(f&&c>0&&d>.5),this._joystick.getUp().toggle(f&&l<0&&h>.5),this._joystick.getDown().toggle(f&&l>0&&h>.5),u>3*this._joystickSensitivity&&(o.x0+=c/u*(u-3*this._joystickSensitivity),o.y0+=l/u*(u-3*this._joystickSensitivity))}s.preventDefault()},this.togglePause=new eP.Event,this._fullscreenDoubleTapDetector=new tP.default,this._bound=!1,this._joystick=null,this._select=null,this._reset=null,this._isAlt=!1,this._pendingTouches=new Map,this.toggleFullscreen=this._fullscreenDoubleTapDetector.trigger}static isSupported(){return"ontouchstart"in window}bind(e,t){this._bound||(this._bound=!0,this._joystick=e,this._select=t.getSelectSwitch(),this._reset=t.getResetButton(),this._bindListeners())}unbind(){this._bound&&(this._unbindListeners(),this._bound=!1,this._joystick=this._reset=this._select=null)}_bindListeners(){this._canvas.addEventListener("touchstart",this._onTouchStart),this._canvas.addEventListener("touchend",this._onTouchEnd),this._canvas.addEventListener("touchmove",this._onTouchMove)}_unbindListeners(){this._canvas.removeEventListener("touchstart",this._onTouchStart),this._canvas.removeEventListener("touchend",this._onTouchEnd),this._canvas.removeEventListener("touchmove",this._onTouchMove)}},Cm=class{constructor(e,t){this.touch=e,this.type="unknown";let n=t.getBoundingClientRect();this.x=(e.clientX-n.left)/n.width,this.y=(e.clientY-n.top)/n.height,this.x0=e.clientX,this.y0=e.clientY}};Rm.default=Am});var Mv=Me(Im=>{"use strict";Object.defineProperty(Im,"__esModule",{value:!0});var Pm=class{constructor(){this._x=-1,this._listener=this._onDocumentMouseMove.bind(this)}bind(e){this._paddle||(this._paddle=e,this._x=-1,document.addEventListener("mousemove",this._listener))}unbind(){this._paddle&&(document.removeEventListener("mousemove",this._listener),this._paddle=null)}_onDocumentMouseMove(e){if(this._x>=0){let t=e.screenX-this._x,n=this._paddle.getValue();n+=-t/window.innerWidth/.9,n<0&&(n=0),n>1&&(n=1),this._paddle.setValue(n)}this._x=e.screenX}};Im.default=Pm});var Ev=Me(Lm=>{"use strict";Object.defineProperty(Lm,"__esModule",{value:!0});var Dm=class{constructor(){this._state=!1,this._dirty=!1}toggle(e){e!==this._state&&(this._state=e,this._dirty=!0)}setState(e){this._state=e,this._dirty=!1}sync(e){this._dirty&&(e.toggle(this._state),this._dirty=!1)}};Lm.default=Dm});var Tv=Me(To=>{"use strict";Object.defineProperty(To,"__esModule",{value:!0});To.axis=To.button=void 0;function iP(i,e){return{type:"button",index:i,target:e}}To.button=iP;function nP(i,e,t){return{type:"axis",index:i,sign:e,target:t}}To.axis=nP});var Av=Me(Ao=>{"use strict";Object.defineProperty(Ao,"__esModule",{value:!0});Ao.defaultMapping=void 0;var Yi=Tv();Ao.defaultMapping=[(0,Yi.button)(12,"up"),(0,Yi.button)(13,"down"),(0,Yi.button)(14,"left"),(0,Yi.button)(15,"right"),(0,Yi.button)(8,"select"),(0,Yi.button)(9,"start"),...[0,1,2,3,10,11].map(i=>(0,Yi.button)(i,"fire")),...[4,5,6,7].map(i=>(0,Yi.button)(i,"pause")),(0,Yi.axis)(0,"negative","left"),(0,Yi.axis)(0,"positive","right"),(0,Yi.axis)(1,"negative","up"),(0,Yi.axis)(1,"positive","down"),(0,Yi.axis)(2,"negative","left"),(0,Yi.axis)(2,"positive","right"),(0,Yi.axis)(3,"negative","up"),(0,Yi.axis)(3,"positive","down")];Ao.default=Ao.defaultMapping});var Rv=Me(_a=>{"use strict";Object.defineProperty(_a,"__esModule",{value:!0});_a.auxTargets=_a.joystickTargets=void 0;var sP=(lt(),at(ot)),rP=Ei(),aP=sP.__importDefault(Ev()),Cv=Av(),oP=50;_a.joystickTargets=["left","right","up","down","fire","start","select","pause"];_a.auxTargets=["start","select","pause"];function lP(i){return typeof i=="object"?i.pressed:i>.5}var Fm=class i{constructor(){this._onGamepadConnect=()=>this.probeGamepads(),this._onGamepadDisconnect=()=>this.probeGamepads(),this.gamepadCountChanged=new rP.Event,this._shadows=null,this._mappings=new Map,this._mappingStates=new WeakMap,this._mappingTargets=new WeakMap,this._bound=!1,this._joysticks=[],this._auxSwitches={},this._gamepadCount=0,this._lastPoll=0,this.setMapping(Cv.defaultMapping)}static probeGamepadCount(){let e=0,t=navigator.getGamepads();for(let n=0;n<t.length;n++)t[n]&&e++;return e}init(){if(!navigator.getGamepads)throw new Error("gamepad API not available");this.probeGamepads(),window.addEventListener("gamepadconnected",this._onGamepadConnect),window.addEventListener("gamepaddisconnected",this._onGamepadDisconnect)}deinit(){this.unbind(),window.removeEventListener("gamepadconnected",this._onGamepadConnect),window.removeEventListener("gamepaddisconnected",this._onGamepadDisconnect)}bind(e=[],t={}){this._bound||(this._bound=!0,this._joysticks=e,this._auxSwitches=t,this._bound=!0,this._shadows=new WeakMap,this._controlledSwitches().forEach(n=>{let s=new aP.default;this._shadows.set(n,s),s.setState(n.read()),n.beforeRead.addHandler(i._onBeforeSwitchRead,this)}))}unbind(){this._bound&&(this._controlledSwitches().forEach(e=>e.beforeRead.removeHandler(i._onBeforeSwitchRead,this)),this._shadows=null,this._auxSwitches={},this._joysticks=[],this._bound=!1)}getGamepadCount(){return this._gamepadCount}setMapping(e,t){typeof t<"u"&&this._mappings.set(t,e);let n=new Map,s=[];for(let r of e)s.indexOf(r.target)&&(s.push(r.target),n.set(r.target,!1));this._mappingStates.set(e,n),this._mappingTargets.set(e,s)}clearMapping(e){this._mappings.delete(e)}poll(){this._readGamepads()}static _onBeforeSwitchRead(e,t){t.poll()}probeGamepads(){let e=i.probeGamepadCount();e!==this._gamepadCount&&(this._gamepadCount=e,this.gamepadCountChanged.dispatch(this._gamepadCount))}_getSwitchForTarget(e,t=null){if(this._auxSwitches[e])return this._auxSwitches[e];if(!t)return null;switch(e){case"up":return t.getUp();case"down":return t.getDown();case"left":return t.getLeft();case"right":return t.getRight();case"fire":return t.getFire();default:return null}}_controlledSwitches(){let e=[...Object.keys(this._auxSwitches).map(t=>this._auxSwitches[t])];for(let t of this._joysticks)e.push(t.getLeft(),t.getRight(),t.getUp(),t.getDown(),t.getFire());return e}_readGamepads(){let e=Date.now();if(this._gamepadCount===0||e-this._lastPoll<oP)return;this._lastPoll=e;let t=navigator.getGamepads(),n=0;for(let s=0;s<t.length;s++){let r=t[s];if(!r)continue;let a=this._mappings.get(r.id)||Cv.defaultMapping,o=this._mappingStates.get(a),c=this._mappingTargets.get(a);for(let l of c)o.set(l,!1);for(let l of a)switch(l.type){case"button":let u=r.buttons[l.index];typeof u<"u"&&lP(u)&&o.set(l.target,!0);break;case"axis":let h=r.axes[l.index];typeof h<"u"&&(l.sign==="positive"?h>.5:h<-.5)&&o.set(l.target,!0);break}for(let l of c){let u=this._getSwitchForTarget(l,this._joysticks[n]);if(!u)continue;let h=this._shadows.get(u);h.toggle(o.get(l)),h.sync(u)}n++}}};_a.default=Fm});var Dv={};xd(Dv,{default:()=>cP});var Pv,js,Iv,wn,cP,Lv=a_(()=>{Pv=[["requestFullscreen","exitFullscreen","fullscreenElement","fullscreenEnabled","fullscreenchange","fullscreenerror"],["webkitRequestFullscreen","webkitExitFullscreen","webkitFullscreenElement","webkitFullscreenEnabled","webkitfullscreenchange","webkitfullscreenerror"],["webkitRequestFullScreen","webkitCancelFullScreen","webkitCurrentFullScreenElement","webkitCancelFullScreen","webkitfullscreenchange","webkitfullscreenerror"],["mozRequestFullScreen","mozCancelFullScreen","mozFullScreenElement","mozFullScreenEnabled","mozfullscreenchange","mozfullscreenerror"],["msRequestFullscreen","msExitFullscreen","msFullscreenElement","msFullscreenEnabled","MSFullscreenChange","MSFullscreenError"]],js=(()=>{if(typeof document>"u")return!1;let i=Pv[0],e={};for(let t of Pv)if(t?.[1]in document){for(let[s,r]of t.entries())e[i[s]]=r;return e}return!1})(),Iv={change:js.fullscreenchange,error:js.fullscreenerror},wn={request(i=document.documentElement,e){return new Promise((t,n)=>{let s=()=>{wn.off("change",s),t()};wn.on("change",s);let r=i[js.requestFullscreen](e);r instanceof Promise&&r.then(s).catch(n)})},exit(){return new Promise((i,e)=>{if(!wn.isFullscreen){i();return}let t=()=>{wn.off("change",t),i()};wn.on("change",t);let n=document[js.exitFullscreen]();n instanceof Promise&&n.then(t).catch(e)})},toggle(i,e){return wn.isFullscreen?wn.exit():wn.request(i,e)},onchange(i){wn.on("change",i)},onerror(i){wn.on("error",i)},on(i,e){let t=Iv[i];t&&document.addEventListener(t,e,!1)},off(i,e){let t=Iv[i];t&&document.removeEventListener(t,e,!1)},raw:js};Object.defineProperties(wn,{isFullscreen:{get:()=>!!document[js.fullscreenElement]},element:{enumerable:!0,get:()=>document[js.fullscreenElement]??void 0},isEnabled:{enumerable:!0,get:()=>!!document[js.fullscreenEnabled]}});js||(wn={isEnabled:!1});cP=wn});var Fv=Me(Co=>{"use strict";Object.defineProperty(Co,"__esModule",{value:!0});Co.isIOS=Co.isSafari=void 0;Co.isSafari="safari"in window;Co.isIOS=!!navigator.platform.match(/iPhone|iPad|iPod/)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1});var Uv=Me(Nm=>{"use strict";Object.defineProperty(Nm,"__esModule",{value:!0});var hP=(lt(),at(ot)),Dr=hP.__importDefault((Lv(),at(Dv))),uP=Fv(),cd=uP.isIOS,Um=class{constructor(e,t=1e5,n="stellerator-fullscreen"){this._videoDriver=e,this._zIndex=t,this._fullscreenClass=n,this._resizeListener=()=>{this._resizeHandle||(this._resizeHandle=setTimeout(()=>{this._resizeHandle=null,this._adjustSizeForFullscreen()},100))},this._resizeHandle=null,this._changeListener=this._onChange.bind(this),this._engaged=!1}engage(){this._engaged||(this._engaged=!0,cd||!Dr.default?(this._adjustSizeForFullscreen(),window.addEventListener("resize",this._resizeListener),this._engaged=!0):(Dr.default.on("change",this._changeListener),Dr.default.request(this._videoDriver.getCanvas())))}disengage(){this._engaged&&(cd||!Dr.default?(this._resetSize(),window.removeEventListener("resize",this._resizeListener),this._engaged=!1):Dr.default.exit())}toggle(){this._engaged?this.disengage():this.engage()}isEngaged(){return this._engaged}_onChange(){Dr.default&&(Dr.default.isFullscreen?(window.addEventListener("resize",this._resizeListener),this._adjustSizeForFullscreen()):(this._resetSize(),window.removeEventListener("resize",this._resizeListener),Dr.default.off("change",this._changeListener),this._engaged=!1))}_resetSize(){let e=this._videoDriver.getCanvas();this._resizeHandle&&(clearTimeout(this._resizeHandle),this._resizeHandle=null),e.style.width="",e.style.height="",e.style.maxWidth="",e.style.maxHeight="",cd&&(e.style.position="",e.style.top="",e.style.left="",e.style.zIndex=""),document.body.classList.remove(this._fullscreenClass),setTimeout(()=>this._videoDriver.resize(),0)}_adjustSizeForFullscreen(){let e=this._videoDriver.getCanvas();this._videoDriver.resize(window.innerWidth,window.innerHeight),e.style.width=window.innerWidth+"px",e.style.height=window.innerHeight+"px",e.style.maxWidth=window.innerWidth+"px",e.style.maxHeight=window.innerHeight+"px",cd&&(e.style.position="fixed",e.style.top="0",e.style.left="0",e.style.zIndex=""+this._zIndex),document.body.classList.add(this._fullscreenClass)}};Nm.default=Um});var Nv=Me(hd=>{"use strict";Object.defineProperty(hd,"__esModule",{value:!0});hd.default=void 0;var Om;(function(i){let e;(function(s){s.vanilla_2k="vanilla_2k",s.vanilla_4k="vanilla_4k",s.bankswitch_2k_cv="bankswitch_2k_cv",s.bankswitch_8k_F8="bankswitch_8k_F8",s.bankswitch_8k_E0="bankswitch_8k_E0",s.bankswitch_8k_3F="bankswitch_8k_3F",s.bankswitch_8k_FE="bankswitch_8k_FE",s.bankswitch_8k_UA="bankswitch_8k_UA",s.bankswitch_8k_DPC="bankswitch_8k_DPC",s.bankswitch_8k_econobanking="bankswitch_8k_econobanking",s.bankswitch_8k_pp="bankswitch_8k_pp",s.bankswitch_12k_FA="bankswitch_12k_FA",s.bankswitch_16k_F6="bankswitch_16k_F6",s.bankswitch_16k_E7="bankswitch_16k_E7",s.bankswitch_FA2="bankswitch_FA2",s.bankswitch_32k_F4="bankswitch_32k_F4",s.bankswitch_64k_F0="bankswitch_64k_F0",s.bankswitch_64k_EF="bankswitch_64k_EF",s.bankswitch_3E="bankswitch_3E",s.bankswitch_supercharger="bankswitch_supercharger",s.bankswitch_dpc_plus="bankswitch_dpc_plus",s.bankswitch_cdf="bankswitch_cdf",s.unknown="unknown"})(e=i.CartridgeType||(i.CartridgeType={}));function t(){return[e.vanilla_2k,e.vanilla_4k,e.bankswitch_2k_cv,e.bankswitch_8k_F8,e.bankswitch_8k_E0,e.bankswitch_8k_3F,e.bankswitch_8k_FE,e.bankswitch_8k_UA,e.bankswitch_8k_econobanking,e.bankswitch_8k_pp,e.bankswitch_12k_FA,e.bankswitch_8k_DPC,e.bankswitch_16k_F6,e.bankswitch_16k_E7,e.bankswitch_FA2,e.bankswitch_32k_F4,e.bankswitch_3E,e.bankswitch_64k_F0,e.bankswitch_64k_EF,e.bankswitch_supercharger,e.bankswitch_dpc_plus,e.bankswitch_cdf,e.unknown]}i.getAllTypes=t;function n(s){switch(s){case e.vanilla_2k:return"plain 2k";case e.vanilla_4k:return"plain 4k";case e.bankswitch_2k_cv:return"2k CommaVideo scheme";case e.bankswitch_8k_F8:return"bankswitched 8k, F8 (Atari) scheme";case e.bankswitch_8k_E0:return"bankswitched 8k, E0 (Parker Bros.) scheme";case e.bankswitch_8k_3F:return"bankswitched 8k, 3F (Tigervision) scheme";case e.bankswitch_8k_FE:return"bankswitched 8k, FE (Activision) scheme";case e.bankswitch_8k_UA:return"bankswitched 8k, UA (Pleiades) scheme";case e.bankswitch_8k_pp:return"bankswitched 8k, Pink Panther scheme";case e.bankswitch_12k_FA:return"bankswitched 12k, FA (CBS) scheme";case e.bankswitch_8k_DPC:return"bankswitched 8k + DPC";case e.bankswitch_8k_econobanking:return"bankswitched 8k, econobanking scheme";case e.bankswitch_16k_F6:return"bankswitched 16k, F6 (Atari) scheme";case e.bankswitch_16k_E7:return"bankswitched 16k, E7 (M-Network) scheme";case e.bankswitch_FA2:return"bankswitched 28k/29k, FA2 (modified CBS) scheme";case e.bankswitch_32k_F4:return"bankswitched 32k, F4 (Atari) scheme";case e.bankswitch_3E:return"bankswitched 3E (Tigervision + RAM) scheme";case e.bankswitch_64k_F0:return"bankswitched 64k, F0 (Megaboy) scheme";case e.bankswitch_64k_EF:return"bankswitched 64k, EFSC (Homestar Runner) scheme";case e.bankswitch_supercharger:return"bankswitched supercharger";case e.bankswitch_dpc_plus:return"bankswitched DPC+";case e.bankswitch_cdf:return"bankswitched CDF";case e.unknown:return"unknown"}}i.describeCartridgeType=n})(Om||(Om={}));hd.default=Om});var Ov=Me(ud=>{"use strict";Object.defineProperty(ud,"__esModule",{value:!0});ud.default=void 0;var dP=Ei(),Bm=class i{constructor(){this.stateChange=new dP.Event,this._state=!1,this._boundSwitch=null}bind(e){this.unbind(),this._boundSwitch=e,this._boundSwitch.toggle(this._state),this._boundSwitch.stateChanged.addHandler(i._onBoundStateChange,this),this._setState(this._boundSwitch.read())}unbind(){this._boundSwitch&&(this._boundSwitch.stateChanged.removeHandler(i._onBoundStateChange,this),this._boundSwitch=null)}toggle(e){return this._boundSwitch?this._boundSwitch.toggle(e):this._setState(e),this}read(){return this._state}static _onBoundStateChange(e,t){t._setState(e)}_setState(e){e!==this._state&&(this._state=e,this.stateChange.dispatch(this._state))}};ud.default=Bm});var Bv=Me(dd=>{"use strict";Object.defineProperty(dd,"__esModule",{value:!0});dd.default=void 0;var fP=(lt(),at(ot)),Wl=fP.__importDefault(Ov()),km=class{constructor(){this._reset=new Wl.default,this._select=new Wl.default,this._difficultyPlayer1=new Wl.default,this._difficultyPlayer2=new Wl.default,this._color=new Wl.default,this._boundControlPanel=null}bind(e){this.unbind(),this._boundControlPanel=e,this._reset.bind(this._boundControlPanel.getResetButton()),this._select.bind(this._boundControlPanel.getSelectSwitch()),this._difficultyPlayer1.bind(this._boundControlPanel.getDifficultySwitchP0()),this._difficultyPlayer2.bind(this._boundControlPanel.getDifficultySwitchP1()),this._color.bind(this._boundControlPanel.getColorSwitch()),this._difficultyPlayer1.toggle(!0),this._difficultyPlayer2.toggle(!0)}unbind(){this._boundControlPanel&&(this._reset.unbind(),this._select.unbind(),this._difficultyPlayer1.unbind(),this._difficultyPlayer2.unbind(),this._color.unbind(),this._boundControlPanel=null)}reset(){return this._reset}select(){return this._select}difficultyPlayer1(){return this._difficultyPlayer1}difficultyPlayer2(){return this._difficultyPlayer2}color(){return this._color}};dd.default=km});var kv=Me(Hm=>{"use strict";Object.defineProperty(Hm,"__esModule",{value:!0});var pP=Ei(),zm=class i{constructor(){this.message=new pP.Event,this._io=null}bind(e){this._io||(e&&e.message.addHandler(i._onAsyncIOMessage,this),this._io=e)}unbind(){this._io&&(this._io.message.removeHandler(i._onAsyncIOMessage,this),this._io=null)}send(e){this._io&&this._io.send(e)}static _onAsyncIOMessage(e,t){t.message.dispatch(e)}};Hm.default=zm});var Hv=Me(Js=>{"use strict";Object.defineProperty(Js,"__esModule",{value:!0});Js.default=Js.Stellerator=void 0;var jt=(lt(),at(ot)),mP=pu(),_P=Ei(),ga=jt.__importDefault(_u()),gP=jt.__importDefault(jy()),xP=jt.__importDefault(Jy()),yP=jt.__importDefault(hv()),vP=jt.__importDefault(vv()),bP=jt.__importDefault(bv()),SP=jt.__importDefault(wv()),wP=jt.__importDefault(Mv()),MP=jt.__importDefault(Rv()),EP=jt.__importDefault(Uv()),Vm=jt.__importDefault(Nv()),TP=jt.__importDefault(qp()),AP=Yp(),CP=jt.__importDefault(Bv()),zv=jt.__importDefault(Gp()),RP=jt.__importDefault(kv());function PP(i=$s.CpuAccuracy.cycle){switch(i){case $s.CpuAccuracy.cycle:return zv.default.Type.stateMachine;case $s.CpuAccuracy.instruction:return zv.default.Type.batchedAccess;default:throw new Error(`invalid CPU Accuracy: ${i}`)}}var $s=class i{constructor(e=null,t,n={}){this._pauseHandler=()=>{switch(this._emulationService.getState()){case ga.default.State.paused:this.resume();break;case ga.default.State.running:this.pause();break}},this._canvasElt=null,this._config=null,this._emulationService=null,this._serviceInitialized=null,this._videoDriver=null,this._fullscreenVideo=null,this._audioDriver=null,this._keyboardIO=null,this._asyncIO=null,this._touchIO=null,this._paddle=null,this._gamepad=null,this._controlPanel=new CP.default,this._state=i.State.stopped,this._driverManager=new xP.default,this._mutex=new mP.Mutex,this._canvasElt=e,this._config=Object.assign({gamma:1,scalingMode:i.ScalingMode.qis,tvEmulation:i.TvEmulation.svideo,phosphorLevel:.5,scanlineLevel:.2,audio:!0,volume:.5,enableKeyboard:!0,enableTouch:!0,touchLeftHanded:!1,touchJoystickSensitivity:15,keyboardTarget:document,fullscreenViaKeyboard:!0,paddleViaMouse:!0,pauseViaKeyboard:!0,pauseViaTouch:!0,fullscreenViaTouch:!0,enableGamepad:!0,resetViaKeyboard:!0},n),this._emulationService=new gP.default(t),this.frequencyUpdate=this._emulationService.frequencyUpdate;let s=new _P.Event;this._emulationService.stateChanged.addHandler(r=>s.dispatch(this._mapState(r))),this.stateChange=s,this._createDrivers(),this._driverManager.addDriver(this._controlPanel,r=>this._controlPanel.bind(r.getControlPanel())),this._driverManager.bind(this._emulationService),this._serviceInitialized=this._emulationService.init().then(void 0,r=>{throw console.log(r),r})}setGamma(e){return this._config.gamma=e,this._createVideoDriver(),this}getGamma(){return this._config.gamma}setScalingMode(e){return this._config.scalingMode=e,this._createVideoDriver(),this}getScalingMode(){return this._config.scalingMode}setTvEmulation(e){return this._config.tvEmulation=e,this._createVideoDriver(),this}getTvEmulation(){return this._config.tvEmulation}setPhosphorLevel(e){return this._config.phosphorLevel=e,this._createVideoDriver(),this}getPhosphorLevel(){return this._config.phosphorLevel}setScanlineLevel(e){return this._config.scanlineLevel=e,this._createVideoDriver(),this}getScanlineLevel(){return this._config.scanlineLevel}toggleFullscreen(e){return this._fullscreenVideo?(typeof e>"u"?this._fullscreenVideo.toggle():e?this._fullscreenVideo.engage():this._fullscreenVideo.disengage(),this):this}isFullscreen(){return this._fullscreenVideo?this._fullscreenVideo.isEngaged():!1}setVolume(e){return this._audioDriver&&this._audioDriver.setMasterVolume(Math.max(Math.min(e,1),0)),this}audioEnabled(){return!!this._audioDriver}getVolume(){return this._audioDriver?this._audioDriver.getMasterVolume():0}resize(){return this._videoDriver&&this._videoDriver.resize(),this}getState(){return this._state}getControlPanel(){return this._controlPanel}setCanvas(e){return this._canvasElt=e,this._createVideoDriver(),this._createTouchDriver(),this}releaseCanvas(){return this._removeVideoDriver(),this._removeTouchDriver(),this._canvasElt=null,this}start(e,t,n={}){return this._mutex.runExclusive(()=>jt.__awaiter(this,void 0,void 0,function*(){typeof e=="string"&&(e=(0,AP.decode)(e));let s=TP.default.create({tvMode:this._convertTvMode(t),pcmAudio:!0});return typeof n.randomSeed<"u"&&n.randomSeed>0&&(s.randomSeed=n.randomSeed),typeof n.emulatePaddles<"u"&&(s.emulatePaddles=n.emulatePaddles),typeof n.frameStart<"u"&&(s.frameStart=n.frameStart),s.cpuType=PP(n.cpuAccuracy),yield this._serviceInitialized,this._state=this._mapState(yield this._emulationService.start(e,Object.assign(Object.assign({},s),{asyncIO:n.asyncIO}),n.cartridgeType))}))}run(e,t,n={}){return jt.__awaiter(this,void 0,void 0,function*(){if((yield this.start(e,t,n))===i.State.paused)return this.resume()})}pause(){return jt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>jt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.pause())}))})}resume(){return jt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>jt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.resume())}))})}stop(){return jt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>jt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.stop())}))})}reset(){return jt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>jt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.reset())}))})}lastError(){return this._emulationService.getLastError()}asyncIOSend(e){return this._asyncIO.send(e),this}_convertTvMode(e){switch(e){case i.TvMode.ntsc:return 0;case i.TvMode.pal:return 1;case i.TvMode.secam:return 2;default:throw new Error(`invalid TV mode '${e}'`)}}_createDrivers(){if(this._createVideoDriver(),this._config.audio)try{this._audioDriver=new vP.default,this._audioDriver.init(),this._audioDriver.setMasterVolume(this._config.volume),this._driverManager.addDriver(this._audioDriver,e=>this._audioDriver.bind(!0,[e.getPCMChannel()])),this._emulationService.stateChanged.addHandler(e=>{switch(e){case ga.default.State.running:this._audioDriver.resume();break;default:this._audioDriver.pause();break}})}catch(e){console.error(`failed to initialize audio: ${e&&e.message}`)}this._createTouchDriver(),this._config.enableKeyboard&&(this._keyboardIO=new bP.default(this._config.keyboardTarget),this._driverManager.addDriver(this._keyboardIO,e=>this._keyboardIO.bind(e.getJoystick(0),e.getJoystick(1),e.getControlPanel())),this._config.fullscreenViaKeyboard&&this._keyboardIO.toggleFullscreen.addHandler(()=>this._fullscreenVideo&&this._fullscreenVideo.toggle()),this._config.pauseViaKeyboard&&this._keyboardIO.togglePause.addHandler(this._pauseHandler),this._config.resetViaKeyboard&&this._keyboardIO.hardReset.addHandler(()=>this.reset())),this._config.enableGamepad&&(this._gamepad=new MP.default,this._gamepad.init(),this._driverManager.addDriver(this._gamepad,e=>this._gamepad.bind([e.getJoystick(0),e.getJoystick(1)],{start:e.getControlPanel().getResetButton(),select:e.getControlPanel().getSelectSwitch()}))),this._config.paddleViaMouse&&(this._paddle=new wP.default,this._driverManager.addDriver(this._paddle,e=>this._paddle.bind(e.getPaddle(0)))),this._asyncIO=new RP.default,this.asyncIOMessage=this._asyncIO.message,this._driverManager.addDriver(this._asyncIO,(e,t)=>t.bind(e.getAsyncIO()))}_removeVideoDriver(){this._videoDriver&&(this._videoDriver.unbind(),this._driverManager.removeDriver(this._videoDriver),this._fullscreenVideo.disengage(),this._fullscreenVideo=null,this._videoDriver=null)}_createVideoDriver(){this._videoDriver&&this._removeVideoDriver(),this._canvasElt&&(this._videoDriver=new yP.default(this._canvasElt,{gamma:this._config.gamma,scalingMode:this._config.scalingMode,tvEmulation:this._config.tvEmulation,phosphorLevel:this._config.phosphorLevel,scanlineLevel:this._config.scanlineLevel}).init(),this._driverManager.addDriver(this._videoDriver,e=>this._videoDriver.bind(e.getVideo())),this._fullscreenVideo=new EP.default(this._videoDriver))}_removeTouchDriver(){this._touchIO&&(this._touchIO.unbind(),this._driverManager.removeDriver(this._touchIO),this._touchIO=null)}_createTouchDriver(){this._touchIO&&this._removeTouchDriver(),this._config.enableTouch&&(this._touchIO=new SP.default(this._canvasElt,this._config.touchJoystickSensitivity,this._config.touchLeftHanded),this._driverManager.addDriver(this._touchIO,e=>this._touchIO.bind(e.getJoystick(0),e.getControlPanel())),this._config.pauseViaTouch&&this._touchIO.togglePause.addHandler(this._pauseHandler),this._config.fullscreenViaTouch&&this._touchIO.toggleFullscreen.addHandler(()=>this._fullscreenVideo&&this._fullscreenVideo.toggle()))}_mapState(e){switch(e){case ga.default.State.stopped:return i.State.stopped;case ga.default.State.running:return i.State.running;case ga.default.State.paused:return i.State.paused;case ga.default.State.error:return i.State.error;default:throw new Error("cannot happen")}}};Js.Stellerator=$s;Js.default=$s;(function(i){let e;(function(a){a.ntsc="ntsc",a.pal="pal",a.secam="secam"})(e=i.TvMode||(i.TvMode={}));let t;(function(a){a.composite="composite",a.svideo="svideo",a.none="none"})(t=i.TvEmulation||(i.TvEmulation={}));let n;(function(a){a.qis="qis",a.bilinear="bilinear",a.none="none"})(n=i.ScalingMode||(i.ScalingMode={})),i.CartridgeType=Vm.default.CartridgeType,i.describeCartridgeType=Vm.default.describeCartridgeType,i.allCartridgeTypes=Vm.default.getAllTypes;let s;(function(a){a.running="running",a.paused="paused",a.stopped="stopped",a.error="error"})(s=i.State||(i.State={}));let r;(function(a){a.cycle="cycle",a.instruction="instruction"})(r=i.CpuAccuracy||(i.CpuAccuracy={}))})($s=Js.Stellerator||(Js.Stellerator={}));Js.default=$s});var Zc="180";var F_=0,af=1,U_=2;var of=1,Kc=2,as=3,Ds=0,en=1,on=2,Us=0,Wr=1,lf=2,cf=3,hf=4,N_=5,or=100,O_=101,B_=102,k_=103,z_=104,H_=200,V_=201,G_=202,W_=203,wc=204,Mc=205,q_=206,X_=207,Y_=208,j_=209,$_=210,J_=211,Z_=212,K_=213,Q_=214,Qc=0,eh=1,th=2,qr=3,ih=4,nh=5,sh=6,rh=7,uf=0,e0=1,t0=2,Ns=0,i0=1,n0=2,s0=3,ah=4,r0=5,a0=6,o0=7;var df=300,$r=301,Jr=302,oh=303,lh=304,yl=306,Da=1e3,ar=1001,Ec=1002,An=1003,l0=1004;var vl=1005;var rn=1006,ch=1007;var pr=1008;var jn=1009,ff=1010,pf=1011,Ja=1012,hh=1013,mr=1014,os=1015,Za=1016,uh=1017,dh=1018,Ka=1020,mf=35902,_f=35899,gf=1021,xf=1022,Pn=1023,La=1026,Qa=1027,yf=1028,fh=1029,vf=1030,ph=1031;var mh=1033,bl=33776,Sl=33777,wl=33778,Ml=33779,_h=35840,gh=35841,xh=35842,yh=35843,vh=36196,bh=37492,Sh=37496,wh=37808,Mh=37809,Eh=37810,Th=37811,Ah=37812,Ch=37813,Rh=37814,Ph=37815,Ih=37816,Dh=37817,Lh=37818,Fh=37819,Uh=37820,Nh=37821,Oh=36492,Bh=36494,kh=36495,zh=36283,Hh=36284,Vh=36285,Gh=36286;var Wo=2300,Tc=2301,Sc=2302,Yd=2400,jd=2401,$d=2402;var c0=3200,h0=3201;var bf=0,u0=1,Os="",Di="srgb",Xr="srgb-linear",qo="linear",kt="srgb";var Gr=7680;var Jd=519,d0=512,f0=513,p0=514,Sf=515,m0=516,_0=517,g0=518,x0=519,Zd=35044;var wf="300 es",Yn=2e3,Xo=2001;var Ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yd=Math.PI/180,Yo=180/Math.PI;function eo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oi[i&255]+Oi[i>>8&255]+Oi[i>>16&255]+Oi[i>>24&255]+"-"+Oi[e&255]+Oi[e>>8&255]+"-"+Oi[e>>16&15|64]+Oi[e>>24&255]+"-"+Oi[t&63|128]+Oi[t>>8&255]+"-"+Oi[t>>16&255]+Oi[t>>24&255]+Oi[n&255]+Oi[n>>8&255]+Oi[n>>16&255]+Oi[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function gb(i,e){return(i%e+e)%e}function vd(i,e,t){return(1-t)*i+t*e}function Uo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=y;return}if(h!==y||c!==d||l!==f||u!==_){let m=1-o,p=c*d+l*f+u*_+h*y,T=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let P=Math.sqrt(M),R=Math.atan2(P,p*T);m=Math.sin(m*R)/P,o=Math.sin(o*R)/P}let v=o*T;if(c=c*m+d*v,l=l*m+f*v,u=u*m+_*v,h=h*m+y*v,m===1-o){let P=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=P,l*=P,u*=P,h*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+u*h+c*f-l*d,e[t+1]=c*_+u*d+l*h-o*f,e[t+2]=l*_+u*f+o*d-c*h,e[t+3]=u*_-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*_,this._y=l*f*h-d*u*_,this._z=l*u*_+d*f*h,this._w=l*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+l*f*_,this._y=l*f*h-d*u*_,this._z=l*u*_-d*f*h,this._w=l*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-l*f*_,this._y=l*f*h+d*u*_,this._z=l*u*_+d*f*h,this._w=l*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-l*f*_,this._y=l*f*h+d*u*_,this._z=l*u*_-d*f*h,this._w=l*u*h+d*f*_;break;case"YZX":this._x=d*u*h+l*f*_,this._y=l*f*h+d*u*_,this._z=l*u*_-d*f*h,this._w=l*u*h-d*f*_;break;case"XZY":this._x=d*u*h-l*f*_,this._y=l*f*h-d*u*_,this._z=l*u*_+d*f*h,this._w=l*u*h+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(l_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(l_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bd.copy(this).projectOnVector(e),this.sub(bd)}reflect(e){return this.sub(bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bd=new N,l_=new Cn,Tt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],y=s[0],m=s[3],p=s[6],T=s[1],M=s[4],v=s[7],P=s[2],R=s[5],F=s[8];return r[0]=a*y+o*T+c*P,r[3]=a*m+o*M+c*R,r[6]=a*p+o*v+c*F,r[1]=l*y+u*T+h*P,r[4]=l*m+u*M+h*R,r[7]=l*p+u*v+h*F,r[2]=d*y+f*T+_*P,r[5]=d*m+f*M+_*R,r[8]=d*p+f*v+_*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,_=t*h+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Sd.makeScale(e,t)),this}rotate(e){return this.premultiply(Sd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sd=new Tt;function Mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function y0(){let i=jo("canvas");return i.style.display="block",i}var c_={};function Fa(i){i in c_||(c_[i]=!0,console.warn(i))}function v0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var h_=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),u_=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xb(){let i={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=Ia(s.r),s.g=Ia(s.g),s.b=Ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xr]:{primaries:e,whitePoint:n,transfer:qo,toXYZ:h_,fromXYZ:u_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:h_,fromXYZ:u_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),i}var Ut=xb();function Is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ya,Ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ya===void 0&&(ya=jo("canvas")),ya.width=e.width,ya.height=e.height;let s=ya.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ya}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Is(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Is(t[n]/255)*255):t[n]=Is(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yb=0,Ua=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yb++}),this.uuid=eo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wd(s[a].image)):r.push(wd(s[a]))}else r=wd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vb=0,Md=new N,an=class i extends Ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ar,s=ar,r=rn,a=pr,o=Pn,c=jn,l=i.DEFAULT_ANISOTROPY,u=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=eo(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Da:e.x=e.x-Math.floor(e.x);break;case ar:e.x=e.x<0?0:1;break;case Ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Da:e.y=e.y-Math.floor(e.y);break;case ar:e.y=e.y<0?0:1;break;case Ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=df;an.DEFAULT_ANISOTROPY=1;var Bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],_=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(_+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(f+1)/2,P=(p+1)/2,R=(u+d)/4,F=(h+y)/4,L=(_+m)/4;return M>v&&M>P?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=F/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=F/r,s=L/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-_)*(m-_)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(h-y)/T,this.z=(d-u)/T,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends Ls{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new an(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ua(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rs=class extends Cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$o=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rc=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tc.copy(n.boundingBox)),tc.applyMatrix4(e.matrixWorld),this.union(tc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),ic.subVectors(this.max,No),va.subVectors(e.a,No),ba.subVectors(e.b,No),Sa.subVectors(e.c,No),Qs.subVectors(ba,va),er.subVectors(Sa,ba),kr.subVectors(va,Sa);let t=[0,-Qs.z,Qs.y,0,-er.z,er.y,0,-kr.z,kr.y,Qs.z,0,-Qs.x,er.z,0,-er.x,kr.z,0,-kr.x,-Qs.y,Qs.x,0,-er.y,er.x,0,-kr.y,kr.x,0];return!Ed(t,va,ba,Sa,ic)||(t=[1,0,0,0,1,0,0,0,1],!Ed(t,va,ba,Sa,ic))?!1:(nc.crossVectors(Qs,er),t=[nc.x,nc.y,nc.z],Ed(t,va,ba,Sa,ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ts=[new N,new N,new N,new N,new N,new N,new N,new N],Wn=new N,tc=new lr,va=new N,ba=new N,Sa=new N,Qs=new N,er=new N,kr=new N,No=new N,ic=new N,nc=new N,zr=new N;function Ed(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zr.fromArray(i,r);let o=s.x*Math.abs(zr.x)+s.y*Math.abs(zr.y)+s.z*Math.abs(zr.z),c=e.dot(zr),l=t.dot(zr),u=n.dot(zr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var bb=new lr,Oo=new N,Td=new N,Na=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);let t=Oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Oo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(Td)),this.expandByPoint(Oo.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},As=new N,Ad=new N,sc=new N,tr=new N,Cd=new N,rc=new N,Rd=new N,Jo=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,As)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=As.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(As.copy(this.origin).addScaledVector(this.direction,t),As.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ad.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),tr.copy(this.origin).sub(Ad);let r=e.distanceTo(t)*.5,a=-this.direction.dot(sc),o=tr.dot(this.direction),c=-tr.dot(sc),l=tr.lengthSq(),u=Math.abs(1-a*a),h,d,f,_;if(u>0)if(h=a*c-o,d=a*o-c,_=r*u,h>=0)if(d>=-_)if(d<=_){let y=1/u;h*=y,d*=y,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-_?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=_?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ad).addScaledVector(sc,d),f}intersectSphere(e,t){As.subVectors(e.center,this.origin);let n=As.dot(this.direction),s=As.dot(As)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,As)!==null}intersectTriangle(e,t,n,s,r){Cd.subVectors(t,e),rc.subVectors(n,e),Rd.crossVectors(Cd,rc);let a=this.direction.dot(Rd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;tr.subVectors(this.origin,e);let c=o*this.direction.dot(rc.crossVectors(tr,rc));if(c<0)return null;let l=o*this.direction.dot(Cd.cross(tr));if(l<0||c+l>a)return null;let u=-o*tr.dot(Rd);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class i{constructor(e,t,n,s,r,a,o,c,l,u,h,d,f,_,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,f,_,y,m)}set(e,t,n,s,r,a,o,c,l,u,h,d,f,_,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/wa.setFromMatrixColumn(e,0).length(),r=1/wa.setFromMatrixColumn(e,1).length(),a=1/wa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,_=o*u,y=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+_*l,t[5]=d-y*l,t[9]=-o*c,t[2]=y-d*l,t[6]=_+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,_=l*u,y=l*h;t[0]=d+y*o,t[4]=_*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-_,t[6]=y+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,_=l*u,y=l*h;t[0]=d-y*o,t[4]=-a*h,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,_=o*u,y=o*h;t[0]=c*u,t[4]=_*l-f,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=f*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,_=o*c,y=o*l;t[0]=c*u,t[4]=y-d*h,t[8]=_*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+_,t[10]=d-y*h}else if(e.order==="XZY"){let d=a*c,f=a*l,_=o*c,y=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=a*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=o*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sb,e,wb)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ir.crossVectors(n,fn),ir.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ir.crossVectors(n,fn)),ir.normalize(),ac.crossVectors(fn,ir),s[0]=ir.x,s[4]=ac.x,s[8]=fn.x,s[1]=ir.y,s[5]=ac.y,s[9]=fn.y,s[2]=ir.z,s[6]=ac.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],y=n[6],m=n[10],p=n[14],T=n[3],M=n[7],v=n[11],P=n[15],R=s[0],F=s[4],L=s[8],w=s[12],S=s[1],I=s[5],z=s[9],W=s[13],Q=s[2],J=s[6],$=s[10],ue=s[14],ee=s[3],Se=s[7],Fe=s[11],ze=s[15];return r[0]=a*R+o*S+c*Q+l*ee,r[4]=a*F+o*I+c*J+l*Se,r[8]=a*L+o*z+c*$+l*Fe,r[12]=a*w+o*W+c*ue+l*ze,r[1]=u*R+h*S+d*Q+f*ee,r[5]=u*F+h*I+d*J+f*Se,r[9]=u*L+h*z+d*$+f*Fe,r[13]=u*w+h*W+d*ue+f*ze,r[2]=_*R+y*S+m*Q+p*ee,r[6]=_*F+y*I+m*J+p*Se,r[10]=_*L+y*z+m*$+p*Fe,r[14]=_*w+y*W+m*ue+p*ze,r[3]=T*R+M*S+v*Q+P*ee,r[7]=T*F+M*I+v*J+P*Se,r[11]=T*L+M*z+v*$+P*Fe,r[15]=T*w+M*W+v*ue+P*ze,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],y=e[7],m=e[11],p=e[15];return _*(+r*c*h-s*l*h-r*o*d+n*l*d+s*o*f-n*c*f)+y*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*u-r*c*u)+m*(+t*l*h-t*o*f-r*a*h+n*a*f+r*o*u-n*l*u)+p*(-s*o*u-t*c*h+t*o*d+s*a*h-n*a*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],y=e[13],m=e[14],p=e[15],T=h*m*l-y*d*l+y*c*f-o*m*f-h*c*p+o*d*p,M=_*d*l-u*m*l-_*c*f+a*m*f+u*c*p-a*d*p,v=u*y*l-_*h*l+_*o*f-a*y*f-u*o*p+a*h*p,P=_*h*c-u*y*c-_*o*d+a*y*d+u*o*m-a*h*m,R=t*T+n*M+s*v+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return e[0]=T*F,e[1]=(y*d*r-h*m*r-y*s*f+n*m*f+h*s*p-n*d*p)*F,e[2]=(o*m*r-y*c*r+y*s*l-n*m*l-o*s*p+n*c*p)*F,e[3]=(h*c*r-o*d*r-h*s*l+n*d*l+o*s*f-n*c*f)*F,e[4]=M*F,e[5]=(u*m*r-_*d*r+_*s*f-t*m*f-u*s*p+t*d*p)*F,e[6]=(_*c*r-a*m*r-_*s*l+t*m*l+a*s*p-t*c*p)*F,e[7]=(a*d*r-u*c*r+u*s*l-t*d*l-a*s*f+t*c*f)*F,e[8]=v*F,e[9]=(_*h*r-u*y*r-_*n*f+t*y*f+u*n*p-t*h*p)*F,e[10]=(a*y*r-_*o*r+_*n*l-t*y*l-a*n*p+t*o*p)*F,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*f-t*o*f)*F,e[12]=P*F,e[13]=(u*y*s-_*h*s+_*n*d-t*y*d-u*n*m+t*h*m)*F,e[14]=(_*o*s-a*y*s-_*n*c+t*y*c+a*n*m-t*o*m)*F,e[15]=(a*h*s-u*o*s+u*n*c-t*h*c-a*n*d+t*o*d)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,_=r*h,y=a*u,m=a*h,p=o*h,T=c*l,M=c*u,v=c*h,P=n.x,R=n.y,F=n.z;return s[0]=(1-(y+p))*P,s[1]=(f+v)*P,s[2]=(_-M)*P,s[3]=0,s[4]=(f-v)*R,s[5]=(1-(d+p))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(_+M)*F,s[9]=(m-T)*F,s[10]=(1-(d+y))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=wa.set(s[0],s[1],s[2]).length(),a=wa.set(s[4],s[5],s[6]).length(),o=wa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);let l=1/r,u=1/a,h=1/o;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,t.setFromRotationMatrix(qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Yn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),_,y;if(c)_=r/(a-r),y=a*r/(a-r);else if(o===Yn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Xo)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Yn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),_,y;if(c)_=1/(a-r),y=a/(a-r);else if(o===Yn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Xo)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wa=new N,qn=new Zt,Sb=new N(0,0,0),wb=new N(1,1,1),ir=new N,ac=new N,fn=new N,d_=new Zt,f_=new Cn,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return d_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(d_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return f_.setFromEuler(this),this.setFromQuaternion(f_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mb=0,p_=new N,Ma=new Cn,Cs=new Zt,oc=new N,Bo=new N,Eb=new N,Tb=new Cn,m_=new N(1,0,0),__=new N(0,1,0),g_=new N(0,0,1),x_={type:"added"},Ab={type:"removed"},Ea={type:"childadded",child:null},Pd={type:"childremoved",child:null},ki=class i extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new _n,n=new Cn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Tt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(m_,e)}rotateY(e){return this.rotateOnAxis(__,e)}rotateZ(e){return this.rotateOnAxis(g_,e)}translateOnAxis(e,t){return p_.copy(e).applyQuaternion(this.quaternion),this.position.add(p_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(m_,e)}translateY(e){return this.translateOnAxis(__,e)}translateZ(e){return this.translateOnAxis(g_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oc.copy(e):oc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(Bo,oc,this.up):Cs.lookAt(oc,Bo,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),Ma.setFromRotationMatrix(Cs),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(x_),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ab),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(x_),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,Eb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,Tb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ki.DEFAULT_UP=new N(0,1,0);ki.DEFAULT_MATRIX_AUTO_UPDATE=!0;ki.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new N,Rs=new N,Id=new N,Ps=new N,Ta=new N,Aa=new N,y_=new N,Dd=new N,Ld=new N,Fd=new N,Ud=new Bt,Nd=new Bt,Od=new Bt,rr=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),Rs.subVectors(n,t),Id.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(Rs),c=Xn.dot(Id),l=Rs.dot(Rs),u=Rs.dot(Id),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,_=(a*u-o*c)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ps.x),c.addScaledVector(a,Ps.y),c.addScaledVector(o,Ps.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ud.setScalar(0),Nd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(e,t),Nd.fromBufferAttribute(e,n),Od.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ud,r.x),a.addScaledVector(Nd,r.y),a.addScaledVector(Od,r.z),a}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),Rs.subVectors(e,t),Xn.cross(Rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),Xn.cross(Rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ta.subVectors(s,n),Aa.subVectors(r,n),Dd.subVectors(e,n);let c=Ta.dot(Dd),l=Aa.dot(Dd);if(c<=0&&l<=0)return t.copy(n);Ld.subVectors(e,s);let u=Ta.dot(Ld),h=Aa.dot(Ld);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Ta,a);Fd.subVectors(e,r);let f=Ta.dot(Fd),_=Aa.dot(Fd);if(_>=0&&f<=_)return t.copy(r);let y=f*l-c*_;if(y<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(Aa,o);let m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return y_.subVectors(r,s),o=(h-u)/(h-u+(f-_)),t.copy(s).addScaledVector(y_,o);let p=1/(m+y+d);return a=y*p,o=d*p,t.copy(n).addScaledVector(Ta,a).addScaledVector(Aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},b0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},lc={h:0,s:0,l:0};function Bd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ut.workingColorSpace){if(e=gb(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bd(a,r,e+1/3),this.g=Bd(a,r,e),this.b=Bd(a,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Di){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Di){let n=b0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Di){return Ut.workingToColorSpace(Bi.copy(this),e),Math.round(Lt(Bi.r*255,0,255))*65536+Math.round(Lt(Bi.g*255,0,255))*256+Math.round(Lt(Bi.b*255,0,255))}getHexString(e=Di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Bi.copy(this),t);let n=Bi.r,s=Bi.g,r=Bi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Bi.copy(this),t),e.r=Bi.r,e.g=Bi.g,e.b=Bi.b,e}getStyle(e=Di){Ut.workingToColorSpace(Bi.copy(this),e);let t=Bi.r,n=Bi.g,s=Bi.b;return e!==Di?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(lc);let n=vd(nr.h,lc.h,t),s=vd(nr.s,lc.s,t),r=vd(nr.l,lc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bi=new Pt;Pt.NAMES=b0;var Cb=0,cr=class extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cb++}),this.uuid=eo(),this.name="",this.type="Material",this.blending=Wr,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Mc,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(n.blending=this.blending),this.side!==Ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wc&&(n.blendSrc=this.blendSrc),this.blendDst!==Mc&&(n.blendDst=this.blendDst),this.blendEquation!==or&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ki=class extends cr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var di=new N,cc=new De,Rb=0,mn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=os,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix3(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix4(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyNormalMatrix(e),this.setXYZ(t,di.x,di.y,di.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.transformDirection(e),this.setXYZ(t,di.x,di.y,di.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Uo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Uo(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Uo(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Uo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Uo(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zd&&(e.usage=this.usage),e}};var Zo=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ko=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pb=0,Tn=new Zt,kd=new ki,Ca=new N,pn=new lr,ko=new lr,Si=new N,Qi=class i extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?Ko:Zo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return kd.lookAt(e),kd.updateMatrix(),this.applyMatrix4(kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Si.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Si),Si.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Si)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Na);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ko.setFromBufferAttribute(o),this.morphTargetsRelative?(Si.addVectors(pn.min,ko.min),pn.expandByPoint(Si),Si.addVectors(pn.max,ko.max),pn.expandByPoint(Si)):(pn.expandByPoint(ko.min),pn.expandByPoint(ko.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Si.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Si));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Si.fromBufferAttribute(o,l),c&&(Ca.fromBufferAttribute(e,l),Si.add(Ca)),s=Math.max(s,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new N,c[L]=new N;let l=new N,u=new N,h=new N,d=new De,f=new De,_=new De,y=new N,m=new N;function p(L,w,S){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,w),_.fromBufferAttribute(r,S),u.sub(l),h.sub(l),f.sub(d),_.sub(d);let I=1/(f.x*_.y-_.x*f.y);isFinite(I)&&(y.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(I),o[L].add(y),o[w].add(y),o[S].add(y),c[L].add(m),c[w].add(m),c[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,w=T.length;L<w;++L){let S=T[L],I=S.start,z=S.count;for(let W=I,Q=I+z;W<Q;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let M=new N,v=new N,P=new N,R=new N;function F(L){P.fromBufferAttribute(s,L),R.copy(P);let w=o[L];M.copy(w),M.sub(P.multiplyScalar(P.dot(w))).normalize(),v.crossVectors(R,w);let I=v.dot(c[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,I)}for(let L=0,w=T.length;L<w;++L){let S=T[L],I=S.start,z=S.count;for(let W=I,Q=I+z;W<Q;W+=3)F(e.getX(W+0)),F(e.getX(W+1)),F(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,_=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*u;for(let p=0;p<u;p++)d[_++]=l[f++]}return new mn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},v_=new Zt,Hr=new Jo,hc=new Na,b_=new N,uc=new N,dc=new N,fc=new N,zd=new N,pc=new N,S_=new N,mc=new N,Li=class extends ki{constructor(e=new Qi,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){pc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(zd.fromBufferAttribute(h,e),a?pc.addScaledVector(zd,u):pc.addScaledVector(zd.sub(t),u))}t.add(pc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),Hr.copy(e.ray).recast(e.near),!(hc.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(hc,b_)===null||Hr.origin.distanceToSquared(b_)>(e.far-e.near)**2))&&(v_.copy(r).invert(),Hr.copy(e.ray).applyMatrix4(v_),!(n.boundingBox!==null&&Hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){let m=d[_],p=a[m.materialIndex],T=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,P=M;v<P;v+=3){let R=o.getX(v),F=o.getX(v+1),L=o.getX(v+2);s=_c(this,p,e,n,l,u,h,R,F,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let T=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=_c(this,a,e,n,l,u,h,T,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){let m=d[_],p=a[m.materialIndex],T=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,P=M;v<P;v+=3){let R=v,F=v+1,L=v+2;s=_c(this,p,e,n,l,u,h,R,F,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let T=m,M=m+1,v=m+2;s=_c(this,a,e,n,l,u,h,T,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ib(i,e,t,n,s,r,a,o){let c;if(e.side===en?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ds,o),c===null)return null;mc.copy(o),mc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(mc);return l<t.near||l>t.far?null:{distance:l,point:mc.clone(),object:i}}function _c(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,uc),i.getVertexPosition(c,dc),i.getVertexPosition(l,fc);let u=Ib(i,e,t,n,uc,dc,fc,S_);if(u){let h=new N;rr.getBarycoord(S_,uc,dc,fc,h),s&&(u.uv=rr.getInterpolatedAttribute(s,o,c,l,h,new De)),r&&(u.uv1=rr.getInterpolatedAttribute(r,o,c,l,h,new De)),a&&(u.normal=rr.getInterpolatedAttribute(a,o,c,l,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new N,materialIndex:0};rr.getNormal(uc,dc,fc,d.normal),u.face=d,u.barycoord=h}return u}var Rn=class i extends Qi{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(h,2));function _(y,m,p,T,M,v,P,R,F,L,w){let S=v/F,I=P/L,z=v/2,W=P/2,Q=R/2,J=F+1,$=L+1,ue=0,ee=0,Se=new N;for(let Fe=0;Fe<$;Fe++){let ze=Fe*I-W;for(let nt=0;nt<J;nt++){let yt=nt*S-z;Se[y]=yt*T,Se[m]=ze*M,Se[p]=Q,l.push(Se.x,Se.y,Se.z),Se[y]=0,Se[m]=0,Se[p]=R>0?1:-1,u.push(Se.x,Se.y,Se.z),h.push(nt/F),h.push(1-Fe/L),ue+=1}}for(let Fe=0;Fe<L;Fe++)for(let ze=0;ze<F;ze++){let nt=d+ze+J*Fe,yt=d+ze+J*(Fe+1),We=d+(ze+1)+J*(Fe+1),Ie=d+(ze+1)+J*Fe;c.push(nt,yt,Ie),c.push(yt,We,Ie),ee+=6}o.addGroup(f,ee,w),f+=ee,d+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function zi(i){let e={};for(let t=0;t<i.length;t++){let n=Zr(i[t]);for(let s in n)e[s]=n[s]}return e}function Db(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var S0={clone:Zr,merge:zi},Lb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends cr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lb,this.fragmentShader=Fb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=Db(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Qo=class extends ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sr=new N,w_=new De,M_=new De,wi=class extends Qo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(yd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,w_,M_),t.subVectors(M_,w_)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ra=-90,Pa=1,Pc=class extends ki{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wi(Ra,Pa,e,t);s.layers=this.layers,this.add(s);let r=new wi(Ra,Pa,e,t);r.layers=this.layers,this.add(r);let a=new wi(Ra,Pa,e,t);a.layers=this.layers,this.add(a);let o=new wi(Ra,Pa,e,t);o.layers=this.layers,this.add(o);let c=new wi(Ra,Pa,e,t);c.layers=this.layers,this.add(c);let l=new wi(Ra,Pa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},el=class extends an{constructor(e=[],t=$r,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ic=class extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new el(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Us});r.uniforms.tEquirect.value=t;let a=new Li(s,r),o=t.minFilter;return t.minFilter===pr&&(t.minFilter=rn),new Pc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ht=class extends ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ub={type:"move"},Ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;l.inputState.pinching&&d>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ub)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var tl=class extends ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Hd=new N,Nb=new N,Ob=new Tt,ns=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hd.subVectors(n,t).cross(Nb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ob.getNormalMatrix(e),s=this.coplanarPoint(Hd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vr=new Na,Bb=new De(.5,.5),gc=new N,ka=class{constructor(e=new ns,t=new ns,n=new ns,s=new ns,r=new ns,a=new ns){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],_=r[8],y=r[9],m=r[10],p=r[11],T=r[12],M=r[13],v=r[14],P=r[15];if(s[0].setComponents(l-a,f-u,p-_,P-T).normalize(),s[1].setComponents(l+a,f+u,p+_,P+T).normalize(),s[2].setComponents(l+o,f+h,p+y,P+M).normalize(),s[3].setComponents(l-o,f-h,p-y,P-M).normalize(),n)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(l-c,f-d,p-m,P-v).normalize();else if(s[4].setComponents(l-c,f-d,p-m,P-v).normalize(),t===Yn)s[5].setComponents(l+c,f+d,p+m,P+v).normalize();else if(t===Xo)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);let t=Bb.distanceTo(e.center);return Vr.radius=.7071067811865476+t,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(gc.x=s.normal.x>0?e.max.x:e.min.x,gc.y=s.normal.y>0?e.max.y:e.min.y,gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var il=class extends an{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},nl=class extends an{constructor(e,t,n=mr,s,r,a,o=An,c=An,l,u=La,h=1){if(u!==La&&u!==Qa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sl=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var za=class i extends Qi{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new N,u=new De;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ha=class i extends Qi{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],_=0,y=[],m=n/2,p=0;T(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function T(){let v=new N,P=new N,R=0,F=(t-e)/n;for(let L=0;L<=r;L++){let w=[],S=L/r,I=S*(t-e)+e;for(let z=0;z<=s;z++){let W=z/s,Q=W*c+o,J=Math.sin(Q),$=Math.cos(Q);P.x=I*J,P.y=-S*n+m,P.z=I*$,h.push(P.x,P.y,P.z),v.set(J,F,$).normalize(),d.push(v.x,v.y,v.z),f.push(W,1-S),w.push(_++)}y.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){let S=y[w][L],I=y[w+1][L],z=y[w+1][L+1],W=y[w][L+1];(e>0||w!==0)&&(u.push(S,I,W),R+=3),(t>0||w!==r-1)&&(u.push(I,z,W),R+=3)}l.addGroup(p,R,0),p+=R}function M(v){let P=_,R=new De,F=new N,L=0,w=v===!0?e:t,S=v===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),_++;let I=_;for(let z=0;z<=s;z++){let Q=z/s*c+o,J=Math.cos(Q),$=Math.sin(Q);F.x=w*$,F.y=m*S,F.z=w*J,h.push(F.x,F.y,F.z),d.push(0,S,0),R.x=J*.5+.5,R.y=$*.5*S+.5,f.push(R.x,R.y),_++}for(let z=0;z<s;z++){let W=P+z,Q=I+z;v===!0?u.push(Q,Q+1,W):u.push(Q+1,Q,W),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new De:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new Zt;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Va=class extends xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dc=class extends Va{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var xc=new N,Vd=new Tf,Gd=new Tf,Wd=new Tf,Ga=class extends xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(xc.subVectors(s[0],s[1]).add(s[0]),l=xc);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(xc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=xc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),Vd.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,_,y,m),Gd.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,_,y,m),Wd.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,_,y,m)}else this.curveType==="catmullrom"&&(Vd.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Gd.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Wd.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Vd.calc(c),Gd.calc(c),Wd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function E_(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function kb(i,e){let t=1-i;return t*t*e}function zb(i,e){return 2*(1-i)*i*e}function Hb(i,e){return i*i*e}function Vo(i,e,t,n){return kb(i,e)+zb(i,t)+Hb(i,n)}function Vb(i,e){let t=1-i;return t*t*t*e}function Gb(i,e){let t=1-i;return 3*t*t*i*e}function Wb(i,e){return 3*(1-i)*i*i*e}function qb(i,e){return i*i*i*e}function Go(i,e,t,n,s){return Vb(i,e)+Gb(i,t)+Wb(i,n)+qb(i,s)}var rl=class extends xn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Go(e,s.x,r.x,a.x,o.x),Go(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lc=class extends xn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Go(e,s.x,r.x,a.x,o.x),Go(e,s.y,r.y,a.y,o.y),Go(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends xn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends xn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends xn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vo(e,s.x,r.x,a.x),Vo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends xn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vo(e,s.x,r.x,a.x),Vo(e,s.y,r.y,a.y),Vo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(E_(o,c.x,l.x,u.x,h.x),E_(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:Dc,CatmullRomCurve3:Ga,CubicBezierCurve:rl,CubicBezierCurve3:Lc,EllipseCurve:Va,LineCurve:al,LineCurve3:Fc,QuadraticBezierCurve:ol,QuadraticBezierCurve3:ll,SplineCurve:cl}),Nc=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Uc[s.type]().fromJSON(s))}return this}},hl=class extends Nc{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new al(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ol(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new rl(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new cl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Va(e,t,n,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fs=class extends hl{constructor(e){super(e),this.uuid=eo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new hl().fromJSON(s))}return this}};function Xb(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=w0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Zb(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let f=i[d],_=i[d+1];f<o&&(o=f),_<c&&(c=_),f>u&&(u=f),_>h&&(h=_)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return ul(r,a,t,o,c,l,0),a}function w0(i,e,t,n,s){let r;if(s===l1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=T_(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=T_(a/n|0,i[a],i[a+1],r);return r&&Wa(r,r.next)&&(fl(r),r=r.next),r}function Yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Wa(t,t.next)||ti(t.prev,t,t.next)===0)){if(fl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ul(i,e,t,n,s,r,a){if(!i)return;!a&&r&&i1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?jb(i,n,s,r):Yb(i)){e.push(c.i,i.i,l.i),fl(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=$b(Yr(i),e),ul(i,e,t,n,s,r,2)):a===2&&Jb(i,e,t,n,s,r):ul(Yr(i),e,t,n,s,r,1);break}}}function Yb(i){let e=i.prev,t=i,n=i.next;if(ti(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),_=n.next;for(;_!==e;){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=f&&Ho(s,o,r,c,a,l,_.x,_.y)&&ti(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function jb(i,e,t,n){let s=i.prev,r=i,a=i.next;if(ti(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,c,l),_=Math.min(u,h,d),y=Math.max(o,c,l),m=Math.max(u,h,d),p=Kd(f,_,e,t,n),T=Kd(y,m,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=T;){if(M.x>=f&&M.x<=y&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&Ho(o,u,c,h,l,d,M.x,M.y)&&ti(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=y&&v.y>=_&&v.y<=m&&v!==s&&v!==a&&Ho(o,u,c,h,l,d,v.x,v.y)&&ti(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=y&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&Ho(o,u,c,h,l,d,M.x,M.y)&&ti(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=T;){if(v.x>=f&&v.x<=y&&v.y>=_&&v.y<=m&&v!==s&&v!==a&&Ho(o,u,c,h,l,d,v.x,v.y)&&ti(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $b(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Wa(n,s)&&E0(n,t,t.next,s)&&dl(n,s)&&dl(s,n)&&(e.push(n.i,t.i,s.i),fl(t),fl(t.next),t=i=s),t=t.next}while(t!==i);return Yr(t)}function Jb(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&r1(a,o)){let c=T0(a,o);a=Yr(a,a.next),c=Yr(c,c.next),ul(a,e,t,n,s,r,0),ul(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Zb(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=w0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(s1(l))}s.sort(Kb);for(let r=0;r<s.length;r++)t=Qb(s[r],t);return t}function Kb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qb(i,e){let t=e1(i,e);if(!t)return e;let n=T0(t,i);return Yr(n,n.next),Yr(t,t.next)}function e1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Wa(i,t))return t;do{if(Wa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&M0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);dl(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&t1(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function t1(i,e){return ti(i.prev,i,e.prev)<0&&ti(e.next,i,i.next)<0}function i1(i,e,t,n){let s=i;do s.z===0&&(s.z=Kd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,n1(s)}function n1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Kd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function s1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function M0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ho(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&M0(i,e,t,n,s,r,a,o)}function r1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!a1(i,e)&&(dl(i,e)&&dl(e,i)&&o1(i,e)&&(ti(i.prev,i,e.prev)||ti(i,e.prev,e))||Wa(i,e)&&ti(i.prev,i,i.next)>0&&ti(e.prev,e,e.next)>0)}function ti(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Wa(i,e){return i.x===e.x&&i.y===e.y}function E0(i,e,t,n){let s=vc(ti(i,e,t)),r=vc(ti(i,e,n)),a=vc(ti(t,n,i)),o=vc(ti(t,n,e));return!!(s!==r&&a!==o||s===0&&yc(i,t,e)||r===0&&yc(i,n,e)||a===0&&yc(t,i,n)||o===0&&yc(t,e,n))}function yc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vc(i){return i>0?1:i<0?-1:0}function a1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&E0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function dl(i,e){return ti(i.prev,i,i.next)<0?ti(i,e,i.next)>=0&&ti(i,i.prev,e)>=0:ti(i,e,i.prev)<0||ti(i,i.next,e)<0}function o1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function T0(i,e){let t=Qd(i.i,i.x,i.y),n=Qd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function T_(i,e,t,n){let s=Qd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ef=class{static triangulate(e,t,n=2){return Xb(e,t,n)}},ss=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];A_(e),C_(n,e);let a=e.length;t.forEach(A_);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,C_(n,t[c]);let o=ef.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function A_(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function C_(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qa=class i extends Qi{constructor(e=new Fs([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:c1,M,v=!1,P,R,F,L;p&&(M=p.getSpacedPoints(u),v=!0,d=!1,P=p.computeFrenetFrames(u,!1),R=new N,F=new N,L=new N),d||(m=0,f=0,_=0,y=0);let w=o.extractPoints(l),S=w.shape,I=w.holes;if(!ss.isClockWise(S)){S=S.reverse();for(let K=0,ie=I.length;K<ie;K++){let te=I[K];ss.isClockWise(te)&&(I[K]=te.reverse())}}function W(K){let te=10000000000000001e-36,se=K[0];for(let Ae=1;Ae<=K.length;Ae++){let _e=Ae%K.length,Ce=K[_e],ft=Ce.x-se.x,ve=Ce.y-se.y,E=ft*ft+ve*ve,x=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(se.x),Math.abs(se.y)),V=te*x*x;if(E<=V){K.splice(_e,1),Ae--;continue}se=Ce}}W(S),I.forEach(W);let Q=I.length,J=S;for(let K=0;K<Q;K++){let ie=I[K];S=S.concat(ie)}function $(K,ie,te){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ie,te)}let ue=S.length;function ee(K,ie,te){let se,Ae,_e,Ce=K.x-ie.x,ft=K.y-ie.y,ve=te.x-K.x,E=te.y-K.y,x=Ce*Ce+ft*ft,V=Ce*E-ft*ve;if(Math.abs(V)>Number.EPSILON){let Y=Math.sqrt(x),ce=Math.sqrt(ve*ve+E*E),ne=ie.x-ft/Y,Ue=ie.y+Ce/Y,be=te.x-E/ce,qe=te.y+ve/ce,je=((be-ne)*E-(qe-Ue)*ve)/(Ce*E-ft*ve);se=ne+Ce*je-K.x,Ae=Ue+ft*je-K.y;let pe=se*se+Ae*Ae;if(pe<=2)return new De(se,Ae);_e=Math.sqrt(pe/2)}else{let Y=!1;Ce>Number.EPSILON?ve>Number.EPSILON&&(Y=!0):Ce<-Number.EPSILON?ve<-Number.EPSILON&&(Y=!0):Math.sign(ft)===Math.sign(E)&&(Y=!0),Y?(se=-ft,Ae=Ce,_e=Math.sqrt(x)):(se=Ce,Ae=ft,_e=Math.sqrt(x/2))}return new De(se/_e,Ae/_e)}let Se=[];for(let K=0,ie=J.length,te=ie-1,se=K+1;K<ie;K++,te++,se++)te===ie&&(te=0),se===ie&&(se=0),Se[K]=ee(J[K],J[te],J[se]);let Fe=[],ze,nt=Se.concat();for(let K=0,ie=Q;K<ie;K++){let te=I[K];ze=[];for(let se=0,Ae=te.length,_e=Ae-1,Ce=se+1;se<Ae;se++,_e++,Ce++)_e===Ae&&(_e=0),Ce===Ae&&(Ce=0),ze[se]=ee(te[se],te[_e],te[Ce]);Fe.push(ze),nt=nt.concat(ze)}let yt;if(m===0)yt=ss.triangulateShape(J,I);else{let K=[],ie=[];for(let te=0;te<m;te++){let se=te/m,Ae=f*Math.cos(se*Math.PI/2),_e=_*Math.sin(se*Math.PI/2)+y;for(let Ce=0,ft=J.length;Ce<ft;Ce++){let ve=$(J[Ce],Se[Ce],_e);Te(ve.x,ve.y,-Ae),se===0&&K.push(ve)}for(let Ce=0,ft=Q;Ce<ft;Ce++){let ve=I[Ce];ze=Fe[Ce];let E=[];for(let x=0,V=ve.length;x<V;x++){let Y=$(ve[x],ze[x],_e);Te(Y.x,Y.y,-Ae),se===0&&E.push(Y)}se===0&&ie.push(E)}}yt=ss.triangulateShape(K,ie)}let We=yt.length,Ie=_+y;for(let K=0;K<ue;K++){let ie=d?$(S[K],nt[K],Ie):S[K];v?(F.copy(P.normals[0]).multiplyScalar(ie.x),R.copy(P.binormals[0]).multiplyScalar(ie.y),L.copy(M[0]).add(F).add(R),Te(L.x,L.y,L.z)):Te(ie.x,ie.y,0)}for(let K=1;K<=u;K++)for(let ie=0;ie<ue;ie++){let te=d?$(S[ie],nt[ie],Ie):S[ie];v?(F.copy(P.normals[K]).multiplyScalar(te.x),R.copy(P.binormals[K]).multiplyScalar(te.y),L.copy(M[K]).add(F).add(R),Te(L.x,L.y,L.z)):Te(te.x,te.y,h/u*K)}for(let K=m-1;K>=0;K--){let ie=K/m,te=f*Math.cos(ie*Math.PI/2),se=_*Math.sin(ie*Math.PI/2)+y;for(let Ae=0,_e=J.length;Ae<_e;Ae++){let Ce=$(J[Ae],Se[Ae],se);Te(Ce.x,Ce.y,h+te)}for(let Ae=0,_e=I.length;Ae<_e;Ae++){let Ce=I[Ae];ze=Fe[Ae];for(let ft=0,ve=Ce.length;ft<ve;ft++){let E=$(Ce[ft],ze[ft],se);v?Te(E.x,E.y+M[u-1].y,M[u-1].x+te):Te(E.x,E.y,h+te)}}}G(),le();function G(){let K=s.length/3;if(d){let ie=0,te=ue*ie;for(let se=0;se<We;se++){let Ae=yt[se];Ve(Ae[2]+te,Ae[1]+te,Ae[0]+te)}ie=u+m*2,te=ue*ie;for(let se=0;se<We;se++){let Ae=yt[se];Ve(Ae[0]+te,Ae[1]+te,Ae[2]+te)}}else{for(let ie=0;ie<We;ie++){let te=yt[ie];Ve(te[2],te[1],te[0])}for(let ie=0;ie<We;ie++){let te=yt[ie];Ve(te[0]+ue*u,te[1]+ue*u,te[2]+ue*u)}}n.addGroup(K,s.length/3-K,0)}function le(){let K=s.length/3,ie=0;Pe(J,ie),ie+=J.length;for(let te=0,se=I.length;te<se;te++){let Ae=I[te];Pe(Ae,ie),ie+=Ae.length}n.addGroup(K,s.length/3-K,1)}function Pe(K,ie){let te=K.length;for(;--te>=0;){let se=te,Ae=te-1;Ae<0&&(Ae=K.length-1);for(let _e=0,Ce=u+m*2;_e<Ce;_e++){let ft=ue*_e,ve=ue*(_e+1),E=ie+se+ft,x=ie+Ae+ft,V=ie+Ae+ve,Y=ie+se+ve;_t(E,x,V,Y)}}}function Te(K,ie,te){c.push(K),c.push(ie),c.push(te)}function Ve(K,ie,te){gt(K),gt(ie),gt(te);let se=s.length/3,Ae=T.generateTopUV(n,s,se-3,se-2,se-1);A(Ae[0]),A(Ae[1]),A(Ae[2])}function _t(K,ie,te,se){gt(K),gt(ie),gt(se),gt(ie),gt(te),gt(se);let Ae=s.length/3,_e=T.generateSideWallUV(n,s,Ae-6,Ae-3,Ae-2,Ae-1);A(_e[0]),A(_e[1]),A(_e[3]),A(_e[1]),A(_e[2]),A(_e[3])}function gt(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function A(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return h1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Uc[s.type]().fromJSON(s)),new i(n,e.options)}},c1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new De(r,a),new De(o,c),new De(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new De(a,1-c),new De(l,1-h),new De(d,1-_),new De(y,1-p)]:[new De(o,1-c),new De(u,1-h),new De(f,1-_),new De(m,1-p)]}};function h1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mi=class i extends Qi{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],_=[],y=[],m=[];for(let p=0;p<u;p++){let T=p*d-a;for(let M=0;M<l;M++){let v=M*h-r;_.push(v,-T,0),y.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<o;T++){let M=T+l*p,v=T+l*(p+1),P=T+1+l*(p+1),R=T+1+l*p;f.push(M,v,R),f.push(v,P,R)}this.setIndex(f),this.setAttribute("position",new Ot(_,3)),this.setAttribute("normal",new Ot(y,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pl=class i extends Qi{constructor(e=new Fs([new De(0,.5),new De(-.5,-.5),new De(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(a,2));function l(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,_=d.holes;ss.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=_.length;m<p;m++){let T=_[m];ss.isClockWise(T)===!0&&(_[m]=T.reverse())}let y=ss.triangulateShape(f,_);for(let m=0,p=_.length;m<p;m++){let T=_[m];f=f.concat(T)}for(let m=0,p=f.length;m<p;m++){let T=f[m];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let m=0,p=y.length;m<p;m++){let T=y[m],M=T[0]+h,v=T[1]+h,P=T[2]+h;n.push(M,v,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return u1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function u1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var hr=class i extends Qi{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new N,d=new N,f=[],_=[],y=[],m=[];for(let p=0;p<=n;p++){let T=[],M=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){let R=P/t;h.x=-e*Math.cos(s+R*r)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(s+R*r)*Math.sin(a+M*o),_.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),m.push(R+v,1-M),T.push(l++)}u.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){let M=u[p][T+1],v=u[p][T],P=u[p+1][T],R=u[p+1][T+1];(p!==0||a>0)&&f.push(M,v,R),(p!==n-1||c<Math.PI)&&f.push(v,P,R)}this.setIndex(f),this.setAttribute("position",new Ot(_,3)),this.setAttribute("normal",new Ot(y,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xa=class i extends Qi{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new N,h=new N,d=new N;for(let f=0;f<=n;f++)for(let _=0;_<=s;_++){let y=_/s*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(_/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=s;_++){let y=(s+1)*f+_-1,m=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,T=(s+1)*f+_;a.push(y,m,T),a.push(m,p,T)}this.setIndex(a),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ml=class i extends Qi{constructor(e=new ll(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new De,u=new N,h=[],d=[],f=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function y(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),T(),p()}function m(M){u=e.getPointAt(M/t,u);let v=a.normals[M],P=a.binormals[M];for(let R=0;R<=s;R++){let F=R/s*Math.PI*2,L=Math.sin(F),w=-Math.cos(F);c.x=w*v.x+L*P.x,c.y=w*v.y+L*P.y,c.z=w*v.z+L*P.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let P=(s+1)*(M-1)+(v-1),R=(s+1)*M+(v-1),F=(s+1)*M+v,L=(s+1)*(M-1)+v;_.push(P,R,L),_.push(R,F,L)}}function T(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)l.x=M/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Uc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ya=class extends cr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bf,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Oc=class extends cr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bc=class extends cr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function d1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var jr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break i}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kc=class extends jr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jd:r=e,o=2*t-n;break;case $d:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jd:a=e,c=2*n-t;break;case $d:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),y=_*_,m=y*_,p=-d*m+2*d*y-d*_,T=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*_+1,M=(-1-f)*m+(1.5+f)*y+.5*_,v=f*m-f*y;for(let P=0;P!==o;++P)r[P]=p*a[u+P]+T*a[l+P]+M*a[c+P]+v*a[h+P];return r}},zc=class extends jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},Hc=class extends jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bc(t,this.TimeBufferType),this.values=bc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bc(e.times,Array),values:bc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wo:t=this.InterpolantFactoryMethodDiscrete;break;case Tc:t=this.InterpolantFactoryMethodLinear;break;case Sc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&d1(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let _=0;_!==n;++_){let y=t[h+_];if(y!==t[d+_]||y!==t[f+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Tc;var ur=class extends yn{constructor(e,t,n){super(e,t,n)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Wo;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Vc.prototype.ValueTypeName="color";var Gc=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Gc.prototype.ValueTypeName="number";var Wc=class extends jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Cn.slerpFlat(r,0,a,l-o,a,l,c);return r}},_l=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends yn{constructor(e,t,n){super(e,t,n)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Wo;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};qc.prototype.ValueTypeName="vector";var Xc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],_=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},A0=new Xc,Yc=class{constructor(e){this.manager=e!==void 0?e:A0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ja=class extends ki{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},gl=class extends ja{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ki.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qd=new Zt,R_=new N,P_=new N,jc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;R_.setFromMatrixPosition(e.matrixWorld),t.position.copy(R_),P_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(P_),t.updateMatrixWorld(),qd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tf=class extends jc{constructor(){super(new wi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Yo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$a=class extends ja{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ki.DEFAULT_UP),this.updateMatrix(),this.target=new ki,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},I_=new Zt,zo=new N,Xd=new N,nf=class extends jc{constructor(){super(new wi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new Bt(2,1,1,1),new Bt(0,1,1,1),new Bt(3,1,1,1),new Bt(1,1,1,1),new Bt(3,0,1,1),new Bt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zo.setFromMatrixPosition(e.matrixWorld),n.position.copy(zo),Xd.copy(n.position),Xd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xd),n.updateMatrixWorld(),s.makeTranslation(-zo.x,-zo.y,-zo.z),I_.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(I_,n.coordinateSystem,n.reversedDepth)}},fr=class extends ja{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$c=class extends Qo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Jc=class extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Af="\\[\\]\\.:\\/",f1=new RegExp("["+Af+"]","g"),Cf="[^"+Af+"]",p1="[^"+Af.replace("\\.","")+"]",m1=/((?:WC+[\/:])*)/.source.replace("WC",Cf),_1=/(WCOD+)?/.source.replace("WCOD",p1),g1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cf),x1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cf),y1=new RegExp("^"+m1+_1+g1+x1+"$"),v1=["material","materials","bones","map"],sf=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f1,"")}static parseTrackName(e){let t=y1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=sf;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jP=new Float32Array(1);var D_=new Zt,xl=class{constructor(e,t,n=0,s=1/0){this.ray=new Jo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return D_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(D_),this}intersectObject(e,t=!0,n=[]){return rf(e,this,n,t),n.sort(L_),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rf(e[s],this,n,t);return n.sort(L_),n}};function L_(i,e){return i.distance-e.distance}function rf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)rf(r[a],e,t,!0)}}function Rf(i,e,t,n){let s=b1(n);switch(t){case gf:return i*e;case yf:return i*e/s.components*s.byteLength;case fh:return i*e/s.components*s.byteLength;case vf:return i*e*2/s.components*s.byteLength;case ph:return i*e*2/s.components*s.byteLength;case xf:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case mh:return i*e*4/s.components*s.byteLength;case bl:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gh:case yh:return Math.max(i,16)*Math.max(e,8)/4;case _h:case xh:return Math.max(i,8)*Math.max(e,8)/2;case vh:case bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oh:case Bh:case kh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zh:case Hh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vh:case Gh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b1(i){switch(i){case jn:case ff:return{byteLength:1,components:1};case Ja:case pf:case Za:return{byteLength:2,components:1};case uh:case dh:return{byteLength:2,components:4};case mr:case hh:case os:return{byteLength:4,components:1};case mf:case _f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zc);function Z0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function S1(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){let _=h[d],y=h[f];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){let y=h[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var w1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R1=`#ifdef USE_AOMAP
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
#endif`,P1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I1=`#ifdef USE_BATCHING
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
#endif`,D1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N1=`#ifdef USE_IRIDESCENCE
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
#endif`,O1=`#ifdef USE_BUMPMAP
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,X1=`#define PI 3.141592653589793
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
} // validated`,Y1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j1=`vec3 transformedNormal = objectNormal;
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
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",eS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tS=`#ifdef USE_ENVMAP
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
#endif`,iS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nS=`#ifdef USE_ENVMAP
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
#endif`,sS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rS=`#ifdef USE_ENVMAP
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
#endif`,aS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hS=`#ifdef USE_GRADIENTMAP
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
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pS=`uniform bool receiveShadow;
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
#endif`,mS=`#ifdef USE_ENVMAP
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
#endif`,_S=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vS=`PhysicalMaterial material;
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
#endif`,bS=`struct PhysicalMaterial {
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
#endif`,wS=`#if defined( RE_IndirectDiffuse )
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
#endif`,MS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ES=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,DS=`#if defined( USE_POINTS_UV )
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
#endif`,LS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,FS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,US=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,OS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BS=`#ifdef USE_MORPHTARGETS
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
#endif`,kS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,HS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,VS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qS=`#ifdef USE_NORMALMAP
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
#endif`,XS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,YS=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,$S=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ew=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ow=`float getShadowMask() {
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
}`,lw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cw=`#ifdef USE_SKINNING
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
#endif`,hw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uw=`#ifdef USE_SKINNING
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
#endif`,dw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_w=`#ifdef USE_TRANSMISSION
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
#endif`,gw=`#ifdef USE_TRANSMISSION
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
#endif`,xw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ww=`uniform sampler2D t2D;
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
}`,Mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ew=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Aw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cw=`#include <common>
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
}`,Rw=`#if DEPTH_PACKING == 3200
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
}`,Pw=`#define DISTANCE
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
}`,Iw=`#define DISTANCE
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
}`,Dw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fw=`uniform float scale;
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
}`,Uw=`uniform vec3 diffuse;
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
}`,Nw=`#include <common>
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
}`,Ow=`uniform vec3 diffuse;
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
}`,Bw=`#define LAMBERT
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
}`,kw=`#define LAMBERT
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
}`,zw=`#define MATCAP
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
}`,Hw=`#define MATCAP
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
}`,Vw=`#define NORMAL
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
}`,Gw=`#define NORMAL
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
}`,Ww=`#define PHONG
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
}`,qw=`#define PHONG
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
}`,Xw=`#define STANDARD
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
}`,Yw=`#define STANDARD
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
}`,jw=`#define TOON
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
}`,$w=`#define TOON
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
}`,Jw=`uniform float size;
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
}`,Zw=`uniform vec3 diffuse;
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
}`,Kw=`#include <common>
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
}`,Qw=`uniform vec3 color;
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
}`,eM=`uniform float rotation;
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
}`,tM=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:w1,alphahash_pars_fragment:M1,alphamap_fragment:E1,alphamap_pars_fragment:T1,alphatest_fragment:A1,alphatest_pars_fragment:C1,aomap_fragment:R1,aomap_pars_fragment:P1,batching_pars_vertex:I1,batching_vertex:D1,begin_vertex:L1,beginnormal_vertex:F1,bsdfs:U1,iridescence_fragment:N1,bumpmap_pars_fragment:O1,clipping_planes_fragment:B1,clipping_planes_pars_fragment:k1,clipping_planes_pars_vertex:z1,clipping_planes_vertex:H1,color_fragment:V1,color_pars_fragment:G1,color_pars_vertex:W1,color_vertex:q1,common:X1,cube_uv_reflection_fragment:Y1,defaultnormal_vertex:j1,displacementmap_pars_vertex:$1,displacementmap_vertex:J1,emissivemap_fragment:Z1,emissivemap_pars_fragment:K1,colorspace_fragment:Q1,colorspace_pars_fragment:eS,envmap_fragment:tS,envmap_common_pars_fragment:iS,envmap_pars_fragment:nS,envmap_pars_vertex:sS,envmap_physical_pars_fragment:mS,envmap_vertex:rS,fog_vertex:aS,fog_pars_vertex:oS,fog_fragment:lS,fog_pars_fragment:cS,gradientmap_pars_fragment:hS,lightmap_pars_fragment:uS,lights_lambert_fragment:dS,lights_lambert_pars_fragment:fS,lights_pars_begin:pS,lights_toon_fragment:_S,lights_toon_pars_fragment:gS,lights_phong_fragment:xS,lights_phong_pars_fragment:yS,lights_physical_fragment:vS,lights_physical_pars_fragment:bS,lights_fragment_begin:SS,lights_fragment_maps:wS,lights_fragment_end:MS,logdepthbuf_fragment:ES,logdepthbuf_pars_fragment:TS,logdepthbuf_pars_vertex:AS,logdepthbuf_vertex:CS,map_fragment:RS,map_pars_fragment:PS,map_particle_fragment:IS,map_particle_pars_fragment:DS,metalnessmap_fragment:LS,metalnessmap_pars_fragment:FS,morphinstance_vertex:US,morphcolor_vertex:NS,morphnormal_vertex:OS,morphtarget_pars_vertex:BS,morphtarget_vertex:kS,normal_fragment_begin:zS,normal_fragment_maps:HS,normal_pars_fragment:VS,normal_pars_vertex:GS,normal_vertex:WS,normalmap_pars_fragment:qS,clearcoat_normal_fragment_begin:XS,clearcoat_normal_fragment_maps:YS,clearcoat_pars_fragment:jS,iridescence_pars_fragment:$S,opaque_fragment:JS,packing:ZS,premultiplied_alpha_fragment:KS,project_vertex:QS,dithering_fragment:ew,dithering_pars_fragment:tw,roughnessmap_fragment:iw,roughnessmap_pars_fragment:nw,shadowmap_pars_fragment:sw,shadowmap_pars_vertex:rw,shadowmap_vertex:aw,shadowmask_pars_fragment:ow,skinbase_vertex:lw,skinning_pars_vertex:cw,skinning_vertex:hw,skinnormal_vertex:uw,specularmap_fragment:dw,specularmap_pars_fragment:fw,tonemapping_fragment:pw,tonemapping_pars_fragment:mw,transmission_fragment:_w,transmission_pars_fragment:gw,uv_pars_fragment:xw,uv_pars_vertex:yw,uv_vertex:vw,worldpos_vertex:bw,background_vert:Sw,background_frag:ww,backgroundCube_vert:Mw,backgroundCube_frag:Ew,cube_vert:Tw,cube_frag:Aw,depth_vert:Cw,depth_frag:Rw,distanceRGBA_vert:Pw,distanceRGBA_frag:Iw,equirect_vert:Dw,equirect_frag:Lw,linedashed_vert:Fw,linedashed_frag:Uw,meshbasic_vert:Nw,meshbasic_frag:Ow,meshlambert_vert:Bw,meshlambert_frag:kw,meshmatcap_vert:zw,meshmatcap_frag:Hw,meshnormal_vert:Vw,meshnormal_frag:Gw,meshphong_vert:Ww,meshphong_frag:qw,meshphysical_vert:Xw,meshphysical_frag:Yw,meshtoon_vert:jw,meshtoon_frag:$w,points_vert:Jw,points_frag:Zw,shadow_vert:Kw,shadow_frag:Qw,sprite_vert:eM,sprite_frag:tM},Ge={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},ls={basic:{uniforms:zi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:zi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:zi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:zi([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:zi([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:zi([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:zi([Ge.points,Ge.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:zi([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:zi([Ge.common,Ge.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:zi([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:zi([Ge.sprite,Ge.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distanceRGBA:{uniforms:zi([Ge.common,Ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distanceRGBA_vert,fragmentShader:Rt.distanceRGBA_frag},shadow:{uniforms:zi([Ge.lights,Ge.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};ls.physical={uniforms:zi([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var Wh={r:0,b:0,g:0},Kr=new _n,iM=new Zt;function nM(i,e,t,n,s,r,a){let o=new Pt(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function y(M){let v=!1,P=_(M);P===null?p(o,c):P&&P.isColor&&(p(P,1),v=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let P=_(v);P&&(P.isCubeTexture||P.mapping===yl)?(u===void 0&&(u=new Li(new Rn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Zr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,F,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Kr.copy(v.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(iM.makeRotationFromEuler(Kr)),u.material.toneMapped=Ut.getTransfer(P.colorSpace)!==kt,(h!==P||d!==P.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=P,d=P.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Li(new Mi(2,2),new gn({name:"BackgroundMaterial",uniforms:Zr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(P.colorSpace)!==kt,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||d!==P.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=P,d=P.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(Wh,Ef(i)),n.buffers.color.setClear(Wh.r,Wh.g,Wh.b,v,a)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:y,addToRenderList:m,dispose:T}}function sM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(S,I,z,W,Q){let J=!1,$=h(W,z,I);r!==$&&(r=$,l(r.object)),J=f(S,W,z,Q),J&&_(S,W,z,Q),Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(S,I,z,W),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,I,z){let W=z.wireframe===!0,Q=n[S.id];Q===void 0&&(Q={},n[S.id]=Q);let J=Q[I.id];J===void 0&&(J={},Q[I.id]=J);let $=J[W];return $===void 0&&($=d(c()),J[W]=$),$}function d(S){let I=[],z=[],W=[];for(let Q=0;Q<t;Q++)I[Q]=0,z[Q]=0,W[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:W,object:S,attributes:{},index:null}}function f(S,I,z,W){let Q=r.attributes,J=I.attributes,$=0,ue=z.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let Fe=Q[ee],ze=J[ee];if(ze===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(ze=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(ze=S.instanceColor)),Fe===void 0||Fe.attribute!==ze||ze&&Fe.data!==ze.data)return!0;$++}return r.attributesNum!==$||r.index!==W}function _(S,I,z,W){let Q={},J=I.attributes,$=0,ue=z.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let Fe=J[ee];Fe===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(Fe=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(Fe=S.instanceColor));let ze={};ze.attribute=Fe,Fe&&Fe.data&&(ze.data=Fe.data),Q[ee]=ze,$++}r.attributes=Q,r.attributesNum=$,r.index=W}function y(){let S=r.newAttributes;for(let I=0,z=S.length;I<z;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let z=r.newAttributes,W=r.enabledAttributes,Q=r.attributeDivisors;z[S]=1,W[S]===0&&(i.enableVertexAttribArray(S),W[S]=1),Q[S]!==I&&(i.vertexAttribDivisor(S,I),Q[S]=I)}function T(){let S=r.newAttributes,I=r.enabledAttributes;for(let z=0,W=I.length;z<W;z++)I[z]!==S[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function M(S,I,z,W,Q,J,$){$===!0?i.vertexAttribIPointer(S,I,z,Q,J):i.vertexAttribPointer(S,I,z,W,Q,J)}function v(S,I,z,W){y();let Q=W.attributes,J=z.getAttributes(),$=I.defaultAttributeValues;for(let ue in J){let ee=J[ue];if(ee.location>=0){let Se=Q[ue];if(Se===void 0&&(ue==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),ue==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor)),Se!==void 0){let Fe=Se.normalized,ze=Se.itemSize,nt=e.get(Se);if(nt===void 0)continue;let yt=nt.buffer,We=nt.type,Ie=nt.bytesPerElement,G=We===i.INT||We===i.UNSIGNED_INT||Se.gpuType===hh;if(Se.isInterleavedBufferAttribute){let le=Se.data,Pe=le.stride,Te=Se.offset;if(le.isInstancedInterleavedBuffer){for(let Ve=0;Ve<ee.locationSize;Ve++)p(ee.location+Ve,le.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ve=0;Ve<ee.locationSize;Ve++)m(ee.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let Ve=0;Ve<ee.locationSize;Ve++)M(ee.location+Ve,ze/ee.locationSize,We,Fe,Pe*Ie,(Te+ze/ee.locationSize*Ve)*Ie,G)}else{if(Se.isInstancedBufferAttribute){for(let le=0;le<ee.locationSize;le++)p(ee.location+le,Se.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let le=0;le<ee.locationSize;le++)m(ee.location+le);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let le=0;le<ee.locationSize;le++)M(ee.location+le,ze/ee.locationSize,We,Fe,ze*Ie,ze/ee.locationSize*le*Ie,G)}}else if($!==void 0){let Fe=$[ue];if(Fe!==void 0)switch(Fe.length){case 2:i.vertexAttrib2fv(ee.location,Fe);break;case 3:i.vertexAttrib3fv(ee.location,Fe);break;case 4:i.vertexAttrib4fv(ee.location,Fe);break;default:i.vertexAttrib1fv(ee.location,Fe)}}}}T()}function P(){L();for(let S in n){let I=n[S];for(let z in I){let W=I[z];for(let Q in W)u(W[Q].object),delete W[Q];delete I[z]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let z in I){let W=I[z];for(let Q in W)u(W[Q].object),delete W[Q];delete I[z]}delete n[S.id]}function F(S){for(let I in n){let z=n[I];if(z[S.id]===void 0)continue;let W=z[S.id];for(let Q in W)u(W[Q].object),delete W[Q];delete z[S.id]}}function L(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:F,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function rM(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<l.length;_++)a(l[_],u[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let _=0;for(let y=0;y<h;y++)_+=u[y]*d[y];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function aM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Pn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let L=F===Za&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==jn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==os&&!L)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:P,maxSamples:R}}function oM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ns,o=new Tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let _=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):l();else{let T=r?0:n,M=T*4,v=p.clippingState||null;c.value=v,v=u(_,d,M,f);for(let P=0;P!==M;++P)v[P]=t[P];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,_!==!0||m===null){let p=f+y*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==y;++M,v+=4)a.copy(h[M]).applyMatrix4(T,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function lM(i){let e=new WeakMap;function t(a,o){return o===oh?a.mapping=$r:o===lh&&(a.mapping=Jr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===oh||o===lh)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ic(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var io=4,C0=[.125,.215,.35,.446,.526,.582],ta=20,Pf=new $c,R0=new Pt,If=null,Df=0,Lf=0,Ff=!1,ea=(1+Math.sqrt(5))/2,to=1/ea,P0=[new N(-ea,to,0),new N(ea,to,0),new N(-to,0,ea),new N(to,0,ea),new N(0,ea,-to),new N(0,ea,to),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],cM=new N,Yh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=cM}=r;If=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(If,Df,Lf),this._renderer.xr.enabled=Ff,e.scissorTest=!1,qh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$r||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),If=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Za,format:Pn,colorSpace:Xr,depthBuffer:!1},s=I0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hM(r)),this._blurMaterial=uM(r,e,t)}return s}_compileMaterial(e){let t=new Li(this._lodPlanes[0],e);this._renderer.compile(t,Pf)}_sceneToCubeUV(e,t,n,s,r){let c=new wi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(R0),h.toneMapping=Ns,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new Ki({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Li(new Rn,y),p=!1,T=e.background;T?T.isColor&&(y.color.copy(T),e.background=null,p=!0):(y.color.copy(R0),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let P=this._cubeSize;qh(s,v*P,M>2?P:0,P,P),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===$r||e.mapping===Jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=D0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Li(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;qh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Pf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=P0[(s-r-1)%P0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Li(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ta-1),y=r/_,m=isFinite(r)?1+Math.floor(u*y):ta;m>ta&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ta}`);let p=[],T=0;for(let F=0;F<ta;++F){let L=F/y,w=Math.exp(-L*L/2);p.push(w),F===0?T+=w:F<m&&(T+=2*w)}for(let F=0;F<p.length;F++)p[F]=p[F]/T;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=_,d.mipInt.value=M-n;let v=this._sizeLods[s],P=3*v*(s>M-io?s-M+io:0),R=4*(this._cubeSize-v);qh(t,P,R,3*v,2*v),c.setRenderTarget(t),c.render(h,Pf)}};function hM(i){let e=[],t=[],n=[],s=i,r=i-io+1+C0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-io?c=C0[a-i+io-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,y=3,m=2,p=1,T=new Float32Array(y*_*f),M=new Float32Array(m*_*f),v=new Float32Array(p*_*f);for(let R=0;R<f;R++){let F=R%3*2/3-1,L=R>2?0:-1,w=[F,L,0,F+2/3,L,0,F+2/3,L+1,0,F,L,0,F+2/3,L+1,0,F,L+1,0];T.set(w,y*_*R),M.set(d,m*_*R);let S=[R,R,R,R,R,R];v.set(S,p*_*R)}let P=new Qi;P.setAttribute("position",new mn(T,y)),P.setAttribute("uv",new mn(M,m)),P.setAttribute("faceIndex",new mn(v,p)),e.push(P),s>io&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function I0(i,e,t){let n=new rs(i,e,t);return n.texture.mapping=yl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function uM(i,e,t){let n=new Float32Array(ta),s=new N(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:ta,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wf(),fragmentShader:`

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
		`,blending:Us,depthTest:!1,depthWrite:!1})}function D0(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wf(),fragmentShader:`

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
		`,blending:Us,depthTest:!1,depthWrite:!1})}function L0(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Us,depthTest:!1,depthWrite:!1})}function Wf(){return`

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
	`}function dM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===oh||c===lh,u=c===$r||c===Jr;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Yh(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Yh(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pM(i,e,t,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,_=h.attributes.position,y=0;if(f!==null){let T=f.array;y=f.version;for(let M=0,v=T.length;M<v;M+=3){let P=T[M+0],R=T[M+1],F=T[M+2];d.push(P,R,R,F,F,P)}}else if(_!==void 0){let T=_.array;y=_.version;for(let M=0,v=T.length/3-1;M<v;M+=3){let P=M+0,R=M+1,F=M+2;d.push(P,R,R,F,F,P)}}else return;let m=new(Mf(d)?Ko:Zo)(d,1);m.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function mM(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,d*a,_),t.update(f,n,_))}function u(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,n,1)}function h(d,f,_,y){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,_);let p=0;for(let T=0;T<_;T++)p+=f[T]*y[T];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function _M(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gM(i,e,t){let n=new WeakMap,s=new Bt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let w=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],M=0;f===!0&&(M=1),_===!0&&(M=2),y===!0&&(M=3);let v=o.attributes.position.count*M,P=1;v>e.maxTextureSize&&(P=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let R=new Float32Array(v*P*4*h),F=new $o(R,v,P,h);F.type=os,F.needsUpdate=!0;let L=M*4;for(let S=0;S<h;S++){let I=m[S],z=p[S],W=T[S],Q=v*P*4*S;for(let J=0;J<I.count;J++){let $=J*L;f===!0&&(s.fromBufferAttribute(I,J),R[Q+$+0]=s.x,R[Q+$+1]=s.y,R[Q+$+2]=s.z,R[Q+$+3]=0),_===!0&&(s.fromBufferAttribute(z,J),R[Q+$+4]=s.x,R[Q+$+5]=s.y,R[Q+$+6]=s.z,R[Q+$+7]=0),y===!0&&(s.fromBufferAttribute(W,J),R[Q+$+8]=s.x,R[Q+$+9]=s.y,R[Q+$+10]=s.z,R[Q+$+11]=W.itemSize===4?s.w:1)}}d={count:h,texture:F,size:new De(v,P)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let _=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function xM(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var K0=new an,F0=new nl(1,1),Q0=new $o,eg=new Rc,tg=new el,U0=[],N0=[],O0=new Float32Array(16),B0=new Float32Array(9),k0=new Float32Array(4);function so(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=U0[s];if(r===void 0&&(r=new Float32Array(s),U0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $h(i,e){let t=N0[e];t===void 0&&(t=new Int32Array(e),N0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gi(t,e))return;i.uniform2fv(this.addr,e),xi(t,e)}}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gi(t,e))return;i.uniform3fv(this.addr,e),xi(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gi(t,e))return;i.uniform4fv(this.addr,e),xi(t,e)}}function wM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xi(t,e)}else{if(gi(t,n))return;k0.set(n),i.uniformMatrix2fv(this.addr,!1,k0),xi(t,n)}}function MM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xi(t,e)}else{if(gi(t,n))return;B0.set(n),i.uniformMatrix3fv(this.addr,!1,B0),xi(t,n)}}function EM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xi(t,e)}else{if(gi(t,n))return;O0.set(n),i.uniformMatrix4fv(this.addr,!1,O0),xi(t,n)}}function TM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gi(t,e))return;i.uniform2iv(this.addr,e),xi(t,e)}}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gi(t,e))return;i.uniform3iv(this.addr,e),xi(t,e)}}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gi(t,e))return;i.uniform4iv(this.addr,e),xi(t,e)}}function PM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gi(t,e))return;i.uniform2uiv(this.addr,e),xi(t,e)}}function DM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gi(t,e))return;i.uniform3uiv(this.addr,e),xi(t,e)}}function LM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gi(t,e))return;i.uniform4uiv(this.addr,e),xi(t,e)}}function FM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(F0.compareFunction=Sf,r=F0):r=K0,t.setTexture2D(e||r,s)}function UM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||eg,s)}function NM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||tg,s)}function OM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Q0,s)}function BM(i){switch(i){case 5126:return yM;case 35664:return vM;case 35665:return bM;case 35666:return SM;case 35674:return wM;case 35675:return MM;case 35676:return EM;case 5124:case 35670:return TM;case 35667:case 35671:return AM;case 35668:case 35672:return CM;case 35669:case 35673:return RM;case 5125:return PM;case 36294:return IM;case 36295:return DM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return OM}}function kM(i,e){i.uniform1fv(this.addr,e)}function zM(i,e){let t=so(e,this.size,2);i.uniform2fv(this.addr,t)}function HM(i,e){let t=so(e,this.size,3);i.uniform3fv(this.addr,t)}function VM(i,e){let t=so(e,this.size,4);i.uniform4fv(this.addr,t)}function GM(i,e){let t=so(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function WM(i,e){let t=so(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qM(i,e){let t=so(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function XM(i,e){i.uniform1iv(this.addr,e)}function YM(i,e){i.uniform2iv(this.addr,e)}function jM(i,e){i.uniform3iv(this.addr,e)}function $M(i,e){i.uniform4iv(this.addr,e)}function JM(i,e){i.uniform1uiv(this.addr,e)}function ZM(i,e){i.uniform2uiv(this.addr,e)}function KM(i,e){i.uniform3uiv(this.addr,e)}function QM(i,e){i.uniform4uiv(this.addr,e)}function eE(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||K0,r[a])}function tE(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||eg,r[a])}function iE(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||tg,r[a])}function nE(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Q0,r[a])}function sE(i){switch(i){case 5126:return kM;case 35664:return zM;case 35665:return HM;case 35666:return VM;case 35674:return GM;case 35675:return WM;case 35676:return qM;case 5124:case 35670:return XM;case 35667:case 35671:return YM;case 35668:case 35672:return jM;case 35669:case 35673:return $M;case 5125:return JM;case 36294:return ZM;case 36295:return KM;case 36296:return QM;case 35678:case 36198:case 36298:case 36306:case 35682:return eE;case 35679:case 36299:case 36307:return tE;case 35680:case 36300:case 36308:case 36293:return iE;case 36289:case 36303:case 36311:case 36292:return nE}}var Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=BM(t.type)}},Of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sE(t.type)}},Bf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Uf=/(\w+)(\])?(\[|\.)?/g;function z0(i,e){i.seq.push(e),i.map[e.id]=e}function rE(i,e,t){let n=i.name,s=n.length;for(Uf.lastIndex=0;;){let r=Uf.exec(n),a=Uf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){z0(t,l===void 0?new Nf(o,i,e):new Of(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Bf(o),z0(t,h)),t=h}}}var no=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);rE(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function H0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var aE=37297,oE=0;function lE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var V0=new Tt;function cE(i){Ut._getMatrix(V0,Ut.workingColorSpace,i);let e=`mat3( ${V0.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case qo:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function G0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+lE(i.getShaderSource(e),o)}else return r}function hE(i,e){let t=cE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uE(i,e){let t;switch(e){case i0:t="Linear";break;case n0:t="Reinhard";break;case s0:t="Cineon";break;case ah:t="ACESFilmic";break;case a0:t="AgX";break;case o0:t="Neutral";break;case r0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xh=new N;function dE(){Ut.getLuminanceCoefficients(Xh);let i=Xh.x.toFixed(4),e=Xh.y.toFixed(4),t=Xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function pE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function El(i){return i!==""}function W0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function q0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _E=/^[ \t]*#include +<([\w\d./]+)>/gm;function kf(i){return i.replace(_E,xE)}var gE=new Map;function xE(i,e){let t=Rt[e];if(t===void 0){let n=gE.get(e);if(n!==void 0)t=Rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kf(t)}var yE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(i){return i.replace(yE,vE)}function vE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Y0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function bE(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===of?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===as&&(e="SHADOWMAP_TYPE_VSM"),e}function SE(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $r:case Jr:e="ENVMAP_TYPE_CUBE";break;case yl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wE(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Jr:e="ENVMAP_MODE_REFRACTION";break}return e}function ME(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uf:e="ENVMAP_BLENDING_MULTIPLY";break;case e0:e="ENVMAP_BLENDING_MIX";break;case t0:e="ENVMAP_BLENDING_ADD";break}return e}function EE(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function TE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=bE(t),l=SE(t),u=wE(t),h=ME(t),d=EE(t),f=fE(t),_=pE(r),y=s.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(El).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(El).join(`
`),p.length>0&&(p+=`
`)):(m=[Y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),p=[Y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ns?"#define TONE_MAPPING":"",t.toneMapping!==Ns?Rt.tonemapping_pars_fragment:"",t.toneMapping!==Ns?uE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,hE("linearToOutputTexel",t.outputColorSpace),dE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(El).join(`
`)),a=kf(a),a=W0(a,t),a=q0(a,t),o=kf(o),o=W0(o,t),o=q0(o,t),a=X0(a),o=X0(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=T+m+a,v=T+p+o,P=H0(s,s.VERTEX_SHADER,M),R=H0(s,s.FRAGMENT_SHADER,v);s.attachShader(y,P),s.attachShader(y,R),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function F(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(y)||"",W=s.getShaderInfoLog(P)||"",Q=s.getShaderInfoLog(R)||"",J=z.trim(),$=W.trim(),ue=Q.trim(),ee=!0,Se=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ee=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,P,R);else{let Fe=G0(s,P,"vertex"),ze=G0(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+J+`
`+Fe+`
`+ze)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):($===""||ue==="")&&(Se=!1);Se&&(I.diagnostics={runnable:ee,programLog:J,vertexShader:{log:$,prefix:m},fragmentShader:{log:ue,prefix:p}})}s.deleteShader(P),s.deleteShader(R),L=new no(s,y),w=mE(s,y)}let L;this.getUniforms=function(){return L===void 0&&F(this),L};let w;this.getAttributes=function(){return w===void 0&&F(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,aE)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oE++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=R,this}var AE=0,zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hf(e),t.set(e,n)),n}},Hf=class{constructor(e){this.id=AE++,this.code=e,this.usedTimes=0}};function CE(i,e,t,n,s,r,a){let o=new Oa,c=new zf,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,S,I,z,W){let Q=z.fog,J=W.geometry,$=w.isMeshStandardMaterial?z.environment:null,ue=(w.isMeshStandardMaterial?t:e).get(w.envMap||$),ee=ue&&ue.mapping===yl?ue.image.height:null,Se=_[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let Fe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ze=Fe!==void 0?Fe.length:0,nt=0;J.morphAttributes.position!==void 0&&(nt=1),J.morphAttributes.normal!==void 0&&(nt=2),J.morphAttributes.color!==void 0&&(nt=3);let yt,We,Ie,G;if(Se){let pt=ls[Se];yt=pt.vertexShader,We=pt.fragmentShader}else yt=w.vertexShader,We=w.fragmentShader,c.update(w),Ie=c.getVertexShaderID(w),G=c.getFragmentShaderID(w);let le=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Te=W.isInstancedMesh===!0,Ve=W.isBatchedMesh===!0,_t=!!w.map,gt=!!w.matcap,A=!!ue,K=!!w.aoMap,ie=!!w.lightMap,te=!!w.bumpMap,se=!!w.normalMap,Ae=!!w.displacementMap,_e=!!w.emissiveMap,Ce=!!w.metalnessMap,ft=!!w.roughnessMap,ve=w.anisotropy>0,E=w.clearcoat>0,x=w.dispersion>0,V=w.iridescence>0,Y=w.sheen>0,ce=w.transmission>0,ne=ve&&!!w.anisotropyMap,Ue=E&&!!w.clearcoatMap,be=E&&!!w.clearcoatNormalMap,qe=E&&!!w.clearcoatRoughnessMap,je=V&&!!w.iridescenceMap,pe=V&&!!w.iridescenceThicknessMap,Be=Y&&!!w.sheenColorMap,et=Y&&!!w.sheenRoughnessMap,Ke=!!w.specularMap,Re=!!w.specularColorMap,xt=!!w.specularIntensityMap,U=ce&&!!w.transmissionMap,ge=ce&&!!w.thicknessMap,we=!!w.gradientMap,Ye=!!w.alphaMap,xe=w.alphaTest>0,he=!!w.alphaHash,ke=!!w.extensions,Qe=Ns;w.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let It={shaderID:Se,shaderType:w.type,shaderName:w.name,vertexShader:yt,fragmentShader:We,defines:w.defines,customVertexShaderID:Ie,customFragmentShaderID:G,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ve,batchingColor:Ve&&W._colorsTexture!==null,instancing:Te,instancingColor:Te&&W.instanceColor!==null,instancingMorph:Te&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Xr,alphaToCoverage:!!w.alphaToCoverage,map:_t,matcap:gt,envMap:A,envMapMode:A&&ue.mapping,envMapCubeUVHeight:ee,aoMap:K,lightMap:ie,bumpMap:te,normalMap:se,displacementMap:d&&Ae,emissiveMap:_e,normalMapObjectSpace:se&&w.normalMapType===u0,normalMapTangentSpace:se&&w.normalMapType===bf,metalnessMap:Ce,roughnessMap:ft,anisotropy:ve,anisotropyMap:ne,clearcoat:E,clearcoatMap:Ue,clearcoatNormalMap:be,clearcoatRoughnessMap:qe,dispersion:x,iridescence:V,iridescenceMap:je,iridescenceThicknessMap:pe,sheen:Y,sheenColorMap:Be,sheenRoughnessMap:et,specularMap:Ke,specularColorMap:Re,specularIntensityMap:xt,transmission:ce,transmissionMap:U,thicknessMap:ge,gradientMap:we,opaque:w.transparent===!1&&w.blending===Wr&&w.alphaToCoverage===!1,alphaMap:Ye,alphaTest:xe,alphaHash:he,combine:w.combine,mapUv:_t&&y(w.map.channel),aoMapUv:K&&y(w.aoMap.channel),lightMapUv:ie&&y(w.lightMap.channel),bumpMapUv:te&&y(w.bumpMap.channel),normalMapUv:se&&y(w.normalMap.channel),displacementMapUv:Ae&&y(w.displacementMap.channel),emissiveMapUv:_e&&y(w.emissiveMap.channel),metalnessMapUv:Ce&&y(w.metalnessMap.channel),roughnessMapUv:ft&&y(w.roughnessMap.channel),anisotropyMapUv:ne&&y(w.anisotropyMap.channel),clearcoatMapUv:Ue&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:be&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:et&&y(w.sheenRoughnessMap.channel),specularMapUv:Ke&&y(w.specularMap.channel),specularColorMapUv:Re&&y(w.specularColorMap.channel),specularIntensityMapUv:xt&&y(w.specularIntensityMap.channel),transmissionMapUv:U&&y(w.transmissionMap.channel),thicknessMapUv:ge&&y(w.thicknessMap.channel),alphaMapUv:Ye&&y(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(se||ve),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!J.attributes.uv&&(_t||Ye),fog:!!Q,useFog:w.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Pe,skinning:W.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:nt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:_t&&w.map.isVideoTexture===!0&&Ut.getTransfer(w.map.colorSpace)===kt,decodeVideoTextureEmissive:_e&&w.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(w.emissiveMap.colorSpace)===kt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===on,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(T(S,w),M(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function T(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let S=_[w.type],I;if(S){let z=ls[S];I=S0.clone(z.uniforms)}else I=w.uniforms;return I}function P(w,S){let I;for(let z=0,W=u.length;z<W;z++){let Q=u[z];if(Q.cacheKey===S){I=Q,++I.usedTimes;break}}return I===void 0&&(I=new TE(i,S,w,r),u.push(I)),I}function R(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function F(w){c.remove(w)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:R,releaseShaderCache:F,programs:u,dispose:L}}function RE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function PE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function j0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,f,_,y,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:_,renderOrder:h.renderOrder,z:y,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function o(h,d,f,_,y,m){let p=a(h,d,f,_,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,_,y,m){let p=a(h,d,f,_,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||PE),n.length>1&&n.sort(d||j0),s.length>1&&s.sort(d||j0)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function IE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new $0,i.set(n,[a])):s>=r.length?(a=new $0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function DE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Pt};break;case"SpotLight":t={position:new N,direction:new N,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":t={color:new Pt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function LE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var FE=0;function UE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function NE(i){let e=new DE,t=LE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Zt,a=new Zt;function o(l){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,_=0,y=0,m=0,p=0,T=0,M=0,v=0,P=0,R=0,F=0;l.sort(UE);for(let w=0,S=l.length;w<S;w++){let I=l[w],z=I.color,W=I.intensity,Q=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=z.r*W,h+=z.g*W,d+=z.b*W;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],W);F++}else if(I.isDirectionalLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ue=I.shadow,ee=t.get(I);ee.shadowIntensity=ue.intensity,ee.shadowBias=ue.bias,ee.shadowNormalBias=ue.normalBias,ee.shadowRadius=ue.radius,ee.shadowMapSize=ue.mapSize,n.directionalShadow[f]=ee,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=I.shadow.matrix,T++}n.directional[f]=$,f++}else if(I.isSpotLight){let $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(z).multiplyScalar(W),$.distance=Q,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[y]=$;let ue=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,ue.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[y]=ue.matrix,I.castShadow){let ee=t.get(I);ee.shadowIntensity=ue.intensity,ee.shadowBias=ue.bias,ee.shadowNormalBias=ue.normalBias,ee.shadowRadius=ue.radius,ee.shadowMapSize=ue.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=J,v++}y++}else if(I.isRectAreaLight){let $=e.get(I);$.color.copy(z).multiplyScalar(W),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=$,m++}else if(I.isPointLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let ue=I.shadow,ee=t.get(I);ee.shadowIntensity=ue.intensity,ee.shadowBias=ue.bias,ee.shadowNormalBias=ue.normalBias,ee.shadowRadius=ue.radius,ee.shadowMapSize=ue.mapSize,ee.shadowCameraNear=ue.camera.near,ee.shadowCameraFar=ue.camera.far,n.pointShadow[_]=ee,n.pointShadowMap[_]=J,n.pointShadowMatrix[_]=I.shadow.matrix,M++}n.point[_]=$,_++}else if(I.isHemisphereLight){let $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(W),$.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==_||L.spotLength!==y||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==T||L.numPointShadows!==M||L.numSpotShadows!==v||L.numSpotMaps!==P||L.numLightProbes!==F)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=F,L.directionalLength=f,L.pointLength=_,L.spotLength=y,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=T,L.numPointShadows=M,L.numSpotShadows=v,L.numSpotMaps=P,L.numLightProbes=F,n.version=FE++)}function c(l,u){let h=0,d=0,f=0,_=0,y=0,m=u.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){let M=l[p];if(M.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:n}}function J0(i){let e=new NE(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function OE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new J0(i),e.set(s,[o])):r>=a.length?(o=new J0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var BE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kE=`uniform sampler2D shadow_pass;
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
}`;function zE(i,e,t){let n=new ka,s=new De,r=new De,a=new Bt,o=new Oc({depthPacking:h0}),c=new Bc,l={},u=t.maxTextureSize,h={[Ds]:en,[en]:Ds,[on]:on},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:BE,fragmentShader:kE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Qi;_.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Li(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=of;let p=this.type;this.render=function(R,F,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Us),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let W=p!==as&&this.type===as,Q=p===as&&this.type!==as;for(let J=0,$=R.length;J<$;J++){let ue=R[J],ee=ue.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let Se=ee.getFrameExtents();if(s.multiply(Se),r.copy(ee.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Se.x),s.x=r.x*Se.x,ee.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Se.y),s.y=r.y*Se.y,ee.mapSize.y=r.y)),ee.map===null||W===!0||Q===!0){let ze=this.type!==as?{minFilter:An,magFilter:An}:{};ee.map!==null&&ee.map.dispose(),ee.map=new rs(s.x,s.y,ze),ee.map.texture.name=ue.name+".shadowMap",ee.camera.updateProjectionMatrix()}i.setRenderTarget(ee.map),i.clear();let Fe=ee.getViewportCount();for(let ze=0;ze<Fe;ze++){let nt=ee.getViewport(ze);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),z.viewport(a),ee.updateMatrices(ue,ze),n=ee.getFrustum(),v(F,L,ee.camera,ue,this.type)}ee.isPointLightShadow!==!0&&this.type===as&&T(ee,L),ee.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,I)};function T(R,F){let L=e.update(y);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new rs(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(F,null,L,d,y,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(F,null,L,f,y,null)}function M(R,F,L,w){let S=null,I=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)S=I;else if(S=L.isPointLight===!0?c:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let z=S.uuid,W=F.uuid,Q=l[z];Q===void 0&&(Q={},l[z]=Q);let J=Q[W];J===void 0&&(J=S.clone(),Q[W]=J,F.addEventListener("dispose",P)),S=J}if(S.visible=F.visible,S.wireframe=F.wireframe,w===as?S.side=F.shadowSide!==null?F.shadowSide:F.side:S.side=F.shadowSide!==null?F.shadowSide:h[F.side],S.alphaMap=F.alphaMap,S.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,S.map=F.map,S.clipShadows=F.clipShadows,S.clippingPlanes=F.clippingPlanes,S.clipIntersection=F.clipIntersection,S.displacementMap=F.displacementMap,S.displacementScale=F.displacementScale,S.displacementBias=F.displacementBias,S.wireframeLinewidth=F.wireframeLinewidth,S.linewidth=F.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=i.properties.get(S);z.light=L}return S}function v(R,F,L,w,S){if(R.visible===!1)return;if(R.layers.test(F.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===as)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);let W=e.update(R),Q=R.material;if(Array.isArray(Q)){let J=W.groups;for(let $=0,ue=J.length;$<ue;$++){let ee=J[$],Se=Q[ee.materialIndex];if(Se&&Se.visible){let Fe=M(R,Se,w,S);R.onBeforeShadow(i,R,F,L,W,Fe,ee),i.renderBufferDirect(L,null,W,Fe,R,ee),R.onAfterShadow(i,R,F,L,W,Fe,ee)}}}else if(Q.visible){let J=M(R,Q,w,S);R.onBeforeShadow(i,R,F,L,W,J,null),i.renderBufferDirect(L,null,W,J,R,null),R.onAfterShadow(i,R,F,L,W,J,null)}}let z=R.children;for(let W=0,Q=z.length;W<Q;W++)v(z[W],F,L,w,S)}function P(R){R.target.removeEventListener("dispose",P);for(let L in l){let w=l[L],S=R.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var HE={[Qc]:eh,[th]:sh,[ih]:rh,[qr]:nh,[eh]:Qc,[sh]:th,[rh]:ih,[nh]:qr};function VE(i,e){function t(){let U=!1,ge=new Bt,we=null,Ye=new Bt(0,0,0,0);return{setMask:function(xe){we!==xe&&!U&&(i.colorMask(xe,xe,xe,xe),we=xe)},setLocked:function(xe){U=xe},setClear:function(xe,he,ke,Qe,It){It===!0&&(xe*=Qe,he*=Qe,ke*=Qe),ge.set(xe,he,ke,Qe),Ye.equals(ge)===!1&&(i.clearColor(xe,he,ke,Qe),Ye.copy(ge))},reset:function(){U=!1,we=null,Ye.set(-1,0,0,0)}}}function n(){let U=!1,ge=!1,we=null,Ye=null,xe=null;return{setReversed:function(he){if(ge!==he){let ke=e.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ge=he;let Qe=xe;xe=null,this.setClear(Qe)}},getReversed:function(){return ge},setTest:function(he){he?le(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(he){we!==he&&!U&&(i.depthMask(he),we=he)},setFunc:function(he){if(ge&&(he=HE[he]),Ye!==he){switch(he){case Qc:i.depthFunc(i.NEVER);break;case eh:i.depthFunc(i.ALWAYS);break;case th:i.depthFunc(i.LESS);break;case qr:i.depthFunc(i.LEQUAL);break;case ih:i.depthFunc(i.EQUAL);break;case nh:i.depthFunc(i.GEQUAL);break;case sh:i.depthFunc(i.GREATER);break;case rh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ye=he}},setLocked:function(he){U=he},setClear:function(he){xe!==he&&(ge&&(he=1-he),i.clearDepth(he),xe=he)},reset:function(){U=!1,we=null,Ye=null,xe=null,ge=!1}}}function s(){let U=!1,ge=null,we=null,Ye=null,xe=null,he=null,ke=null,Qe=null,It=null;return{setTest:function(pt){U||(pt?le(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(pt){ge!==pt&&!U&&(i.stencilMask(pt),ge=pt)},setFunc:function(pt,$t,mi){(we!==pt||Ye!==$t||xe!==mi)&&(i.stencilFunc(pt,$t,mi),we=pt,Ye=$t,xe=mi)},setOp:function(pt,$t,mi){(he!==pt||ke!==$t||Qe!==mi)&&(i.stencilOp(pt,$t,mi),he=pt,ke=$t,Qe=mi)},setLocked:function(pt){U=pt},setClear:function(pt){It!==pt&&(i.clearStencil(pt),It=pt)},reset:function(){U=!1,ge=null,we=null,Ye=null,xe=null,he=null,ke=null,Qe=null,It=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],_=null,y=!1,m=null,p=null,T=null,M=null,v=null,P=null,R=null,F=new Pt(0,0,0),L=0,w=!1,S=null,I=null,z=null,W=null,Q=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ue=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ee)[1]),$=ue>=1):ee.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),$=ue>=2);let Se=null,Fe={},ze=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),yt=new Bt().fromArray(ze),We=new Bt().fromArray(nt);function Ie(U,ge,we,Ye){let xe=new Uint8Array(4),he=i.createTexture();i.bindTexture(U,he),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<we;ke++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Ye,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(ge+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return he}let G={};G[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(qr),te(!1),se(af),le(i.CULL_FACE),K(Us);function le(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Pe(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Te(U,ge){return h[U]!==ge?(i.bindFramebuffer(U,ge),h[U]=ge,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ge),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ve(U,ge){let we=f,Ye=!1;if(U){we=d.get(ge),we===void 0&&(we=[],d.set(ge,we));let xe=U.textures;if(we.length!==xe.length||we[0]!==i.COLOR_ATTACHMENT0){for(let he=0,ke=xe.length;he<ke;he++)we[he]=i.COLOR_ATTACHMENT0+he;we.length=xe.length,Ye=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Ye=!0);Ye&&i.drawBuffers(we)}function _t(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let gt={[or]:i.FUNC_ADD,[O_]:i.FUNC_SUBTRACT,[B_]:i.FUNC_REVERSE_SUBTRACT};gt[k_]=i.MIN,gt[z_]=i.MAX;let A={[H_]:i.ZERO,[V_]:i.ONE,[G_]:i.SRC_COLOR,[wc]:i.SRC_ALPHA,[$_]:i.SRC_ALPHA_SATURATE,[Y_]:i.DST_COLOR,[q_]:i.DST_ALPHA,[W_]:i.ONE_MINUS_SRC_COLOR,[Mc]:i.ONE_MINUS_SRC_ALPHA,[j_]:i.ONE_MINUS_DST_COLOR,[X_]:i.ONE_MINUS_DST_ALPHA,[J_]:i.CONSTANT_COLOR,[Z_]:i.ONE_MINUS_CONSTANT_COLOR,[K_]:i.CONSTANT_ALPHA,[Q_]:i.ONE_MINUS_CONSTANT_ALPHA};function K(U,ge,we,Ye,xe,he,ke,Qe,It,pt){if(U===Us){y===!0&&(Pe(i.BLEND),y=!1);return}if(y===!1&&(le(i.BLEND),y=!0),U!==N_){if(U!==m||pt!==w){if((p!==or||v!==or)&&(i.blendEquation(i.FUNC_ADD),p=or,v=or),pt)switch(U){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lf:i.blendFunc(i.ONE,i.ONE);break;case cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,M=null,P=null,R=null,F.set(0,0,0),L=0,m=U,w=pt}return}xe=xe||ge,he=he||we,ke=ke||Ye,(ge!==p||xe!==v)&&(i.blendEquationSeparate(gt[ge],gt[xe]),p=ge,v=xe),(we!==T||Ye!==M||he!==P||ke!==R)&&(i.blendFuncSeparate(A[we],A[Ye],A[he],A[ke]),T=we,M=Ye,P=he,R=ke),(Qe.equals(F)===!1||It!==L)&&(i.blendColor(Qe.r,Qe.g,Qe.b,It),F.copy(Qe),L=It),m=U,w=!1}function ie(U,ge){U.side===on?Pe(i.CULL_FACE):le(i.CULL_FACE);let we=U.side===en;ge&&(we=!we),te(we),U.blending===Wr&&U.transparent===!1?K(Us):K(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ye=U.stencilWrite;o.setTest(Ye),Ye&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function se(U){U!==F_?(le(i.CULL_FACE),U!==I&&(U===af?i.cullFace(i.BACK):U===U_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),I=U}function Ae(U){U!==z&&($&&i.lineWidth(U),z=U)}function _e(U,ge,we){U?(le(i.POLYGON_OFFSET_FILL),(W!==ge||Q!==we)&&(i.polygonOffset(ge,we),W=ge,Q=we)):Pe(i.POLYGON_OFFSET_FILL)}function Ce(U){U?le(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function ft(U){U===void 0&&(U=i.TEXTURE0+J-1),Se!==U&&(i.activeTexture(U),Se=U)}function ve(U,ge,we){we===void 0&&(Se===null?we=i.TEXTURE0+J-1:we=Se);let Ye=Fe[we];Ye===void 0&&(Ye={type:void 0,texture:void 0},Fe[we]=Ye),(Ye.type!==U||Ye.texture!==ge)&&(Se!==we&&(i.activeTexture(we),Se=we),i.bindTexture(U,ge||G[U]),Ye.type=U,Ye.texture=ge)}function E(){let U=Fe[Se];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function je(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(U){yt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),yt.copy(U))}function et(U){We.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),We.copy(U))}function Ke(U,ge){let we=l.get(ge);we===void 0&&(we=new WeakMap,l.set(ge,we));let Ye=we.get(U);Ye===void 0&&(Ye=i.getUniformBlockIndex(ge,U.name),we.set(U,Ye))}function Re(U,ge){let Ye=l.get(ge).get(U);c.get(ge)!==Ye&&(i.uniformBlockBinding(ge,Ye,U.__bindingPointIndex),c.set(ge,Ye))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Se=null,Fe={},h={},d=new WeakMap,f=[],_=null,y=!1,m=null,p=null,T=null,M=null,v=null,P=null,R=null,F=new Pt(0,0,0),L=0,w=!1,S=null,I=null,z=null,W=null,Q=null,yt.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Pe,bindFramebuffer:Te,drawBuffers:Ve,useProgram:_t,setBlending:K,setMaterial:ie,setFlipSided:te,setCullFace:se,setLineWidth:Ae,setPolygonOffset:_e,setScissorTest:Ce,activeTexture:ft,bindTexture:ve,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:V,texImage2D:je,texImage3D:pe,updateUBOMapping:Ke,uniformBlockBinding:Re,texStorage2D:be,texStorage3D:qe,texSubImage2D:Y,texSubImage3D:ce,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ue,scissor:Be,viewport:et,reset:xt}}function GE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,x){return f?new OffscreenCanvas(E,x):jo("canvas")}function y(E,x,V){let Y=1,ce=ve(E);if((ce.width>V||ce.height>V)&&(Y=V/Math.max(ce.width,ce.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ne=Math.floor(Y*ce.width),Ue=Math.floor(Y*ce.height);h===void 0&&(h=_(ne,Ue));let be=x?_(ne,Ue):h;return be.width=ne,be.height=Ue,be.getContext("2d").drawImage(E,0,0,ne,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ne+"x"+Ue+")."),be}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,x,V,Y,ce=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ne=x;if(x===i.RED&&(V===i.FLOAT&&(ne=i.R32F),V===i.HALF_FLOAT&&(ne=i.R16F),V===i.UNSIGNED_BYTE&&(ne=i.R8)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.R8UI),V===i.UNSIGNED_SHORT&&(ne=i.R16UI),V===i.UNSIGNED_INT&&(ne=i.R32UI),V===i.BYTE&&(ne=i.R8I),V===i.SHORT&&(ne=i.R16I),V===i.INT&&(ne=i.R32I)),x===i.RG&&(V===i.FLOAT&&(ne=i.RG32F),V===i.HALF_FLOAT&&(ne=i.RG16F),V===i.UNSIGNED_BYTE&&(ne=i.RG8)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RG8UI),V===i.UNSIGNED_SHORT&&(ne=i.RG16UI),V===i.UNSIGNED_INT&&(ne=i.RG32UI),V===i.BYTE&&(ne=i.RG8I),V===i.SHORT&&(ne=i.RG16I),V===i.INT&&(ne=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),V===i.UNSIGNED_INT&&(ne=i.RGB32UI),V===i.BYTE&&(ne=i.RGB8I),V===i.SHORT&&(ne=i.RGB16I),V===i.INT&&(ne=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),V===i.UNSIGNED_INT&&(ne=i.RGBA32UI),V===i.BYTE&&(ne=i.RGBA8I),V===i.SHORT&&(ne=i.RGBA16I),V===i.INT&&(ne=i.RGBA32I)),x===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),x===i.RGBA){let Ue=ce?qo:Ut.getTransfer(Y);V===i.FLOAT&&(ne=i.RGBA32F),V===i.HALF_FLOAT&&(ne=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ne=Ue===kt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(E,x){let V;return E?x===null||x===mr||x===Ka?V=i.DEPTH24_STENCIL8:x===os?V=i.DEPTH32F_STENCIL8:x===Ja&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===mr||x===Ka?V=i.DEPTH_COMPONENT24:x===os?V=i.DEPTH_COMPONENT32F:x===Ja&&(V=i.DEPTH_COMPONENT16),V}function P(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==An&&E.minFilter!==rn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function R(E){let x=E.target;x.removeEventListener("dispose",R),L(x),x.isVideoTexture&&u.delete(x)}function F(E){let x=E.target;x.removeEventListener("dispose",F),S(x)}function L(E){let x=n.get(E);if(x.__webglInit===void 0)return;let V=E.source,Y=d.get(V);if(Y){let ce=Y[x.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&w(E),Object.keys(Y).length===0&&d.delete(V)}n.remove(E)}function w(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let V=E.source,Y=d.get(V);delete Y[x.__cacheKey],a.memory.textures--}function S(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let ce=0;ce<x.__webglFramebuffer[Y].length;ce++)i.deleteFramebuffer(x.__webglFramebuffer[Y][ce]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let V=E.textures;for(let Y=0,ce=V.length;Y<ce;Y++){let ne=n.get(V[Y]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(V[Y])}n.remove(E)}let I=0;function z(){I=0}function W(){let E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function Q(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function J(E,x){let V=n.get(E);if(E.isVideoTexture&&Ce(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(V,E,x);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function $(E,x){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){G(V,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function ue(E,x){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){G(V,E,x);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function ee(E,x){let V=n.get(E);if(E.version>0&&V.__version!==E.version){le(V,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}let Se={[Da]:i.REPEAT,[ar]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},Fe={[An]:i.NEAREST,[l0]:i.NEAREST_MIPMAP_NEAREST,[vl]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[ch]:i.LINEAR_MIPMAP_NEAREST,[pr]:i.LINEAR_MIPMAP_LINEAR},ze={[d0]:i.NEVER,[x0]:i.ALWAYS,[f0]:i.LESS,[Sf]:i.LEQUAL,[p0]:i.EQUAL,[g0]:i.GEQUAL,[m0]:i.GREATER,[_0]:i.NOTEQUAL};function nt(E,x){if(x.type===os&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===rn||x.magFilter===ch||x.magFilter===vl||x.magFilter===pr||x.minFilter===rn||x.minFilter===ch||x.minFilter===vl||x.minFilter===pr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Se[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Se[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Se[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Fe[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Fe[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ze[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===An||x.minFilter!==vl&&x.minFilter!==pr||x.type===os&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function yt(E,x){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",R));let Y=x.source,ce=d.get(Y);ce===void 0&&(ce={},d.set(Y,ce));let ne=Q(x);if(ne!==E.__cacheKey){ce[ne]===void 0&&(ce[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ce[ne].usedTimes++;let Ue=ce[E.__cacheKey];Ue!==void 0&&(ce[E.__cacheKey].usedTimes--,Ue.usedTimes===0&&w(x)),E.__cacheKey=ne,E.__webglTexture=ce[ne].texture}return V}function We(E,x,V){return Math.floor(Math.floor(E/V)/x)}function Ie(E,x,V,Y){let ne=E.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,V,Y,x.data);else{ne.sort((pe,Be)=>pe.start-Be.start);let Ue=0;for(let pe=1;pe<ne.length;pe++){let Be=ne[Ue],et=ne[pe],Ke=Be.start+Be.count,Re=We(et.start,x.width,4),xt=We(Be.start,x.width,4);et.start<=Ke+1&&Re===xt&&We(et.start+et.count-1,x.width,4)===Re?Be.count=Math.max(Be.count,et.start+et.count-Be.start):(++Ue,ne[Ue]=et)}ne.length=Ue+1;let be=i.getParameter(i.UNPACK_ROW_LENGTH),qe=i.getParameter(i.UNPACK_SKIP_PIXELS),je=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let pe=0,Be=ne.length;pe<Be;pe++){let et=ne[pe],Ke=Math.floor(et.start/4),Re=Math.ceil(et.count/4),xt=Ke%x.width,U=Math.floor(Ke/x.width),ge=Re,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,xt,U,ge,we,V,Y,x.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,je)}}function G(E,x,V){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let ce=yt(E,x),ne=x.source;t.bindTexture(Y,E.__webglTexture,i.TEXTURE0+V);let Ue=n.get(ne);if(ne.version!==Ue.__version||ce===!0){t.activeTexture(i.TEXTURE0+V);let be=Ut.getPrimaries(Ut.workingColorSpace),qe=x.colorSpace===Os?null:Ut.getPrimaries(x.colorSpace),je=x.colorSpace===Os||be===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let pe=y(x.image,!1,s.maxTextureSize);pe=ft(x,pe);let Be=r.convert(x.format,x.colorSpace),et=r.convert(x.type),Ke=M(x.internalFormat,Be,et,x.colorSpace,x.isVideoTexture);nt(Y,x);let Re,xt=x.mipmaps,U=x.isVideoTexture!==!0,ge=Ue.__version===void 0||ce===!0,we=ne.dataReady,Ye=P(x,pe);if(x.isDepthTexture)Ke=v(x.format===Qa,x.type),ge&&(U?t.texStorage2D(i.TEXTURE_2D,1,Ke,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Ke,pe.width,pe.height,0,Be,et,null));else if(x.isDataTexture)if(xt.length>0){U&&ge&&t.texStorage2D(i.TEXTURE_2D,Ye,Ke,xt[0].width,xt[0].height);for(let xe=0,he=xt.length;xe<he;xe++)Re=xt[xe],U?we&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Re.width,Re.height,Be,et,Re.data):t.texImage2D(i.TEXTURE_2D,xe,Ke,Re.width,Re.height,0,Be,et,Re.data);x.generateMipmaps=!1}else U?(ge&&t.texStorage2D(i.TEXTURE_2D,Ye,Ke,pe.width,pe.height),we&&Ie(x,pe,Be,et)):t.texImage2D(i.TEXTURE_2D,0,Ke,pe.width,pe.height,0,Be,et,pe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Ke,xt[0].width,xt[0].height,pe.depth);for(let xe=0,he=xt.length;xe<he;xe++)if(Re=xt[xe],x.format!==Pn)if(Be!==null)if(U){if(we)if(x.layerUpdates.size>0){let ke=Rf(Re.width,Re.height,x.format,x.type);for(let Qe of x.layerUpdates){let It=Re.data.subarray(Qe*ke/Re.data.BYTES_PER_ELEMENT,(Qe+1)*ke/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Qe,Re.width,Re.height,1,Be,It)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,pe.depth,Be,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Ke,Re.width,Re.height,pe.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,pe.depth,Be,et,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Ke,Re.width,Re.height,pe.depth,0,Be,et,Re.data)}else{U&&ge&&t.texStorage2D(i.TEXTURE_2D,Ye,Ke,xt[0].width,xt[0].height);for(let xe=0,he=xt.length;xe<he;xe++)Re=xt[xe],x.format!==Pn?Be!==null?U?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Re.width,Re.height,Be,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Ke,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?we&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Re.width,Re.height,Be,et,Re.data):t.texImage2D(i.TEXTURE_2D,xe,Ke,Re.width,Re.height,0,Be,et,Re.data)}else if(x.isDataArrayTexture)if(U){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Ke,pe.width,pe.height,pe.depth),we)if(x.layerUpdates.size>0){let xe=Rf(pe.width,pe.height,x.format,x.type);for(let he of x.layerUpdates){let ke=pe.data.subarray(he*xe/pe.data.BYTES_PER_ELEMENT,(he+1)*xe/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,pe.width,pe.height,1,Be,et,ke)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Be,et,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ke,pe.width,pe.height,pe.depth,0,Be,et,pe.data);else if(x.isData3DTexture)U?(ge&&t.texStorage3D(i.TEXTURE_3D,Ye,Ke,pe.width,pe.height,pe.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Be,et,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Ke,pe.width,pe.height,pe.depth,0,Be,et,pe.data);else if(x.isFramebufferTexture){if(ge)if(U)t.texStorage2D(i.TEXTURE_2D,Ye,Ke,pe.width,pe.height);else{let xe=pe.width,he=pe.height;for(let ke=0;ke<Ye;ke++)t.texImage2D(i.TEXTURE_2D,ke,Ke,xe,he,0,Be,et,null),xe>>=1,he>>=1}}else if(xt.length>0){if(U&&ge){let xe=ve(xt[0]);t.texStorage2D(i.TEXTURE_2D,Ye,Ke,xe.width,xe.height)}for(let xe=0,he=xt.length;xe<he;xe++)Re=xt[xe],U?we&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Be,et,Re):t.texImage2D(i.TEXTURE_2D,xe,Ke,Be,et,Re);x.generateMipmaps=!1}else if(U){if(ge){let xe=ve(pe);t.texStorage2D(i.TEXTURE_2D,Ye,Ke,xe.width,xe.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,et,pe)}else t.texImage2D(i.TEXTURE_2D,0,Ke,Be,et,pe);m(x)&&p(Y),Ue.__version=ne.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function le(E,x,V){if(x.image.length!==6)return;let Y=yt(E,x),ce=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let ne=n.get(ce);if(ce.version!==ne.__version||Y===!0){t.activeTexture(i.TEXTURE0+V);let Ue=Ut.getPrimaries(Ut.workingColorSpace),be=x.colorSpace===Os?null:Ut.getPrimaries(x.colorSpace),qe=x.colorSpace===Os||Ue===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let je=x.isCompressedTexture||x.image[0].isCompressedTexture,pe=x.image[0]&&x.image[0].isDataTexture,Be=[];for(let he=0;he<6;he++)!je&&!pe?Be[he]=y(x.image[he],!0,s.maxCubemapSize):Be[he]=pe?x.image[he].image:x.image[he],Be[he]=ft(x,Be[he]);let et=Be[0],Ke=r.convert(x.format,x.colorSpace),Re=r.convert(x.type),xt=M(x.internalFormat,Ke,Re,x.colorSpace),U=x.isVideoTexture!==!0,ge=ne.__version===void 0||Y===!0,we=ce.dataReady,Ye=P(x,et);nt(i.TEXTURE_CUBE_MAP,x);let xe;if(je){U&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,xt,et.width,et.height);for(let he=0;he<6;he++){xe=Be[he].mipmaps;for(let ke=0;ke<xe.length;ke++){let Qe=xe[ke];x.format!==Pn?Ke!==null?U?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,Qe.width,Qe.height,Ke,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,xt,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,Qe.width,Qe.height,Ke,Re,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,xt,Qe.width,Qe.height,0,Ke,Re,Qe.data)}}}else{if(xe=x.mipmaps,U&&ge){xe.length>0&&Ye++;let he=ve(Be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,xt,he.width,he.height)}for(let he=0;he<6;he++)if(pe){U?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Be[he].width,Be[he].height,Ke,Re,Be[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,xt,Be[he].width,Be[he].height,0,Ke,Re,Be[he].data);for(let ke=0;ke<xe.length;ke++){let It=xe[ke].image[he].image;U?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,It.width,It.height,Ke,Re,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,xt,It.width,It.height,0,Ke,Re,It.data)}}else{U?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ke,Re,Be[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,xt,Ke,Re,Be[he]);for(let ke=0;ke<xe.length;ke++){let Qe=xe[ke];U?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,Ke,Re,Qe.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,xt,Ke,Re,Qe.image[he])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),ne.__version=ce.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Pe(E,x,V,Y,ce,ne){let Ue=r.convert(V.format,V.colorSpace),be=r.convert(V.type),qe=M(V.internalFormat,Ue,be,V.colorSpace),je=n.get(x),pe=n.get(V);if(pe.__renderTarget=x,!je.__hasExternalTextures){let Be=Math.max(1,x.width>>ne),et=Math.max(1,x.height>>ne);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ne,qe,Be,et,x.depth,0,Ue,be,null):t.texImage2D(ce,ne,qe,Be,et,0,Ue,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ce,pe.__webglTexture,0,Ae(x)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ce,pe.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(E,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let Y=x.depthTexture,ce=Y&&Y.isDepthTexture?Y.type:null,ne=v(x.stencilBuffer,ce),Ue=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=Ae(x);_e(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ne,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ne,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ne,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,E)}else{let Y=x.textures;for(let ce=0;ce<Y.length;ce++){let ne=Y[ce],Ue=r.convert(ne.format,ne.colorSpace),be=r.convert(ne.type),qe=M(ne.internalFormat,Ue,be,ne.colorSpace),je=Ae(x);V&&_e(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,qe,x.width,x.height):_e(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,qe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,qe,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);let ce=Y.__webglTexture,ne=Ae(x);if(x.depthTexture.format===La)_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(x.depthTexture.format===Qa)_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function _t(E){let x=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let ce=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",ce)};Y.addEventListener("dispose",ce),x.__depthDisposeCallback=ce}x.__boundDepthTexture=Y}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Y=E.texture.mipmaps;Y&&Y.length>0?Ve(x.__webglFramebuffer[0],E):Ve(x.__webglFramebuffer,E)}else if(V){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),Te(x.__webglDepthbuffer[Y],E,!1);else{let ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ne)}}else{let Y=E.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Te(x.__webglDepthbuffer,E,!1);else{let ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(E,x,V){let Y=n.get(E);x!==void 0&&Pe(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&_t(E)}function A(E){let x=E.texture,V=n.get(E),Y=n.get(x);E.addEventListener("dispose",F);let ce=E.textures,ne=E.isWebGLCubeRenderTarget===!0,Ue=ce.length>1;if(Ue||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),ne){V.__webglFramebuffer=[];for(let be=0;be<6;be++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[be]=[];for(let qe=0;qe<x.mipmaps.length;qe++)V.__webglFramebuffer[be][qe]=i.createFramebuffer()}else V.__webglFramebuffer[be]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let be=0;be<x.mipmaps.length;be++)V.__webglFramebuffer[be]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let be=0,qe=ce.length;be<qe;be++){let je=n.get(ce[be]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&_e(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let be=0;be<ce.length;be++){let qe=ce[be];V.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[be]);let je=r.convert(qe.format,qe.colorSpace),pe=r.convert(qe.type),Be=M(qe.internalFormat,je,pe,qe.colorSpace,E.isXRRenderTarget===!0),et=Ae(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,Be,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,V.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),nt(i.TEXTURE_CUBE_MAP,x);for(let be=0;be<6;be++)if(x.mipmaps&&x.mipmaps.length>0)for(let qe=0;qe<x.mipmaps.length;qe++)Pe(V.__webglFramebuffer[be][qe],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe);else Pe(V.__webglFramebuffer[be],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(x)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let be=0,qe=ce.length;be<qe;be++){let je=ce[be],pe=n.get(je),Be=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Be=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Be,pe.__webglTexture),nt(Be,je),Pe(V.__webglFramebuffer,E,je,i.COLOR_ATTACHMENT0+be,Be,0),m(je)&&p(Be)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(be=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,Y.__webglTexture),nt(be,x),x.mipmaps&&x.mipmaps.length>0)for(let qe=0;qe<x.mipmaps.length;qe++)Pe(V.__webglFramebuffer[qe],E,x,i.COLOR_ATTACHMENT0,be,qe);else Pe(V.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,be,0);m(x)&&p(be),t.unbindTexture()}E.depthBuffer&&_t(E)}function K(E){let x=E.textures;for(let V=0,Y=x.length;V<Y;V++){let ce=x[V];if(m(ce)){let ne=T(E),Ue=n.get(ce).__webglTexture;t.bindTexture(ne,Ue),p(ne),t.unbindTexture()}}}let ie=[],te=[];function se(E){if(E.samples>0){if(_e(E)===!1){let x=E.textures,V=E.width,Y=E.height,ce=i.COLOR_BUFFER_BIT,ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(E),be=x.length>1;if(be)for(let je=0;je<x.length;je++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+je,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+je,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let qe=E.texture.mipmaps;qe&&qe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let je=0;je<x.length;je++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[je]);let pe=n.get(x[je]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,ce,i.NEAREST),c===!0&&(ie.length=0,te.length=0,ie.push(i.COLOR_ATTACHMENT0+je),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ie.push(ne),te.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let je=0;je<x.length;je++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+je,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[je]);let pe=n.get(x[je]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+je,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ae(E){return Math.min(s.maxSamples,E.samples)}function _e(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ce(E){let x=a.render.frame;u.get(E)!==x&&(u.set(E,x),E.update())}function ft(E,x){let V=E.colorSpace,Y=E.format,ce=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Xr&&V!==Os&&(Ut.getTransfer(V)===kt?(Y!==Pn||ce!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),x}function ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=z,this.setTexture2D=J,this.setTexture2DArray=$,this.setTexture3D=ue,this.setTextureCube=ee,this.rebindTextures=gt,this.setupRenderTarget=A,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=_e}function WE(i,e){function t(n,s=Os){let r,a=Ut.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===uh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ff)return i.BYTE;if(n===pf)return i.SHORT;if(n===Ja)return i.UNSIGNED_SHORT;if(n===hh)return i.INT;if(n===mr)return i.UNSIGNED_INT;if(n===os)return i.FLOAT;if(n===Za)return i.HALF_FLOAT;if(n===gf)return i.ALPHA;if(n===xf)return i.RGB;if(n===Pn)return i.RGBA;if(n===La)return i.DEPTH_COMPONENT;if(n===Qa)return i.DEPTH_STENCIL;if(n===yf)return i.RED;if(n===fh)return i.RED_INTEGER;if(n===vf)return i.RG;if(n===ph)return i.RG_INTEGER;if(n===mh)return i.RGBA_INTEGER;if(n===bl||n===Sl||n===wl||n===Ml)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_h||n===gh||n===xh||n===yh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vh||n===bh||n===Sh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vh||n===bh)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wh||n===Mh||n===Eh||n===Th||n===Ah||n===Ch||n===Rh||n===Ph||n===Ih||n===Dh||n===Lh||n===Fh||n===Uh||n===Nh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Th)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ah)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ch)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ph)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ih)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oh||n===Bh||n===kh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oh)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zh||n===Hh||n===Vh||n===Gh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ka?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XE=`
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

}`,Vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:qE,fragmentShader:XE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Li(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gf=class extends Ls{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,_=null,y=typeof XRWebGLBinding<"u",m=new Vf,p={},T=t.getContextAttributes(),M=null,v=null,P=[],R=[],F=new De,L=null,w=new wi;w.viewport=new Bt;let S=new wi;S.viewport=new Bt;let I=[w,S],z=new Jc,W=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let le=P[G];return le===void 0&&(le=new Ba,P[G]=le),le.getTargetRaySpace()},this.getControllerGrip=function(G){let le=P[G];return le===void 0&&(le=new Ba,P[G]=le),le.getGripSpace()},this.getHand=function(G){let le=P[G];return le===void 0&&(le=new Ba,P[G]=le),le.getHandSpace()};function J(G){let le=R.indexOf(G.inputSource);if(le===-1)return;let Pe=P[le];Pe!==void 0&&(Pe.update(G.inputSource,G.frame,l||a),Pe.dispatchEvent({type:G.type,data:G.inputSource}))}function $(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ue);for(let G=0;G<P.length;G++){let le=R[G];le!==null&&(R[G]=null,P[G].disconnect(le))}W=null,Q=null,m.reset();for(let G in p)delete p[G];e.setRenderTarget(M),f=null,d=null,h=null,s=null,v=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ue),T.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(F),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Te=null,Ve=null;T.depth&&(Ve=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=T.stencil?Qa:La,Te=T.stencil?Ka:mr);let _t={colorFormat:t.RGBA8,depthFormat:Ve,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new rs(d.textureWidth,d.textureHeight,{format:Pn,type:jn,depthTexture:new nl(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Pe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new rs(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(G){for(let le=0;le<G.removed.length;le++){let Pe=G.removed[le],Te=R.indexOf(Pe);Te>=0&&(R[Te]=null,P[Te].disconnect(Pe))}for(let le=0;le<G.added.length;le++){let Pe=G.added[le],Te=R.indexOf(Pe);if(Te===-1){for(let _t=0;_t<P.length;_t++)if(_t>=R.length){R.push(Pe),Te=_t;break}else if(R[_t]===null){R[_t]=Pe,Te=_t;break}if(Te===-1)break}let Ve=P[Te];Ve&&Ve.connect(Pe)}}let ee=new N,Se=new N;function Fe(G,le,Pe){ee.setFromMatrixPosition(le.matrixWorld),Se.setFromMatrixPosition(Pe.matrixWorld);let Te=ee.distanceTo(Se),Ve=le.projectionMatrix.elements,_t=Pe.projectionMatrix.elements,gt=Ve[14]/(Ve[10]-1),A=Ve[14]/(Ve[10]+1),K=(Ve[9]+1)/Ve[5],ie=(Ve[9]-1)/Ve[5],te=(Ve[8]-1)/Ve[0],se=(_t[8]+1)/_t[0],Ae=gt*te,_e=gt*se,Ce=Te/(-te+se),ft=Ce*-te;if(le.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ft),G.translateZ(Ce),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ve[10]===-1)G.projectionMatrix.copy(le.projectionMatrix),G.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let ve=gt+Ce,E=A+Ce,x=Ae-ft,V=_e+(Te-ft),Y=K*A/E*ve,ce=ie*A/E*ve;G.projectionMatrix.makePerspective(x,V,Y,ce,ve,E),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ze(G,le){le===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(le.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let le=G.near,Pe=G.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),z.near=S.near=w.near=le,z.far=S.far=w.far=Pe,(W!==z.near||Q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),W=z.near,Q=z.far),z.layers.mask=G.layers.mask|6,w.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;let Te=G.parent,Ve=z.cameras;ze(z,Te);for(let _t=0;_t<Ve.length;_t++)ze(Ve[_t],Te);Ve.length===2?Fe(z,w,S):z.projectionMatrix.copy(w.projectionMatrix),nt(G,z,Te)};function nt(G,le,Pe){Pe===null?G.matrix.copy(le.matrixWorld):(G.matrix.copy(Pe.matrixWorld),G.matrix.invert(),G.matrix.multiply(le.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(le.projectionMatrix),G.projectionMatrixInverse.copy(le.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Yo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(G){return p[G]};let yt=null;function We(G,le){if(u=le.getViewerPose(l||a),_=le,u!==null){let Pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Te=!1;Pe.length!==z.cameras.length&&(z.cameras.length=0,Te=!0);for(let A=0;A<Pe.length;A++){let K=Pe[A],ie=null;if(f!==null)ie=f.getViewport(K);else{let se=h.getViewSubImage(d,K);ie=se.viewport,A===0&&(e.setRenderTargetTextures(v,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(v))}let te=I[A];te===void 0&&(te=new wi,te.layers.enable(A),te.viewport=new Bt,I[A]=te),te.matrix.fromArray(K.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(K.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ie.x,ie.y,ie.width,ie.height),A===0&&(z.matrix.copy(te.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Te===!0&&z.cameras.push(te)}let Ve=s.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let A=h.getDepthInformation(Pe[0]);A&&A.isValid&&A.texture&&m.init(A,s.renderState)}if(Ve&&Ve.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let A=0;A<Pe.length;A++){let K=Pe[A].camera;if(K){let ie=p[K];ie||(ie=new sl,p[K]=ie);let te=h.getCameraImage(K);ie.sourceTexture=te}}}}for(let Pe=0;Pe<P.length;Pe++){let Te=R[Pe],Ve=P[Pe];Te!==null&&Ve!==void 0&&Ve.update(Te,le,l||a)}yt&&yt(G,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),_=null}let Ie=new Z0;Ie.setAnimationLoop(We),this.setAnimationLoop=function(G){yt=G},this.dispose=function(){}}},Qr=new _n,YE=new Zt;function jE(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ef(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,T,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),M=T.envMap,v=T.envMapRotation;M&&(m.envMap.value=M,Qr.copy(v),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),m.envMapRotation.value.setFromMatrix4(YE.makeRotationFromEuler(Qr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,T,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $E(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,M){let v=M.program;n.uniformBlockBinding(T,v)}function l(T,M){let v=s[T.id];v===void 0&&(_(T),v=u(T),s[T.id]=v,T.addEventListener("dispose",m));let P=M.program;n.updateUBOMapping(T,P);let R=e.render.frame;r[T.id]!==R&&(d(T),r[T.id]=R)}function u(T){let M=h();T.__bindingPointIndex=M;let v=i.createBuffer(),P=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let M=s[T.id],v=T.uniforms,P=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,F=v.length;R<F;R++){let L=Array.isArray(v[R])?v[R]:[v[R]];for(let w=0,S=L.length;w<S;w++){let I=L[w];if(f(I,R,w,P)===!0){let z=I.__offset,W=Array.isArray(I.value)?I.value:[I.value],Q=0;for(let J=0;J<W.length;J++){let $=W[J],ue=y($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,z+Q,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,Q),Q+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,M,v,P){let R=T.value,F=M+"_"+v;if(P[F]===void 0)return typeof R=="number"||typeof R=="boolean"?P[F]=R:P[F]=R.clone(),!0;{let L=P[F];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return P[F]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function _(T){let M=T.uniforms,v=0,P=16;for(let F=0,L=M.length;F<L;F++){let w=Array.isArray(M[F])?M[F]:[M[F]];for(let S=0,I=w.length;S<I;S++){let z=w[S],W=Array.isArray(z.value)?z.value:[z.value];for(let Q=0,J=W.length;Q<J;Q++){let $=W[Q],ue=y($),ee=v%P,Se=ee%ue.boundary,Fe=ee+Se;v+=Se,Fe!==0&&P-Fe<ue.storage&&(v+=P-Fe),z.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=ue.storage}}}let R=v%P;return R>0&&(v+=P-R),T.__size=v,T.__cache={},this}function y(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){let M=T.target;M.removeEventListener("dispose",m);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var jh=class{constructor(e={}){let{canvas:t=y0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,T=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,P=!1;this._outputColorSpace=Di;let R=0,F=0,L=null,w=-1,S=null,I=new Bt,z=new Bt,W=null,Q=new Pt(0),J=0,$=t.width,ue=t.height,ee=1,Se=null,Fe=null,ze=new Bt(0,0,$,ue),nt=new Bt(0,0,$,ue),yt=!1,We=new ka,Ie=!1,G=!1,le=new Zt,Pe=new N,Te=new Bt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function gt(){return L===null?ee:1}let A=n;function K(b,B){return t.getContext(b,B)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zc}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",xe,!1),A===null){let B="webgl2";if(A=K(B,b),A===null)throw K(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ie,te,se,Ae,_e,Ce,ft,ve,E,x,V,Y,ce,ne,Ue,be,qe,je,pe,Be,et,Ke,Re,xt;function U(){ie=new fM(A),ie.init(),Ke=new WE(A,ie),te=new aM(A,ie,e,Ke),se=new VE(A,ie),te.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),Ae=new _M(A),_e=new RE,Ce=new GE(A,ie,se,_e,te,Ke,Ae),ft=new lM(v),ve=new dM(v),E=new S1(A),Re=new sM(A,E),x=new pM(A,E,Ae,Re),V=new xM(A,x,E,Ae),pe=new gM(A,te,Ce),be=new oM(_e),Y=new CE(v,ft,ve,ie,te,Re,be),ce=new jE(v,_e),ne=new IE,Ue=new OE(ie),je=new nM(v,ft,ve,se,V,f,c),qe=new zE(v,V,te),xt=new $E(A,Ae,te,se),Be=new rM(A,ie,Ae),et=new mM(A,ie,Ae),Ae.programs=Y.programs,v.capabilities=te,v.extensions=ie,v.properties=_e,v.renderLists=ne,v.shadowMap=qe,v.state=se,v.info=Ae}U();let ge=new Gf(v,A);this.xr=ge,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let b=ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(b){b!==void 0&&(ee=b,this.setSize($,ue,!1))},this.getSize=function(b){return b.set($,ue)},this.setSize=function(b,B,q=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,ue=B,t.width=Math.floor(b*ee),t.height=Math.floor(B*ee),q===!0&&(t.style.width=b+"px",t.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set($*ee,ue*ee).floor()},this.setDrawingBufferSize=function(b,B,q){$=b,ue=B,ee=q,t.width=Math.floor(b*q),t.height=Math.floor(B*q),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(ze)},this.setViewport=function(b,B,q,X){b.isVector4?ze.set(b.x,b.y,b.z,b.w):ze.set(b,B,q,X),se.viewport(I.copy(ze).multiplyScalar(ee).round())},this.getScissor=function(b){return b.copy(nt)},this.setScissor=function(b,B,q,X){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,B,q,X),se.scissor(z.copy(nt).multiplyScalar(ee).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(b){se.setScissorTest(yt=b)},this.setOpaqueSort=function(b){Se=b},this.setTransparentSort=function(b){Fe=b},this.getClearColor=function(b){return b.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,q=!0){let X=0;if(b){let H=!1;if(L!==null){let fe=L.texture.format;H=fe===mh||fe===ph||fe===fh}if(H){let fe=L.texture.type,Ne=fe===jn||fe===mr||fe===Ja||fe===Ka||fe===uh||fe===dh,$e=je.getClearColor(),Je=je.getClearAlpha(),st=$e.r,rt=$e.g,it=$e.b;Ne?(_[0]=st,_[1]=rt,_[2]=it,_[3]=Je,A.clearBufferuiv(A.COLOR,0,_)):(y[0]=st,y[1]=rt,y[2]=it,y[3]=Je,A.clearBufferiv(A.COLOR,0,y))}else X|=A.COLOR_BUFFER_BIT}B&&(X|=A.DEPTH_BUFFER_BIT),q&&(X|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),je.dispose(),ne.dispose(),Ue.dispose(),_e.dispose(),ft.dispose(),ve.dispose(),V.dispose(),Re.dispose(),xt.dispose(),Y.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",mi),ge.removeEventListener("sessionend",Ui),Ni.stop()};function we(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let b=Ae.autoReset,B=qe.enabled,q=qe.autoUpdate,X=qe.needsUpdate,H=qe.type;U(),Ae.autoReset=b,qe.enabled=B,qe.autoUpdate=q,qe.needsUpdate=X,qe.type=H}function xe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function he(b){let B=b.target;B.removeEventListener("dispose",he),ke(B)}function ke(b){Qe(b),_e.remove(b)}function Qe(b){let B=_e.get(b).programs;B!==void 0&&(B.forEach(function(q){Y.releaseProgram(q)}),b.isShaderMaterial&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,q,X,H,fe){B===null&&(B=Ve);let Ne=H.isMesh&&H.matrixWorld.determinant()<0,$e=Zs(b,B,q,X,H);se.setMaterial(X,Ne);let Je=q.index,st=1;if(X.wireframe===!0){if(Je=x.getWireframeAttribute(q),Je===void 0)return;st=2}let rt=q.drawRange,it=q.attributes.position,Mt=rt.start*st,vt=(rt.start+rt.count)*st;fe!==null&&(Mt=Math.max(Mt,fe.start*st),vt=Math.min(vt,(fe.start+fe.count)*st)),Je!==null?(Mt=Math.max(Mt,0),vt=Math.min(vt,Je.count)):it!=null&&(Mt=Math.max(Mt,0),vt=Math.min(vt,it.count));let Nt=vt-Mt;if(Nt<0||Nt===1/0)return;Re.setup(H,X,$e,q,Je);let Ft,Ct=Be;if(Je!==null&&(Ft=E.get(Je),Ct=et,Ct.setIndex(Ft)),H.isMesh)X.wireframe===!0?(se.setLineWidth(X.wireframeLinewidth*gt()),Ct.setMode(A.LINES)):Ct.setMode(A.TRIANGLES);else if(H.isLine){let tt=X.linewidth;tt===void 0&&(tt=1),se.setLineWidth(tt*gt()),H.isLineSegments?Ct.setMode(A.LINES):H.isLineLoop?Ct.setMode(A.LINE_LOOP):Ct.setMode(A.LINE_STRIP)}else H.isPoints?Ct.setMode(A.POINTS):H.isSprite&&Ct.setMode(A.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Fa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))Ct.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let tt=H._multiDrawStarts,Gt=H._multiDrawCounts,Et=H._multiDrawCount,ri=Je?E.get(Je).bytesPerElement:1,Ji=_e.get(X).currentProgram.getUniforms();for(let Jt=0;Jt<Et;Jt++)Ji.setValue(A,"_gl_DrawID",Jt),Ct.render(tt[Jt]/ri,Gt[Jt])}else if(H.isInstancedMesh)Ct.renderInstances(Mt,Nt,H.count);else if(q.isInstancedBufferGeometry){let tt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Gt=Math.min(q.instanceCount,tt);Ct.renderInstances(Mt,Nt,Gt)}else Ct.render(Mt,Nt)};function It(b,B,q){b.transparent===!0&&b.side===on&&b.forceSinglePass===!1?(b.side=en,b.needsUpdate=!0,vi(b,B,q),b.side=Ds,b.needsUpdate=!0,vi(b,B,q),b.side=on):vi(b,B,q)}this.compile=function(b,B,q=null){q===null&&(q=b),p=Ue.get(q),p.init(B),M.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),b!==q&&b.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let X=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let fe=H.material;if(fe)if(Array.isArray(fe))for(let Ne=0;Ne<fe.length;Ne++){let $e=fe[Ne];It($e,q,H),X.add($e)}else It(fe,q,H),X.add(fe)}),p=M.pop(),X},this.compileAsync=function(b,B,q=null){let X=this.compile(b,B,q);return new Promise(H=>{function fe(){if(X.forEach(function(Ne){_e.get(Ne).currentProgram.isReady()&&X.delete(Ne)}),X.size===0){H(b);return}setTimeout(fe,10)}ie.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let pt=null;function $t(b){pt&&pt(b)}function mi(){Ni.stop()}function Ui(){Ni.start()}let Ni=new Z0;Ni.setAnimationLoop($t),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(b){pt=b,ge.setAnimationLoop(b),b===null?Ni.stop():Ni.start()},ge.addEventListener("sessionstart",mi),ge.addEventListener("sessionend",Ui),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(B),B=ge.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,B,L),p=Ue.get(b,M.length),p.init(B),M.push(p),le.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),We.setFromProjectionMatrix(le,Yn,B.reversedDepth),G=this.localClippingEnabled,Ie=be.init(this.clippingPlanes,G),m=ne.get(b,T.length),m.init(),T.push(m),ge.enabled===!0&&ge.isPresenting===!0){let fe=v.xr.getDepthSensingMesh();fe!==null&&is(fe,B,-1/0,v.sortObjects)}is(b,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Se,Fe),_t=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,_t&&je.addToRenderList(m,b),this.info.render.frame++,Ie===!0&&be.beginShadows();let q=p.state.shadowsArray;qe.render(q,b,B),Ie===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,H=m.transmissive;if(p.setupLights(),B.isArrayCamera){let fe=B.cameras;if(H.length>0)for(let Ne=0,$e=fe.length;Ne<$e;Ne++){let Je=fe[Ne];ws(X,H,b,Je)}_t&&je.render(b);for(let Ne=0,$e=fe.length;Ne<$e;Ne++){let Je=fe[Ne];Ss(m,b,Je,Je.viewport)}}else H.length>0&&ws(X,H,b,B),_t&&je.render(b),Ss(m,b,B);L!==null&&F===0&&(Ce.updateMultisampleRenderTarget(L),Ce.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(v,b,B),Re.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],Ie===!0&&be.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function is(b,B,q,X){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||We.intersectsSprite(b)){X&&Te.setFromMatrixPosition(b.matrixWorld).applyMatrix4(le);let Ne=V.update(b),$e=b.material;$e.visible&&m.push(b,Ne,$e,q,Te.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||We.intersectsObject(b))){let Ne=V.update(b),$e=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Te.copy(b.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Te.copy(Ne.boundingSphere.center)),Te.applyMatrix4(b.matrixWorld).applyMatrix4(le)),Array.isArray($e)){let Je=Ne.groups;for(let st=0,rt=Je.length;st<rt;st++){let it=Je[st],Mt=$e[it.materialIndex];Mt&&Mt.visible&&m.push(b,Ne,Mt,q,Te.z,it)}}else $e.visible&&m.push(b,Ne,$e,q,Te.z,null)}}let fe=b.children;for(let Ne=0,$e=fe.length;Ne<$e;Ne++)is(fe[Ne],B,q,X)}function Ss(b,B,q,X){let H=b.opaque,fe=b.transmissive,Ne=b.transparent;p.setupLightsView(q),Ie===!0&&be.setGlobalState(v.clippingPlanes,q),X&&se.viewport(I.copy(X)),H.length>0&&tn(H,B,q),fe.length>0&&tn(fe,B,q),Ne.length>0&&tn(Ne,B,q),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function ws(b,B,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new rs(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Za:jn,minFilter:pr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));let fe=p.state.transmissionRenderTarget[X.id],Ne=X.viewport||I;fe.setSize(Ne.z*v.transmissionResolutionScale,Ne.w*v.transmissionResolutionScale);let $e=v.getRenderTarget(),Je=v.getActiveCubeFace(),st=v.getActiveMipmapLevel();v.setRenderTarget(fe),v.getClearColor(Q),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),_t&&je.render(q);let rt=v.toneMapping;v.toneMapping=Ns;let it=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Ie===!0&&be.setGlobalState(v.clippingPlanes,X),tn(b,q,X),Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let vt=0,Nt=B.length;vt<Nt;vt++){let Ft=B[vt],Ct=Ft.object,tt=Ft.geometry,Gt=Ft.material,Et=Ft.group;if(Gt.side===on&&Ct.layers.test(X.layers)){let ri=Gt.side;Gt.side=en,Gt.needsUpdate=!0,Vn(Ct,q,X,tt,Gt,Et),Gt.side=ri,Gt.needsUpdate=!0,Mt=!0}}Mt===!0&&(Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe))}v.setRenderTarget($e,Je,st),v.setClearColor(Q,J),it!==void 0&&(X.viewport=it),v.toneMapping=rt}function tn(b,B,q){let X=B.isScene===!0?B.overrideMaterial:null;for(let H=0,fe=b.length;H<fe;H++){let Ne=b[H],$e=Ne.object,Je=Ne.geometry,st=Ne.group,rt=Ne.material;rt.allowOverride===!0&&X!==null&&(rt=X),$e.layers.test(q.layers)&&Vn($e,B,q,Je,rt,st)}}function Vn(b,B,q,X,H,fe){b.onBeforeRender(v,B,q,X,H,fe),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(v,B,q,X,b,fe),H.transparent===!0&&H.side===on&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,v.renderBufferDirect(q,B,X,H,b,fe),H.side=Ds,H.needsUpdate=!0,v.renderBufferDirect(q,B,X,H,b,fe),H.side=on):v.renderBufferDirect(q,B,X,H,b,fe),b.onAfterRender(v,B,q,X,H,fe)}function vi(b,B,q){B.isScene!==!0&&(B=Ve);let X=_e.get(b),H=p.state.lights,fe=p.state.shadowsArray,Ne=H.state.version,$e=Y.getParameters(b,H.state,fe,B,q),Je=Y.getProgramCacheKey($e),st=X.programs;X.environment=b.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(b.isMeshStandardMaterial?ve:ft).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,st===void 0&&(b.addEventListener("dispose",he),st=new Map,X.programs=st);let rt=st.get(Je);if(rt!==void 0){if(X.currentProgram===rt&&X.lightsStateVersion===Ne)return bi(b,$e),rt}else $e.uniforms=Y.getUniforms(b),b.onBeforeCompile($e,v),rt=Y.acquireProgram($e,Je),st.set(Je,rt),X.uniforms=$e.uniforms;let it=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(it.clippingPlanes=be.uniform),bi(b,$e),X.needsLights=Gn(b),X.lightsStateVersion=Ne,X.needsLights&&(it.ambientLightColor.value=H.state.ambient,it.lightProbe.value=H.state.probe,it.directionalLights.value=H.state.directional,it.directionalLightShadows.value=H.state.directionalShadow,it.spotLights.value=H.state.spot,it.spotLightShadows.value=H.state.spotShadow,it.rectAreaLights.value=H.state.rectArea,it.ltc_1.value=H.state.rectAreaLTC1,it.ltc_2.value=H.state.rectAreaLTC2,it.pointLights.value=H.state.point,it.pointLightShadows.value=H.state.pointShadow,it.hemisphereLights.value=H.state.hemi,it.directionalShadowMap.value=H.state.directionalShadowMap,it.directionalShadowMatrix.value=H.state.directionalShadowMatrix,it.spotShadowMap.value=H.state.spotShadowMap,it.spotLightMatrix.value=H.state.spotLightMatrix,it.spotLightMap.value=H.state.spotLightMap,it.pointShadowMap.value=H.state.pointShadowMap,it.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=rt,X.uniformsList=null,rt}function Mn(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=no.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function bi(b,B){let q=_e.get(b);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Zs(b,B,q,X,H){B.isScene!==!0&&(B=Ve),Ce.resetTextureUnits();let fe=B.fog,Ne=X.isMeshStandardMaterial?B.environment:null,$e=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Xr,Je=(X.isMeshStandardMaterial?ve:ft).get(X.envMap||Ne),st=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,rt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),it=!!q.morphAttributes.position,Mt=!!q.morphAttributes.normal,vt=!!q.morphAttributes.color,Nt=Ns;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Nt=v.toneMapping);let Ft=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ct=Ft!==void 0?Ft.length:0,tt=_e.get(X),Gt=p.state.lights;if(Ie===!0&&(G===!0||b!==S)){let Xt=b===S&&X.id===w;be.setState(X,b,Xt)}let Et=!1;X.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Gt.state.version||tt.outputColorSpace!==$e||H.isBatchedMesh&&tt.batching===!1||!H.isBatchedMesh&&tt.batching===!0||H.isBatchedMesh&&tt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&tt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&tt.instancing===!1||!H.isInstancedMesh&&tt.instancing===!0||H.isSkinnedMesh&&tt.skinning===!1||!H.isSkinnedMesh&&tt.skinning===!0||H.isInstancedMesh&&tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&tt.instancingMorph===!1&&H.morphTexture!==null||tt.envMap!==Je||X.fog===!0&&tt.fog!==fe||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==be.numPlanes||tt.numIntersection!==be.numIntersection)||tt.vertexAlphas!==st||tt.vertexTangents!==rt||tt.morphTargets!==it||tt.morphNormals!==Mt||tt.morphColors!==vt||tt.toneMapping!==Nt||tt.morphTargetsCount!==Ct)&&(Et=!0):(Et=!0,tt.__version=X.version);let ri=tt.currentProgram;Et===!0&&(ri=vi(X,B,H));let Ji=!1,Jt=!1,Zi=!1,mt=ri.getUniforms(),ai=tt.uniforms;if(se.useProgram(ri.program)&&(Ji=!0,Jt=!0,Zi=!0),X.id!==w&&(w=X.id,Jt=!0),Ji||S!==b){se.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue(A,"projectionMatrix",b.projectionMatrix),mt.setValue(A,"viewMatrix",b.matrixWorldInverse);let _i=mt.map.cameraPosition;_i!==void 0&&_i.setValue(A,Pe.setFromMatrixPosition(b.matrixWorld)),te.logarithmicDepthBuffer&&mt.setValue(A,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&mt.setValue(A,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Jt=!0,Zi=!0)}if(H.isSkinnedMesh){mt.setOptional(A,H,"bindMatrix"),mt.setOptional(A,H,"bindMatrixInverse");let Xt=H.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),mt.setValue(A,"boneTexture",Xt.boneTexture,Ce))}H.isBatchedMesh&&(mt.setOptional(A,H,"batchingTexture"),mt.setValue(A,"batchingTexture",H._matricesTexture,Ce),mt.setOptional(A,H,"batchingIdTexture"),mt.setValue(A,"batchingIdTexture",H._indirectTexture,Ce),mt.setOptional(A,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(A,"batchingColorTexture",H._colorsTexture,Ce));let Wt=q.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&pe.update(H,q,ri),(Jt||tt.receiveShadow!==H.receiveShadow)&&(tt.receiveShadow=H.receiveShadow,mt.setValue(A,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ai.envMap.value=Je,ai.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(ai.envMapIntensity.value=B.environmentIntensity),Jt&&(mt.setValue(A,"toneMappingExposure",v.toneMappingExposure),tt.needsLights&&Nr(ai,Zi),fe&&X.fog===!0&&ce.refreshFogUniforms(ai,fe),ce.refreshMaterialUniforms(ai,X,ee,ue,p.state.transmissionRenderTarget[b.id]),no.upload(A,Mn(tt),ai,Ce)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(no.upload(A,Mn(tt),ai,Ce),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&mt.setValue(A,"center",H.center),mt.setValue(A,"modelViewMatrix",H.modelViewMatrix),mt.setValue(A,"normalMatrix",H.normalMatrix),mt.setValue(A,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Xt=X.uniformsGroups;for(let _i=0,dn=Xt.length;_i<dn;_i++){let Ii=Xt[_i];xt.update(Ii,ri),xt.bind(Ii,ri)}}return ri}function Nr(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function Gn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,B,q){let X=_e.get(b);X.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),_e.get(b.texture).__webglTexture=B,_e.get(b.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let q=_e.get(b);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let En=A.createFramebuffer();this.setRenderTarget=function(b,B=0,q=0){L=b,R=B,F=q;let X=!0,H=null,fe=!1,Ne=!1;if(b){let Je=_e.get(b);if(Je.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(A.FRAMEBUFFER,null),X=!1;else if(Je.__webglFramebuffer===void 0)Ce.setupRenderTarget(b);else if(Je.__hasExternalTextures)Ce.rebindTextures(b,_e.get(b.texture).__webglTexture,_e.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let it=b.depthTexture;if(Je.__boundDepthTexture!==it){if(it!==null&&_e.has(it)&&(b.width!==it.image.width||b.height!==it.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(b)}}let st=b.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Ne=!0);let rt=_e.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(rt[B])?H=rt[B][q]:H=rt[B],fe=!0):b.samples>0&&Ce.useMultisampledRTT(b)===!1?H=_e.get(b).__webglMultisampledFramebuffer:Array.isArray(rt)?H=rt[q]:H=rt,I.copy(b.viewport),z.copy(b.scissor),W=b.scissorTest}else I.copy(ze).multiplyScalar(ee).floor(),z.copy(nt).multiplyScalar(ee).floor(),W=yt;if(q!==0&&(H=En),se.bindFramebuffer(A.FRAMEBUFFER,H)&&X&&se.drawBuffers(b,H),se.viewport(I),se.scissor(z),se.setScissorTest(W),fe){let Je=_e.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+B,Je.__webglTexture,q)}else if(Ne){let Je=B;for(let st=0;st<b.textures.length;st++){let rt=_e.get(b.textures[st]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+st,rt.__webglTexture,q,Je)}}else if(b!==null&&q!==0){let Je=_e.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Je.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(b,B,q,X,H,fe,Ne,$e=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Je=Je[Ne]),Je){se.bindFramebuffer(A.FRAMEBUFFER,Je);try{let st=b.textures[$e],rt=st.format,it=st.type;if(!te.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-X&&q>=0&&q<=b.height-H&&(b.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+$e),A.readPixels(B,q,X,H,Ke.convert(rt),Ke.convert(it),fe))}finally{let st=L!==null?_e.get(L).__webglFramebuffer:null;se.bindFramebuffer(A.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(b,B,q,X,H,fe,Ne,$e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Je=Je[Ne]),Je)if(B>=0&&B<=b.width-X&&q>=0&&q<=b.height-H){se.bindFramebuffer(A.FRAMEBUFFER,Je);let st=b.textures[$e],rt=st.format,it=st.type;if(!te.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Mt),A.bufferData(A.PIXEL_PACK_BUFFER,fe.byteLength,A.STREAM_READ),b.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+$e),A.readPixels(B,q,X,H,Ke.convert(rt),Ke.convert(it),0);let vt=L!==null?_e.get(L).__webglFramebuffer:null;se.bindFramebuffer(A.FRAMEBUFFER,vt);let Nt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await v0(A,Nt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Mt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,fe),A.deleteBuffer(Mt),A.deleteSync(Nt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,q=0){let X=Math.pow(2,-q),H=Math.floor(b.image.width*X),fe=Math.floor(b.image.height*X),Ne=B!==null?B.x:0,$e=B!==null?B.y:0;Ce.setTexture2D(b,0),A.copyTexSubImage2D(A.TEXTURE_2D,q,0,0,Ne,$e,H,fe),se.unbindTexture()};let xa=A.createFramebuffer(),Ms=A.createFramebuffer();this.copyTextureToTexture=function(b,B,q=null,X=null,H=0,fe=null){fe===null&&(H!==0?(Fa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=H,H=0):fe=0);let Ne,$e,Je,st,rt,it,Mt,vt,Nt,Ft=b.isCompressedTexture?b.mipmaps[fe]:b.image;if(q!==null)Ne=q.max.x-q.min.x,$e=q.max.y-q.min.y,Je=q.isBox3?q.max.z-q.min.z:1,st=q.min.x,rt=q.min.y,it=q.isBox3?q.min.z:0;else{let Wt=Math.pow(2,-H);Ne=Math.floor(Ft.width*Wt),$e=Math.floor(Ft.height*Wt),b.isDataArrayTexture?Je=Ft.depth:b.isData3DTexture?Je=Math.floor(Ft.depth*Wt):Je=1,st=0,rt=0,it=0}X!==null?(Mt=X.x,vt=X.y,Nt=X.z):(Mt=0,vt=0,Nt=0);let Ct=Ke.convert(B.format),tt=Ke.convert(B.type),Gt;B.isData3DTexture?(Ce.setTexture3D(B,0),Gt=A.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ce.setTexture2DArray(B,0),Gt=A.TEXTURE_2D_ARRAY):(Ce.setTexture2D(B,0),Gt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,B.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,B.unpackAlignment);let Et=A.getParameter(A.UNPACK_ROW_LENGTH),ri=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ji=A.getParameter(A.UNPACK_SKIP_PIXELS),Jt=A.getParameter(A.UNPACK_SKIP_ROWS),Zi=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ft.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ft.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,st),A.pixelStorei(A.UNPACK_SKIP_ROWS,rt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,it);let mt=b.isDataArrayTexture||b.isData3DTexture,ai=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let Wt=_e.get(b),Xt=_e.get(B),_i=_e.get(Wt.__renderTarget),dn=_e.get(Xt.__renderTarget);se.bindFramebuffer(A.READ_FRAMEBUFFER,_i.__webglFramebuffer),se.bindFramebuffer(A.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let Ii=0;Ii<Je;Ii++)mt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.get(b).__webglTexture,H,it+Ii),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.get(B).__webglTexture,fe,Nt+Ii)),A.blitFramebuffer(st,rt,Ne,$e,Mt,vt,Ne,$e,A.DEPTH_BUFFER_BIT,A.NEAREST);se.bindFramebuffer(A.READ_FRAMEBUFFER,null),se.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||_e.has(b)){let Wt=_e.get(b),Xt=_e.get(B);se.bindFramebuffer(A.READ_FRAMEBUFFER,xa),se.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ms);for(let _i=0;_i<Je;_i++)mt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Wt.__webglTexture,H,it+_i):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Wt.__webglTexture,H),ai?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Xt.__webglTexture,fe,Nt+_i):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Xt.__webglTexture,fe),H!==0?A.blitFramebuffer(st,rt,Ne,$e,Mt,vt,Ne,$e,A.COLOR_BUFFER_BIT,A.NEAREST):ai?A.copyTexSubImage3D(Gt,fe,Mt,vt,Nt+_i,st,rt,Ne,$e):A.copyTexSubImage2D(Gt,fe,Mt,vt,st,rt,Ne,$e);se.bindFramebuffer(A.READ_FRAMEBUFFER,null),se.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ai?b.isDataTexture||b.isData3DTexture?A.texSubImage3D(Gt,fe,Mt,vt,Nt,Ne,$e,Je,Ct,tt,Ft.data):B.isCompressedArrayTexture?A.compressedTexSubImage3D(Gt,fe,Mt,vt,Nt,Ne,$e,Je,Ct,Ft.data):A.texSubImage3D(Gt,fe,Mt,vt,Nt,Ne,$e,Je,Ct,tt,Ft):b.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,fe,Mt,vt,Ne,$e,Ct,tt,Ft.data):b.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,fe,Mt,vt,Ft.width,Ft.height,Ct,Ft.data):A.texSubImage2D(A.TEXTURE_2D,fe,Mt,vt,Ne,$e,Ct,tt,Ft);A.pixelStorei(A.UNPACK_ROW_LENGTH,Et),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ri),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ji),A.pixelStorei(A.UNPACK_SKIP_ROWS,Jt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Zi),fe===0&&B.generateMipmaps&&A.generateMipmap(Gt),se.unbindTexture()},this.initRenderTarget=function(b){_e.get(b).__webglFramebuffer===void 0&&Ce.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ce.setTextureCube(b,0):b.isData3DTexture?Ce.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ce.setTexture2DArray(b,0):Ce.setTexture2D(b,0),se.unbindTexture()},this.resetState=function(){R=0,F=0,L=null,se.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var li=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]};function ci(i,e=0,t=e){let n=new il(i);return n.colorSpace=Di,n.anisotropy=8,e&&(n.wrapS=n.wrapT=Da,n.repeat.set(e,t)),n}var ng=7,In=()=>(ng=ng*16807%2147483647)/2147483647;function sg(){let[i,e]=li(256,256);e.fillStyle="#76552c",e.fillRect(0,0,256,256);let t=(n,s)=>{for(let[r,a]of[[62,"#40281a"],[50,"#94642e"],[36,"#b39763"],[22,"#6a3a20"],[9,"#b39763"]])e.fillStyle=a,e.beginPath(),e.roundRect(n-r,s-r,r*2,r*2,r*.82),e.fill()};for(let[n,s]of[[64,64],[192,192],[64,320],[64,192],[192,64]])t(n,s);return i}function ia(i="#7a4a26",e="#4d2a12",t=0){let[n,s]=li(512,512);s.fillStyle=i,s.fillRect(0,0,512,512),s.strokeStyle=e;for(let r=0;r<150;r++){let a=In()*512,o=In()*14;s.globalAlpha=.05+In()*.2,s.lineWidth=.6+In()*2.4,s.beginPath(),s.moveTo(0,a),s.bezierCurveTo(170,a+o,340,a-o,512,a),s.stroke()}s.globalAlpha=.75,s.fillStyle="#1c0d05";for(let r=0;r<t;r++)s.fillRect(0,r*512/t,512,4);return n}function rg(){let[i,e]=li(512,512);e.fillStyle="#7c3f17",e.fillRect(0,0,512,512);let t=["#a9581f","#c6752b","#5d2c10","#8d4a1c","#d08a3e"];e.lineWidth=2;for(let n=0;n<9e3;n++){let s=In()*512,r=In()*512,a=In()*6.3;e.strokeStyle=t[n%5],e.globalAlpha=.55,e.beginPath(),e.moveTo(s,r),e.lineTo(s+Math.cos(a)*8,r+Math.sin(a)*8),e.stroke()}return i}function ag(){let[i,e]=li(512,512);[[256,"#3a1d0e"],[236,"#d9812a"],[196,"#f0d9a8"],[160,"#8e3b16"],[118,"#e3a63f"],[74,"#3a1d0e"],[36,"#d9812a"]].forEach(([t,n])=>{e.fillStyle=n,e.beginPath(),e.arc(256,256,t,0,7),e.fill()}),e.globalAlpha=.12;for(let t=0;t<5e3;t++)e.fillStyle=t%2?"#000":"#fff",e.fillRect(In()*512,In()*512,2,5);return i}function og(i){let[e,t]=li(256,320),n=t.createLinearGradient(0,0,0,320),s=i<5||i>=20?["#050a1c","#16244a"]:i<7?["#33406e","#f0a26a"]:i<17?["#4b93d1","#c9e4f2"]:i<19?["#46558f","#f28a4a"]:["#141c40","#7a4a62"];if(n.addColorStop(0,s[0]),n.addColorStop(1,s[1]),t.fillStyle=n,t.fillRect(0,0,256,320),i<5||i>=19)for(let r=0;r<60;r++)t.fillStyle=`rgba(255,255,255,${.3+In()*.7})`,t.fillRect(In()*256,In()*210,1.6,1.6);t.fillStyle=i<6||i>=19?"#04070f":"#2f4a2c",t.beginPath(),t.moveTo(0,320);for(let r=0;r<=256;r+=8)t.lineTo(r,262+Math.sin(r/17)*9+Math.sin(r/7)*5);return t.lineTo(256,320),t.fill(),e}function lg(i,e){let[t,n]=li(380,500);n.fillStyle="#f0e4c4",n.fillRect(0,0,380,500),n.textAlign="center",n.fillStyle="#2c1a0f";let s=50;do n.font=`800 ${--s}px "Avenir Next Condensed", Arial, sans-serif`;while(s>20&&n.measureText(i.name.toUpperCase()).width>340);return n.fillText(i.name.toUpperCase(),190,70,340),Jh.forEach((r,a)=>{n.fillStyle=r,n.fillRect(0,96+a*8,380,6)}),e&&!i.own?n.drawImage(e,i.at%6*360,Math.floor(i.at/6)*270,360,270,20,146,340,255):(n.fillStyle="#c8452b",n.fillRect(20,146,340,255)),n.fillStyle="#2c1a0f",n.font='700 32px "Avenir Next Condensed", Arial, sans-serif',n.fillText(i.manual?"GAME MANUAL":"CONTROLS",190,458),t}function cg(i,e){let[t,n]=li(256,256);n.textAlign="center",n.textBaseline="middle";for(let{n:s,label:r,turn:a}of i){let o=128-Math.sin(a)*104,c=128-Math.cos(a)*104;s===e&&(n.fillStyle="#ffb43c",n.beginPath(),n.arc(o,c,23,0,7),n.fill()),n.fillStyle=s===e?"#241006":"#f3e6c8",n.font=`800 ${r?25:34}px "Avenir Next", Arial, sans-serif`,n.fillText(r??s,o,c+1)}return t}function hg(){let[i,e]=li(360,480);e.fillStyle="#c8452b",e.fillRect(0,0,360,480),e.textAlign="center",e.fillStyle="#fff1cf",e.font='900 78px "Avenir Next Condensed", Arial, sans-serif',e.fillText("WHAT'S ON",180,92,325),e.fillStyle="#17120f",e.beginPath(),e.roundRect(50,140,260,200,34),e.fill(),e.fillStyle="#b9d9cf",e.beginPath(),e.roundRect(68,158,176,164,28),e.fill(),e.fillStyle="#ffb43c";for(let t of[190,235])e.beginPath(),e.arc(277,t,15,0,7),e.fill();return e.fillStyle="#17120f",e.font="800 70px Georgia, serif",e.fillText("4-9",156,264),e.fillStyle="#fff1cf",e.font='700 34px "Avenir Next Condensed", Arial, sans-serif',e.fillText("FILMS AND CHANNELS",180,415,325),i}function ug(i,e,t){let[n,s]=li(360,480),r=t?'900 74px "Avenir Next Condensed", Arial, sans-serif':"700 60px Georgia, serif";if(s.fillStyle=t?"#1f6f6a":"#e6dcc0",s.fillRect(0,0,360,480),s.textAlign="center",s.fillStyle=t?"#ffd891":"#221a14",s.font=r,s.fillText(i,180,78,330),t)["#c8452b","#e38b2c","#f0c04a"].forEach((a,o)=>{s.fillStyle=a,s.beginPath(),s.arc(180,320,130-o*34,0,7),s.fill()}),s.fillStyle="#17120f",s.fillRect(166,215,28,120),s.beginPath(),s.roundRect(100,325,160,80,12),s.fill(),s.fillStyle="#d6301a",s.beginPath(),s.arc(128,350,14,0,7),s.fill(),s.fillStyle="#ffd891",s.font='700 24px "Avenir Next Condensed", Arial, sans-serif',s.fillText(e,180,455,330);else{s.fillRect(20,100,320,3),s.font="700 36px Georgia, serif",s.fillText("WHO TAPS ON",180,148,320),s.fillText("A DEAD WIRE?",180,188,320),s.fillStyle="#8b8068",s.fillRect(20,210,205,130);for(let a=0;a<22;a++)for(let[o,c,l]of[[20,97,12],[128,97,12],[238,102,0]])a>=l&&s.fillRect(o,216+a*11,c-a*13%17,4)}return n}var Jh=["#c8452b","#e38b2c","#f0c04a","#3f8f86"];function dg({name:i,count:e}){let[t,n]=li(360,384);n.drawImage(ia("#9a5f30","#542c10"),0,0,360,384),n.strokeStyle="#3a1d0a",n.lineWidth=6,n.strokeRect(12,12,336,360),n.fillStyle="#b99a52",n.fillRect(24,44,312,200),n.fillStyle="#f3e6c8",n.fillRect(36,56,288,176),n.fillStyle="#2c1a0f",n.textAlign="center";let s=c=>`800 ${c}px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif`,r=i.toUpperCase().split(" "),a=[""];n.font=s(62);for(let c of r){let l=(a.at(-1)+" "+c).trim();n.measureText(l).width>268&&a.at(-1)?a.push(c):a[a.length-1]=l}let o=a.length>2?[a[0],a.slice(1).join(" ")]:a;return o.forEach((c,l)=>n.fillText(c,180,132+(l-(o.length-1)/2)*56,268)),n.font='600 32px "Avenir Next Condensed", Arial, sans-serif',n.fillText(e===1?"1 cartridge":`${e} cartridges`,180,218,268),t}function fg(i,e){let[t,n]=li(864,120);if(n.fillStyle="#f3e6c8",n.fillRect(0,0,864,120),n.strokeStyle="#c8452b",n.lineWidth=6,n.strokeRect(9,9,846,102),n.fillStyle="#2c1a0f",n.textAlign="center",n.textBaseline="middle",n.font='800 62px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif',n.fillText(i.toUpperCase(),432,64,e?600:800),e){n.fillStyle="#c8452b";for(let s of[-1,1])n.beginPath(),n.moveTo(432+s*385,60),n.lineTo(432+s*345,34),n.lineTo(432+s*345,86),n.fill()}return t}function pg(i,e){if(i.blank){let[a,o]=li(360,384);return o.fillStyle="#f7f1e1",o.fillRect(0,0,360,384),o.strokeStyle="#b9ac8f",o.lineWidth=3,o.setLineDash([14,10]),o.strokeRect(16,16,328,352),o.setLineDash([]),o.fillStyle="#23409a",o.textAlign="center",o.font='700 66px "Marker Felt", "Comic Sans MS", "Segoe Print", cursive',o.fillText("LOAD",180,102,300),o.fillText("YOUR OWN",180,176,300),o.strokeStyle="#c8452b",o.lineWidth=20,o.lineCap="round",o.beginPath(),o.moveTo(180,222),o.lineTo(180,332),o.moveTo(125,277),o.lineTo(235,277),o.stroke(),a}let[t,n]=li(360,384);n.fillStyle="#14100d",n.fillRect(0,0,360,384),n.fillStyle="#f3e6c8";let s=38,r=(i.short??i.name).toUpperCase();do n.font=`800 ${--s}px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif`;while(s>17&&n.measureText(r).width>332);if(n.textBaseline="middle",n.fillText(r,14,42,332),Jh.forEach((a,o)=>{n.fillStyle=a,n.fillRect(0,78+o*7,360,5)}),e&&!i.own)n.drawImage(e,i.at%6*360,Math.floor(i.at/6)*270,360,270,0,110,360,270);else{let a=parseInt(i.id.slice(-2),16)||0;n.fillStyle=["#e9d9b4","#d9e0c4","#e6cdb8","#cddcdc"][a>>6],n.fillRect(0,110,360,270),Jh.map((o,c)=>Jh[(c+a)%4]).forEach((o,c)=>{n.strokeStyle=o,n.lineWidth=17,n.beginPath(),n.arc(180,390,190-c*24,Math.PI,0),n.stroke()}),n.fillStyle="#4a2a14",n.font='700 24px "Avenir Next Condensed", Arial, sans-serif',n.textAlign="center",n.fillText("YOUR OWN CARTRIDGE",180,150)}return t}var ln=matchMedia("(prefers-reduced-motion: reduce)"),Dt=(i,e,t)=>new N(i,e,t),mg=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,Zh={couch:{at:Dt(.26,.93,0),wide:3.6,high:2.12,from:Dt(0,.2,1),tall:{at:Dt(0,.95,0),wide:1.5,high:1.9}},tv:{at:Dt(-.07,.905,.1),wide:1,high:.8,from:Dt(0,0,1),still:!0,tall:{at:Dt(-.09,.905,.1),wide:.86,high:.7}},full:{at:Dt(-.1,.905,.06),wide:.75,high:.59,from:Dt(0,0,1),still:!0},radio:{at:Dt(-.04,1.44,.05),wide:.95,high:.52,from:Dt(0,.05,1)},shelf:{at:Dt(1.7,1.17,-.3),wide:1.42,high:1.68,from:Dt(-.06,.02,1)},console:{at:Dt(0,.6,.75),wide:1.25,high:.95,from:Dt(0,.55,1),tall:{wide:.95}}},Kh=6,vn={w:.185,h:.205,d:.036};function _g(i,e,t,n){n.forEach((C,O)=>{C.turn=2.2-O*4.4/(n.length-1)});let s=new jh({canvas:i,antialias:!0,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=Kc,s.toneMapping=ah,s.toneMappingExposure=1.15;let r=new tl;r.background=new Pt("#0d0705");let a=new wi(34,1,.05,20),o=[],c=[],l=C=>new Ya({roughness:.75,...C}),u=(C,O,j,ae,ye,Z=r)=>{let Oe=new Li(C,O);return Oe.position.set(j,ae,ye),Oe.castShadow=Oe.receiveShadow=!0,Z.add(Oe),Oe},h=(C,O,j,ae,ye,Z,Oe,bt)=>u(new Rn(C,O,j),ae,ye,Z,Oe,bt),d=(C,O,j,ae,ye,Z,Oe,bt=C)=>u(new Ha(C,bt,O,24),j,ae,ye,Z,Oe),f=(C,O,j,ae,ye,Z,Oe,bt,ct=r)=>{let Ze=new Fs,zt=C/2,ei=O/2;Ze.moveTo(-zt+ae,-ei),Ze.lineTo(zt-ae,-ei),Ze.quadraticCurveTo(zt,-ei,zt,-ei+ae),Ze.lineTo(zt,ei-ae),Ze.quadraticCurveTo(zt,ei,zt-ae,ei),Ze.lineTo(-zt+ae,ei),Ze.quadraticCurveTo(-zt,ei,-zt,ei-ae),Ze.lineTo(-zt,-ei+ae),Ze.quadraticCurveTo(-zt,-ei,-zt+ae,-ei);let Es=new qa(Ze,{depth:j-.02,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:3});return Es.translate(0,0,-(j-.02)/2),u(Es,ye,Z,Oe,bt,ct)},_=(C,O,j,ae,ye,Z,Oe,bt,ct=r)=>{let Ze=new Li(new Rn(j,ae,ye),new Ki({visible:!1}));return Ze.position.set(Z,Oe,bt),Ze.userData={act:C,name:O},ct.add(Ze),c.push(Ze),Ze},y=ci(ia()),m=l({map:y,roughness:.5}),p=l({color:"#17120f",roughness:.55}),T=l({color:"#d9ccb0",roughness:.6}),M=l({color:"#c9c4bb",roughness:.28,metalness:.85}),v=l({map:ci(ia("#5a3217","#2c1406",8),1,1)});u(new Mi(9,3.4),l({map:ci(sg(),15,5.7),roughness:.95}),0,1.7,-.55);let P=h(9,.62,.03,l({map:ci(ia("#5a3217","#2c1406",0),5,1),roughness:.6}),0,.31,-.53);P.castShadow=!1,h(9,.035,.06,m,0,.635,-.52);let R=u(new Mi(9,6),l({map:ci(rg(),7,5),roughness:1}),0,0,2.3);R.rotation.x=-Math.PI/2;let F=u(new za(1.15,60),l({map:ci(ag()),roughness:1}),0,.006,1.1);F.rotation.x=-Math.PI/2;let L=new Ki;u(new Mi(.72,.9),L,-1.72,1.55,-.535).castShadow=!1;for(let[C,O,j,ae]of[[.8,.05,0,.46],[.8,.05,0,-.46],[.05,.96,-.38,0],[.05,.96,.38,0],[.03,.9,0,0],[.72,.03,0,.08]])h(C,O,.05,T,-1.72+j,1.55+ae,-.52);let w=l({color:"#c2621d",roughness:1,side:on}),S=[];for(let C of[-1,1]){let O=new Mi(.34,1.3,40,1),j=O.attributes.position;for(let ye=0;ye<j.count;ye++)j.setZ(ye,Math.sin(j.getX(ye)*95)*.022);O.computeVertexNormals();let ae=u(O,w,-1.72+C*.52,1.46,-.46);ae.userData.s=C,S.push(ae)}_("curtains","The curtains",1.4,1.3,.04,-1.72,1.46,-.44);let I=new fr("#cfe2ff",0,3.2,1.5);I.position.set(-1.72,1.5,.1),r.add(I);let z=0,W=1;d(.012,1.5,M,-1.72,2.12,-.45).rotation.z=Math.PI/2;let Q=()=>{let C=(Date.now()/36e5+8)%24,O=ci(og(C));W=C>=6&&C<18.5?1:.06,L.map?.dispose(),L.map=O,L.needsUpdate=!0};Q(),setInterval(Q,6e5),h(2.3,.4,.5,m,0,.3,-.24);for(let C of[-.75,0,.75])h(.7,.3,.02,v,C,.3,.015),d(.014,.03,M,C+.28,.3,.035).rotation.x=Math.PI/2;for(let C of[-1,1])for(let O of[-.4,-.06])d(.022,.12,p,C,.05,O,r,.013);let J=new Ht;J.position.set(0,.905,-.2),r.add(J),f(1.12,.76,.46,.05,m,0,0,0,J),f(.82,.66,.03,.06,p,-.1,0,.235,J),f(.2,.64,.03,.02,l({color:"#2a211b",roughness:.4}),.425,0,.235,J);for(let C of[-.4,.4])d(.02,.05,p,C,-.39,.1,J);let $=[.205,.035].map((C,O)=>{let j=new Ht;return j.position.set(.425,C,.27),J.add(j),d(.047,.04,T,0,0,0,j).rotation.x=Math.PI/2,h(.014,.082,.02,M,0,0,.026,j),h(.012,.02,.006,l({color:"#d6301a"}),0,.029,.037,j),_(O?"louder":"channel",O?"Volume":"Next channel",.09,.09,.1,0,0,0,j),j}),ue=new Ki({transparent:!0}),ee=u(new Mi(.19,.19),ue,.425,.205,.262,J);ee.castShadow=ee.receiveShadow=!1;for(let C of n)_("tune:"+C.n,`Channel ${C.label??C.n}: ${C.name}`,.044,.044,.03,.425-Math.sin(C.turn)*.077,.205+Math.cos(C.turn)*.077,.27,J);let Se=0;for(let C=0;C<8;C++)h(.14,.007,.01,p,.425,-.075-C*.02,.255,J);let Fe=(C,O,j,ae,ye,Z,Oe)=>{let[bt,ct]=li(64,64);ct.fillStyle="#ffd891",ct.beginPath(),ct.arc(32,32,31,0,7),ct.fill(),ct.fillStyle="#241006",ct.font="italic 800 50px Georgia, serif",ct.textAlign="center",ct.textBaseline="middle",ct.fillText("i",30,34);let Ze=u(new za(j,32),new Ki({map:ci(bt),transparent:!0}),ae,ye,Z,Oe);Ze.castShadow=!1,_(C,O,j*2.6,j*2.6,.03,ae,ye,Z,Oe)};Fe("info:tv","About what is on",.03,.425,-.27,.262,J);let ze=new Mi(.76,.6,32,24),nt=ze.attributes.position;for(let C=0;C<nt.count;C++){let O=nt.getX(C)/.38,j=nt.getY(C)/.3;nt.setZ(C,.022*(1-(O*O+j*j)/2))}let yt=ci(e);yt.generateMipmaps=!1,yt.minFilter=rn;let We=new gn({uniforms:{map:{value:yt},power:{value:0},snow:{value:0},time:{value:0},bar:{value:0},noise:{value:0},grey:{value:0}},vertexShader:"varying vec2 at; void main(){ at=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
    }`});u(ze,We,-.1,0,.253,J).castShadow=!1,_("screen","The television",.76,.6,.03,-.1,0,.26,J);let Ie=new fr("#fff",0,5,1.6);Ie.position.set(-.1,.9,.55),r.add(Ie);let G=new Ht;G.position.set(-.05,1.415,-.2),r.add(G),f(.66,.24,.2,.035,l({color:"#a8431c",roughness:.38}),0,0,0,G),f(.6,.19,.01,.02,T,0,0,.1,G);for(let C of[-.24,.24])d(.012,.025,p,C,-.12,0,G);let le=ci(t);le.generateMipmaps=!1,le.minFilter=rn;let Pe=new Ki({map:le,toneMapped:!1});u(new Mi(.42,.158),Pe,-.075,0,.1165,G).castShadow=!1,h(.436,.172,.008,p,-.075,0,.111,G);let Te=new Ht;Te.position.set(.22,.035,.125),G.add(Te),d(.042,.03,p,0,0,0,Te).rotation.x=Math.PI/2,h(.008,.035,.01,T,0,.018,.016,Te);for(let C=0;C<5;C++)h(.1,.006,.008,p,.22,-.035-C*.012,.113,G);Fe("info:radio","About this song",.015,.277,.073,.118,G);let Ve=d(.004,.5,M,.24,.33,-.06,G);Ve.rotation.z=-.4,Ve.position.x=.35,u(new hr(.011),M,.448,.56,-.06,G),_("radio","The radio",.66,.24,.24,0,0,0,G);let _t=[0,1,2].flatMap(C=>[-1,1].map(O=>{let j=new Li(new Xa(.4+C*.1,.005,8,40,.75),new Ki({color:"#ffc45a",transparent:!0,opacity:0,toneMapped:!1}));return j.rotation.z=(O<0?Math.PI:0)-.375,j.position.z=.02,j.userData.i=C,G.add(j),j})),gt=new fr("#ffae4a",0,1.6,1.8);gt.position.set(0,.05,.35),G.add(gt);let A=new Ht;A.position.set(0,.36,1.02),r.add(A),f(2.14,.045,.62,.02,m,-.02,0,0,A);for(let C of[-.98,.94])for(let O of[-.24,.24])d(.022,.36,m,C,-.18,O,A,.014);let K=new Ht;K.position.set(-.04,.03,-.02),A.add(K);let ie=new Fs;[[-.19,0],[.2,0],[.2,.055],[.05,.075],[-.04,.125],[-.19,.125]].forEach(([C,O],j)=>j?ie.lineTo(C,O):ie.moveTo(C,O));let te=new qa(ie,{depth:.68,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2});te.translate(0,0,-.34),te.rotateY(-Math.PI/2),u(te,p,0,0,0,K),h(.68,.045,.012,l({map:ci(ia("#9a5f30","#542c10"),2,.3),roughness:.4}),0,.03,.208,K);for(let C=0;C<9;C++)h(.66,.004,.006,l({color:"#2b2420"}),0,.077-C*.0019,.065+C*.0145,K);h(.24,.006,.06,l({color:"#050403"}),0,.13,-.085,K);let se=["power","color","left","right","select","reset"],Ae={power:"Power",color:"Colour or black and white",left:"Left difficulty",right:"Right difficulty",select:"Game select",reset:"Game reset"},_e=["POWER","COLOUR","LEFT","RIGHT","SELECT","RESET"],Ce={};se.forEach((C,O)=>{let j=[-.29,-.23,-.165,.165,.23,.29][O],ae=new Ht;ae.position.set(j,.128,-.105),K.add(ae),d(.016,.008,M,0,0,0,ae);let ye=new Ht;ae.add(ye),d(.0065,.05,M,0,.026,0,ye,.0045),ye.rotation.x=-.42,Ce[C]={lever:ye,to:-.42},_("switch:"+C,Ae[C],.06,.09,.13,0,.03,.02,ae);let[Z,Oe]=li(128,32);Oe.fillStyle="#e8dcc0",Oe.font="700 23px Arial",Oe.textAlign="center",Oe.fillText(_e[O],64,24);let bt=u(new Mi(.058,.0145),new Ki({map:ci(Z),transparent:!0}),j,.1275,-.062,K);bt.rotation.x=-Math.PI/2,bt.castShadow=!1});let ft=u(new hr(.006),new Ki({color:"#3a0a06",toneMapped:!1}),-.29,.13,-.15,K);_("console","The console",.68,.1,.25,0,.05,.11,K);let ve=new Ht;ve.position.set(-.56,.03,.08),A.add(ve),f(.17,.17,.05,.012,p,0,.025,0,ve).rotation.x=-Math.PI/2,u(new Xa(.055,.005,8,32),l({color:"#b5371d"}),0,.052,.005,ve).rotation.x=Math.PI/2;let E=d(.017,.016,l({color:"#d6301a",roughness:.35}),-.06,.056,-.06,ve),x=new Ht;x.position.y=.05,ve.add(x),d(.012,.14,p,0,.07,0,x,.019),u(new hr(.014),p,0,.14,0,x);for(let[C,O,j,ae,ye,Z,Oe,bt]of[["up","Push forward",.05,.14,.05,0,.13,0],["up","Push forward",.08,.05,.07,0,.06,-.085],["left","Left",.075,.06,.12,-.072,.045,.022],["right","Right",.075,.06,.16,.072,.045,0],["down","Pull back",.08,.075,.08,0,.035,.08],["fire","Fire",.056,.05,.056,-.062,.062,-.062]])_("joy:"+C,O,j,ae,ye,Z,Oe,bt,ve);let V=[["up",0,-1,0],["down",0,1,Math.PI],["left",-1,0,Math.PI/2],["right",1,0,-Math.PI/2]].map(([C,O,j,ae])=>{let ye=new Fs;ye.moveTo(0,.024),ye.lineTo(.022,-.012),ye.lineTo(-.022,-.012);let Z=new Li(new pl(ye),new Ki({color:"#ffd891",transparent:!0,opacity:0,toneMapped:!1}));return Z.rotation.set(-Math.PI/2,0,ae),Z.position.set(O*.118,j<0?.075:.03,j*.118),Z.userData.id=C,ve.add(Z),Z}),Y={x:0,z:0,vx:0,vz:0},ce=new Ht;ce.position.set(-.84,.095,.03),ce.rotation.set(-1,.1,.06),ce.visible=!1,A.add(ce);let ne=l({roughness:.5}),Ue=l({color:"#e9dfc4"});u(new Rn(.19,.25,.008),[Ue,Ue,Ue,Ue,ne,Ue],0,0,0,ce),_("manual","Read the manual",.2,.26,.03,0,0,0,ce);let be=null,qe=new Ht;qe.position.set(.87,.085,.05),qe.rotation.set(-1.05,-.08,-.08),A.add(qe),u(new Rn(.17,.227,.008),[Ue,Ue,Ue,Ue,l({map:ci(hg()),roughness:.4}),Ue],0,0,0,qe),_("guide","The TV guide",.18,.24,.03,0,0,0,qe);let je=(...C)=>u(new ml(new Ga(C),40,.006,6),p,0,0,0);je(Dt(-.5,.41,1.02),Dt(-.42,.395,.86),Dt(-.3,.39,.8),Dt(-.22,.42,.82)),je(Dt(.2,.44,.82),Dt(.3,.4,.74),Dt(.42,.392,.8),Dt(.52,.41,.95)),je(Dt(.6,.41,.95),Dt(.66,.39,.74),Dt(.72,.1,.62),Dt(.8,.02,.4),Dt(.98,.06,.1),Dt(1,.5,-.3));let pe=new Ht;pe.position.set(.555,.05,.05),pe.rotation.x=.25,A.add(pe),f(.3,.17,.05,.015,T,0,.012,0,pe).rotation.x=-Math.PI/2;let[Be,et]=li(512,256);et.fillStyle="#d9ccb0",et.fillRect(0,0,512,256),et.fillStyle="#241a14",et.font='800 50px "Avenir Next Condensed", Arial, sans-serif',et.textAlign="center",["RADIO","TV","GAMES"].forEach((C,O)=>et.fillText(C,92+O*164,50,150)),et.font="700 24px Arial",et.fillText("SWITCHBOX",256,234),et.beginPath(),et.roundRect(50,126,412,44,14),et.fill();let Ke=u(new Mi(.28,.14),l({map:ci(Be)}),0,.0385,0,pe);Ke.rotation.x=-Math.PI/2;let Re=h(.03,.03,.034,l({color:"#d6301a",roughness:.35}),0,.05,.012,pe),xt={radio:-.09,tv:0,games:.09};for(let[C,O]of Object.entries(xt))_("turn:"+C,{radio:"Turn the switch to Radio",tv:"Turn the switch to TV",games:"Turn the switch to Games"}[C],.09,.07,.16,O,.04,0,pe);let U=new Ht;U.position.set(-1.12,0,.12),r.add(U),d(.15,.03,M,0,.015,0,U),d(.012,1.3,M,0,.65,0,U);let ge=l({color:"#e0892f",emissive:"#e07a1e",emissiveIntensity:.9,side:on});u(new Ha(.13,.22,.27,40,1,!0),ge,0,1.36,0,U).castShadow=!1,_("lamp","The lamp",.36,.28,.3,0,1.36,0,U);let we=new $a("#ffd3a0",9,7,1.15,.8,1.4);we.position.set(-1,2.25,1.5),we.target.position.set(.35,.5,-.1),we.castShadow=!0,we.shadow.mapSize.set(2048,2048),we.shadow.bias=-4e-4,we.shadow.normalBias=.02,r.add(we,we.target);let Ye=new fr("#ffb970",1.6,3,1.7);Ye.position.set(-1.12,1.4,.2),r.add(Ye);let xe=new gl("#ffd9a8","#3a1c0c",.55);r.add(xe);let he=new Ht;he.position.set(.86,.5,-.2),r.add(he),d(.075,.13,l({color:"#d98a2b"}),0,.065,0,he,.055);let ke=l({color:"#3f6b2c",side:on,roughness:.9});for(let C=0;C<15;C++){let O=new Mi(.035,.32,1,8),j=O.attributes.position;for(let ye=0;ye<j.count;ye++){let Z=(j.getY(ye)+.16)/.32;j.setX(ye,j.getX(ye)*Math.sin(Z*2.7+.35)),j.setZ(ye,Z*Z*.15),j.setY(ye,Z*.3)}O.computeVertexNormals();let ae=u(O,ke,0,.12,0,he);ae.rotation.y=C*2.4,ae.scale.setScalar(.5+C*7%5*.11)}[["paper","The Daily Switch","All the news from every year at once",.3,.4,-.84,-.4],["magazine","Fire Button","MAKE YOUR OWN ATARI THINGS",.22,.293,-.76,-.1]].forEach(([C,O,j,ae,ye,Z,Oe],bt)=>{let ct=new Ht;ct.position.set(Z,.5+ye/2,Oe),ct.rotation.set(-.2,.12-bt*.05,0),r.add(ct);let Ze=l({map:ci(ug(O,j,!!bt)),roughness:bt?.4:.95}),zt=l({color:"#cfc4a6"});u(new Rn(ae,ye,bt?.006:.014),[zt,zt,zt,zt,Ze,zt],0,0,0,ct),_("read:"+C,O,ae,ye,.03,0,0,0,ct)});let Qe=new Ht;Qe.position.set(1.7,1.12,-.42),r.add(Qe);let It=new $a("#ffe2b4",7,4,.75,.9,1.5);It.position.set(1.7,2.35,1.25),It.target=Qe,r.add(It);let pt=new Map,$t=l({color:"#1d1916",roughness:.6}),mi=l({color:"#cfc4ab",roughness:.6}),Ui=l({color:"#23493f",roughness:1}),Ni=l({map:ci(ia("#9a5f30","#542c10")),roughness:.45}),is=vn.w+.025,Ss=vn.h+.036,ws=Kh*is+.05,tn=C=>C*Ss+.03,Vn=0,vi=[],Mn=null,bi=null,Zs=(C,O)=>{O.remove(C),C.traverse(j=>j.geometry?.dispose())};function Nr(C){if(C===Vn)return;vi.forEach(j=>Zs(j,Qe)),vi=[],Vn=C;let O=tn(C);for(let j of[-1,1])vi.push(h(.025,O,.17,m,j*ws/2,0,0,Qe));for(let j=0;j<=Vn;j++)vi.push(h(ws,.018,.17,m,0,O/2-j*Ss-.008,0,Qe));vi.push(h(ws,O,.01,v,0,0,-.08,Qe)),Gn.position.y=O/2+.055,Ms.scale.y=O,Zh.shelf.high=O+.2}let Gn=new Ht,En=l({roughness:.5});Qe.add(Gn),h(.62,.1,.02,Ni,0,0,.03,Gn),u(new Mi(.6,.0833),En,0,0,.0412,Gn).castShadow=!1;let xa=[-1,1].map(C=>_("shelf:"+C,C<0?"The shelf before":"The next shelf",.12,.11,.04,C*.25,0,.04,Gn)),Ms=_("closed:","Close the drawer",ws,1,.02,0,0,.13,Qe);Ms.userData.off=!0;let b=(C,O,j,ae)=>Dt((C%j-(j-1)/2)*is,ae/2-.02-(Math.floor(C/j)+1)*Ss+.018+vn.h/2,.015),B=C=>{C.art.map?.dispose(),C.art.map=C.art.emissiveMap=ci(C.cart.drawer?dg(C.cart):pg(C.cart,be)),C.art.needsUpdate=!0,C.painted=C.cart.name+"|"+(C.cart.count??""),C.hit.userData.name=C.cart.drawer?`${C.cart.name}: ${C.cart.count===1?"1 cartridge":C.cart.count+" cartridges"}. Open the drawer`:C.cart.name};function q(C){let O=pt.get(C.id);if(O)return O.cart=C,O.painted!==C.name+"|"+(C.count??"")&&B(O),O;let j=new Ht,ae=new Ya({roughness:.45,emissive:"#ffffff",emissiveIntensity:.1}),ye=C.drawer?.1:vn.d;return r.add(j),C.drawer?(h(vn.w+.012,vn.h+.008,ye,Ni,0,0,0,j),u(new hr(.013,20,14),M,0,-.068,ye/2+.014,j)):f(vn.w-.02,vn.h-.02,vn.d,.008,C.blank?mi:$t,0,0,0,j),u(new Mi(vn.w-.022,vn.h-.03),ae,0,0,ye/2+.0012,j).castShadow=!1,j.position.copy(Qe.position),O={cart:C,g:j,art:ae,hit:_("cart:"+C.id,C.name,vn.w,vn.h,ye+.02,0,0,0,j),state:"shelf",home:null,t:1,match:!0,up:0,size:1},O.hit.userData.off=!0,pt.set(C.id,O),B(O),O}function X({name:C,items:O,drawer:j,many:ae}){Nr(Math.max(6,Math.ceil(O.length/Kh)));let ye=tn(Vn),Z=new Map([...pt].map(([ct,Ze])=>[ct,Ze.home])),Oe=Mn;En.map?.dispose(),En.map=ci(fg(C,ae>1)),En.needsUpdate=!0;for(let ct of xa)ct.userData.off=ae<2;for(let ct of pt.values())ct.home=null,ct.deep=!1;O.forEach((ct,Ze)=>{q(ct).home=b(Ze,O.length,Kh,ye).add(Qe.position)});let bt=j&&pt.get(j.id)?.home;if(Mn=j?.id??null,Ms.userData.off=!j,bi&&(Zs(bi,r),bi=null),j){let ct=j.items.length,Ze=ct>15?Kh:Math.max(3,Math.min(5,ct)),zt=Math.max(1,Math.ceil(ct/Ze)),ei=Ze*is+.05,Es=tn(zt);bi=new Ht,bi.position.copy(Qe.position),bi.position.z+=.24,r.add(bi),h(ei,Es,.012,Ui,0,0,-.03,bi);for(let Br of[-1,1])h(.02,Es+.04,.07,Ni,Br*(ei+.02)/2,0,0,bi),h(ei+.04,.02,.07,Ni,0,Br*(Es+.02)/2,0,bi);j.items.forEach((Br,Ql)=>{let Fo=q(Br);Fo.home=b(Ql,ct,Ze,Es).add(bi.position),Fo.deep=!0})}for(let[ct,Ze]of pt){if(Ze.hit.userData.off=Ze.state==="shelf"&&(!Ze.home||!!j&&!Ze.deep),Ze.state!=="shelf")continue;let zt=Z.get(ct);if(Ze.home&&!zt)Ze.deep&&bt&&Mn!==Oe?(Ze.path=[bt.clone(),null],Ze.t=ln.matches?1:0):(Ze.t=1,Ze.size=ln.matches?1:.7);else if(Ze.home&&zt&&zt.distanceTo(Ze.home)>.001)Ze.path=[Ze.g.position.clone(),null],Ze.t=ln.matches?1:0;else if(!Ze.home&&zt){let ei=!j&&Oe&&Ze.wasDeep&&pt.get(Oe)?.home;ei&&!ln.matches?(Ze.path=[Ze.g.position.clone(),ei.clone()],Ze.t=0):(Ze.t=1,Ze.art.map?.dispose())}}for(let ct of pt.values())ct.wasDeep=ct.deep}function H(C){let O=pt.get(C);O&&(Zs(O.g,r),O.art.map?.dispose(),O.art.dispose(),c.splice(c.indexOf(O.hit),1),pt.delete(C))}let fe=Dt(-.04,.36+.03+.18,1.02-.02-.085),Ne=fe.clone().add(Dt(0,.3,0)),$e=new Cn,Je=new Cn().setFromEuler(new _n(-.12,0,0));function st(C,O){let j=pt.get(C);!j||j.state===O||(j.path=[j.g.position.clone(),...O==="slot"?[Ne,fe]:j.state==="slot"?[Ne,null]:[null]],j.state=O,j.t=ln.matches?1:0,j.hit.userData.off=O==="shelf"&&(!j.home||!!Mn&&!j.deep))}let rt=C=>C.state==="held"?it():C.state==="slot"?fe:C.home??Qe.position,it=()=>{let C=mt("shelf");return C.eye.clone().lerp(C.at,.5)},Mt=1,vt=1,Nt=0,Ft=0,Ct="couch",tt=null,Gt=null,Et=1,ri=Dt(0,0,0),Ji=Dt(0,0,0),Jt=Dt(0,1,4),Zi=Dt(0,1,0);function mt(C){let O=(Mt-Ft)/Math.max(1,vt-Nt),j={...Zh[C],...O<.95?Zh[C].tall:{}},ae=Math.tan(a.fov*Math.PI/360),ye=Math.max(j.high/2/ae,j.wide/2/(ae*O));return{at:j.at,eye:j.at.clone().add(j.from.clone().normalize().multiplyScalar(ye)),still:j.still}}function ai(){let C=Nt,O=innerWidth,j=innerHeight;Mt=O,vt=j,s.setPixelRatio(Math.min(devicePixelRatio,2)),s.setSize(O,j,!1);let ae=Math.max(120,j-C);if(a.aspect=(O-Ft)/ae,a.setViewOffset(O-Ft,ae,0,0,O,j),Et>=1){let ye=mt(Ct);Jt.copy(ye.eye),Zi.copy(ye.at)}}function Wt(C){C!==Ct&&(Ct=C,tt={eye:Jt.clone(),aim:Zi.clone()},Et=ln.matches?1:0)}addEventListener("resize",ai),ai();let Xt=new xl,_i=new De,dn=null,Ii=()=>{},Do=()=>{},Lo=C=>(_i.set(C.clientX/innerWidth*2-1,1-C.clientY/innerHeight*2),Xt.setFromCamera(_i,a),Xt.intersectObjects(c.filter(O=>!O.userData.off),!1)[0]?.object.userData??null);i.addEventListener("pointermove",C=>{ri.set(C.clientX/innerWidth*2-1,1-C.clientY/innerHeight*2,0),C.pointerType==="mouse"&&(dn=Lo(C),i.style.cursor=dn?"pointer":"",Do(dn,C.clientX,C.clientY))}),i.addEventListener("pointerleave",()=>{dn=null,Do(null)});let Or=C=>/^(switch|joy):/.test(C?.act??""),Kl=()=>{let C=ve.localToWorld(Dt(0,.07,0)).project(a);return[(C.x+1)/2*innerWidth,(1-C.y)/2*innerHeight]};addEventListener("pointermove",C=>{let O=nn?.hit?.act??"";if(!O.startsWith("joy:")||O==="joy:fire"||Math.hypot(C.clientX-nn.x,C.clientY-nn.y)<14)return;let[j,ae]=Kl(),ye=C.clientX-j,Z=C.clientY-ae,Oe="joy:"+(Math.abs(ye)>Math.abs(Z)?ye<0?"left":"right":Z<0?"up":"down");Oe!==O&&(Ii(O,!1),nn.hit={act:Oe},Ii(Oe,!0))}),addEventListener("pointercancel",()=>{Or(nn?.hit)&&Ii(nn.hit.act,!1),nn=null});let nn=null;i.addEventListener("pointerdown",C=>{nn={x:C.clientX,y:C.clientY,hit:Lo(C)},Or(nn.hit)&&Ii(nn.hit.act,!0)}),addEventListener("pointerup",C=>{let O=nn;nn=null,O?.hit&&(Or(O.hit)?Ii(O.hit.act,!1):Math.hypot(C.clientX-O.x,C.clientY-O.y)<12&&Ii(O.hit.act))});let wt={on:"tv",channel:4,volume:.7,power:0,wanted:1,snow:0,sound:0,night:!1,play:!1,joy:{x:0,y:0,fire:!1}},Ks=li(4,3)[0].getContext("2d",{willReadFrequently:!0}),g=new Pt("#888"),D=new Pt,k=performance.now(),de=0,me=.4,He=(C,O,j)=>C+(O-C)*Math.min(1,j);return s.setAnimationLoop(C=>{if(wt.rest)return;let O=Math.min(.1,(C-k)/1e3);k=C;for(let Z of o)Z(O);if(wt.power=ln.matches?wt.wanted:wt.wanted>wt.power?Math.min(1,wt.power+O*2.2):Math.max(0,wt.power-O*2.4),wt.snow=Math.max(0,wt.snow-O*1.6),We.uniforms.power.value=wt.power,We.uniforms.snow.value=ln.matches?0:Math.min(1,wt.snow),We.uniforms.time.value=C/1e3%100,We.uniforms.bar.value=He(We.uniforms.bar.value,wt.bar?1:0,O*4),We.uniforms.noise.value=He(We.uniforms.noise.value,wt.noise?1:0,O*4),We.uniforms.grey.value=He(We.uniforms.grey.value,wt.grey?1:0,O*6),wt.power>0&&(yt.needsUpdate=!0),le.needsUpdate=!0,C-de>90&&wt.power>0){de=C,Ks.drawImage(e,0,0,4,3);let Z=Ks.getImageData(0,0,4,3).data,Oe=0,bt=0,ct=0;for(let Ze=0;Ze<48;Ze+=4)Oe+=Z[Ze],bt+=Z[Ze+1],ct+=Z[Ze+2];D.setRGB(Oe/3060,bt/3060,ct/3060,Di),wt.grey&&D.setScalar(D.r*.2126+D.g*.7152+D.b*.0722),me=Math.max(D.r,D.g,D.b),me>.001&&D.multiplyScalar(1/me)}g.lerp(D,Math.min(1,O*5)),Ie.color.copy(g),Ie.intensity=He(Ie.intensity,wt.power*(.35+Math.sqrt(me)*(wt.night?4.6:3)),O*5);let j=wt.night?.05:1;we.intensity=He(we.intensity,9*j,O*4),It.intensity=He(It.intensity,Ct==="shelf"?9:5*j,O*4),Ye.intensity=He(Ye.intensity,1.6*(wt.night?0:1),O*4),xe.intensity=He(xe.intensity,wt.night?.13:.55,O*4),ge.emissiveIntensity=He(ge.emissiveIntensity,wt.night?.02:.9,O*5);let ae=wt.on==="radio";gt.intensity=He(gt.intensity,ae?.7+wt.sound*1.4:.05,O*6),Te.rotation.z=He(Te.rotation.z,ae?-1.2:.9,O*5),wt.channel!==Se&&(Se=wt.channel,ue.map?.dispose(),ue.map=ci(cg(n,Se)),ue.needsUpdate=!0),$[0].rotation.z=He($[0].rotation.z,n.find(Z=>Z.n===Se)?.turn??0,O*10),$[1].rotation.z=He($[1].rotation.z,2.2-wt.volume*4.4,O*10),Re.position.x=He(Re.position.x,xt[wt.on],O*14);for(let Z of _t){let Oe=(C/1500+Z.userData.i/3)%1;Z.scale.setScalar(.85+Oe*.35),Z.material.opacity=wt.play&&ae&&!ln.matches?Math.sin(Oe*Math.PI)*(.3+Math.min(.7,wt.sound*3)):0}for(let Z of Object.values(Ce))Z.lever.rotation.x=He(Z.lever.rotation.x,Z.to,O*25);let ye={z:-wt.joy.x*.34,x:-wt.joy.y*.34};for(let Z of["x","z"]){if(ln.matches)Y[Z]=ye[Z];else for(let Oe=0;Oe<4;Oe++)Y["v"+Z]+=((ye[Z]-Y[Z])*900-Y["v"+Z]*(ye[Z]?30:9))*(O/4),Y[Z]+=Y["v"+Z]*(O/4);Y[Z]=Math.max(-.5,Math.min(.5,Y[Z])),x.rotation[Z]=Y[Z]}E.position.y=wt.joy.fire?.049:.056;for(let Z of V){let{x:Oe,y:bt}=wt.joy,ct={up:bt>0,down:bt<0,left:Oe<0,right:Oe>0}[Z.userData.id],Ze=dn?.act.startsWith("joy:");Z.material.opacity=He(Z.material.opacity,ct||dn?.act==="joy:"+Z.userData.id?1:Ze?.45:0,O*14),Z.material.color.set(ct?"#ff6a3c":"#ffd891")}z=ln.matches?+!!wt.shut:He(z,wt.shut?1:0,O*3.2);for(let Z of S){let Oe=Z.userData.s,bt=.34+z*.37;Z.scale.x=bt/.34,Z.position.x=-1.72+Oe*(.69-bt/2)}I.intensity=He(I.intensity,W*(1-z)*(wt.night?1.5:.7),O*4),ce.visible&&ce.scale.setScalar(He(ce.scale.x,1,O*5));for(let Z of pt.values()){if(Z.g.visible=Z.state!=="shelf"||!!Z.home||Z.t<1,!Z.g.visible)continue;Z.size=He(Z.size,1,O*9),Z.g.scale.setScalar(Z.size);let Oe=rt(Z);if(Z.t<1){Z.t=Math.min(1,Z.t+O/(Z.path.length>2?1.5:.65));let bt=Z.path.length-1,ct=Z.t*bt,Ze=Math.min(bt-1,Math.floor(ct));Z.g.position.lerpVectors(Z.path[Ze]??Oe,Z.path[Ze+1]??Oe,mg(ct-Ze))}else{let bt=Z.state==="shelf"&&(dn?.act==="cart:"+Z.cart.id||Z.pick)?.09:0;Z.up=He(Z.up,bt,O*12),Z.g.position.copy(Oe),Z.g.position.z+=Z.up}Z.state==="held"&&!ln.matches?Z.g.rotation.y=Math.sin(C/1100)*.13:Z.g.quaternion.slerp(Z.state==="slot"?Je:$e,Math.min(1,O*8)),Z.dim=He(Z.dim??1,Z.state!=="shelf"?1:Z.match?Mn&&!Z.deep?.22:1:.13,O*8),Z.art.color.setScalar(Z.dim),Z.art.emissiveIntensity=He(Z.art.emissiveIntensity,Z.state==="held"?.6:.1*Z.dim,O*6)}if(Et<1){Et=Math.min(1,Et+O/1.1);let Z=mt(Ct),Oe=mg(Et);Jt.lerpVectors(tt.eye,Z.eye,Oe),Zi.lerpVectors(tt.aim,Z.at,Oe)}else{let Z=mt(Ct);Jt.copy(Z.eye),Zi.copy(Z.at)}Ji.lerp(ln.matches||Zh[Ct].still?Dt(0,0,0):ri,Math.min(1,O*3)),a.position.copy(Jt),a.position.x+=Ji.x*.1,a.position.y+=Ji.y*.05,a.lookAt(Zi),s.render(r,a)}),{state:wt,look:Wt,arrange:X,made:q,forget:H,send:st,get view(){return Ct},act:C=>Ii=C,over:C=>Do=C,foot:C=>{Math.abs(C-Nt)>2&&(Nt=C,ai())},every:C=>o.push(C),flip:(C,O)=>Ce[C].to=O?.42:-.42,power:C=>ft.material.color.set(C?"#ff3b22":"#3a0a06"),side:C=>{C!==Ft&&(Ft=C,tt={eye:Jt.clone(),aim:Zi.clone()},ai(),Et=ln.matches?1:.35)},booklet:C=>{ce.visible=!!C,C&&(ne.map?.dispose(),ne.map=ci(lg(C,be)),ne.needsUpdate=!0,ce.scale.setScalar(.01))},dress:C=>{be=C;for(let O of pt.values())!O.cart.own&&!O.cart.drawer&&B(O)},show:C=>{for(let[O,j]of pt)j.match=!C||C.has(O)},point:C=>{for(let[O,j]of pt)j.pick=O===C},where:C=>{let O=c.find(ae=>ae.userData.act===C),j=O.getWorldPosition(Dt(0,0,0)).project(a);return[(j.x+1)/2*innerWidth,(1-j.y)/2*innerHeight]},info:()=>s.info.render}}var Qh=(i,e,t,n,s,r=1)=>{let a=n+s+t*i/8;return{wide:i,lines:e,tall:t,paper:n,inks:s,turns:r,row:a,size:a*e/t*r}},gg={"two-tone":Qh(96,116,2,1,1),"four-own":Qh(96,116,2,1,1,2),"fine-cells":Qh(80,96,1,0,10),"fine-four":Qh(80,96,1,0,10,2)},qf=3579545/3/152;function xg(i,e,t,n,s){let r=0,a=Math.floor(s/i.tall)*i.row,o=s%i.tall*i.wide+n;for(let c=0;c<2;c++){let l=t+c%i.turns*(i.size/i.turns)+a,u=i.paper?e[l]>>1:0,h=e[l+i.paper+i.inks+(o>>3)]>>7-(o&7)&1;r=r*16384+(h?e[l+i.paper+(n>>3)%i.inks]>>1:u)*128+u}return r}var JE=i=>[i>>21,i>>14&127,i>>7&127,i&127];function yg(i){let e=i.map(n=>n.map(s=>(s/255)**2.2)),t=new Map;return n=>{let s=t.get(n);if(!s){let r=JE(n);t.size>1e5&&t.clear(),t.set(n,s=[0,1,2].map(a=>Math.round(255*(r.reduce((o,c)=>o+e[c][a],0)/4)**(1/2.2))))}return s}}var Tl=864e5,Al=36e5;function eu({rate:i,zone:e,sessions:t,films:n},s){let r=((s+e*Al)%Tl+Tl)%Tl,a=t.length-1;t.forEach((f,_)=>{r>=f.from*Al&&(a=_)}),r<t[0].from*Al&&(a=t.length-1);let o=t[a],c=(r-o.from*Al+Tl)%Tl,l=s-c+((t[(a+1)%t.length].from-o.from+24)%24||24)*Al,u=o.films.reduce((f,_)=>f+n[_].pictures,0),h=Math.floor(c/1e3*i),d=h%u;for(let f=0;f<o.films.length;f++){let _=o.films[f];if(d<n[_].pictures)return{film:_,picture:d,place:f,session:a,ends:l,next:o.films[(f+1)%o.films.length],turn:`${a}:${h-d}`};d-=n[_].pictures}}var vg=[[0,0,0],[74,74,74],[111,111,111],[142,142,142],[170,170,170],[192,192,192],[214,214,214],[236,236,236],[72,72,0],[105,105,15],[134,134,29],[162,162,42],[187,187,53],[210,210,64],[232,232,74],[252,252,84],[124,44,0],[144,72,17],[162,98,33],[180,122,48],[195,144,61],[210,164,74],[223,183,85],[236,200,96],[144,28,0],[163,57,21],[181,83,40],[198,108,58],[213,130,74],[227,151,89],[240,170,103],[252,188,116],[148,0,0],[167,26,26],[184,50,50],[200,72,72],[214,92,92],[228,111,111],[240,128,128],[252,144,144],[132,0,100],[151,25,122],[168,48,143],[184,70,162],[198,89,179],[212,108,195],[224,124,210],[236,140,224],[80,0,132],[104,25,154],[125,48,173],[146,70,192],[164,89,208],[181,108,224],[197,124,238],[212,140,252],[20,0,144],[51,26,163],[78,50,181],[104,72,198],[127,92,213],[149,111,227],[169,128,240],[188,144,252],[0,0,148],[24,26,167],[45,50,184],[66,72,200],[84,92,214],[101,111,228],[117,128,240],[132,144,252],[0,28,136],[24,59,157],[45,87,176],[66,114,194],[84,138,210],[101,160,225],[117,181,239],[132,200,252],[0,48,100],[24,80,128],[45,109,152],[66,136,176],[84,160,197],[101,183,217],[117,204,235],[132,224,252],[0,64,48],[24,98,78],[45,129,105],[66,158,130],[84,184,153],[101,209,174],[117,231,194],[132,252,212],[0,68,0],[26,102,26],[50,132,50],[72,160,72],[92,186,92],[111,210,111],[128,232,128],[144,252,144],[20,60,0],[53,95,24],[82,126,45],[110,156,66],[135,183,84],[158,208,101],[180,231,117],[200,252,132],[48,56,0],[80,89,22],[109,118,43],[136,146,62],[160,171,79],[183,194,95],[204,216,110],[224,236,124],[72,44,0],[105,77,20],[134,106,38],[162,134,56],[187,159,71],[210,182,86],[232,204,99],[252,224,112]];function bg(){let i=document.createElement("video");i.playsInline=i.muted=!0,i.crossOrigin="anonymous",i.preload="auto";let e="",t=0,n=0,s=!1;return{video:i,keep(r,a,o){let c=performance.now();if((r!==e||i.error&&c-t>3e3)&&(e=r,t=c,n=0,i.src=r),i.error||(o&&(i.volume=o),i.muted===!!o&&(i.muted=!o),i.paused&&!i.ended&&!s&&(s=!0,i.play().catch(()=>{i.muted=!0}).finally(()=>{setTimeout(()=>s=!1,300)})),i.readyState<1))return!1;let l=a-i.currentTime;if(Math.abs(l)>.6)!i.seeking&&c-n>1500&&a<i.duration-.1&&(n=c,i.currentTime=Math.max(0,a+.1));else{let u=Math.abs(l)>.05?1+Math.max(-.06,Math.min(.06,l/3)):1;i.playbackRate!==u&&(i.playbackRate=u)}return i.readyState>1&&!i.seeking},stop(){e&&(e="",i.pause(),i.removeAttribute("src"),i.load())}}}var ao="https://picture-house.retroverse.studio",cs=[{n:3,label:"2/3",name:"Games"},{n:4,look:"two-tone",name:"Two-tone"},{n:5,look:"four-own",name:"Four-tone"},{n:6,look:"fine-cells",name:"Fine cells"},{n:7,look:"fine-four",name:"Fine cells, four tones"},{n:8,look:"test-card",name:"Test card"},{n:9,look:"film",name:"Original"}],iu=new Image;iu.src="testcard.png";var la=()=>aa==="test-card",nu=bg(),$f=i=>aa==="film"&&!!i?.original,Eg=()=>Cg(aa==="film"?"fine-cells":aa),Tg=0,Ag=i=>!qt?.screens?.length||qt.screens.some(e=>e.id===i),ZE={"four-own":"two-tone","fine-four":"fine-cells"},Cg=i=>Ag(i)?i:ZE[i]??i,Rg=i=>i==="fine-cells"&&!Ag(i)?"moviecart":i,Pg=()=>{let i=xr();return!i||!$f(i.film)?(nu.stop(),!1):nu.keep(`${ao}/originals/${i.film.id}.mp4?v=${oa}`,(i.picture+Cl()%864e5/1e3*qt.rate%1)/qt.rate,Tg)},Ig=(i,e)=>{Tg=e,i?Pg():nu.stop()},aa="two-tone",Jf=i=>{aa=i},Dg=()=>aa,Lg=i=>i==="test-card"?"Colour bars, greys and a circle, for setting up your television. Drawn by an Atari 2600.":i==="film"?"The film itself, as it was made, at the same moment as the other channels.":qt?.screens?.find(e=>e.id===Rg(Cg(i)))?.about??"",jf=4,Fg=240,KE=yg(vg),qt=null,Ug=0,gr=null,oa=null,tu="",na=null,_r=new Map,ro=document.createElement("canvas"),Sg=ro.getContext("2d"),sa=new Map,Cl=()=>Date.now()+Ug;async function Ng(){let i=async s=>{let r=await fetch(ao+s,{cache:"no-store"});if(!r.ok)throw new Error(s+" "+r.status);return r.json()},e=Date.now(),t=await i("/now"),n=Date.now();if(Ug=t.time-(e+n)/2,oa!==t.version){let s=await i("/programme.json");qt={...s,zone:s.zone.hours},oa=t.version,sa.clear(),_r.clear(),ra()}}function Og(i){if(!_r.has(i)){let e={data:null};_r.set(i,e),_r.size>10&&_r.delete(_r.keys().next().value),fetch(ao+i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).then(t=>{e.data=new Uint8Array(t)}).catch(()=>setTimeout(()=>_r.delete(i),3e3))}return _r.get(i).data}var Xf=(i,e)=>Og(`/reels/${Rg(Eg())}/${i.id}.reel?from=${e-e%Fg}&v=${oa}`),wg=i=>Og(`/reels/sound/${i.id}.snd?v=${oa}`),su=i=>i.title+(i.year&&!i.guide?`, ${i.year}`:"");function xr(){if(!qt)return null;let i=eu(qt,Cl()),e=qt.films[i.film];return{film:e,next:qt.films[i.next],picture:i.picture,left:(e.pictures-i.picture)/qt.rate,show:qt.sessions[i.session].name}}var Yf=null,Mg=null;async function Bg(){if(!Yf||Mg!==oa){let i=oa,e=await fetch(ao+"/stories.json",{cache:"no-store"});if(!e.ok)throw new Error("stories "+e.status);Yf=await e.json(),Mg=i}return Yf}function kg(i=14){if(!qt)return[];let e=[],t=Cl();for(let n=0;n<i*3&&e.length<i;n++){let s=eu(qt,t),r=qt.films[s.film],a=t-s.picture/qt.rate*1e3,o=Math.min(s.ends,a+r.pictures/qt.rate*1e3);(!r.guide||!e.length)&&e.push({film:r,starts:a,stops:o,show:qt.sessions[s.session].name}),t=o+40}return e}function zg(i,e,t){if(la())return!iu.complete||!iu.naturalWidth?!1:(i.imageSmoothingEnabled=!1,i.fillStyle="#000",i.fillRect(0,0,e,t),i.drawImage(iu,0,t*.045,e,t*.91),!0);let n=xr(),s=gg[Eg()];if(!n)return!1;if($f(n.film))return Pg()?(i.imageSmoothingEnabled=!0,i.drawImage(nu.video,0,0,e,t),tu="",!0):!1;let r=Xf(n.film,n.picture),a=n.picture+8*qt.rate;a<n.film.pictures?Xf(n.film,a):Xf(n.next,0);let o=aa+n.film.id+":"+n.picture;if(r&&o!==tu){tu=o,(!na||ro.width!==s.wide||ro.height!==s.lines)&&(ro.width=s.wide,ro.height=s.lines,na=Sg.createImageData(s.wide,s.lines));for(let c=0,l=0;c<s.lines;c++)for(let u=0;u<s.wide;u++,l+=4){let h=KE(xg(s,r,n.picture%Fg*s.size,u,c));na.data[l]=h[0],na.data[l+1]=h[1],na.data[l+2]=h[2],na.data[l+3]=255}Sg.putImageData(na,0,0)}return tu?(i.imageSmoothingEnabled=!1,i.drawImage(ro,0,0,e,t),!0):!1}function ra(){gr&&(gr.node.stop(),gr=null)}function QE(i,e,t){if(sa.has(e))return sa.get(e);let n=Math.floor((e.pictures/qt.rate-jf)*qf),s=qf/i.sampleRate,r=i.createBuffer(1,Math.floor(n/s),i.sampleRate),a=r.getChannelData(0);for(let o=0;o<a.length;o++){let c=Math.floor(o*s);a[o]=((t[c>>1]>>(c&1?0:4)&15)-7.5)/7.5}return sa.size>3&&sa.delete(sa.keys().next().value),sa.set(e,r),r}function Hg(i,e){if(!qt||i?.state!=="running")return ra();let t=eu(qt,Cl()),n=qt.films[t.film],s=qt.films[t.next];if($f(n))return ra();s.sound&&wg(s);let r=(t.picture+Cl()%864e5/1e3*qt.rate%1)/qt.rate-jf;gr&&(gr.film!==n||Math.abs(i.currentTime-gr.from-r)>.12)&&ra();let a=n.sound&&wg(n);if(gr||!a||r>n.pictures/qt.rate-jf-.1)return;let o=i.createBufferSource();o.buffer=QE(i,n,a),o.connect(e),o.start(i.currentTime+Math.max(0,-r),Math.max(0,r)),gr={film:n,from:i.currentTime-r,node:o}}var Rl=["Swirl","Silk","Julia","Mandala","Ribbons","Deep dive","Lava lamp"];var Vg=[0,.7,.8,.45,0,.8,.35],Pl=512,tT=`#version 300 es
in vec2 at; out vec2 uv; void main() { uv = at * .5 + .5; gl_Position = vec4(at, 0., 1.); }`,Gg=`#version 300 es
precision highp float; in vec2 uv; out vec4 ink; uniform sampler2D before, sound; uniform vec2 size; uniform float t, bass, mid, high, beat, soft, drift, melt, k, folds; uniform int a, b;
#define TAU 6.2831853
float wave(float x) { return texture(sound, vec2(x, .5)).r; }
float ends(float x) { return smoothstep(0., .12, x) * smoothstep(1., .88, x); }
mat2 turn(float x) { float c = cos(x), s = sin(x); return mat2(c, -s, s, c); }
vec3 pal(float x) { return mix(vec3(.5), vec3(.76, .72, .78), soft) + mix(.5, .24, soft) * cos(TAU * (x + vec3(0., .33, .67) + drift)); }`,iT=`${Gg}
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
void main() { vec2 p = (uv * 2. - 1.) * vec2(size.x / size.y, 1.); vec3 c = one(a, p); if (melt > 0.) c = mix(c, one(b, p), melt); ink = vec4(clamp(c, 0., 1.), 1.); }`,nT=`${Gg} uniform float scope;
void main() {
  vec3 c = texture(before, uv).rgb; float y = wave(uv.x) * .42 * ends(uv.x), rise = (wave(uv.x + .004) * ends(uv.x + .004) - wave(uv.x - .004) * ends(uv.x - .004)) * .42 / (.016 * size.x / size.y), d = abs(uv.y * 2. - 1. - y) / sqrt(1. + rise * rise);
  c = mix(c, vec3(1., .98, .94), clamp(smoothstep(.009, .003, d) * .95 + .008 / (d + .012) * .55, 0., 1.) * scope); c *= 1. - .3 * dot(uv - .5, uv - .5) * 2.;
  ink = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + fract(t)) * 43758.5453) - .5) / 160., 1.);
}`;function Wg(i,e){let t=i.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!t)return null;let n=matchMedia("(prefers-reduced-motion: reduce)"),s=!!t.getExtension("EXT_color_buffer_float")||!!t.getExtension("EXT_color_buffer_half_float"),r=We=>{let Ie=t.createProgram();for(let[le,Pe]of[[t.VERTEX_SHADER,tT],[t.FRAGMENT_SHADER,We]]){let Te=t.createShader(le);if(t.shaderSource(Te,Pe),t.compileShader(Te),!t.getShaderParameter(Te,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(Te));t.attachShader(Ie,Te)}t.bindAttribLocation(Ie,0,"at"),t.linkProgram(Ie);let G={};return{p:Ie,at:le=>G[le]??=t.getUniformLocation(Ie,le)}},a=r(iT),o=r(nT);t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let c=()=>{let We=t.createTexture();t.bindTexture(t.TEXTURE_2D,We);for(let[Ie,G]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,Ie,G);return We},l=new Float32Array(Pl),u=c(),h=[0,1].map(()=>({x:c(),f:t.createFramebuffer()})),d=new Uint8Array(1024),f=new Uint8Array(512),_=1,y=0,m=0,p=0,T=0,M=Math.random()*200,v=Math.random(),P=0,R=0,F=0,L=.3,w=0,S=1.5,I=0,z=0,W=0,Q=0,J=6,$=0,ue=()=>{};function ee(){let We=Math.min(devicePixelRatio||1,2),Ie=Math.round(innerWidth*We),G=Math.round(innerHeight*We);(i.width!==Ie||i.height!==G)&&(i.width=Ie,i.height=G);let le=Math.min(1,1500/Math.max(Ie,G))*_,Pe=Math.max(2,Math.round(Ie*le)),Te=Math.max(2,Math.round(G*le));if(!(Pe===y&&Te===m)){y=Pe,m=Te;for(let{x:Ve,f:_t}of h)t.bindTexture(t.TEXTURE_2D,Ve),s?t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,y,m,0,t.RGBA,t.HALF_FLOAT,null):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,y,m,0,t.RGBA,t.UNSIGNED_BYTE,null),t.bindFramebuffer(t.FRAMEBUFFER,_t),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ve,0),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT)}}function Se(We,Ie){let G=e(),le=(K,ie,te,se)=>K+(ie-K)*(1-Math.exp(-We*(ie>K?te:se))),Pe=.25+.15*Math.sin(Ie*.9),Te=.25+.1*Math.sin(Ie*.61),Ve=.15;if(G){G.getByteTimeDomainData(d),G.getByteFrequencyData(f);let K=(ie,te)=>{let se=0;for(let Ae=ie;Ae<te;Ae++)se+=f[Ae];return se/(te-ie)/255};Pe=K(1,6),Te=K(6,60),Ve=K(60,220)}let _t=0,gt=.02;if(G){for(let K=1;K<480;K++)if(d[K-1]<128&&d[K]>=128){_t=K;break}for(let K of d)gt=Math.max(gt,Math.abs(K-128)/128);S+=(Math.min(7,.8/gt)-S)*Math.min(1,We*3)}let A=Array.from({length:Pl},(K,ie)=>G?(d[_t+ie]-128)/128*S:.35*Math.sin(ie*.05+Ie*1.4)*Math.sin(ie*.011-Ie*.5));for(let K=0;K<Pl;K++){let ie=0,te=0;for(let se=Math.max(0,K-11);se<=Math.min(Pl-1,K+11);se++)ie+=A[se],te++;l[K]+=(ie/te-l[K])*(1-Math.exp(-We*16))}L=le(L,Pe,.8,.8),w=le(w,Math.max(0,Math.min(1,(Pe-L)*5)),9,2.5),P=le(P,Pe,8,3),R=le(R,Te,6,3),F=le(F,Ve,6,3)}function Fe(We,Ie,G){t.useProgram(We.p),t.bindFramebuffer(t.FRAMEBUFFER,Ie?.f??null);let[le,Pe]=Ie?[y,m]:[i.width,i.height];t.viewport(0,0,le,Pe),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,u),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,G.x),t.uniform1i(We.at("before"),0),t.uniform1i(We.at("sound"),1),t.uniform2f(We.at("size"),le,Pe);let Te=W*W*(3-2*W),Ve={t:M,bass:P,mid:R,high:F,beat:w,drift:v,folds:J,melt:Te,k:Math.min(3,ze*60),soft:.5+.5*Math.sin(M*.045),scope:Vg[I]*(1-Te)+Vg[z]*Te};for(let _t in Ve)t.uniform1f(We.at(_t),Ve[_t]);t.uniform1i(We.at("a"),I),t.uniform1i(We.at("b"),z),t.drawArrays(t.TRIANGLES,0,3)}let ze=1/60;function nt(We){p=requestAnimationFrame(nt);let Ie=(We-T)/1e3;T=We,ze=Math.min(.1,Math.max(.001,Ie)),ee(),Se(ze,We/1e3);let G=n.matches?.3:1;M+=ze*G*(.55+1.1*R+.5*w),v+=ze*G*(.008+.02*w),$=Ie>.024&&Ie<.5?$+1:Math.max(0,$-.5),$>40&&_>.35&&(_*=.75,$=0),Q+=ze,W>0||z!==I?(W=Math.min(1,W+ze/4),W>=1&&(I=z,W=0,Q=0)):Q>26&&yt(0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,u),t.texImage2D(t.TEXTURE_2D,0,t.R16F,Pl,1,0,t.RED,t.FLOAT,l),Fe(a,h[1],h[0]),h.reverse(),Fe(o,null,h[0])}function yt(We){W>.5&&(I=z);let Ie=Rl.length;if(z=We?(z+We+Ie)%Ie:(I+1+Math.floor(Math.random()*(Ie-1)))%Ie,z===I){W=0;return}W=.001,z===3&&(J=[5,6,8,10][Math.floor(Math.random()*4)]),ue(Rl[z])}return{next:yt,start(We){ue=We,!p&&(T=performance.now(),Q=0,$=0,p=requestAnimationFrame(nt),ue(Rl[z]))},stop(){cancelAnimationFrame(p),p=0},set(We){I=z=We,W=0,Q=0,ue(Rl[We])},state:()=>({name:Rl[z],running:!!p,fine:_,wide:y,bass:P,mid:R,beat:w,melt:W})}}var Xg="https://radio.retroverse.studio",Yg="https://switchbox-radio.retroverse.studio/",sT=[[2,"Test Pattern"],[6,"Breakfast"],[10,"Music"],[12,"Afternoon"],[18,"Cartridge Classics"],[21,"Late Night"]],Zf=36e5,bn=new Audio;bn.crossOrigin="anonymous";bn.preload="none";var cn=null,ca=null,oo=null,Dl=0,Ll=!1;async function jg(){try{let i=await fetch(Xg+"/np/now-playing.json",{cache:"no-store"});if(!i.ok)throw 0;let e=await i.json();cn=e.now&&Date.now()/1e3-e.now.started<1200?e:null}catch{cn=null}return cn}function ru(i,e){return ca||(ca=i.createAnalyser(),ca.fftSize=1024,oo=new Uint8Array(ca.fftSize),i.createMediaElementSource(bn).connect(ca).connect(e)),Ll=!0,bn.src=Xg+"/live",bn.play().catch(()=>{Ll=!1})}function au(){Ll=!1,bn.src&&(bn.pause(),bn.removeAttribute("src"),bn.load())}var Bs=()=>Ll&&!bn.paused&&bn.readyState>2,ou=()=>Ll&&!Bs(),$g=()=>Bs()?ca:null,Qf=()=>Dl;function Jg(){let i=Math.floor((Date.now()+8*Zf)/864e5)*864e5-8*Zf,e=[0,1].flatMap(n=>sT.map(([s,r])=>({name:r,starts:i+(n*24+s)*Zf}))),t=e.findIndex(n=>n.starts>Date.now());return e.slice(t,t+3)}var qg='"Avenir Next Condensed", "Arial Narrow", Arial, sans-serif',Il=0,Kf=1.5;function Zg(i,e,t,n,s){if(i.fillStyle=s?"#1b0d02":"#0b0602",i.fillRect(0,0,e,t),i.textBaseline="middle",i.fillStyle=s?"#ffb43c":"#5b3510",i.font=`700 25px ${qg}`,i.fillText("SWITCHBOX RADIO",18,26),i.textAlign="right",i.fillText(s?Bs()?(cn?.show??"ON AIR").toUpperCase():ou()?"TUNING IN":"READY":"OFF",e-18,26),i.textAlign="left",!s){Dl=0;return}let r=cn?.now,a=r?[r.title,r.game].filter(Boolean).join("   \xB7   "):"The station is not answering";i.font=`800 42px ${qg}`,i.fillStyle="#ffd891";let o=i.measureText(a).width,c=e-36;i.save(),i.beginPath(),i.rect(18,44,c,56),i.clip(),o<=c?(Il=0,i.fillText(a,18,73)):(Il=(Il+n*42)%(o+90),i.fillText(a,18-Il,73),i.fillText(a,18-Il+o+90,73)),i.restore(),i.strokeStyle="rgba(255,180,60,.16)",i.lineWidth=1,i.beginPath();for(let h=18;h<e;h+=43)i.moveTo(h,106),i.lineTo(h,t-10);for(let h of[106,142,t-14])i.moveTo(18,h),i.lineTo(e-18,h);i.stroke();let l=142,u=0;if(i.strokeStyle="#ffb43c",i.shadowColor="#ff8a1c",i.shadowBlur=9,i.lineWidth=3,i.beginPath(),Bs()){ca.getByteTimeDomainData(oo);let h=0;for(let _=1;_<400;_++)if(oo[_-1]<128&&oo[_]>=128){h=_;break}let d=560,f=.02;for(let _ of oo)f=Math.max(f,Math.abs(_-128)/128);Kf+=(Math.min(9,.85/f)-Kf)*.06;for(let _=0;_<d;_++){let y=(oo[h+_]-128)/128;u+=y*y;let m=18+_/(d-1)*c,p=l-Math.max(-1,Math.min(1,y*Kf))*33;_?i.lineTo(m,p):i.moveTo(m,p)}Dl=Math.max(Math.sqrt(u/d),Dl*.9)}else Dl=0,i.moveTo(18,l),i.lineTo(e-18,l);i.stroke(),i.shadowBlur=0}var jm={};xd(jm,{flip:()=>$l,isRunning:()=>Wm,pause:()=>Ro,press:()=>qm,resume:()=>jl,screen:()=>Gm,start:()=>Xm,stop:()=>Yl,volume:()=>Ym});var IP=_b(Hv(),1),DP=i=>{let e=i;for(;e&&typeof e!="function";)e=e.Stellerator??e.default;return e},LP=DP(IP),ql=document.getElementById("tube"),FP=ql.getContext.bind(ql);ql.getContext=(i,e)=>FP(i,{...e,preserveDrawingBuffer:!0});var Gv=new EventTarget,UP={left:37,right:39,up:38,down:40,fire:32,left2:74,right2:76,up2:73,down2:75,fire2:66},ys=null,Xl=!1,Vv=Promise.resolve(),fd=i=>Vv=Vv.catch(()=>{}).then(i),Gm=ql,Wm=()=>Xl,qm=(i,e)=>{let t=new Event(e?"keydown":"keyup");Object.assign(t,{keyCode:UP[i],shiftKey:!1,ctrlKey:!1,altKey:!1}),Gv.dispatchEvent(t)},Xm=(i,e,t,n,s="ntsc",r=!1)=>fd(async()=>{if(ys??=new LP(ql,"emulator-worker.js",{keyboardTarget:Gv,fullscreenViaKeyboard:!1,pauseViaKeyboard:!1,resetViaKeyboard:!1,enableGamepad:!0,enableTouch:!1,tvEmulation:"composite",scalingMode:"qis",phosphorLevel:.5,scanlineLevel:0}),ys.setVolume(t),await ys.run(i,s,{...e&&{cartridgeType:e},...r&&s!=="ntsc"&&{frameStart:20}})==="error")throw ys.lastError()??new Error("The cartridge would not start.");Xl=!0,ys.resize();for(let o of["color","left","right"])$l(o,n[o])}),Yl=()=>fd(async()=>{Xl=!1,await ys?.stop()}),Ro=()=>fd(()=>Xl&&ys.pause()),jl=()=>fd(()=>Xl&&ys.resume()),Ym=i=>ys?.setVolume(i);function $l(i,e){let t=ys?.getControlPanel();t&&{color:()=>t.color().toggle(!e),left:()=>t.difficultyPlayer1().toggle(!e),right:()=>t.difficultyPlayer2().toggle(!e),select:()=>t.select().toggle(e),reset:()=>t.reset().toggle(e)}[i]?.()}var Fr="retroverse",$m="yours";var NP={"two-voices":"Two Voices","deep-six":"The Deep Six",labs:"Hands-on Labs",keepers:"Keepers"},OP=i=>"drawer-"+i,Pi=i=>i.startsWith("drawer-"),Jl=i=>i.startsWith("own-"),Po=(i,e)=>typeof i=="string"&&i.trim()?i.trim().slice(0,40):e,Wv=(i,e)=>{let t=1;for(;e(i+t);)t++;return i+t},ji=(i,e)=>i.shelves.find(t=>t.id===e);function Hn(i,e){let t=r=>i.shelves.find(a=>a.items.includes(r)),n=t(e);if(n)return{shelf:n.id,drawer:null};let s=Object.keys(i.drawers).find(r=>i.drawers[r].items.includes(e));return s?{shelf:t(s)?.id,drawer:s}:null}var Zl=(i,e)=>e.drawer?i.drawers[e.drawer]:ji(i,e.shelf),qv=i=>i.shelves.flatMap(e=>e.items.flatMap(t=>Pi(t)?i.drawers[t].items:[t]));function Lr(i,e){for(let t of[...i.shelves,...Object.values(i.drawers)])t.items=t.items.filter(n=>n!==e);i.hidden=i.hidden.filter(t=>t!==e)}function Io(i,e){let t={id:Wv("shelf-",n=>ji(i,n)),name:Po(e,"Shelf "+(i.shelves.length+1)),items:[]};return i.shelves.push(t),t}function Ur(i,e,t){let n=e.name.replace(/ \d+$/,""),s=+(e.name.match(/ (\d+)$/)?.[1]??1),r=e,a=s;for(;r.items.length>=47;){let o=`${n} ${++a}`;r=i.shelves.find(c=>c.name===o)??Io(i,o)}return r.items.push(t),r}function pd(i,e,t){Lr(i,e);let n=Jl(e)?$m:Fr,s=Jl(e)?"Your cartridges":"RetroVerse",r=t[e],a=r&&OP(r),o=()=>ji(i,n)??i.shelves.find(c=>c.items.length<47)??Io(i,s);if(a&&(i.drawers[a]||(i.drawers[a]={name:NP[r]??r,items:[]},Ur(i,o(),a)),i.drawers[a].items.length<48)){i.drawers[a].items.push(e);return}Ur(i,o(),e)}var Jm=i=>Object.fromEntries(i.filter(e=>e.set).map(e=>[e.id,e.set])),Zm=(i,e=[])=>md({shelves:[{id:Fr,name:"RetroVerse",items:[]},{id:$m,name:"Your cartridges",items:[]}],drawers:{},hidden:[]},i,e);function md(i,e,t=[]){let n=new Set([...e.map(h=>h.id),...t]),s=new Set,r=Jm(e),a=h=>Array.isArray(h)?h:[],o=h=>a(h).filter(d=>n.has(d)&&!s.has(d)&&s.add(d)),c={shelves:[],drawers:{},hidden:o(i?.hidden)},l=i?.drawers&&typeof i.drawers=="object"?i.drawers:{},u=[];for(let h of a(i?.shelves)){if(!h||typeof h.id!="string"||ji(c,h.id))continue;let d=[];for(let y of a(h.items))typeof y=="string"&&(Pi(y)?Object.hasOwn(l,y)&&l[y]&&!c.drawers[y]&&(c.drawers[y]={name:Po(l[y].name,"Drawer"),items:o(l[y].items)},u.push(...c.drawers[y].items.splice(48)),d.push(y)):d.push(...o([y])));let f=d.splice(47),_={id:h.id,name:Po(h.name,"Shelf"),items:d};c.shelves.push(_),f.length&&u.push(...f.map(y=>[y,_]))}c.shelves.length||c.shelves.push({id:Fr,name:"RetroVerse",items:[]});for(let h of u)Array.isArray(h)?Ur(c,h[1],h[0]):pd(c,h,r);for(let h of n)s.has(h)||pd(c,h,r);return c}var Xv=(i,e)=>e.shelf!==Fr&&ji(i,e.shelf)||ji(i,$m)||i.shelves.find(t=>t.id!==Fr)||Io(i,"Your cartridges");function Yv(i,e,t){return Lr(i,e),Ur(i,t,e)}function Km(i,e,t){let n=Wv("drawer-own-",s=>i.drawers[s]);return i.drawers[n]={name:Po(t,"Drawer"),items:[]},Ur(i,e,n),n}function jv(i,e,t){let n=0;if(!Pi(t)){let r=ji(i,t);if(!r)return e.length;for(let a of e)r.items.includes(a)||(Lr(i,a),Ur(i,r,a));return 0}let s=i.drawers[t];if(!s)return e.length;for(let r of e.filter(a=>a!==t)){let a=Pi(r)?[...i.drawers[r].items]:[r];for(let o of a)s.items.includes(o)||(s.items.length>=48?n++:(Lr(i,o),s.items.push(o)));Pi(r)&&!i.drawers[r].items.length&&(Lr(i,r),delete i.drawers[r])}return n}function $v(i,e,t){let n=Zl(i,t);n.items=[...n.items.filter(s=>e.includes(s)),...n.items.filter(s=>!e.includes(s))]}function Jv(i,e,t){let n=Zl(i,e);n.items=[...n.items].sort((s,r)=>t(s).localeCompare(t(r),void 0,{numeric:!0,sensitivity:"base"}))}function Zv(i,e){for(let t of e){let n=Pi(t)?[...i.drawers[t].items]:[t];Lr(i,t),Pi(t)&&delete i.drawers[t];for(let s of n)Lr(i,s),i.hidden.push(s)}}var Qm=(i,e,t)=>{for(let n of e)pd(i,n,Jm(t))},Kv=(i,e)=>Lr(i,e);function Qv(i,e,t){let n=Pi(e)?i.drawers[e]:ji(i,e);n&&(n.name=Po(t,n.name))}function eb(i,e,t){if(Pi(e)){let r=ji(i,Hn(i,e).shelf),a=r.items.indexOf(e),o=i.drawers[e].items;r.items.splice(a,1,...o),delete i.drawers[e];for(let c of r.items.splice(47))Ur(i,r,c);return!0}if(i.shelves.length<2)return!1;let n=ji(i,e);i.shelves=i.shelves.filter(r=>r!==n);let s=Jm(t);for(let r of n.items)Pi(r)?Ur(i,i.shelves[0],r):pd(i,r,s);return!0}var BP=i=>{let e="";for(let t=0;t<i.length;t+=32768)e+=String.fromCharCode(...i.subarray(t,t+32768));return btoa(e)},kP=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),e_=i=>i>=1024&&i<=1<<20;async function t_(i){return"own-"+[...new Uint8Array(await crypto.subtle.digest("SHA-256",i)).subarray(0,8)].map(t=>t.toString(16).padStart(2,"0")).join("")}var tb=(i,e)=>JSON.stringify({switchbox:1,saved:new Date().toISOString(),layout:i,roms:e.map(({id:t,name:n,bytes:s})=>({id:t,name:n,data:BP(s)}))});async function ib(i){let e;try{e=JSON.parse(i)}catch{throw new Error("not a shelf")}if(e?.switchbox!==1||!Array.isArray(e.layout?.shelves))throw new Error("not a shelf");let t=[],n=new Map;for(let a of Array.isArray(e.roms)?e.roms:[])try{let o=kP(a.data);if(!e_(o.length))continue;let c=await t_(o);typeof a.id=="string"&&n.set(a.id,c),t.push({id:c,name:Po(a.name,"My cartridge"),bytes:o})}catch{}let s=a=>Array.isArray(a)?a.map(o=>n.get(o)??o):[];return{layout:{shelves:e.layout.shelves.map(a=>({...a,items:s(a?.items)})),drawers:Object.fromEntries(Object.entries(e.layout.drawers??{}).map(([a,o])=>[a,{...o,items:s(o?.items)}])),hidden:s(e.layout.hidden)},roms:t}}function nb(i){let e=i.replace(/\.[^.]*$/,"").replace(/_+/g," ").replace(/\s*[([].*$/,"");return/\s/.test(e.trim())||(e=e.replace(/-+/g," ")),e=e.replace(/^(.*), (The|A|An)$/i,"$2 $1").replace(/\s+/g," ").trim(),e.slice(0,40).trim()||"My cartridge"}var rb=null,ab=!1,sb=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)}),HP=()=>new Promise((i,e)=>{let t=indexedDB.open("switchbox",1);t.onupgradeneeded=()=>{t.result.createObjectStore("roms",{keyPath:"id"}),t.result.createObjectStore("things")},t.onsuccess=()=>i(t.result),t.onerror=t.onblocked=()=>e(t.error)}),i_=(i,e)=>new Promise((t,n)=>{if(!ab)return n(new Error("nothing is kept"));let s=rb.transaction(i,"readwrite");e(s.objectStore(i)),s.oncomplete=()=>t(),s.onerror=s.onabort=()=>n(s.error)});async function ob(){let i=new Promise((e,t)=>setTimeout(()=>t(new Error("too slow")),4e3));try{return await Promise.race([i,(async()=>{let e=await HP(),t=e.transaction(["roms","things"]),[n,s]=await Promise.all([sb(t.objectStore("roms").getAll()),sb(t.objectStore("things").get("layout"))]);return rb=e,{roms:n,layout:s}})()]).then(e=>(ab=!0,e))}catch(e){return console.warn("keep",e),{roms:[],layout:null}}}var lb=i=>i_("things",e=>e.put(i,"layout")),_d=({id:i,name:e,bytes:t})=>i_("roms",n=>n.put({id:i,name:e,bytes:t})),cb=i=>i_("roms",e=>e.delete(i)),n_=()=>navigator.storage?.persist?.().catch(()=>{});var Xe=i=>document.getElementById(i),oe=(i,e="",t={},...n)=>{let s=Object.assign(document.createElement(i),{textContent:e},t);return n.length&&s.append(...n),s},vs=i=>/^https:\/\//.test(i??"")?i:null,$i=(i,e)=>oe("a",i,{href:e,target:"_blank",rel:"noopener"}),At=(i,e,t)=>oe("button",i,{type:"button",onclick:e,className:t?"main":""}),s_=i=>new Date(i).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),[GP,yi]=li(640,480),[WP,qP]=li(512,192),bs=Xe("stage"),Ee;try{Ee=_g(bs,GP,WP,cs)}catch(i){console.warn(i),document.body.classList.add("plain"),Xe("flat").hidden=!1}Ee&&XP();function XP(){let i="tv",e=!1,t=.7,n=null,s=null,r=[],a=null,o=null,c=!1,l="",u=0,h=!1,d=!0,f=null,_="couch",y={color:!0,left:!1,right:!1};function m(){if(!n){n=new AudioContext,s={tv:n.createGain(),radio:n.createGain()};let g=n.createBiquadFilter();g.frequency.value=5e3,s.tv.connect(g).connect(n.destination),s.radio.connect(n.destination),T()}n.resume()}let p=()=>f==="trailer"?0:t;function T(){Ee.state.volume=t,s&&(s.tv.gain.value=e?p()*.6:0,s.radio.gain.value=p()),Ym(p()*.7)}let M=null;function v(g){if(g&&!M){m();let D=n.createOscillator(),k=n.createGain();D.type="square",D.frequency.value=3579545/114/32,k.gain.value=.08,D.connect(k).connect(s.radio),D.start(),M=D}else!g&&M&&(M.stop(),M=null)}setInterval(()=>{M&&!(i==="tv"&&la()&&d)&&(v(!1),L()),i==="tv"&&e&&d&&!la()?Hg(n,s?.tv):ra(),Ig(i==="tv"&&d,e?p()*.6:0)},200);function P(g,D,k){Xe("title").textContent!==g&&(Xe("title").textContent=g),Xe("about").textContent!==D&&(Xe("about").textContent=D);let de=k.map(He=>He.textContent+(He.href??"")).join("|");if(Xe("do").dataset.key===de)return;let me=[...Xe("do").children].indexOf(document.activeElement);Xe("do").dataset.key=de,Xe("do").replaceChildren(...k),me>=0&&Xe("do").children[Math.min(me,k.length-1)]?.focus()}let R=()=>["tv","radio","console"].includes(Ee.view)?At("Sit back",()=>Ie("couch")):At("Move closer",()=>Ie(i==="radio"?"radio":"tv")),F=g=>{let D=k=>(k??"").replace(/[?#].*$/,"").replace(/\/$/,"");return/^https:\/\/two-voices\./.test(g?.link??"")?r.find(k=>k.set==="two-voices"&&k.tags.includes(g.title))??r.find(k=>k.set==="two-voices"):r.find(k=>k.name===g?.game)??r.find(k=>k.page&&D(k.page)===D(g?.link))};function L(){f==="info"&&Zi()!==tt&&Wt(),document.body.dataset.on=i,document.body.dataset.view=Ee.view,Xe("finder").hidden=!h||!!a,Xe("now").hidden=Xe("do").hidden=h&&!a,Xe("switches").hidden=!(i==="games"&&o&&!h),Xe("volume").hidden=h,Xe("channels").hidden=i!=="tv"||h||!!a;for(let g of Xe("channels").children)g.setAttribute("aria-pressed",+g.dataset.n===Ee.state.channel);if(Xe("pad").hidden=!(i==="games"&&o&&!h&&d&&!f&&matchMedia("(pointer: coarse)").matches),a)return P(a.name,a.line,[At("Plug it in",()=>_e(a),!0),At(a.manual?"Read the manual":"Controls",()=>mt(a.manual?"manual":"controls")),...a.page?[$i("The game\u2019s page",a.page)]:[],At(a.own?"Rename or move":"Move or hide",()=>{let g=a.id;se(),pt(g)}),At("Put it back",se)]);if(!h){if(i==="radio"){let g=cn?.now,D=F(g),k=Bs()||ou();return P(g?.title??"Switchbox Radio",g?[`${cn.show}.`,g.about].filter(Boolean).join(" "):"The station is not answering just now.",[At(k?"Radio off":"Radio on",()=>{k?au():(m(),ru(n,s.radio)),L()},!k),...g?[At("About this song",()=>mt("info"))]:[],At("What\u2019s on",()=>mt("radio")),At("Full screen",Se),...D?[At(`Play ${D.name}`,()=>te(D.id))]:[],R()])}if(i==="tv"&&d&&la())return P("Test card",`Channel ${Te().n}. Colour bars, greys and a circle, drawn by an Atari 2600.`,[At(M?"Tone off":"Tone on",()=>{v(!M),L()}),At("About this card",()=>mt("info")),At("TV guide",()=>mt("tv")),At("Picture",()=>mt("picture")),At("Full screen",Se),R()]);if(i==="tv"){let g=d&&xr();if(!g)return P(d?"Switchbox TV":"The television is off",l||(d?"Warming up\u2026":""),d?[]:[At("Turn it on",()=>K(!0),!0)]);let D=Math.ceil(g.left);return P(su(g.film),`Channel ${Te().n}, ${Te().name}. ${g.show}. Next: ${g.next.title}, in ${Math.floor(D/60)}:${String(D%60).padStart(2,"0")}`,[At(e?"Sound off":"Sound on",()=>{m(),e=!e,T(),L()},!e),...g.film.guide?[]:[At("About this film",()=>mt("info"))],At("TV guide",()=>mt("tv")),At("Picture",()=>mt("picture")),At("Full screen",Se),...vs(g.film.page)?[$i("Watch the original",g.film.page)]:[],R()])}if(!o)return P("No cartridge",l||"Take one off the shelf.",[At("Find a cartridge",()=>G(),!0)]);P(o.name,l||(d?c?"Loading\u2026":matchMedia("(pointer: coarse)").matches?o.line:"Arrow keys move, Space fires. "+o.line:"The console is off."),[At("Another cartridge",()=>G(),!!l),...o.manual?[At("Manual",()=>mt("manual"))]:[],At("Controls",()=>mt("controls")),At("Picture",()=>mt("picture")),At("Full screen",Se),...Ee.view==="console"?[]:[At("See the console",()=>Ie("console"))],R(),At("Take it out",Ae),...o.page?[$i("The game\u2019s page",o.page)]:[]])}}let w=!1,S=!1,I=0;function z(g){g!=="shelf"&&Be(),w&&g!=="full"&&(w=!1,document.body.classList.remove("full","lit"),Ee.state.rest&&(Ee.state.rest=!1,W?.stop()),document.fullscreenElement&&document.exitFullscreen(),S=!1),Ee.look(g)}let W=null,Q=0,J="",$=()=>Ie(i==="radio"?"radio":"tv");function ue(){if(!w||i!=="radio")return;let g=cn?.now;Xe("song").textContent=g?.title??"Switchbox Radio",Xe("song-from").textContent=[g?.game,J].filter(Boolean).join("  \xB7  "),Xe("sleeve").classList.add("up"),clearTimeout(Q),Q=setTimeout(()=>Xe("sleeve").classList.remove("up"),6e3)}function ee(){!Bs()&&!ou()&&(m(),ru(n,s.radio));try{W??=Wg(Xe("lights"),$g)}catch(g){console.warn("patterns",g)}return W?(Ee.state.rest=!0,document.body.classList.add("lit"),W.start(g=>{J=g,ue()}),!0):!1}Xe("lights").addEventListener("click",()=>W?.next(1)),Xe("next").onclick=()=>W?.next(1);async function Se(){if(vt(),w=!0,i!=="radio")z("full");else if(!ee()){w=!1;return}document.body.classList.add("full"),Fe(),L(),bs.focus({preventScroll:!0});try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),S=!0,w||document.exitFullscreen()}catch{S=!1}}document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&S&&w&&$()});function Fe(){document.body.classList.remove("idle"),clearTimeout(I),w&&(I=setTimeout(()=>w&&document.body.classList.add("idle"),2500))}addEventListener("pointermove",Fe),addEventListener("pointerdown",Fe),Xe("leave").onclick=$;let ze={ntsc:["NTSC","America and Japan. Our games are made for it."],pal:["PAL","Australia and most of Europe. The same game in other colours."],secam:["SECAM","France. The console could show only eight colours."]},nt="ntsc";try{let g=JSON.parse(localStorage.getItem("picture")??"{}");Ee.state.bar=!!g.bar,Ee.state.noise=!!g.noise,Ee.state.grey=!!g.grey,ze[g.standard]&&(nt=g.standard)}catch{}function yt(){try{localStorage.setItem("picture",JSON.stringify({bar:Ee.state.bar,noise:Ee.state.noise,grey:Ee.state.grey,standard:nt}))}catch{}}function We(){let g=(k,de,me)=>{let He=oe("input","",{type:"checkbox",checked:!!Ee.state[k],onchange:()=>{Ee.state[k]=He.checked,yt()}});return oe("label","",{className:"pick"},He,oe("span","",{},oe("b",de),oe("small",me)))},D=([k,[de,me]])=>{let He=oe("input","",{type:"radio",name:"standard",checked:nt===k,onchange:()=>{nt=k,yt(),i==="games"&&o&&d&&(Ee.state.snow=1.2,ft(o))}});return oe("label","",{className:"pick"},He,oe("span","",{},oe("b",de),oe("small",me)))};return[g("grey","Black and white","As on a set from before colour, for the films and the games."),g("bar","Rolling bar","The dark band you see when a camera films an old television."),g("noise","Noisy picture","Snow, ghosts and wobble, as from a poor aerial."),oe("h3","The kind of television, for games"),...Object.entries(ze).map(D),oe("p","Changing this starts the game again. If a ROM of your own has odd colours, try PAL.",{className:"note"}),oe("p","",{className:"links"},At("Full screen",Se))]}function Ie(g){z(g),g!=="shelf"&&(_=g),L()}function G(g=!0){h=!0,Xe("note").textContent="",vt(),z("shelf"),L(),En(),g&&matchMedia("(pointer: fine)").matches&&Xe("find").focus({preventScroll:!0})}function le(){h=!1,a&&(Ee.send(a.id,"shelf"),a=null),Ee.point(null),Ie(i==="radio"?"couch":_)}function Pe(g){if(g===3){i!=="games"&&gt("games",!0);return}let D=cs.find(k=>k.n===g);if(Jf(D.look),Ee.state.channel=g,i!=="tv")return gt("tv",!0);m(),d||K(!0),Ee.state.snow=1.2,u=performance.now(),Ve(),f==="tv"&&Wt(),L()}let Te=()=>cs.find(g=>g.look===Dg()),Ve=()=>history.replaceState(null,"",i==="tv"&&Te().n!==4?"#tv/"+Te().look:"#"+i),_t=g=>{let D=cs.findIndex(de=>de.n===(i==="games"?3:Te().n)),k=cs.length;Pe(i==="radio"?Te().n:cs[(D+g+k)%k].n)};Xe("channels").append(...cs.map(g=>{let D=At("",()=>Pe(g.n));return D.dataset.n=g.n,D.append(oe("b",g.label??String(g.n))," "+g.name),D}));function gt(g,D){D&&(m(),g==="tv"&&(e=!0)),(a||h)&&(a&&Ee.send(a.id,"shelf"),a=null,h=!1,Ee.point(null)),i=g,d=!0,l="",Ee.state.on=g,document.querySelector(`input[value=${g}]`).checked=!0,Ee.state.wanted=g==="radio"?0:1,Ee.state.snow=1.5,u=performance.now(),f!=="help"&&vt(),g==="radio"?(A("radio"),D&&ru(n,s.radio)):au(),g==="games"?(Ee.power(!!o),o&&jl()):(Ro(),Ee.power(!1)),g==="tv"&&A("tv"),T(),g==="games"&&!o?G(!1):Ie(g==="radio"?D?"radio":"couch":g==="games"||Ee.view==="tv"?"tv":"couch"),g!=="radio"&&(Ee.state.channel=g==="games"?3:Te().n),Ve(),L()}async function A(g){if(g==="radio"){let D=cn?.now?.title;await jg(),cn?.now?.title!==D&&ue()}else try{await Ng(),l=""}catch{!xr()&&i==="tv"&&(l="No signal. The picture house is not answering just now.")}L()}function K(g){d=g,Ee.state.wanted=g?1:0,i==="games"&&(Ee.power(g&&!!o),g&&o?ft(o):Yl()),L()}let ie={id:"blank",name:"Load your own ROM",own:!0,blank:!0};function te(g){if(g===ie.id){if(!h)return G();Xe("own").querySelector("input").click();return}if(Pi(g))return pe(g);let D=r.find(k=>k.id===g);if(D){if(D===o){h=!1,i!=="games"?gt("games",!0):Ie("tv");return}a&&a!==D&&Ee.send(a.id,"shelf"),a=D,h=!0,vt(),Ee.point(null),Ee.made(D),z("shelf"),je(g),Ee.send(g,"held"),L(),Xe("do").querySelector("button")?.focus({preventScroll:!0})}}function se(){Ee.send(a.id,"shelf"),a=null,L(),En()}function Ae(){let{id:g}=o;Yl(),Ee.power(!1),Ee.send(g,"shelf"),Ee.booklet(null),o=null,l="",G(!1),je(g)}async function _e(g){m(),a&&a!==g&&Ee.send(a.id,"shelf"),a=null,h=!1,o&&o!==g&&Ee.send(o.id,"shelf"),i==="tv"&&ra(),au(),Yl(),vt(),Ee.booklet(null),i="games",Ee.state.on="games",Ee.state.channel=3,document.querySelector("input[value=games]").checked=!0,Ee.state.wanted=0,Ee.power(!1),o=g,d=!0,c=!0,l="",Ee.send(g.id,"slot"),Ie("console"),g.own||history.replaceState(null,"","#play/"+g.id),bs.focus({preventScroll:!0}),await Promise.all([Ce(g).catch(()=>{}),new Promise(D=>setTimeout(D,1650))]),!(o!==g||i!=="games")&&(Ee.power(!0),Ee.booklet(g),Ee.state.wanted=1,Ee.state.snow=1.3,await ft(g),o===g&&i==="games"&&!h&&(await new Promise(D=>setTimeout(D,500)),o===g&&i==="games"&&!h&&Ie("tv")))}async function Ce(g){if(g.bytes)return g.bytes;let D=await fetch(g.rom);if(!D.ok)throw new Error(`${g.rom} ${D.status}`);return g.bytes=new Uint8Array(await D.arrayBuffer())}async function ft(g){c=!0,l="",L();try{let D=await Ce(g);if(o!==g)return;await Xm(D,g.type,t*.7,y,nt,!g.own),i!=="games"&&Ro()}catch(D){console.warn(g.id,D),o===g&&(l=g.own?"The console could not run this file. Is it an Atari 2600 ROM?":"This cartridge would not start here. Try the game\u2019s page.")}o===g&&(c=!1),L()}let ve=null,E=[],x={shelf:Fr,drawer:null},V=!1,Y=()=>{},ce=new Promise(g=>Y=g),ne="They are kept in this browser, on this device, and go if you clear its data. To be safe, save your shelves to a file: Tidy, then Save shelves.",Ue=g=>g===ie.id?ie:Pi(g)?{id:g,drawer:!0,name:ve.drawers[g].name,count:ve.drawers[g].items.length}:r.find(D=>D.id===g);function be(){if(!ve)return;ji(ve,x.shelf)||(x={shelf:ve.shelves[0].id,drawer:null}),x.drawer&&Hn(ve,x.drawer)?.shelf!==x.shelf&&(x={...x,drawer:null});let g=ji(ve,x.shelf);Ee.arrange({name:g.name,items:[ie,...g.items.map(Ue)],drawer:x.drawer?{...Ue(x.drawer),items:ve.drawers[x.drawer].items.map(Ue)}:null,many:ve.shelves.length}),En(),f==="tidy"&&Wt()}function qe(g){x=g,Ee.point(null),Xe("note").textContent="",be(),Xe("names").scrollLeft=0}function je(g){let D=ve&&Hn(ve,g);D&&(D.shelf!==x.shelf||D.drawer!==x.drawer)&&qe(D)}function pe(g){let D=ve&&Hn(ve,g);D&&(a&&(Ee.send(a.id,"shelf"),a=null),h||G(!1),qe(x.drawer===g?D:{shelf:D.shelf,drawer:g}),L())}function Be(){x.drawer&&qe({shelf:x.shelf,drawer:null})}function et(g){if(!ve)return;a&&se();let D=ve.shelves.findIndex(de=>de.id===x.shelf),k=ve.shelves.length;h||G(!1),qe({shelf:ve.shelves[(D+g+k)%k].id,drawer:null})}let Ke="This browser would not keep that, so it will be gone when you close the page. Save your shelves to a file: Tidy, then Save shelves.",Re=g=>Xe("note").textContent=g;async function xt(){if(!V)try{await lb(ve)}catch(g){console.warn("keep",g),Re(Ke)}}let U=({id:g,name:D,bytes:k})=>({id:g,name:D,bytes:k,line:"Your own cartridge. It is kept in this browser, and sent nowhere.",own:!0,genre:[],players:"12",tags:""}),ge=()=>r.filter(g=>g.own),we=g=>g.then(()=>!0,()=>!1);async function Ye(g){if(g=[...g],!g.length)return;await ce;let D=g.find(ae=>/\.json$/i.test(ae.name));if(D)return xe(D);let k=Xv(ve,x),de=[],me=[],He=0,C=0;for(let ae of g){if(!e_(ae.size)){He++;continue}let ye=new Uint8Array(await ae.arrayBuffer()),Z=await t_(ye),Oe=r.find(bt=>bt.id===Z);Oe||(Oe=U({id:Z,name:nb(ae.name),bytes:ye}),r.push(Oe),me.push(we(_d(Oe))),C++),Hn(ve,Z)||Yv(ve,Z,k),de.includes(Oe)||de.push(Oe)}let O="An Atari 2600 ROM is 1K to 1024K.";if(!de.length)return G(!1),Re(`${He===1?"That is not a cartridge.":"Those are not cartridges."} ${O}`);C&&n_();let j=(await Promise.all(me)).every(Boolean);if(be(),xt(),de.length===1&&!He)return je(de[0].id),vt(),_e(de[0]);a&&se(),G(!1),je(de[0].id),Re(`${de.length===1?"1 cartridge is":de.length+" cartridges are"} on ${ji(ve,Hn(ve,de[0].id).shelf).name}${new Set(de.map(ae=>Hn(ve,ae.id).shelf)).size>1?" and the shelves after it":""}${He?`, and ${He} could not be used. ${O}`:"."} ${j?ne:Ke}`)}async function xe(g){let D;try{D=await ib(await g.text())}catch{return G(!1),Re("That file does not hold saved shelves.")}let k=[];for(let me of D.roms){let He=r.find(C=>C.id===me.id);He?He.name=me.name:r.push(U(me)),k.push(we(_d(me)))}k.length&&n_(),ve=md(D.layout,E,ge().map(me=>me.id));let de=(await Promise.all(k)).every(Boolean);a&&se(),G(!1),qe({shelf:ve.shelves[0].id,drawer:null}),xt(),Re(de?`Your shelves are back: ${ve.shelves.length} of them${D.roms.length?`, with ${D.roms.length} of your own ROMs`:""}.`:Ke)}function he(){let g=oe("a","",{href:URL.createObjectURL(new Blob([tb(ve,ge())],{type:"application/json"})),download:`switchbox-shelves-${new Date().toLocaleDateString("sv")}.json`});g.click(),setTimeout(()=>URL.revokeObjectURL(g.href),6e4)}let ke=new Set,Qe="",It="";function pt(g){h||G(!1),a&&se(),ke.clear(),It="",g&&(je(g),ke.add(g),Jl(g)&&(It=g)),f!=="tidy"?mt("tidy"):Wt()}let $t=g=>{g(),Qe="",be(),xt()},mi=(g,D)=>(g.dataset.f=D,g),Ui=(g,D,k)=>mi(At(D,k),g),Ni=(g,D,k,de)=>Ui(g,Qe===g?k:D,()=>{Qe===g?de():(Qe=g,Wt())}),is=(g,D,k,de)=>{let me=mi(oe("input","",{type:"text",value:k,maxLength:40}),g);return me.onchange=()=>de(me.value),me.onkeydown=He=>{He.key==="Enter"&&me.blur()},oe("label","",{className:"field"},oe("span",D),me)},Ss=(g,D,k,de)=>{let me=mi(oe("select","",{},...k.map(([He,C])=>oe("option",C,{value:He,selected:He===de}))),g);return[oe("label","",{className:"field"},oe("span",D),me),me]};function ws(){let g=ve,D=Zl(g,x),k=!!x.drawer,de=x.drawer??x.shelf,me=k?"drawer":"shelf",He=g.shelves.flatMap(dt=>[[dt.id,dt.name],...dt.items.filter(Pi).map(oi=>[oi,`${dt.name}: ${g.drawers[oi].name} drawer`])]);for(let dt of ke)D.items.includes(dt)||ke.delete(dt);let[C,O]=Ss("look","Looking at",He,de);O.onchange=()=>qe(Pi(O.value)?{shelf:Hn(g,O.value).shelf,drawer:O.value}:{shelf:O.value,drawer:null});let j=dt=>{let oi=Ue(dt),r_=mi(oe("input","",{type:"checkbox",checked:ke.has(dt),onchange:()=>{r_.checked?ke.add(dt):ke.delete(dt),Qe="",Wt()}}),"tick "+dt);return It===dt?oe("li","",{},is("name "+dt,"New name",oi.name,hb=>{It="";let gd=hb.trim().slice(0,40);gd&&gd!==oi.name&&(oi.name=gd,_d(oi).catch(()=>Re(Ke))),be(),Wt()})):oe("li","",{},oe("label","",{},r_,oe("span",oi.name+(oi.drawer?` (drawer, ${oi.count})`:""))),...oi.own?[Ui("rename "+dt,"Rename",()=>{It=dt,Wt(),Xe("panel").querySelector(`[data-f="name ${dt}"]`)?.select()})]:[])},ae=[...ke],ye=ae.filter(Jl),Z=ae.length>0,Oe=mi(oe("input","",{type:"checkbox",checked:Z&&ae.length===D.items.length,onchange:()=>{Oe.checked?D.items.forEach(dt=>ke.add(dt)):ke.clear(),Wt()}}),"all"),[bt,ct]=Ss("dest",`Move ${Z?ae.length:"the ticked ones"} to`,[...He.filter(([dt])=>dt!==de&&!ke.has(dt)).sort(([dt],[oi])=>Pi(dt)-Pi(oi)),["+shelf","A new shelf"],["+drawer","A new drawer on this shelf"]]),Ze=Ui("move","Move",()=>{let dt=0;$t(()=>{let oi=ct.value==="+shelf"?Io(g).id:ct.value==="+drawer"?Km(g,ji(g,x.shelf)):ct.value;dt=jv(g,ae,oi),ke.clear(),ct.value[0]==="+"&&(x=Pi(oi)?{shelf:Hn(g,oi).shelf,drawer:oi}:{shelf:oi,drawer:null})}),dt&&Re(`The drawer is full, so ${dt} stayed where they were.`)}),zt=o&&ye.includes(o.id),ei=ye.filter(dt=>dt!==o?.id),Es=Ni("delete",`Delete ${ye.length===1?"your ROM":ye.length+" of your ROMs"}`,"Delete for good? Press again",()=>{$t(()=>{for(let dt of ei)Kv(g,dt),r=r.filter(oi=>oi.id!==dt),ke.delete(dt),cb(dt).catch(()=>{})});for(let dt of ei)Ee.forget(dt);zt&&Re(`${o.name} is in the console. Take it out first.`)}),Br=Ui("hide","Hide",()=>$t(()=>{Zv(g,ae),ke.clear()})),Ql=Ui("front","Put first",()=>$t(()=>$v(g,ae,x)));for(let dt of[Ze,Br,Ql,ct])dt.disabled=!Z;let Fo=mi(oe("input","",{type:"file",accept:".json,application/json",onchange:()=>Ye(Fo.files)}),"load");return[C,is("box name",`Name of this ${me}`,D.name,dt=>$t(()=>Qv(g,de,dt))),oe("p","",{className:"links"},Ui("new shelf","Add a shelf",()=>$t(()=>{x={shelf:Io(g).id,drawer:null}})),Ui("new drawer","Add a drawer",()=>$t(()=>{Km(g,ji(g,x.shelf))})),Ui("sort","Sort by name",()=>$t(()=>Jv(g,x,dt=>Ue(dt).name))),...k||g.shelves.length>1?[Ni("away",`Remove this ${me}`,D.items.length?k?"Put its cartridges on the shelf? Press again":"Its cartridges go to the other shelves. Press again":"Remove it? Press again",()=>$t(()=>eb(g,de,E)))]:[]),...D.items.length?[oe("ul","",{className:"ticks"},oe("li","",{},oe("label","",{},Oe,oe("b","All of them"))),...D.items.map(j)),bt,oe("p","",{className:"links"},Ze,Ql,Br,...ye.length?[Es]:[])]:[oe("p",`This ${me} is empty.`)],...g.hidden.length?[oe("h3","Hidden"),oe("ul","",{className:"ticks"},...g.hidden.map(dt=>oe("li","",{},oe("span",Ue(dt).name),Ui("show "+dt,"Bring back",()=>$t(()=>Qm(g,[dt],E)))))),...g.hidden.length>1?[oe("p","",{className:"links"},Ui("show all","Bring them all back",()=>$t(()=>Qm(g,[...g.hidden],E))))]:[]]:[],oe("h3","Keep a copy"),oe("p","Your shelves and your own ROMs are kept in this browser, on this device. They are sent nowhere. If you clear the browser\u2019s data they go, and some browsers clear away pages you have not visited for a while. Save shelves puts it all in one file, ROMs included, that you can load here or on another device."),oe("p","",{className:"links"},Ui("save","Save shelves",he),oe("label","Load shelves",{className:"button file"},Fo),Ni("reset","Start again","Put it all back as it came? Press again",()=>$t(()=>{ve=Zm(E,ge().map(dt=>dt.id)),x={shelf:Fr,drawer:null},ke.clear()}))),oe("p","Start again brings back every RetroVerse cartridge and removes the shelves and drawers you made. It keeps your ROMs, on Your cartridges.",{className:"note"})]}let tn=(g,...D)=>D.some(k=>g.genre.includes(k)),Vn=[["Something quick",g=>tn(g,"arcade")],["Somewhere to go",g=>tn(g,"adventure","open-world")],["Something to build",g=>tn(g,"building","management","strategy")],["Something to work out",g=>tn(g,"puzzle","lab","life")],["Two players",g=>/2/.test(g.players)],["Sing along",g=>tn(g,"music")]],vi=new Set;function Mn(){let g=Xe("find").value.toLowerCase().split(/\s+/).filter(Boolean),D=k=>g.length>0&&g.every(de=>k.name.toLowerCase().includes(de));return qv(ve).map(Ue).filter(k=>{let de=`${k.name} ${k.line} ${k.tags} ${k.genre.join(" ")}`.toLowerCase(),me=[...vi].filter(He=>He!==4);return g.every(He=>de.includes(He))&&(!me.length||me.some(He=>Vn[He][1](k)))&&(!vi.has(4)||Vn[4][1](k))}).sort((k,de)=>D(de)-D(k))}let bi=()=>!!Xe("find").value.trim()||vi.size>0,Zs=()=>Zl(ve,x).items.map(Ue),Nr=()=>bi()?Mn():Zs().filter(g=>!g.drawer),Gn=g=>{let D=Hn(ve,g);return D?.drawer&&D.drawer!==x.drawer?D.drawer:g};function En(){if(!ve)return;let g=bi()?Mn():null;Ee.show(g&&h?new Set([ie.id,...g.flatMap(k=>[k.id,Gn(k.id)])]):null),Xe("lucky").disabled=!Nr().length,Xe("tabs").replaceChildren(...ve.shelves.map(k=>{let de=g?.filter(He=>Hn(ve,He.id).shelf===k.id).length,me=At(k.name+(g?` (${de})`:""),()=>qe({shelf:k.id,drawer:null}));return me.setAttribute("aria-pressed",k.id===x.shelf),me}));let D=k=>{let de=At(k.drawer?`${k.name} drawer (${k.count})`:x.drawer&&!g?k.short??k.name:k.name,()=>te(k.id));de.onpointerenter=de.onfocus=()=>Ee.point(Gn(k.id)),de.onpointerleave=de.onblur=()=>Ee.point(null);let me=oe("li","",{},de);return me.dataset.id=k.id,me};Xe("names").replaceChildren(...g?g.map(D):[...x.drawer?[oe("li","",{},At("Close the drawer",Be))]:[D(ie)],...Zs().map(D)]),Xe("names").dataset.none=g&&!g.length?"Nothing on your shelves matches that.":""}Xe("moods").append(...Vn.map(([g],D)=>{let k=At(g,()=>{vi.has(D)?vi.delete(D):vi.add(D),k.setAttribute("aria-pressed",vi.has(D)),En()});return k.setAttribute("aria-pressed","false"),k})),Xe("lucky").disabled=!0;let xa=null;Xe("lucky").onclick=async()=>{let g=Nr().filter(de=>de!==xa&&de!==o),D=g.length?g:Nr(),k=D[Math.floor(Math.random()*D.length)];if(k){if(xa=k,Xe("lucky").disabled=!0,!matchMedia("(prefers-reduced-motion: reduce)").matches)for(let de=0;de<9&&(Ee.point(Gn(D[Math.floor(Math.random()*D.length)].id)),await new Promise(me=>setTimeout(me,60+de*14)),!(!h||a));de++);Xe("lucky").disabled=!1,h&&!a&&te(k.id)}},Xe("find").oninput=En,Xe("finder").onsubmit=g=>{g.preventDefault();let D=ve&&bi()?Mn():[];D.length&&te(D[0].id)};let Ms=Xe("own").querySelector("input");Ms.onchange=()=>{Ye(Ms.files),Ms.value=""},Xe("tidy").onclick=()=>f==="tidy"?vt():pt(),addEventListener("dragover",g=>{g.preventDefault(),document.body.classList.add("drop")}),addEventListener("dragleave",g=>{g.relatedTarget||document.body.classList.remove("drop")}),addEventListener("drop",g=>{g.preventDefault(),document.body.classList.remove("drop"),Ye(g.dataTransfer.files)});let b={};function B(g,D){if(g==="power"){if(D){if(i!=="games")return gt("games",!0);if(!o)return G();K(!d)}}else if(g==="select"||g==="reset"){Ee.flip(g,D),$l(g,D);return}else D&&(y[g]=!y[g],$l(g,y[g]));q()}function q(){Ee.flip("power",i==="games"&&d&&!!o);for(let g of["color","left","right"])Ee.flip(g,y[g]);b.power&&(b.power.textContent=d?"Power on":"Power off",b.color.textContent=y.color?"Colour":"Black and white",b.left.textContent="Left "+(y.left?"A":"B"),b.right.textContent="Right "+(y.right?"A":"B"))}for(let g of["power","color","left","right","select","reset"]){let D=b[g]=oe("button",{select:"Select",reset:"Reset"}[g]??"",{type:"button"});(g==="left"||g==="right")&&(D.title="Difficulty: A is harder"),g==="select"||g==="reset"?(D.onpointerdown=()=>B(g,!0),D.onpointerup=D.onpointerleave=D.onpointercancel=()=>B(g,!1),D.onclick=k=>{k.detail?bs.focus({preventScroll:!0}):(B(g,!0),setTimeout(()=>B(g,!1),120))}):D.onclick=k=>{B(g,!0),k.detail&&bs.focus({preventScroll:!0})},Xe("switches").append(D)}q();let X={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",Space:"fire",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",KeyJ:"left2",KeyL:"right2",KeyI:"up2",KeyK:"down2",KeyB:"fire2"},H=Ee.state.joy,fe={};function Ne(g,D){for(let k of document.querySelectorAll(`#panel [data-k="${g}"]`))k.classList.toggle("down",D)}function $e(g,D){fe[g]=D,Ne(g,D),H.x=(fe.right?1:0)-(fe.left?1:0),H.y=(fe.up?1:0)-(fe.down?1:0),H.fire=!!fe.fire,qm(g,D)}let Je=()=>i==="games"&&o&&!h&&(!f||Ji(f))&&[bs,document.body].includes(document.activeElement);addEventListener("keydown",g=>{if(g.key==="Escape"){f?vt():a?se():h&&x.drawer?Be():h?le():w?$():Ie("couch");return}if(w&&i==="radio"&&["ArrowRight","ArrowLeft","Space"].includes(g.code)&&g.target.tagName!=="BUTTON"){g.preventDefault(),g.repeat||W?.next(g.code==="ArrowLeft"?-1:1);return}if(g.code==="KeyF"&&!h&&!g.metaKey&&!g.ctrlKey&&!g.altKey&&[bs,document.body].includes(document.activeElement))return w?$():Se();if(i!=="radio"&&/^Digit[2-9]$/.test(g.code)&&[bs,document.body].includes(document.activeElement)&&!h&&!g.metaKey&&!g.ctrlKey&&!g.altKey)return Pe(Math.max(3,+g.code[5]));if(!Je()||g.metaKey||g.ctrlKey||g.altKey)return;let D={F1:"select",F2:"reset"}[g.code];(D||X[g.code])&&g.preventDefault(),!g.repeat&&(D?(B(D,!0),Ne(D,!0)):X[g.code]&&$e(X[g.code],!0))}),addEventListener("keyup",g=>{let D={F1:"select",F2:"reset"}[g.code];D?(Ne(D,!1),B(D,!1)):fe[X[g.code]]&&$e(X[g.code],!1)}),addEventListener("blur",()=>{for(let g in fe)fe[g]&&$e(g,!1)});let st=Xe("pad"),rt=new Map,it=g=>document.elementFromPoint(g.clientX,g.clientY)?.closest("[data-key]")?.dataset.key,Mt=(g,D)=>{let k=rt.get(g.pointerId);k!==D&&(k&&$e(k,!1),D?(rt.set(g.pointerId,D),$e(D,!0)):rt.delete(g.pointerId))};st.addEventListener("pointerdown",g=>{g.preventDefault(),g.target.releasePointerCapture?.(g.pointerId),Mt(g,it(g))}),st.addEventListener("pointermove",g=>{if(rt.has(g.pointerId)){let D=it(g);D&&Mt(g,D)}});for(let g of["pointerup","pointercancel"])addEventListener(g,D=>rt.has(D.pointerId)&&Mt(D,null));st.addEventListener("contextmenu",g=>g.preventDefault());function vt(){f&&(Ct&&jl(),Ct=!1,f==="trailer"&&(Xe("panel-body").querySelector("video")?.pause(),Xe("panel-body").replaceChildren()),f=null,T(),Ee.side(0),Xe("panel").className="",Xe("panel").hidden=!0,L())}let Nt=()=>Math.ceil(E.length/6),Ft=null,Ct=!1,tt="",Gt=g=>g==="paper"||g==="magazine",Et=g=>Gt(g)||g==="trailer",ri=new Map,Ji=g=>innerWidth>1e3&&!Et(g),Jt=()=>a??o,Zi=()=>i==="radio"?"song:"+cn?.now?.title:la()?"card":"film:"+xr()?.film.id;function mt(g){if(f===g)return vt();f&&vt(),g==="info"&&i==="games"&&(g=Jt()?.manual?"manual":"controls"),f=g,g==="tv"&&!xr()&&A("tv").then(()=>f==="tv"&&Wt()),Xe("panel").className=Et(g)?"read "+g:g,Ee.side(Ji(g)?g==="manual"?560:430:0),!Ji(g)&&i==="games"&&o&&d&&(Ct=!0,Ro()),Xe("panel").hidden=!1,Wt(),Ji(g)&&i==="games"&&o&&!h&&g==="controls"?bs.focus({preventScroll:!0}):Xe("panel-name").focus({preventScroll:!0}),Xe("panel").scrollTop=0,L()}let ai=(g,D,k,de=[],me="")=>oe("li","",{className:me},oe("time",g),oe("div","",{},oe("b",D),...k?[oe("p",k)]:[],...de.length?[oe("p","",{className:"links"},...de)]:[]));function Wt(){let g=Xe("panel-body"),D=k=>Xe("panel-name").textContent=k;if(Gt(f)&&Ii(f,g,D),f==="picture"&&(D("Picture"),g.replaceChildren(...We())),f==="info"&&dn(g,D),f==="manual"){let k=Jt();if(!k?.manual)return vt();D(k.name);let de=oe("iframe","",{src:k.manual,title:`${k.name}: the manual`,sandbox:"allow-popups"+(k.manual.startsWith("https:")?" allow-scripts allow-same-origin":"")});g.replaceChildren(de)}if(f==="controls"){let k=Jt();D("Controls"),g.replaceChildren(..._i(k))}if(f==="tidy"){D("Tidy the shelves");let k=document.activeElement?.dataset?.f;g.replaceChildren(...ws()),k&&[...g.querySelectorAll("[data-f]")].find(de=>de.dataset.f===k)?.focus({preventScroll:!0})}if(f==="trailer"&&(D("The trailer"),Do(g),T()),f==="help"&&(D("About Switchbox"),g.replaceChildren(Xe("help-text").content.cloneNode(!0))),f==="tv"){D("TV guide");let k="",de=oe("ul","",{className:"chans"},...cs.map(O=>{let j=At("",()=>Pe(O.n));return j.append(oe("b",O.label??String(O.n)),oe("span",O.name)),j.setAttribute("aria-pressed",O.n===Ee.state.channel&&i!=="radio"),oe("li","",{},j,oe("p",O.look?Lg(O.look):"The console. Put a cartridge in and play."))})),me=kg().flatMap((O,j)=>{let ae=O.show!==k?[oe("li",O.show,{className:"show"})]:[];return k=O.show,[...ae,ai(j?s_(O.starts):"Now",su(O.film),O.film.by??"",vs(O.film.page)?[$i("Watch the original",O.film.page)]:[],j?"":"live")]}),He=!me.length&&[oe("p",l||"Fetching the programme\u2026")],C=[oe("h3","Channels"),oe("p","Channels 4 to 7 show the same film at the same moment, on four different screens. An ordinary cartridge can show the first two, and the others need special hardware. Channel 8 is a test card. Channel 9 is the original film, at that same moment."),de];g.replaceChildren(oe("h3","What\u2019s on"),oe("p","Switchbox TV, showing The All-Day Picture House. Times are yours."),...He||[oe("ol","",{className:"list"},...me)],...C,oe("p","",{},$i("The whole programme, and four ways to see it",ao)))}if(f==="radio"){D("Switchbox Radio");let k=cn,de=(me,He)=>{let C=F(me);return ai(He?"Now":s_(me.started*1e3),me.title,[me.game,me.about].filter(Boolean).join(". "),[...C?[At("Play the game",()=>te(C.id))]:[],...vs(me.link)?[$i(C?"Its page":"More about it",me.link)]:[],...vs(me.lyrics)?[$i("Lyrics",me.lyrics)]:[]],He?"live":"")};g.replaceChildren(oe("ol","",{className:"list"},...k?[de(k.now,!0)]:[],oe("li","Coming up",{className:"show"}),...Jg().map(me=>ai(s_(me.starts),me.name,"")),oe("li","Just played",{className:"show"}),...(k?.played??[]).map(me=>de(me))),oe("p","",{},$i("The station\u2019s page",Yg)))}}let Xt=(g,D,k="")=>{let de=oe("kbd",D,{className:"cap "+k});return de.dataset.k=g,de};function _i(g){let D=k=>oe("div","",{className:"keys"},oe("div","",{className:"dirs"},Xt("up"+k,k?"I":"\u25B2\uFE0E","u"),Xt("left"+k,k?"J":"\u25C0\uFE0E","l"),Xt("down"+k,k?"K":"\u25BC\uFE0E","d"),Xt("right"+k,k?"L":"\u25B6\uFE0E","r")),oe("div","",{className:"fires"},Xt("fire"+k,k?"B":"Space",k?"":"wide"),oe("span","Fire")));return[oe("p","The joystick",{className:"kind"}),D(""),...g&&/2/.test(g.players)?[oe("p","Second player",{className:"kind"}),D("2")]:[],oe("div","",{className:"keys sw"},Xt("select","F1"),oe("span","Select"),Xt("reset","F2"),oe("span","Reset"),oe("kbd","Esc",{className:"cap"}),oe("span","Sit back")),oe("p","W A S D and a gamepad work too. On a Mac laptop, hold Fn for F1 and F2.",{className:"note"}),...g?.keys?.length?[oe("h3",g.name),oe("dl","",{className:"does"},...g.keys.flatMap(([k,de])=>[oe("dt",k),oe("dd",de)]))]:[],...g?.id==="spell-caster"?[oe("p","You can also speak your spells, on the game\u2019s own page.")]:[],oe("p","",{className:"links"},...g?.manual?[At("Read the manual",()=>mt("manual"))]:[],...g?.page?[$i("The game\u2019s page",g.page)]:[])]}async function dn(g,D){tt=Zi();let k=tt,de=()=>f==="info"&&tt===k;if(i==="tv"&&la()){D("Test card");let ae=(ye,Z)=>[oe("h3",ye),oe("p",Z)];return g.replaceChildren(oe("p","Television stations showed a card like this when there was nothing on, so that people could set up their televisions. This one is a real Atari 2600 cartridge. The console has no memory for a picture, so it draws every line as the beam goes past."),...ae("The colour bars and the greys","The background, changed as the beam crosses. From the left: white, yellow, cyan, green, magenta, red, blue and black. Below them are all eight of the console\u2019s greys, black included."),...ae("The grid and the edge blocks","The playfield, 40 blocks across. The grid shows whether the picture is straight, and the edges whether any of it is lost."),...ae("The circle","The two missiles, one for each side, moved a little on every line. If it looks like an egg, the picture is stretched."),...ae("The centre line","The ball."),...ae("The name and the stripes","The two players, each shown three times and changed in the middle of the line. A poor television runs the finest stripes together."),...ae("The tone","About 1,000 beats a second. On the cartridge, the fire button turns it on and off."),oe("p","",{className:"links"},oe("a","Download the cartridge",{href:"testcard.bin",download:"switchbox-test-card.bin"}),$i("How it is made","https://github.com/retroverse-studios/switchbox/tree/main/testcard")))}if(i==="tv"){let ae=xr()?.film;if(!ae)return D("Nothing is on");if(D(su(ae)),ae.guide)return g.replaceChildren(oe("p","This is the picture house telling you what is coming up."));let ye={};try{ye=await Bg()}catch{}if(!de())return;let Z=ye[ae.id]??{story:ae.about};g.replaceChildren(oe("p",ae.by?"By "+ae.by:"",{className:"by"}),...[["",Z.story],["The story behind it",Z.back],["What we show",Z.here]].flatMap(([Oe,bt])=>bt?[...Oe?[oe("h3",Oe)]:[],oe("p",bt)]:[]),...ae.sound?[oe("p",`The sound: ${ae.sound}.`,{className:"note"})]:[],oe("p","",{className:"links"},...vs(ae.page)?[$i("Watch the original",ae.page)]:[],...(Z.more??[]).filter(Oe=>vs(Oe[1])).map(Oe=>$i(Oe[0],Oe[1]))));return}let me=cn?.now;if(!me)return D("Nothing is on"),g.replaceChildren();let He=F(me);D(me.title);let C=[...vs(me.image)?[oe("img","",{src:me.image,alt:me.game?`A picture from ${me.game}`:"",className:"art"})]:[],oe("p",[me.game,me.about].filter(Boolean).join(". ")),oe("p","",{className:"links"},...He?[At(`Play ${He.name}`,()=>te(He.id))]:[],...vs(me.link)?[$i(He?"The game\u2019s page":"More about it",me.link)]:[])];if(g.replaceChildren(...C),!vs(me.lyrics))return;if(!ri.has(me.lyrics))try{let ae=new DOMParser().parseFromString(await(await fetch(me.lyrics)).text(),"text/html");for(let ye of ae.querySelectorAll("br"))ye.replaceWith(`
`);ri.set(me.lyrics,[...ae.querySelectorAll(".doc p")].map(ye=>({head:!!ye.querySelector("strong")&&ye.textContent===ye.querySelector("strong").textContent,text:ye.textContent.replace(/ *\n+ */g,`
`).trim()})).filter(ye=>ye.text&&!/^Listen, or download/.test(ye.text)))}catch{ri.set(me.lyrics,[])}if(!de())return;let O=ri.get(me.lyrics),j=O.findIndex(ae=>ae.head);g.replaceChildren(...C,...j>0?O.slice(0,j).map(ae=>oe("p",ae.text)):[],...j>=0?[oe("h3","The words"),...O.slice(j).map(ae=>oe("p",ae.text,{className:ae.head?"kind":"verse"}))]:[],oe("p","",{className:"links"},$i("The song\u2019s page",me.lyrics)))}async function Ii(g,D,k){try{Ft??=await(await fetch("papers.json")).json()}catch{k("It has not been delivered"),D.replaceChildren();return}if(f!==g)return;let de=Ft[g],me=ae=>r.find(ye=>ye.id===ae);k(de.name);let He=ae=>{let ye=me(ae.cart);return oe("p","",{className:"links"},...ye?[At(`Play ${ye.name}`,()=>te(ye.id))]:[],...vs(ae.link)?[$i(ae.go,ae.link)]:ye?.page?[$i("The game\u2019s page",ye.page)]:[])},C=(ae,ye)=>{let Z=me(ae.cart),Oe=Z&&oe("div","",{className:"pic"});return Oe&&(Oe.style.backgroundPosition=`${Z.at%6*20}% ${Math.floor(Z.at/6)*100/Math.max(1,Nt()-1)}%`),Oe&&(Oe.style.backgroundSize=`600% ${Nt()*100}%`),oe("article","",{className:ye?"":"lead"},oe("p",ae.kind,{className:"kind"}),oe("h3",ae.title),...ae.by?[oe("p",ae.by,{className:"by"})]:[],...Oe?[Oe]:[],...ae.text.map(bt=>oe("p",bt)),He(ae))},O=ae=>oe("aside","",{className:"ad"},oe("h3",ae.title),oe("p",ae.text),He(ae)),j=de.stories.map(C);(de.ads??[]).forEach((ae,ye)=>j.splice(2+ye*2+ye,0,O(ae))),D.replaceChildren(oe("p",[de.line,de.issue,de.price].filter(Boolean).join("  \xB7  "),{className:"mast"}),oe("div","",{className:"pages"},...j),oe("p",de.small,{className:"small"}))}function Do(g){let D=oe("video","",{controls:!0,playsInline:!0,poster:"trailer/switchbox.jpg",src:"trailer/switchbox.mp4",volume:t,onended:vt});D.append(oe("track","",{kind:"captions",src:"trailer/switchbox.vtt",srclang:"en",label:"English"}));let k=oe("a","All the trailers",{href:"https://2600.retroverse.studio/trailers.html",target:"_blank",rel:"noopener"});g.replaceChildren(D,oe("p","The room was recorded in this page. The song is Pole Ten, by Third Voice. The song, the music and the voice were made with generative AI models. ",{className:"small"},k)),D.play().catch(()=>{})}for(let g of["paper","magazine","trailer"])Xe(g).onclick=()=>mt(g);Xe("help").onclick=()=>mt("help"),Xe("panel").querySelector(".shut").onclick=vt,Ee.act((g,D)=>{let[k,de]=g.split(":");if(k==="switch")return B(de,D);if(k==="joy")return $e(de,D);if(k==="read")return mt(de);if(k==="manual")return mt(o?.manual?"manual":"controls");if(k==="curtains"){Ee.state.shut=!Ee.state.shut;return}if(k==="info")return de==="radio"&&i!=="radio"?gt("radio",!0):de==="tv"&&i==="radio"&&gt("tv",!0),mt("info");if(k==="cart")return a?.id===de?_e(a):te(de);if(k==="shelf")return et(+de);if(k==="closed")return Be();if(h)return le();if(k==="turn")return gt(de,!0);if(k==="channel")return _t(1);if(k==="tune")return Pe(+de);if(k==="guide")return mt("tv");if(k==="lamp"){Ee.state.night=!Ee.state.night;return}if(k==="louder"){m(),Lo(t>.95?0:Math.min(1,t+.2));return}if(k==="radio")return i==="radio"?Ie(Ee.view==="radio"?"couch":"radio"):gt("radio",!0);if(k==="screen")return i==="radio"?gt("tv",!0):w?void 0:Ee.view==="tv"?i==="games"&&o?void 0:Ie("couch"):Ie("tv");if(k==="console")return i==="games"&&o?Ie(Ee.view==="console"?"tv":"console"):gt("games",!0)}),Ee.over((g,D,k)=>{let de=Xe("tip"),me=g?.act.split(":")[0],He=g?me==="screen"?i==="radio"?"Turn the television on":Ee.view==="tv"?"Sit back":"Move closer":me==="curtains"?Ee.state.shut?"Open the curtains":"Close the curtains":g.name:"";de.textContent=He,de.classList.toggle("up",!!He&&!(me==="screen"&&["tv","full"].includes(Ee.view))),He&&(de.style.transform=`translate(${Math.min(D+14,innerWidth-de.offsetWidth-10)}px, ${k+18}px)`)}),bs.addEventListener("pointerdown",()=>Xe("tip").classList.remove("up"));function Lo(g){t=g,Xe("volume").querySelector("input").value=Math.round(g*100),T()}Xe("volume").querySelector("input").oninput=g=>{m(),Lo(g.target.value/100)};for(let g of document.querySelectorAll("input[name=on]"))g.addEventListener("change",()=>gt(g.value,!0));for(let g of["playing","pause","error","waiting"])bn.addEventListener(g,L);let Or=(g,D)=>{yi.fillStyle="#11235e",yi.fillRect(0,0,640,480),yi.textAlign="center",yi.fillStyle="#f3e6c8",yi.font='800 46px "Avenir Next Condensed", Arial, sans-serif',yi.fillText(g,320,230,560),yi.font='600 27px "Avenir Next Condensed", Arial, sans-serif',yi.fillText(D,320,282,560)},Kl=0;Ee.every(g=>{if(Ee.state.play=Bs(),Ee.state.sound=Qf(),Zg(qP,512,192,g,i==="radio"),i==="tv"){zg(yi,640,480)||Or("SWITCHBOX TV",l?"NO SIGNAL":"WARMING UP");let D=performance.now()-u;if(D<4200){yi.globalAlpha=Math.min(1,(4200-D)/500),yi.textAlign="left",yi.font="800 34px Menlo, monospace",yi.fillStyle="#000";let k=`${Te().n}  ${Te().name.toUpperCase()}`;yi.fillText(k,43,65),yi.fillStyle="#6dff7c",yi.fillText(k,40,62),yi.globalAlpha=1}}else i==="games"&&(o&&Wm()&&!c?(yi.imageSmoothingEnabled=!0,yi.drawImage(Gm,0,0,640,480)):o?Or(o.name.toUpperCase(),l?"WILL NOT START":"LOADING"):Or("NO CARTRIDGE","TAKE ONE OFF THE SHELF"));(Kl+=g)>.5&&(Kl=0,L())}),setInterval(()=>{i==="radio"&&A("radio"),f==="tv"&&Wt()},1e4),setInterval(()=>{i==="tv"&&A("tv")},6e4),document.addEventListener("visibilitychange",()=>{i==="games"&&o&&d&&(document.hidden?Ro():jl())}),new ResizeObserver(()=>{Ee.foot(Xe("bar").offsetHeight),document.body.style.setProperty("--foot",Xe("bar").offsetHeight+"px")}).observe(Xe("bar")),window.switchbox={room:Ee,play:jm,get lights(){return W},state:()=>({at:x,layout:ve,on:i,view:Ee.view,inserted:o?.id,held:a?.id,starting:c,trouble:l,loud:e,full:w,lights:W?.state(),standard:nt,powered:d,volume:t,shelf:h,sound:Qf(),radio:Bs()})};let nn=location.hash.slice(1).replace("tv/moviecart","tv/fine-cells"),[wt,Ks]=nn.split("/");wt==="tv"&&Ks&&cs.some(g=>g.look===Ks)&&Jf(Ks),T(),gt(["radio","games"].includes(wt)?wt:"tv",!1),Ee.arrange({name:"RetroVerse",items:[ie],many:1}),Promise.all([fetch("games.json").then(g=>g.json()).catch(g=>(console.warn(g),V=!0,[])),ob()]).then(([g,D])=>{E=g.map((me,He)=>({...me,at:He})),r=[...E,...D.roms.map(U)];let k=ge().map(me=>me.id);if(ve=D.layout&&!V?md(D.layout,E,k):Zm(E,k),Y(),be(),V){Re("The shelf would not load. Your own cartridges are here.");return}let de=new Image;de.onload=()=>Ee.dress(de),de.src="labels.jpg?"+[...g.map(me=>me.id).join()].reduce((me,He)=>me*31+He.charCodeAt(0)>>>0,7).toString(36),wt==="play"&&E.some(me=>me.id===Ks)&&te(Ks)})}})();
/*! For license information please see app.js.LEGAL.txt */
