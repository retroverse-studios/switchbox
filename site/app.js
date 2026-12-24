(()=>{var pb=Object.create;var Ql=Object.defineProperty;var mb=Object.getOwnPropertyDescriptor;var _b=Object.getOwnPropertyNames;var gb=Object.getPrototypeOf,xb=Object.prototype.hasOwnProperty;var c_=(i,e)=>()=>(i&&(e=i(i=0)),e);var be=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),xd=(i,e)=>{for(var t in e)Ql(i,t,{get:e[t],enumerable:!0})},h_=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of _b(e))!xb.call(i,s)&&s!==t&&Ql(i,s,{get:()=>e[s],enumerable:!(n=mb(e,s))||n.enumerable});return i};var yb=(i,e,t)=>(t=i!=null?pb(gb(i)):{},h_(e||!i||!i.__esModule?Ql(t,"default",{value:i,enumerable:!0}):t,i)),rt=i=>h_(Ql({},"__esModule",{value:!0}),i);var at={};xd(at,{__addDisposableResource:()=>Ex,__assign:()=>ou,__asyncDelegator:()=>gx,__asyncGenerator:()=>_x,__asyncValues:()=>xx,__await:()=>ro,__awaiter:()=>hx,__classPrivateFieldGet:()=>Sx,__classPrivateFieldIn:()=>Mx,__classPrivateFieldSet:()=>wx,__createBinding:()=>cu,__decorate:()=>nx,__disposeResources:()=>Tx,__esDecorate:()=>rx,__exportStar:()=>dx,__extends:()=>tx,__generator:()=>ux,__importDefault:()=>bx,__importStar:()=>vx,__makeTemplateObject:()=>yx,__metadata:()=>cx,__param:()=>sx,__propKey:()=>ox,__read:()=>ip,__rest:()=>ix,__rewriteRelativeImportExtension:()=>Ax,__runInitializers:()=>ax,__setFunctionName:()=>lx,__spread:()=>fx,__spreadArray:()=>mx,__spreadArrays:()=>px,__values:()=>lu,default:()=>uT});function tx(i,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");ep(i,e);function t(){this.constructor=i}i.prototype=e===null?Object.create(e):(t.prototype=e.prototype,new t)}function ix(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t}function nx(i,e,t,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,n);else for(var o=i.length-1;o>=0;o--)(a=i[o])&&(r=(s<3?a(r):s>3?a(e,t,r):a(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r}function sx(i,e){return function(t,n){e(t,n,i)}}function rx(i,e,t,n,s,r){function a(p){if(p!==void 0&&typeof p!="function")throw new TypeError("Function expected");return p}for(var o=n.kind,c=o==="getter"?"get":o==="setter"?"set":"value",l=!e&&i?n.static?i:i.prototype:null,u=e||(l?Object.getOwnPropertyDescriptor(l,n.name):{}),h,f=!1,d=t.length-1;d>=0;d--){var g={};for(var y in n)g[y]=y==="access"?{}:n[y];for(var y in n.access)g.access[y]=n.access[y];g.addInitializer=function(p){if(f)throw new TypeError("Cannot add initializers after decoration has completed");r.push(a(p||null))};var m=(0,t[d])(o==="accessor"?{get:u.get,set:u.set}:u[c],g);if(o==="accessor"){if(m===void 0)continue;if(m===null||typeof m!="object")throw new TypeError("Object expected");(h=a(m.get))&&(u.get=h),(h=a(m.set))&&(u.set=h),(h=a(m.init))&&s.unshift(h)}else(h=a(m))&&(o==="field"?s.unshift(h):u[c]=h)}l&&Object.defineProperty(l,n.name,u),f=!0}function ax(i,e,t){for(var n=arguments.length>2,s=0;s<e.length;s++)t=n?e[s].call(i,t):e[s].call(i);return n?t:void 0}function ox(i){return typeof i=="symbol"?i:"".concat(i)}function lx(i,e,t){return typeof e=="symbol"&&(e=e.description?"[".concat(e.description,"]"):""),Object.defineProperty(i,"name",{configurable:!0,value:t?"".concat(t," ",e):e})}function cx(i,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,e)}function hx(i,e,t,n){function s(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(u){try{l(n.next(u))}catch(h){a(h)}}function c(u){try{l(n.throw(u))}catch(h){a(h)}}function l(u){u.done?r(u.value):s(u.value).then(o,c)}l((n=n.apply(i,e||[])).next())})}function ux(i,e){var t={label:0,sent:function(){if(r[0]&1)throw r[1];return r[1]},trys:[],ops:[]},n,s,r,a=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return a.next=o(0),a.throw=o(1),a.return=o(2),typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function o(l){return function(u){return c([l,u])}}function c(l){if(n)throw new TypeError("Generator is already executing.");for(;a&&(a=0,l[0]&&(t=0)),t;)try{if(n=1,s&&(r=l[0]&2?s.return:l[0]?s.throw||((r=s.return)&&r.call(s),0):s.next)&&!(r=r.call(s,l[1])).done)return r;switch(s=0,r&&(l=[l[0]&2,r.value]),l[0]){case 0:case 1:r=l;break;case 4:return t.label++,{value:l[1],done:!1};case 5:t.label++,s=l[1],l=[0];continue;case 7:l=t.ops.pop(),t.trys.pop();continue;default:if(r=t.trys,!(r=r.length>0&&r[r.length-1])&&(l[0]===6||l[0]===2)){t=0;continue}if(l[0]===3&&(!r||l[1]>r[0]&&l[1]<r[3])){t.label=l[1];break}if(l[0]===6&&t.label<r[1]){t.label=r[1],r=l;break}if(r&&t.label<r[2]){t.label=r[2],t.ops.push(l);break}r[2]&&t.ops.pop(),t.trys.pop();continue}l=e.call(i,t)}catch(u){l=[6,u],s=0}finally{n=r=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}}function dx(i,e){for(var t in i)t!=="default"&&!Object.prototype.hasOwnProperty.call(e,t)&&cu(e,i,t)}function lu(i){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&i[e],n=0;if(t)return t.call(i);if(i&&typeof i.length=="number")return{next:function(){return i&&n>=i.length&&(i=void 0),{value:i&&i[n++],done:!i}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function ip(i,e){var t=typeof Symbol=="function"&&i[Symbol.iterator];if(!t)return i;var n=t.call(i),s,r=[],a;try{for(;(e===void 0||e-- >0)&&!(s=n.next()).done;)r.push(s.value)}catch(o){a={error:o}}finally{try{s&&!s.done&&(t=n.return)&&t.call(n)}finally{if(a)throw a.error}}return r}function fx(){for(var i=[],e=0;e<arguments.length;e++)i=i.concat(ip(arguments[e]));return i}function px(){for(var i=0,e=0,t=arguments.length;e<t;e++)i+=arguments[e].length;for(var n=Array(i),s=0,e=0;e<t;e++)for(var r=arguments[e],a=0,o=r.length;a<o;a++,s++)n[s]=r[a];return n}function mx(i,e,t){if(t||arguments.length===2)for(var n=0,s=e.length,r;n<s;n++)(r||!(n in e))&&(r||(r=Array.prototype.slice.call(e,0,n)),r[n]=e[n]);return i.concat(r||Array.prototype.slice.call(e))}function ro(i){return this instanceof ro?(this.v=i,this):new ro(i)}function _x(i,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t.apply(i,e||[]),s,r=[];return s=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),o("next"),o("throw"),o("return",a),s[Symbol.asyncIterator]=function(){return this},s;function a(d){return function(g){return Promise.resolve(g).then(d,h)}}function o(d,g){n[d]&&(s[d]=function(y){return new Promise(function(m,p){r.push([d,y,m,p])>1||c(d,y)})},g&&(s[d]=g(s[d])))}function c(d,g){try{l(n[d](g))}catch(y){f(r[0][3],y)}}function l(d){d.value instanceof ro?Promise.resolve(d.value.v).then(u,h):f(r[0][2],d)}function u(d){c("next",d)}function h(d){c("throw",d)}function f(d,g){d(g),r.shift(),r.length&&c(r[0][0],r[0][1])}}function gx(i){var e,t;return e={},n("next"),n("throw",function(s){throw s}),n("return"),e[Symbol.iterator]=function(){return this},e;function n(s,r){e[s]=i[s]?function(a){return(t=!t)?{value:ro(i[s](a)),done:!1}:r?r(a):a}:r}}function xx(i){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=i[Symbol.asyncIterator],t;return e?e.call(i):(i=typeof lu=="function"?lu(i):i[Symbol.iterator](),t={},n("next"),n("throw"),n("return"),t[Symbol.asyncIterator]=function(){return this},t);function n(r){t[r]=i[r]&&function(a){return new Promise(function(o,c){a=i[r](a),s(o,c,a.done,a.value)})}}function s(r,a,o,c){Promise.resolve(c).then(function(l){r({value:l,done:o})},a)}}function yx(i,e){return Object.defineProperty?Object.defineProperty(i,"raw",{value:e}):i.raw=e,i}function vx(i){if(i&&i.__esModule)return i;var e={};if(i!=null)for(var t=tp(i),n=0;n<t.length;n++)t[n]!=="default"&&cu(e,i,t[n]);return cT(e,i),e}function bx(i){return i&&i.__esModule?i:{default:i}}function Sx(i,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?i!==e||!n:!e.has(i))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(i):n?n.value:e.get(i)}function wx(i,e,t,n,s){if(n==="m")throw new TypeError("Private method is not writable");if(n==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?i!==e||!s:!e.has(i))throw new TypeError("Cannot write private member to an object whose class did not declare it");return n==="a"?s.call(i,t):s?s.value=t:e.set(i,t),t}function Mx(i,e){if(e===null||typeof e!="object"&&typeof e!="function")throw new TypeError("Cannot use 'in' operator on non-object");return typeof i=="function"?e===i:i.has(e)}function Ex(i,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var n,s;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");n=e[Symbol.asyncDispose]}if(n===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");n=e[Symbol.dispose],t&&(s=n)}if(typeof n!="function")throw new TypeError("Object not disposable.");s&&(n=function(){try{s.call(this)}catch(r){return Promise.reject(r)}}),i.stack.push({value:e,dispose:n,async:t})}else t&&i.stack.push({async:!0});return e}function Tx(i){function e(r){i.error=i.hasError?new hT(r,i.error,"An error was suppressed during disposal."):r,i.hasError=!0}var t,n=0;function s(){for(;t=i.stack.pop();)try{if(!t.async&&n===1)return n=0,i.stack.push(t),Promise.resolve().then(s);if(t.dispose){var r=t.dispose.call(t.value);if(t.async)return n|=2,Promise.resolve(r).then(s,function(a){return e(a),s()})}else n|=1}catch(a){e(a)}if(n===1)return i.hasError?Promise.reject(i.error):Promise.resolve();if(i.hasError)throw i.error}return s()}function Ax(i,e,t,n){if(typeof i=="string"&&/^\.\.?\//.test(i)){if(t)for(var s in t){var r=i.slice(-s.length);if(r===s||n&&r.toLowerCase()===s.toLowerCase()){var a=t[s];return a===s?i:i.slice(0,-s.length)+a}}return i.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i,function(o,c,l,u,h){return c?e?".jsx":".js":l&&(!u||!h)?o:l+u+"."+h.toLowerCase()+"js"})}return i}var ep,ou,cu,cT,tp,hT,uT,ot=c_(()=>{ep=function(i,e){return ep=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(t,n){t.__proto__=n}||function(t,n){for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(t[s]=n[s])},ep(i,e)};ou=function(){return ou=Object.assign||function(e){for(var t,n=1,s=arguments.length;n<s;n++){t=arguments[n];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},ou.apply(this,arguments)};cu=Object.create?function(i,e,t,n){n===void 0&&(n=t);var s=Object.getOwnPropertyDescriptor(e,t);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[t]}}),Object.defineProperty(i,n,s)}:function(i,e,t,n){n===void 0&&(n=t),i[n]=e[t]};cT=Object.create?function(i,e){Object.defineProperty(i,"default",{enumerable:!0,value:e})}:function(i,e){i.default=e},tp=function(i){return tp=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},tp(i)};hT=typeof SuppressedError=="function"?SuppressedError:function(i,e,t){var n=new Error(t);return n.name="SuppressedError",n.error=i,n.suppressed=e,n};uT={__extends:tx,__assign:ou,__rest:ix,__decorate:nx,__param:sx,__esDecorate:rx,__runInitializers:ax,__propKey:ox,__setFunctionName:lx,__metadata:cx,__awaiter:hx,__generator:ux,__createBinding:cu,__exportStar:dx,__values:lu,__read:ip,__spread:fx,__spreadArrays:px,__spreadArray:mx,__await:ro,__asyncGenerator:_x,__asyncDelegator:gx,__asyncValues:xx,__makeTemplateObject:yx,__importStar:vx,__importDefault:bx,__classPrivateFieldGet:Sx,__classPrivateFieldSet:wx,__classPrivateFieldIn:Mx,__addDisposableResource:Ex,__disposeResources:Tx,__rewriteRelativeImportExtension:Ax}});var Il=be(gr=>{"use strict";Object.defineProperty(gr,"__esModule",{value:!0});gr.E_CANCELED=gr.E_ALREADY_LOCKED=gr.E_TIMEOUT=void 0;gr.E_TIMEOUT=new Error("timeout while waiting for mutex to become available");gr.E_ALREADY_LOCKED=new Error("mutex already locked");gr.E_CANCELED=new Error("request for lock canceled")});var sp=be(np=>{"use strict";Object.defineProperty(np,"__esModule",{value:!0});var Cx=(ot(),rt(at)),dT=Il(),fT=function(){function i(e,t){t===void 0&&(t=dT.E_CANCELED),this._value=e,this._cancelError=t,this._weightedQueues=[],this._weightedWaiters=[]}return i.prototype.acquire=function(e){var t=this;if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));return new Promise(function(n,s){t._weightedQueues[e-1]||(t._weightedQueues[e-1]=[]),t._weightedQueues[e-1].push({resolve:n,reject:s}),t._dispatch()})},i.prototype.runExclusive=function(e,t){return t===void 0&&(t=1),Cx.__awaiter(this,void 0,void 0,function(){var n,s,r;return Cx.__generator(this,function(a){switch(a.label){case 0:return[4,this.acquire(t)];case 1:n=a.sent(),s=n[0],r=n[1],a.label=2;case 2:return a.trys.push([2,,4,5]),[4,e(s)];case 3:return[2,a.sent()];case 4:return r(),[7];case 5:return[2]}})})},i.prototype.waitForUnlock=function(e){var t=this;if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));return new Promise(function(n){t._weightedWaiters[e-1]||(t._weightedWaiters[e-1]=[]),t._weightedWaiters[e-1].push(n),t._dispatch()})},i.prototype.isLocked=function(){return this._value<=0},i.prototype.getValue=function(){return this._value},i.prototype.setValue=function(e){this._value=e,this._dispatch()},i.prototype.release=function(e){if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));this._value+=e,this._dispatch()},i.prototype.cancel=function(){var e=this;this._weightedQueues.forEach(function(t){return t.forEach(function(n){return n.reject(e._cancelError)})}),this._weightedQueues=[]},i.prototype._dispatch=function(){for(var e,t=this._value;t>0;t--){var n=(e=this._weightedQueues[t-1])===null||e===void 0?void 0:e.shift();if(n){var s=this._value,r=t;this._value-=t,t=this._value+1,n.resolve([s,this._newReleaser(r)])}}this._drainUnlockWaiters()},i.prototype._newReleaser=function(e){var t=this,n=!1;return function(){n||(n=!0,t.release(e))}},i.prototype._drainUnlockWaiters=function(){for(var e=this._value;e>0;e--)this._weightedWaiters[e-1]&&(this._weightedWaiters[e-1].forEach(function(t){return t()}),this._weightedWaiters[e-1]=[])},i}();np.default=fT});var Px=be(rp=>{"use strict";Object.defineProperty(rp,"__esModule",{value:!0});var Rx=(ot(),rt(at)),pT=sp(),mT=function(){function i(e){this._semaphore=new pT.default(1,e)}return i.prototype.acquire=function(){return Rx.__awaiter(this,void 0,void 0,function(){var e,t;return Rx.__generator(this,function(n){switch(n.label){case 0:return[4,this._semaphore.acquire()];case 1:return e=n.sent(),t=e[1],[2,t]}})})},i.prototype.runExclusive=function(e){return this._semaphore.runExclusive(function(){return e()})},i.prototype.isLocked=function(){return this._semaphore.isLocked()},i.prototype.waitForUnlock=function(){return this._semaphore.waitForUnlock()},i.prototype.release=function(){this._semaphore.isLocked()&&this._semaphore.release()},i.prototype.cancel=function(){return this._semaphore.cancel()},i}();rp.default=mT});var ap=be(uu=>{"use strict";Object.defineProperty(uu,"__esModule",{value:!0});uu.withTimeout=void 0;var hu=(ot(),rt(at)),_T=Il();function gT(i,e,t){var n=this;return t===void 0&&(t=_T.E_TIMEOUT),{acquire:function(s){if(s!==void 0&&s<=0)throw new Error("invalid weight ".concat(s,": must be positive"));return new Promise(function(r,a){return hu.__awaiter(n,void 0,void 0,function(){var o,c,l,u,h;return hu.__generator(this,function(f){switch(f.label){case 0:o=!1,c=setTimeout(function(){o=!0,a(t)},e),f.label=1;case 1:return f.trys.push([1,3,,4]),[4,i.acquire(s)];case 2:return l=f.sent(),o?(u=Array.isArray(l)?l[1]:l,u()):(clearTimeout(c),r(l)),[3,4];case 3:return h=f.sent(),o||(clearTimeout(c),a(h)),[3,4];case 4:return[2]}})})})},runExclusive:function(s,r){return hu.__awaiter(this,void 0,void 0,function(){var a,o;return hu.__generator(this,function(c){switch(c.label){case 0:a=function(){},c.label=1;case 1:return c.trys.push([1,,7,8]),[4,this.acquire(r)];case 2:return o=c.sent(),Array.isArray(o)?(a=o[1],[4,s(o[0])]):[3,4];case 3:return[2,c.sent()];case 4:return a=o,[4,s()];case 5:return[2,c.sent()];case 6:return[3,8];case 7:return a(),[7];case 8:return[2]}})})},release:function(s){i.release(s)},cancel:function(){return i.cancel()},waitForUnlock:function(s){if(s!==void 0&&s<=0)throw new Error("invalid weight ".concat(s,": must be positive"));return new Promise(function(r,a){var o=setTimeout(function(){return a(t)},e);i.waitForUnlock(s).then(function(){clearTimeout(o),r()})})},isLocked:function(){return i.isLocked()},getValue:function(){return i.getValue()},setValue:function(s){return i.setValue(s)}}}uu.withTimeout=gT});var Ix=be(du=>{"use strict";Object.defineProperty(du,"__esModule",{value:!0});du.tryAcquire=void 0;var xT=Il(),yT=ap();function vT(i,e){return e===void 0&&(e=xT.E_ALREADY_LOCKED),(0,yT.withTimeout)(i,0,e)}du.tryAcquire=vT});var fu=be(Yn=>{"use strict";Object.defineProperty(Yn,"__esModule",{value:!0});Yn.tryAcquire=Yn.withTimeout=Yn.Semaphore=Yn.Mutex=void 0;var bT=(ot(),rt(at)),ST=Px();Object.defineProperty(Yn,"Mutex",{enumerable:!0,get:function(){return ST.default}});var wT=sp();Object.defineProperty(Yn,"Semaphore",{enumerable:!0,get:function(){return wT.default}});var MT=ap();Object.defineProperty(Yn,"withTimeout",{enumerable:!0,get:function(){return MT.withTimeout}});var ET=Ix();Object.defineProperty(Yn,"tryAcquire",{enumerable:!0,get:function(){return ET.tryAcquire}});bT.__exportStar(Il(),Yn)});var Dx=be(op=>{"use strict";Object.defineProperty(op,"__esModule",{value:!0});var Dl=[];Dl[0]=function(){return function(){}};Dl[1]=function(i,e){return typeof e>"u"?i:function(n){i(n,e)}};function TT(i){return Dl[i]||(Dl[i]=AT(i)),Dl[i]}function AT(i){for(var e="return function dispatcher"+i+`(payload) {
`,t=[],n=[],s=0;s<i;s++)t.push("cb"+s),n.push("ctx"+s),e+="    cb"+s+"(payload, ctx"+s+`);
`;return e+="};",new(Function.bind.apply(Function,[void 0].concat(t.concat(n),[e])))}var CT=function(){function i(){this.hasHandlers=!1,this._handlers=[],this._contexts=[],this._createDispatcher()}return i.prototype.addHandler=function(e,t){return this.isHandlerAttached(e,t)||(this._handlers.push(e),this._contexts.push(t),this._createDispatcher(),this._updateHasHandlers()),this},i.prototype.removeHandler=function(e,t){var n=this._getHandlerIndex(e,t);return typeof n<"u"&&(this._handlers.splice(n,1),this._contexts.splice(n,1),this._createDispatcher(),this._updateHasHandlers()),this},i.prototype.isHandlerAttached=function(e,t){return typeof this._getHandlerIndex(e,t)<"u"},i.prototype._updateHasHandlers=function(){this.hasHandlers=!!this._handlers.length},i.prototype._getHandlerIndex=function(e,t){var n=this._handlers.length,s;for(s=0;s<n&&!(this._handlers[s]===e&&this._contexts[s]===t);s++);return s<n?s:void 0},i.prototype._createDispatcher=function(){this.dispatch=TT(this._handlers.length).apply(this,this._handlers.concat(this._contexts))},i}();op.default=CT});var Si=be(lp=>{"use strict";Object.defineProperty(lp,"__esModule",{value:!0});var RT=Dx();lp.Event=RT.default});var mu=be(pu=>{"use strict";Object.defineProperty(pu,"__esModule",{value:!0});pu.default=void 0;var cp;(function(i){let e;(function(t){t.stopped="stopped",t.running="running",t.paused="paused",t.error="error"})(e=i.State||(i.State={}))})(cp||(cp={}));pu.default=cp});var Nx=be(up=>{"use strict";Object.defineProperty(up,"__esModule",{value:!0});var PT=Si(),Lx="resolve_transaction",Fx="reject_transaction",Ux="error",hp=function(){function i(e,t){t===void 0&&(t=0),this._dispatch=e,this._rpcTimeout=t,this.error=new PT.Event,this._rpcHandlers={},this._signalHandlers={},this._pendingTransactions={},this._nextTransactionId=0}return i.prototype.dispatch=function(e){var t=e;switch(t.type){case i.MessageType.signal:return this._handleSignal(t);case i.MessageType.rpc:return this._handeRpc(t);case i.MessageType.internal:return this._handleInternal(t);default:this._raiseError("invalid message type "+t.type)}},i.prototype.rpc=function(e,t,n){var s=this,r=this._nextTransactionId++;return this._dispatch({type:i.MessageType.rpc,transactionId:r,id:e,payload:t},n||void 0),new Promise(function(a,o){var c=s._pendingTransactions[r]={id:r,resolve:a,reject:o};s._rpcTimeout>0&&(s._pendingTransactions[r].timeoutHandle=setTimeout(function(){return s._transactionTimeout(c)},s._rpcTimeout))})},i.prototype.signal=function(e,t,n){return this._dispatch({type:i.MessageType.signal,id:e,payload:t},n||void 0),this},i.prototype.registerRpcHandler=function(e,t){if(this._rpcHandlers[e])throw new Error("rpc handler for "+e+" already registered");return this._rpcHandlers[e]=t,this},i.prototype.registerSignalHandler=function(e,t){return this._signalHandlers[e]||(this._signalHandlers[e]=[]),this._signalHandlers[e].push(t),this},i.prototype.deregisterRpcHandler=function(e,t){return this._rpcHandlers[e]&&delete this._rpcHandlers[e],this},i.prototype.deregisterSignalHandler=function(e,t){return this._signalHandlers[e]&&(this._signalHandlers[e]=this._signalHandlers[e].filter(function(n){return t!==n})),this},i.prototype._raiseError=function(e){this.error.dispatch(new Error(e)),this._dispatch({type:i.MessageType.internal,id:Ux,payload:e})},i.prototype._handleSignal=function(e){if(!this._signalHandlers[e.id])return this._raiseError("invalid signal "+e.id);this._signalHandlers[e.id].forEach(function(t){return t(e.payload)})},i.prototype._handeRpc=function(e){var t=this;if(!this._rpcHandlers[e.id])return this._raiseError("invalid rpc "+e.id);Promise.resolve(this._rpcHandlers[e.id](e.payload)).then(function(n){return t._dispatch({type:i.MessageType.internal,id:Lx,transactionId:e.transactionId,payload:n})},function(n){return t._dispatch({type:i.MessageType.internal,id:Fx,transactionId:e.transactionId,payload:n})})},i.prototype._handleInternal=function(e){var t=typeof e.transactionId<"u"?this._pendingTransactions[e.transactionId]:void 0;switch(e.id){case Lx:if(!t||typeof e.transactionId>"u")return this._raiseError("no pending transaction with id "+e.transactionId);t.resolve(e.payload),this._clearTransaction(this._pendingTransactions[e.transactionId]);break;case Fx:if(!t||typeof e.transactionId>"u")return this._raiseError("no pending transaction with id "+e.transactionId);this._pendingTransactions[e.transactionId].reject(e.payload),this._clearTransaction(this._pendingTransactions[e.transactionId]);break;case Ux:this.error.dispatch(new Error("remote error: "+e.payload));break;default:this._raiseError("unhandled internal message "+e.id);break}},i.prototype._transactionTimeout=function(e){e.reject("transaction timed out"),this._raiseError("transaction "+e.id+" timed out"),delete this._pendingTransactions[e.id]},i.prototype._clearTransaction=function(e){typeof e.timeoutHandle<"u"&&clearTimeout(e.timeoutHandle),delete this._pendingTransactions[e.id]},i}();(function(i){var e;(function(t){t[t.signal=0]="signal",t[t.rpc=1]="rpc",t[t.internal=2]="internal"})(e=i.MessageType||(i.MessageType={}))})(hp||(hp={}));up.default=hp});var Ox=be(dp=>{"use strict";Object.defineProperty(dp,"__esModule",{value:!0});var IT=Nx();dp.RpcProvider=IT.default});var Bx=be(_u=>{"use strict";Object.defineProperty(_u,"__esModule",{value:!0});_u.default=void 0;var fp=class{constructor(e,t,n,s,r){if(this._videoProxy=e,this._controlProxy=t,this._waveformChannels=n,this._pcmChannel=s,this._asyncIOProxy=r,this._config=null,this._waveformChannels.length!==2)throw new Error(`invalid channel count ${this._waveformChannels.length}`)}setConfig(e){this._config=e}getConfig(){return this._config}getVideo(){return this._videoProxy}getJoystick(e){return this._controlProxy.getJoystick(e)}getControlPanel(){return this._controlProxy.getControlPanel()}getPaddle(e){return this._controlProxy.getPaddle(e)}getWaveformChannels(){return this._waveformChannels}getPCMChannel(){return this._pcmChannel}getVideoProxy(){return this._videoProxy}getAsyncIO(){return this._asyncIOProxy}};_u.default=fp});var kx=be(gu=>{"use strict";Object.defineProperty(gu,"__esModule",{value:!0});gu.default=void 0;var pp=class{constructor(e,t,n){this._value=e,this._releaseCB=t,this._disposeCB=n,this._isAvailable=!1,this._isDisposed=!1}adopt(e){this._value=e}get(){return this._value}release(){this._releaseCB(this)}dispose(){this._disposeCB(this)}};gu.default=pp});var _p=be(xu=>{"use strict";Object.defineProperty(xu,"__esModule",{value:!0});xu.default=void 0;var DT=(ot(),rt(at)),zx=Si(),LT=DT.__importDefault(kx()),mp=class{constructor(e){this._factory=e,this.event={release:new zx.Event,dispose:new zx.Event},this._pool=[],this._poolSize=0}get(){let e;if(this._poolSize===0){let t=this._factory();e=new LT.default(t,n=>this._releaseMember(n),n=>this._disposeMember(n))}else e=this._pool[--this._poolSize],e._isAvailable=!1;return e}_releaseMember(e){if(e._isAvailable)throw new Error("Trying to release an already released pool member");if(e._isDisposed)throw new Error("Trying to release an already disposed pool member");let t=this._poolSize++;this._pool[t]=e,e._isAvailable=!0,e._poolPosition=t,this.event.release.dispatch(e.get())}_disposeMember(e){if(e._isDisposed)throw new Error("Trying to dispose of an already disposed pool member");e._isAvailable&&(this._poolSize>1&&(this._pool[e._poolPosition]=this._pool[this._poolSize-1]),this._poolSize--),e._isDisposed=!0,this.event.dispose.dispatch(e.get())}};xu.default=mp});var oa=be(xr=>{"use strict";Object.defineProperty(xr,"__esModule",{value:!0});xr.SIGNAL_TYPE=xr.RPC_TYPE=void 0;xr.RPC_TYPE={emulationPause:"emulation/pause",emulationReset:"emulation/reset",emulationResume:"emulation/resume",emulationSetRateLimit:"emulation/setRateLimit",emulationStart:"emulation/start",emulationStop:"emulation/stop",emulationFetchLastError:"emulation/fetchLastError",getVideoParameters:"video/getParameters",getWaveformAudioParameters:i=>`audio/waveform/getParameters/${i}`,getPCMAudioParameters:i=>`audio/pcm/getParameters/${i}`,setup:"/setup"};Object.freeze(xr.RPC_TYPE);xr.SIGNAL_TYPE={emulationError:"emulation/error",emulationFrequencyUpdate:"emulation/frequencyUpdate",videoNewFrame:"video/newFrame",videoReturnSurface:"video/returnSurface",controlStateUpdate:"control/stateUpdate",waveformAudioVolumeChange:"audio/waveform/volumeChange",waveformAudioBufferChange:"audio/waveform/bufferChange",pcmAudioNewFrame:i=>`audio/pcm/newFrame/${i}`,pcmAudioTogglePause:i=>`audio/pcm/togglePause/${i}`,pcmAudioReturnFrame:i=>`audio/pcm/returnFrame/${i}`,audioStop:"audio/stop",messageFromAsyncIO:"asyncIO/messageFrom",messageToAsyncIO:"asyncIO/messageTo"};Object.freeze(xr.SIGNAL_TYPE)});var Vx=be(yu=>{"use strict";Object.defineProperty(yu,"__esModule",{value:!0});yu.default=void 0;var Hx=(ot(),rt(at)),FT=Si(),UT=Hx.__importDefault(_p()),gp=oa(),xp=class i{constructor(e){this._rpc=e,this.newFrame=new FT.Event,this._framePool=new UT.default(()=>null),this._frameMap=null,this._active=!1,this._width=0,this._height=0,this._framePool.event.release.addHandler(i._onDisposeFrame,this)}init(){this._rpc.registerSignalHandler(gp.SIGNAL_TYPE.videoNewFrame,this._onNewFrame.bind(this))}start(){return Hx.__awaiter(this,void 0,void 0,function*(){this._active&&this.stop();let e=yield this._rpc.rpc(gp.RPC_TYPE.getVideoParameters);this._active=!0,this._width=e.width,this._height=e.height,this._frameMap=new WeakMap})}stop(){this._active=!1}getWidth(){return this._width}getHeight(){return this._height}static _onDisposeFrame(e,t){if(!t._active)return;if(!t._frameMap.has(e)){console.warn("unknown imageData returned to proxy");return}let n=t._frameMap.get(e);t._frameMap.delete(e),t._rpc.signal(gp.SIGNAL_TYPE.videoReturnSurface,{id:n,buffer:e.data.buffer},[e.data.buffer])}_onNewFrame(e){if(!this._active){console.warn("video proxy deactivated: ignoring frame");return}if(this._width!==e.width||this._height!==e.height){console.warn("surface dimensions do not match; ignoring frame");return}let t=this._framePool.get(),n=new ImageData(new Uint8ClampedArray(e.buffer),e.width,e.height);t.adopt(n),this._frameMap.set(n,e.id),this.newFrame.dispatch(t)}};yu.default=xp});var vu=be(vp=>{"use strict";Object.defineProperty(vp,"__esModule",{value:!0});var Gx=Si(),yp=class{constructor(e=!1){this._state=e,this.stateChanged=new Gx.Event,this.beforeRead=new Gx.Event}read(){return this.beforeRead.dispatch(this),this._state}peek(){return this._state}toggle(e){this._state!==e&&(this._state=e,this.stateChanged.dispatch(e))}};vp.default=yp});var Wx=be(Sp=>{"use strict";Object.defineProperty(Sp,"__esModule",{value:!0});var NT=(ot(),rt(at)),Ll=NT.__importDefault(vu()),bp=class{constructor(){this._left=new Ll.default,this._right=new Ll.default,this._up=new Ll.default,this._down=new Ll.default,this._fire=new Ll.default}getLeft(){return this._left}getRight(){return this._right}getUp(){return this._up}getDown(){return this._down}getFire(){return this._fire}};Sp.default=bp});var qx=be(bu=>{"use strict";Object.defineProperty(bu,"__esModule",{value:!0});bu.default=void 0;var OT=(ot(),rt(at)),Fl=OT.__importDefault(vu()),wp=class{constructor(){this._selectSwitch=new Fl.default,this._resetButton=new Fl.default,this._colorSwitch=new Fl.default,this._difficutlyP0=new Fl.default,this._difficutlyP1=new Fl.default}getSelectSwitch(){return this._selectSwitch}getResetButton(){return this._resetButton}getColorSwitch(){return this._colorSwitch}getDifficultySwitchP0(){return this._difficutlyP0}getDifficultySwitchP1(){return this._difficutlyP1}};bu.default=wp});var Xx=be(Ep=>{"use strict";Object.defineProperty(Ep,"__esModule",{value:!0});var BT=(ot(),rt(at)),kT=Si(),zT=BT.__importDefault(vu()),Mp=class{constructor(){this.valueChanged=new kT.Event,this._fireSwitch=new zT.default,this._value=.5}setValue(e){this._value=e,this.valueChanged.dispatch(e)}getValue(){return this._value}getFire(){return this._fireSwitch}};Ep.default=Mp});var Yx=be(Su=>{"use strict";Object.defineProperty(Su,"__esModule",{value:!0});Su.default=void 0;var Ap=(ot(),rt(at)),HT=Ap.__importDefault(Wx()),VT=Ap.__importDefault(qx()),GT=Ap.__importDefault(Xx()),WT=oa(),Tp=class i{constructor(e){this._rpc=e,this._joysticks=new Array(2),this._paddles=new Array(4),this._controlPanel=new VT.default;for(let t=0;t<2;t++)this._joysticks[t]=new HT.default;for(let t=0;t<4;t++)this._paddles[t]=new GT.default}sendUpdate(){this._rpc.signal(WT.SIGNAL_TYPE.controlStateUpdate,{joystickState:this._joysticks.map(i._joystickState),paddleState:this._paddles.map(i._paddleState),controlPanelState:i._controlPanelState(this._controlPanel)})}getJoystick(e){if(e<0||e>1)throw new Error(`invalid joystick index ${e}`);return this._joysticks[e]}getControlPanel(){return this._controlPanel}getPaddle(e){if(e<0||e>3)throw new Error(`invalid paddle index ${e}`);return this._paddles[e]}static _joystickState(e){return{up:e.getUp().read(),down:e.getDown().read(),left:e.getLeft().read(),right:e.getRight().read(),fire:e.getFire().read()}}static _paddleState(e){return{value:e.getValue(),fire:e.getFire().read()}}static _controlPanelState(e){return{difficulty0:e.getDifficultySwitchP0().read(),difficulty1:e.getDifficultySwitchP1().read(),select:e.getSelectSwitch().read(),reset:e.getResetButton().read(),color:e.getColorSwitch().read()}}};Su.default=Tp});var Kt=be(wu=>{"use strict";Object.defineProperty(wu,"__esModule",{value:!0});wu.default=void 0;var Cp;(function(i){class e{constructor(){this.a=0,this.x=0,this.y=0,this.s=0,this.p=0,this.flags=0,this.irq=!1,this.nmi=!1}}i.State=e})(Cp||(Cp={}));wu.default=Cp});var ai=be(Pp=>{"use strict";Object.defineProperty(Pp,"__esModule",{value:!0});var Rp=class{constructor(){this.cycleType=0,this.address=0,this.value=0,this.pollInterrupts=!1,this.nextStep=null}read(e,t){return this.cycleType=0,this.address=t,this.nextStep=e,this}write(e,t,n){return this.cycleType=1,this.address=t,this.value=n,this.nextStep=e,this}poll(e){return this.pollInterrupts=e,this}};Pp.default=Rp});var oi=be(ao=>{"use strict";Object.defineProperty(ao,"__esModule",{value:!0});ao.Immutable=ao.freezeImmutables=void 0;var Mu=Symbol("immutable properties");function qT(i){let e=i[Mu];if(e)for(let t of e)Object.defineProperty(i,t,{writable:!1,configurable:!1})}ao.freezeImmutables=qT;function XT(i,e){i[Mu]||Object.defineProperty(i,Mu,{value:[],writable:!1,enumerable:!1}),i[Mu].push(e)}ao.Immutable=XT});var jx=be(Eu=>{"use strict";Object.defineProperty(Eu,"__esModule",{value:!0});Eu.boot=void 0;var ti=(ot(),rt(at)),YT=ti.__importDefault(Kt()),jT=ti.__importDefault(ai()),jn=oi(),vn=class{constructor(e){this.reset=()=>this._result.read(this._pre1Step,255),this._pre1Step=()=>this._result.read(this._pre2Step,255),this._pre2Step=()=>this._result.read(this._stack1Step,256),this._stack1Step=()=>this._result.read(this._stack2Step,511),this._stack2Step=()=>(this._state.s=253,this._result.read(this._stack3Step,510)),this._stack3Step=()=>this._result.read(this._readTargetLoStep,65532),this._readTargetLoStep=t=>(this._targetAddress=t,this._result.read(this._readTargetHiStep,65533)),this._readTargetHiStep=t=>(this._targetAddress|=t<<8,this._state.p=this._targetAddress,null),this._targetAddress=0,this._result=new jT.default,this._state=e,(0,jn.freezeImmutables)(this)}};ti.__decorate([jn.Immutable,ti.__metadata("design:type",Object)],vn.prototype,"reset",void 0);ti.__decorate([jn.Immutable,ti.__metadata("design:type",Object)],vn.prototype,"_pre1Step",void 0);ti.__decorate([jn.Immutable,ti.__metadata("design:type",Object)],vn.prototype,"_pre2Step",void 0);ti.__decorate([jn.Immutable,ti.__metadata("design:type",Object)],vn.prototype,"_stack1Step",void 0);ti.__decorate([jn.Immutable,ti.__metadata("design:type",Object)],vn.prototype,"_stack2Step",void 0);ti.__decorate([jn.Immutable,ti.__metadata("design:type",Object)],vn.prototype,"_stack3Step",void 0);ti.__decorate([jn.Immutable,ti.__metadata("design:type",Object)],vn.prototype,"_readTargetLoStep",void 0);ti.__decorate([jn.Immutable,ti.__metadata("design:type",Object)],vn.prototype,"_readTargetHiStep",void 0);ti.__decorate([jn.Immutable,ti.__metadata("design:type",Object)],vn.prototype,"_result",void 0);ti.__decorate([jn.Immutable,ti.__metadata("design:type",YT.default.State)],vn.prototype,"_state",void 0);var $T=i=>new vn(i);Eu.boot=$T});var $x=be(yr=>{"use strict";Object.defineProperty(yr,"__esModule",{value:!0});yr.nmi=yr.irq=yr.brk=void 0;var $t=(ot(),rt(at)),JT=$t.__importDefault(Kt()),ZT=$t.__importDefault(ai()),Rn=oi(),zi=class{constructor(e,t,n){this.reset=()=>this._result.read(this._dummyRead,this._state.p),this._dummyRead=()=>(this._isBrk&&(this._state.p=this._state.p+1&65535),this._result.write(this._pushPch,256+this._state.s,this._state.p>>>8)),this._pushPch=()=>(this._state.s=this._state.s-1&255,this._result.write(this._pushPcl,256+this._state.s,this._state.p&255).poll(!0)),this._pushPcl=()=>(this._state.s=this._state.s-1&255,this._vector=this._state.nmi?65530:this._defaultVector,this._result.write(this._pushFlags,256+this._state.s,this._isBrk?this._state.flags|16:this._state.flags&-17)),this._pushFlags=()=>(this._state.s=this._state.s-1&255,this._result.read(this._fetchPcl,this._vector)),this._fetchPcl=s=>(this._state.flags|=4,this._state.p=s,this._result.read(this._fetchPch,++this._vector)),this._fetchPch=s=>(this._state.p=this._state.p|s<<8,this._state.nmi=this._state.irq=!1,null),this._vector=0,this._result=new ZT.default,this._state=e,this._defaultVector=t,this._isBrk=n,(0,Rn.freezeImmutables)(this)}};$t.__decorate([Rn.Immutable,$t.__metadata("design:type",Object)],zi.prototype,"reset",void 0);$t.__decorate([Rn.Immutable,$t.__metadata("design:type",Object)],zi.prototype,"_dummyRead",void 0);$t.__decorate([Rn.Immutable,$t.__metadata("design:type",Object)],zi.prototype,"_pushPch",void 0);$t.__decorate([Rn.Immutable,$t.__metadata("design:type",Object)],zi.prototype,"_pushPcl",void 0);$t.__decorate([Rn.Immutable,$t.__metadata("design:type",Object)],zi.prototype,"_pushFlags",void 0);$t.__decorate([Rn.Immutable,$t.__metadata("design:type",Object)],zi.prototype,"_fetchPcl",void 0);$t.__decorate([Rn.Immutable,$t.__metadata("design:type",Object)],zi.prototype,"_fetchPch",void 0);$t.__decorate([Rn.Immutable,$t.__metadata("design:type",Object)],zi.prototype,"_result",void 0);$t.__decorate([Rn.Immutable,$t.__metadata("design:type",JT.default.State)],zi.prototype,"_state",void 0);$t.__decorate([Rn.Immutable,$t.__metadata("design:type",Number)],zi.prototype,"_defaultVector",void 0);$t.__decorate([Rn.Immutable,$t.__metadata("design:type",Boolean)],zi.prototype,"_isBrk",void 0);var KT=i=>new zi(i,65534,!0);yr.brk=KT;var QT=i=>new zi(i,65534,!1);yr.irq=QT;var eA=i=>new zi(i,65530,!1);yr.nmi=eA});var Dp=be(ds=>{"use strict";Object.defineProperty(ds,"__esModule",{value:!0});ds.irq=ds.nmi=ds.brk=ds.boot=void 0;var tA=jx();Object.defineProperty(ds,"boot",{enumerable:!0,get:function(){return tA.boot}});var Ip=$x();Object.defineProperty(ds,"brk",{enumerable:!0,get:function(){return Ip.brk}});Object.defineProperty(ds,"nmi",{enumerable:!0,get:function(){return Ip.nmi}});Object.defineProperty(ds,"irq",{enumerable:!0,get:function(){return Ip.irq}})});var Lp=be(oo=>{"use strict";Object.defineProperty(oo,"__esModule",{value:!0});oo.default=void 0;var Bs=class{constructor(e,t,n=t){this.operation=e,this.addressingMode=t,this.effectiveAddressingMode=n}getSize(){switch(this.effectiveAddressingMode){case 1:case 2:case 6:case 9:case 8:case 11:case 5:return 2;case 3:case 7:case 10:case 4:return 3;default:return 1}}};oo.default=Bs;(function(i){let e;(function(t){t[t.adc=0]="adc",t[t.and=1]="and",t[t.asl=2]="asl",t[t.bcc=3]="bcc",t[t.bcs=4]="bcs",t[t.beq=5]="beq",t[t.bit=6]="bit",t[t.bmi=7]="bmi",t[t.bne=8]="bne",t[t.bpl=9]="bpl",t[t.brk=10]="brk",t[t.bvc=11]="bvc",t[t.bvs=12]="bvs",t[t.clc=13]="clc",t[t.cld=14]="cld",t[t.cli=15]="cli",t[t.clv=16]="clv",t[t.cmp=17]="cmp",t[t.cpx=18]="cpx",t[t.cpy=19]="cpy",t[t.dec=20]="dec",t[t.dex=21]="dex",t[t.dey=22]="dey",t[t.eor=23]="eor",t[t.inc=24]="inc",t[t.inx=25]="inx",t[t.iny=26]="iny",t[t.jmp=27]="jmp",t[t.jsr=28]="jsr",t[t.lda=29]="lda",t[t.ldx=30]="ldx",t[t.ldy=31]="ldy",t[t.lsr=32]="lsr",t[t.nop=33]="nop",t[t.ora=34]="ora",t[t.pha=35]="pha",t[t.php=36]="php",t[t.pla=37]="pla",t[t.plp=38]="plp",t[t.rol=39]="rol",t[t.ror=40]="ror",t[t.rti=41]="rti",t[t.rts=42]="rts",t[t.sbc=43]="sbc",t[t.sec=44]="sec",t[t.sed=45]="sed",t[t.sei=46]="sei",t[t.sta=47]="sta",t[t.stx=48]="stx",t[t.sty=49]="sty",t[t.tax=50]="tax",t[t.tay=51]="tay",t[t.tsx=52]="tsx",t[t.txa=53]="txa",t[t.txs=54]="txs",t[t.tya=55]="tya",t[t.dop=56]="dop",t[t.top=57]="top",t[t.alr=58]="alr",t[t.axs=59]="axs",t[t.dcp=60]="dcp",t[t.lax=61]="lax",t[t.arr=62]="arr",t[t.slo=63]="slo",t[t.aax=64]="aax",t[t.lar=65]="lar",t[t.isc=66]="isc",t[t.aac=67]="aac",t[t.atx=68]="atx",t[t.rra=69]="rra",t[t.rla=70]="rla",t[t.invalid=71]="invalid"})(e=i.OperationMap||(i.OperationMap={})),i.opcodes=new Array(256)})(Bs||(Bs={}));oo.default=Bs;(function(i){let e;(function(t){for(let o=0;o<256;o++)i.opcodes[o]=new i(71,12);let n,s,r;for(let o=0;o<8;o++){switch(o){case 0:n=34;break;case 1:n=1;break;case 2:n=23;break;case 3:n=0;break;case 4:n=47;break;case 5:n=29;break;case 6:n=17;break;case 7:n=43;break}for(let c=0;c<8;c++){switch(c){case 0:s=8;break;case 1:s=2;break;case 2:s=1;break;case 3:s=3;break;case 4:s=11;break;case 5:s=6;break;case 6:s=10;break;case 7:s=7;break}n===47&&s===1&&(s=12),n!==71&&s!==12&&(r=o<<5|c<<2|1,i.opcodes[r]=new i(n,s))}}function a(o,c,l,u){if(i.opcodes[o].operation!==71)throw new Error("entry for opcode "+o+" already exists");i.opcodes[o]=new i(c,l,u)}a(6,2,2),a(10,2,0),a(14,2,3),a(22,2,6),a(30,2,7),a(38,39,2),a(42,39,0),a(46,39,3),a(54,39,6),a(62,39,7),a(70,32,2),a(74,32,0),a(78,32,3),a(86,32,6),a(94,32,7),a(102,40,2),a(106,40,0),a(110,40,3),a(118,40,6),a(126,40,7),a(134,48,2),a(142,48,3),a(150,48,9),a(162,30,1),a(166,30,2),a(174,30,3),a(182,30,9),a(190,30,10),a(198,20,2),a(206,20,3),a(214,20,6),a(222,20,7),a(230,24,2),a(238,24,3),a(246,24,6),a(254,24,7),a(36,6,2),a(44,6,3),a(76,27,3),a(108,27,4),a(132,49,2),a(140,49,3),a(148,49,6),a(160,31,1),a(164,31,2),a(172,31,3),a(180,31,6),a(188,31,7),a(192,19,1),a(196,19,2),a(204,19,3),a(224,18,1),a(228,18,2),a(236,18,3),a(16,9,5),a(48,7,5),a(80,11,5),a(112,12,5),a(144,3,5),a(176,4,5),a(208,8,5),a(240,5,5),a(0,10,0),a(32,28,0,3),a(64,41,0),a(96,42,0),a(8,36,0),a(40,38,0),a(72,35,0),a(104,37,0),a(136,22,0),a(168,51,0),a(200,26,0),a(232,25,0),a(24,13,0),a(56,44,0),a(88,15,0),a(120,46,0),a(152,55,0),a(184,16,0),a(216,14,0),a(248,45,0),a(138,53,0),a(154,54,0),a(170,50,0),a(186,52,0),a(202,21,0),a(234,33,0),a(26,33,0),a(58,33,0),a(90,33,0),a(122,33,0),a(218,33,0),a(250,33,0),a(4,56,2),a(20,56,6),a(52,56,6),a(68,56,2),a(84,56,6),a(100,56,2),a(116,56,6),a(128,56,1),a(130,56,1),a(137,56,1),a(194,56,1),a(212,56,6),a(226,56,1),a(244,56,6),a(12,57,3),a(28,57,7),a(60,57,7),a(92,57,7),a(124,57,7),a(220,57,7),a(252,57,7),a(235,43,1),a(75,58,1),a(203,59,1),a(199,60,2),a(215,60,6),a(207,60,3),a(223,60,7),a(219,60,10),a(195,60,8),a(211,60,11),a(167,61,2),a(183,61,9),a(175,61,3),a(191,61,10),a(163,61,8),a(179,61,11),a(107,62,1),a(7,63,2),a(23,63,6),a(15,63,3),a(31,63,7),a(27,63,10),a(3,63,8),a(19,63,11),a(135,64,2),a(151,64,9),a(131,64,8),a(143,64,3),a(187,65,10),a(231,66,2),a(247,66,6),a(239,66,3),a(255,66,7),a(251,66,10),a(227,66,8),a(243,66,11),a(11,67,1),a(43,67,1),a(171,68,1),a(103,69,2),a(119,69,6),a(111,69,3),a(127,69,7),a(123,69,10),a(99,69,8),a(115,69,11),a(39,70,2),a(55,70,6),a(47,70,3),a(63,70,7),a(59,70,10),a(35,70,8),a(51,70,11)})(e=i.__init||(i.__init={}))})(Bs||(Bs={}));oo.default=Bs});var Jx=be(Tu=>{"use strict";Object.defineProperty(Tu,"__esModule",{value:!0});Tu.absolute=void 0;var ln=(ot(),rt(at)),iA=ln.__importDefault(Kt()),nA=ln.__importDefault(ai()),la=oi(),ks=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchLo,this._state.p),this._fetchLo=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._result.read(this._fetchHi,this._state.p)),this._fetchHi=n=>(this._operand|=n<<8,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new nA.default,this._state=e,this._next=t,(0,la.freezeImmutables)(this)}};ln.__decorate([la.Immutable,ln.__metadata("design:type",Object)],ks.prototype,"reset",void 0);ln.__decorate([la.Immutable,ln.__metadata("design:type",Object)],ks.prototype,"_fetchLo",void 0);ln.__decorate([la.Immutable,ln.__metadata("design:type",Object)],ks.prototype,"_fetchHi",void 0);ln.__decorate([la.Immutable,ln.__metadata("design:type",Object)],ks.prototype,"_result",void 0);ln.__decorate([la.Immutable,ln.__metadata("design:type",iA.default.State)],ks.prototype,"_state",void 0);ln.__decorate([la.Immutable,ln.__metadata("design:type",Function)],ks.prototype,"_next",void 0);var sA=(i,e)=>new ks(i,e);Tu.absolute=sA});var Zx=be(lo=>{"use strict";Object.defineProperty(lo,"__esModule",{value:!0});lo.absoluteY=lo.absoluteX=void 0;var Vt=(ot(),rt(at)),Fp=Vt.__importDefault(Kt()),rA=Vt.__importDefault(ai()),Pn=oi(),Fi=class i{constructor(e,t,n=()=>null,s=!1){this.reset=()=>this._result.read(this._fetchLo,this._state.p),this._fetchLo=r=>(this._operand=r,this._state.p=this._state.p+1&65535,this._result.read(this._fetchHi,this._state.p)),this._fetchHi=r=>{this._operand|=r<<8,this._state.p=this._state.p+1&65535;let a=this._indexExtractor(this._state);return this._carry=(this._operand&255)+a>255,this._operand=this._operand&65280|this._operand+a&255,this._carry||this._writeOp?this._result.read(this._dereferenceAndCarry,this._operand):this._next(this._operand,this._state)},this._dereferenceAndCarry=r=>(this._carry&&(this._operand=this._operand+256&65535),this._next(this._operand,this._state)),this._operand=0,this._carry=!1,this._result=new rA.default,this._state=e,this._indexExtractor=t,this._next=n,this._writeOp=s,(0,Pn.freezeImmutables)(this)}static absoluteX(e,t,n){return new i(e,s=>s.x,t,n)}static absoluteY(e,t,n){return new i(e,s=>s.y,t,n)}};Vt.__decorate([Pn.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"reset",void 0);Vt.__decorate([Pn.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_fetchLo",void 0);Vt.__decorate([Pn.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_fetchHi",void 0);Vt.__decorate([Pn.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_dereferenceAndCarry",void 0);Vt.__decorate([Pn.Immutable,Vt.__metadata("design:type",Object)],Fi.prototype,"_result",void 0);Vt.__decorate([Pn.Immutable,Vt.__metadata("design:type",Fp.default.State)],Fi.prototype,"_state",void 0);Vt.__decorate([Pn.Immutable,Vt.__metadata("design:type",Function)],Fi.prototype,"_indexExtractor",void 0);Vt.__decorate([Pn.Immutable,Vt.__metadata("design:type",Function)],Fi.prototype,"_next",void 0);Vt.__decorate([Pn.Immutable,Vt.__metadata("design:type",Boolean)],Fi.prototype,"_writeOp",void 0);Vt.__decorate([Pn.Immutable,Vt.__metadata("design:type",Function),Vt.__metadata("design:paramtypes",[Fp.default.State,Function,Boolean]),Vt.__metadata("design:returntype",Fi)],Fi,"absoluteX",null);Vt.__decorate([Pn.Immutable,Vt.__metadata("design:type",Function),Vt.__metadata("design:paramtypes",[Fp.default.State,Function,Boolean]),Vt.__metadata("design:returntype",Fi)],Fi,"absoluteY",null);var aA=(i,e,t)=>Fi.absoluteX(i,e,t);lo.absoluteX=aA;var oA=(i,e,t)=>Fi.absoluteY(i,e,t);lo.absoluteY=oA});var Kx=be(Au=>{"use strict";Object.defineProperty(Au,"__esModule",{value:!0});Au.dereference=void 0;var In=(ot(),rt(at)),lA=In.__importDefault(ai()),co=oi(),cA=In.__importDefault(Kt()),vr=class{constructor(e,t=()=>null){this.reset=n=>this._result.read(this._dereference,n),this._dereference=n=>this._next(n,this._state),this._result=new lA.default,this._next=t,this._state=e,(0,co.freezeImmutables)(this)}};In.__decorate([co.Immutable,In.__metadata("design:type",Object)],vr.prototype,"reset",void 0);In.__decorate([co.Immutable,In.__metadata("design:type",Object)],vr.prototype,"_dereference",void 0);In.__decorate([co.Immutable,In.__metadata("design:type",Object)],vr.prototype,"_result",void 0);In.__decorate([co.Immutable,In.__metadata("design:type",cA.default.State)],vr.prototype,"_state",void 0);In.__decorate([co.Immutable,In.__metadata("design:type",Function)],vr.prototype,"_next",void 0);var hA=(i,e)=>new vr(i,e);Au.dereference=hA});var Qx=be(Cu=>{"use strict";Object.defineProperty(Cu,"__esModule",{value:!0});Cu.immediate=void 0;var Dn=(ot(),rt(at)),uA=Dn.__importDefault(Kt()),dA=Dn.__importDefault(ai()),ho=oi(),br=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchOperand,this._state.p),this._fetchOperand=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new dA.default,this._state=e,this._next=t,(0,ho.freezeImmutables)(this)}};Dn.__decorate([ho.Immutable,Dn.__metadata("design:type",Object)],br.prototype,"reset",void 0);Dn.__decorate([ho.Immutable,Dn.__metadata("design:type",Object)],br.prototype,"_fetchOperand",void 0);Dn.__decorate([ho.Immutable,Dn.__metadata("design:type",Object)],br.prototype,"_result",void 0);Dn.__decorate([ho.Immutable,Dn.__metadata("design:type",uA.default.State)],br.prototype,"_state",void 0);Dn.__decorate([ho.Immutable,Dn.__metadata("design:type",Function)],br.prototype,"_next",void 0);var fA=(i,e)=>new br(i,e);Cu.immediate=fA});var ey=be(Ru=>{"use strict";Object.defineProperty(Ru,"__esModule",{value:!0});Ru.indexedIndirectX=void 0;var wi=(ot(),rt(at)),pA=wi.__importDefault(Kt()),mA=wi.__importDefault(ai()),zs=oi(),$n=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=n=>(this._address=n,this._state.p=this._state.p+1&65535,this._result.read(this._addIndex,this._address)),this._addIndex=n=>(this._address=this._address+this._state.x&255,this._result.read(this._fetchLo,this._address)),this._fetchLo=n=>(this._operand=n,this._address=this._address+1&255,this._result.read(this._fetchHi,this._address)),this._fetchHi=n=>(this._operand|=n<<8,this._next(this._operand,this._state)),this._operand=0,this._address=0,this._result=new mA.default,this._state=e,this._next=t,(0,zs.freezeImmutables)(this)}};wi.__decorate([zs.Immutable,wi.__metadata("design:type",Object)],$n.prototype,"reset",void 0);wi.__decorate([zs.Immutable,wi.__metadata("design:type",Object)],$n.prototype,"_fetchAddress",void 0);wi.__decorate([zs.Immutable,wi.__metadata("design:type",Object)],$n.prototype,"_addIndex",void 0);wi.__decorate([zs.Immutable,wi.__metadata("design:type",Object)],$n.prototype,"_fetchLo",void 0);wi.__decorate([zs.Immutable,wi.__metadata("design:type",Object)],$n.prototype,"_fetchHi",void 0);wi.__decorate([zs.Immutable,wi.__metadata("design:type",Object)],$n.prototype,"_result",void 0);wi.__decorate([zs.Immutable,wi.__metadata("design:type",pA.default.State)],$n.prototype,"_state",void 0);wi.__decorate([zs.Immutable,wi.__metadata("design:type",Function)],$n.prototype,"_next",void 0);var _A=(i,e)=>new $n(i,e);Ru.indexedIndirectX=_A});var ty=be(Pu=>{"use strict";Object.defineProperty(Pu,"__esModule",{value:!0});Pu.indirectIndexedY=void 0;var hi=(ot(),rt(at)),gA=hi.__importDefault(Kt()),xA=hi.__importDefault(ai()),fs=oi(),Ln=class{constructor(e,t=()=>null,n){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=s=>(this._address=s,this._state.p=this._state.p+1&65535,this._result.read(this._fetchLo,this._address)),this._fetchLo=s=>(this._operand=s,this._address=this._address+1&255,this._result.read(this._fetchHi,this._address)),this._fetchHi=s=>(this._operand|=s<<8,this._carry=(this._operand&255)+this._state.y>255,this._operand=this._operand&65280|this._operand+this._state.y&255,this._carry||this._writeOp?this._result.read(this._dereferenceAndCarry,this._operand):this._next(this._operand,this._state)),this._dereferenceAndCarry=s=>(this._carry&&(this._operand=this._operand+256&65535),this._next(this._operand,this._state)),this._operand=0,this._address=0,this._carry=!1,this._result=new xA.default,this._state=e,this._next=t,this._writeOp=n,(0,fs.freezeImmutables)(this)}};hi.__decorate([fs.Immutable,hi.__metadata("design:type",Object)],Ln.prototype,"reset",void 0);hi.__decorate([fs.Immutable,hi.__metadata("design:type",Object)],Ln.prototype,"_fetchAddress",void 0);hi.__decorate([fs.Immutable,hi.__metadata("design:type",Object)],Ln.prototype,"_fetchLo",void 0);hi.__decorate([fs.Immutable,hi.__metadata("design:type",Object)],Ln.prototype,"_fetchHi",void 0);hi.__decorate([fs.Immutable,hi.__metadata("design:type",Object)],Ln.prototype,"_dereferenceAndCarry",void 0);hi.__decorate([fs.Immutable,hi.__metadata("design:type",Object)],Ln.prototype,"_result",void 0);hi.__decorate([fs.Immutable,hi.__metadata("design:type",gA.default.State)],Ln.prototype,"_state",void 0);hi.__decorate([fs.Immutable,hi.__metadata("design:type",Function)],Ln.prototype,"_next",void 0);hi.__decorate([fs.Immutable,hi.__metadata("design:type",Boolean)],Ln.prototype,"_writeOp",void 0);var yA=(i,e,t)=>new Ln(i,e,t);Pu.indirectIndexedY=yA});var iy=be(Iu=>{"use strict";Object.defineProperty(Iu,"__esModule",{value:!0});Iu.zeroPage=void 0;var Fn=(ot(),rt(at)),vA=Fn.__importDefault(Kt()),bA=Fn.__importDefault(ai()),uo=oi(),Sr=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new bA.default,this._state=e,this._next=t,(0,uo.freezeImmutables)(this)}};Fn.__decorate([uo.Immutable,Fn.__metadata("design:type",Object)],Sr.prototype,"reset",void 0);Fn.__decorate([uo.Immutable,Fn.__metadata("design:type",Object)],Sr.prototype,"_fetchAddress",void 0);Fn.__decorate([uo.Immutable,Fn.__metadata("design:type",Object)],Sr.prototype,"_result",void 0);Fn.__decorate([uo.Immutable,Fn.__metadata("design:type",vA.default.State)],Sr.prototype,"_state",void 0);Fn.__decorate([uo.Immutable,Fn.__metadata("design:type",Function)],Sr.prototype,"_next",void 0);var SA=(i,e)=>new Sr(i,e);Iu.zeroPage=SA});var ny=be(fo=>{"use strict";Object.defineProperty(fo,"__esModule",{value:!0});fo.zeroPageY=fo.zeroPageX=void 0;var Hi=(ot(),rt(at)),wA=Hi.__importDefault(Kt()),MA=Hi.__importDefault(ai()),wr=oi(),Jn=class i{constructor(e,t,n){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=s=>(this._operand=s,this._state.p=this._state.p+1&65535,this._result.read(this._addIndex,this._operand)),this._addIndex=s=>(this._operand=this._operand+this._indexExtractor(this._state)&255,this._next(this._operand,this._state)),this._operand=0,this._result=new MA.default,this._state=e,this._indexExtractor=t,this._next=n,(0,wr.freezeImmutables)(this)}static zeroPageX(e,t=()=>null){return new i(e,n=>n.x,t)}static zeroPageY(e,t=()=>null){return new i(e,n=>n.y,t)}};Hi.__decorate([wr.Immutable,Hi.__metadata("design:type",Object)],Jn.prototype,"reset",void 0);Hi.__decorate([wr.Immutable,Hi.__metadata("design:type",Object)],Jn.prototype,"_fetchAddress",void 0);Hi.__decorate([wr.Immutable,Hi.__metadata("design:type",Object)],Jn.prototype,"_addIndex",void 0);Hi.__decorate([wr.Immutable,Hi.__metadata("design:type",Object)],Jn.prototype,"_result",void 0);Hi.__decorate([wr.Immutable,Hi.__metadata("design:type",wA.default.State)],Jn.prototype,"_state",void 0);Hi.__decorate([wr.Immutable,Hi.__metadata("design:type",Function)],Jn.prototype,"_next",void 0);Hi.__decorate([wr.Immutable,Hi.__metadata("design:type",Function)],Jn.prototype,"_indexExtractor",void 0);var EA=(i,e)=>Jn.zeroPageX(i,e);fo.zeroPageX=EA;var TA=(i,e)=>Jn.zeroPageY(i,e);fo.zeroPageY=TA});var ay=be(ii=>{"use strict";Object.defineProperty(ii,"__esModule",{value:!0});ii.zeroPageY=ii.zeroPageX=ii.zeroPage=ii.indirectIndexedY=ii.indexedIndirectX=ii.immediate=ii.dereference=ii.absoluteY=ii.absoluteX=ii.absolute=void 0;var AA=Jx();Object.defineProperty(ii,"absolute",{enumerable:!0,get:function(){return AA.absolute}});var sy=Zx();Object.defineProperty(ii,"absoluteX",{enumerable:!0,get:function(){return sy.absoluteX}});Object.defineProperty(ii,"absoluteY",{enumerable:!0,get:function(){return sy.absoluteY}});var CA=Kx();Object.defineProperty(ii,"dereference",{enumerable:!0,get:function(){return CA.dereference}});var RA=Qx();Object.defineProperty(ii,"immediate",{enumerable:!0,get:function(){return RA.immediate}});var PA=ey();Object.defineProperty(ii,"indexedIndirectX",{enumerable:!0,get:function(){return PA.indexedIndirectX}});var IA=ty();Object.defineProperty(ii,"indirectIndexedY",{enumerable:!0,get:function(){return IA.indirectIndexedY}});var DA=iy();Object.defineProperty(ii,"zeroPage",{enumerable:!0,get:function(){return DA.zeroPage}});var ry=ny();Object.defineProperty(ii,"zeroPageX",{enumerable:!0,get:function(){return ry.zeroPageX}});Object.defineProperty(ii,"zeroPageY",{enumerable:!0,get:function(){return ry.zeroPageY}})});var oy=be(Du=>{"use strict";Object.defineProperty(Du,"__esModule",{value:!0});Du.branch=void 0;var Vi=(ot(),rt(at)),LA=Vi.__importDefault(Kt()),FA=Vi.__importDefault(ai()),Mr=oi(),ps=class{constructor(e,t){this.reset=()=>this._result.read(this._fetchTarget,this._state.p).poll(!0),this._fetchTarget=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._predicate(this._state.flags)?this._result.read(this._firstDummyRead,this._state.p):null),this._firstDummyRead=n=>(this._target=this._state.p+(this._operand&128?this._operand-256:this._operand)&65535,(this._target&65280)===(this._state.p&65280)?(this._state.p=this._target,null):this._result.read(this._secondDummyRead,this._state.p&65280|this._target&255).poll(!0)),this._secondDummyRead=n=>(this._state.p=this._target,null),this._target=0,this._operand=0,this._result=new FA.default,this._state=e,this._predicate=t,(0,Mr.freezeImmutables)(this)}};Vi.__decorate([Mr.Immutable,Vi.__metadata("design:type",Object)],ps.prototype,"reset",void 0);Vi.__decorate([Mr.Immutable,Vi.__metadata("design:type",Object)],ps.prototype,"_fetchTarget",void 0);Vi.__decorate([Mr.Immutable,Vi.__metadata("design:type",Object)],ps.prototype,"_firstDummyRead",void 0);Vi.__decorate([Mr.Immutable,Vi.__metadata("design:type",Object)],ps.prototype,"_secondDummyRead",void 0);Vi.__decorate([Mr.Immutable,Vi.__metadata("design:type",Object)],ps.prototype,"_result",void 0);Vi.__decorate([Mr.Immutable,Vi.__metadata("design:type",LA.default.State)],ps.prototype,"_state",void 0);Vi.__decorate([Mr.Immutable,Vi.__metadata("design:type",Function)],ps.prototype,"_predicate",void 0);var UA=(i,e)=>new ps(i,e);Du.branch=UA});var ly=be(Lu=>{"use strict";Object.defineProperty(Lu,"__esModule",{value:!0});Lu.jsr=void 0;var Gi=(ot(),rt(at)),NA=Gi.__importDefault(Kt()),OA=Gi.__importDefault(ai()),Er=oi(),ms=class{constructor(e){this.reset=()=>this._result.read(this._fetchPcl,this._state.p),this._fetchPcl=t=>(this._addressLo=t,this._state.p=this._state.p+1&65535,this._result.read(this._dummyStackRead,256+this._state.s)),this._dummyStackRead=()=>this._result.write(this._pushPch,256+this._state.s,this._state.p>>>8),this._pushPch=()=>(this._state.s=this._state.s-1&255,this._result.write(this._pushPcl,256+this._state.s,this._state.p&255)),this._pushPcl=()=>(this._state.s=this._state.s-1&255,this._result.read(this._fetchPch,this._state.p)),this._fetchPch=t=>(this._state.p=this._addressLo|t<<8,null),this._addressLo=0,this._result=new OA.default,this._state=e,(0,Er.freezeImmutables)(this)}};Gi.__decorate([Er.Immutable,Gi.__metadata("design:type",Object)],ms.prototype,"_fetchPcl",void 0);Gi.__decorate([Er.Immutable,Gi.__metadata("design:type",Object)],ms.prototype,"_dummyStackRead",void 0);Gi.__decorate([Er.Immutable,Gi.__metadata("design:type",Object)],ms.prototype,"_pushPch",void 0);Gi.__decorate([Er.Immutable,Gi.__metadata("design:type",Object)],ms.prototype,"_pushPcl",void 0);Gi.__decorate([Er.Immutable,Gi.__metadata("design:type",Object)],ms.prototype,"_fetchPch",void 0);Gi.__decorate([Er.Immutable,Gi.__metadata("design:type",Object)],ms.prototype,"_result",void 0);Gi.__decorate([Er.Immutable,Gi.__metadata("design:type",NA.default.State)],ms.prototype,"_state",void 0);var BA=i=>new ms(i);Lu.jsr=BA});var cy=be(Fu=>{"use strict";Object.defineProperty(Fu,"__esModule",{value:!0});Fu.readModifyWrite=void 0;var Wi=(ot(),rt(at)),kA=Wi.__importDefault(Kt()),zA=Wi.__importDefault(ai()),Tr=oi(),_s=class{constructor(e,t){this.reset=n=>(this._address=n,this._result.read(this._read,n)),this._read=n=>(this._operand=n,this._result.write(this._dummyWrite,this._address,this._operand)),this._dummyWrite=n=>this._result.write(this._write,this._address,this._operation(this._operand,this._state)),this._write=()=>null,this._result=new zA.default,this._state=e,this._operation=t,(0,Tr.freezeImmutables)(this)}};Wi.__decorate([Tr.Immutable,Wi.__metadata("design:type",Object)],_s.prototype,"reset",void 0);Wi.__decorate([Tr.Immutable,Wi.__metadata("design:type",Object)],_s.prototype,"_read",void 0);Wi.__decorate([Tr.Immutable,Wi.__metadata("design:type",Object)],_s.prototype,"_dummyWrite",void 0);Wi.__decorate([Tr.Immutable,Wi.__metadata("design:type",Object)],_s.prototype,"_write",void 0);Wi.__decorate([Tr.Immutable,Wi.__metadata("design:type",Object)],_s.prototype,"_result",void 0);Wi.__decorate([Tr.Immutable,Wi.__metadata("design:type",kA.default.State)],_s.prototype,"_state",void 0);Wi.__decorate([Tr.Immutable,Wi.__metadata("design:type",Function)],_s.prototype,"_operation",void 0);var HA=(i,e)=>new _s(i,e);Fu.readModifyWrite=HA});var hy=be(Uu=>{"use strict";Object.defineProperty(Uu,"__esModule",{value:!0});Uu.rts=void 0;var Mi=(ot(),rt(at)),VA=Mi.__importDefault(Kt()),GA=Mi.__importDefault(ai()),Hs=oi(),Zn=class{constructor(e){this.reset=()=>this._result.read(this._dummyOperandRead,this._state.p),this._dummyOperandRead=()=>this._result.read(this._dummyStackRead,256+this._state.s),this._dummyStackRead=()=>(this._state.s=this._state.s+1&255,this._result.read(this._popPcl,256+this._state.s)),this._popPcl=t=>(this._state.p=this._state.p&65280|t,this._state.s=this._state.s+1&255,this._result.read(this._popPch,256+this._state.s)),this._popPch=t=>(this._state.p=this._state.p&255|t<<8,this._result.read(this._incrementP,this._state.p)),this._incrementP=()=>(this._state.p=this._state.p+1&65535,null),this._result=new GA.default,this._state=e,(0,Hs.freezeImmutables)(this)}};Mi.__decorate([Hs.Immutable,Mi.__metadata("design:type",Object)],Zn.prototype,"reset",void 0);Mi.__decorate([Hs.Immutable,Mi.__metadata("design:type",Object)],Zn.prototype,"_dummyOperandRead",void 0);Mi.__decorate([Hs.Immutable,Mi.__metadata("design:type",Object)],Zn.prototype,"_dummyStackRead",void 0);Mi.__decorate([Hs.Immutable,Mi.__metadata("design:type",Object)],Zn.prototype,"_popPcl",void 0);Mi.__decorate([Hs.Immutable,Mi.__metadata("design:type",Object)],Zn.prototype,"_popPch",void 0);Mi.__decorate([Hs.Immutable,Mi.__metadata("design:type",Object)],Zn.prototype,"_incrementP",void 0);Mi.__decorate([Hs.Immutable,Mi.__metadata("design:type",Object)],Zn.prototype,"_result",void 0);Mi.__decorate([Hs.Immutable,Mi.__metadata("design:type",VA.default.State)],Zn.prototype,"_state",void 0);var WA=i=>new Zn(i);Uu.rts=WA});var uy=be(Nu=>{"use strict";Object.defineProperty(Nu,"__esModule",{value:!0});Nu.nullaryOneCycle=void 0;var Un=(ot(),rt(at)),qA=Un.__importDefault(Kt()),XA=Un.__importDefault(ai()),po=oi(),Ar=class{constructor(e,t){this.reset=()=>this._result.read(this._executeOperation,this._state.p).poll(!0),this._executeOperation=()=>(this._operation(this._state),null),this._result=new XA.default,this._state=e,this._operation=t,(0,po.freezeImmutables)(this)}};Un.__decorate([po.Immutable,Un.__metadata("design:type",Object)],Ar.prototype,"reset",void 0);Un.__decorate([po.Immutable,Un.__metadata("design:type",Object)],Ar.prototype,"_executeOperation",void 0);Un.__decorate([po.Immutable,Un.__metadata("design:type",Object)],Ar.prototype,"_result",void 0);Un.__decorate([po.Immutable,Un.__metadata("design:type",qA.default.State)],Ar.prototype,"_state",void 0);Un.__decorate([po.Immutable,Un.__metadata("design:type",Function)],Ar.prototype,"_operation",void 0);var YA=(i,e)=>new Ar(i,e);Nu.nullaryOneCycle=YA});var dy=be(Ou=>{"use strict";Object.defineProperty(Ou,"__esModule",{value:!0});Ou.pull=void 0;var qi=(ot(),rt(at)),Cr=oi(),jA=qi.__importDefault(ai()),$A=qi.__importDefault(Kt()),gs=class{constructor(e,t){this.reset=()=>this._result.read(this._dummyRead,this._state.p).poll(!0),this._dummyRead=()=>this._result.read(this._incrementS,256+this._state.s),this._incrementS=()=>(this._state.s=this._state.s+1&255,this._result.read(this._pull,256+this._state.s)),this._pull=n=>(this._operation(this._state,n),null),this._result=new jA.default,this._state=e,this._operation=t,(0,Cr.freezeImmutables)(this)}};qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Object)],gs.prototype,"reset",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Object)],gs.prototype,"_dummyRead",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Object)],gs.prototype,"_incrementS",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Object)],gs.prototype,"_pull",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Object)],gs.prototype,"_result",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",$A.default.State)],gs.prototype,"_state",void 0);qi.__decorate([Cr.Immutable,qi.__metadata("design:type",Function)],gs.prototype,"_operation",void 0);var JA=(i,e)=>new gs(i,e);Ou.pull=JA});var fy=be(Bu=>{"use strict";Object.defineProperty(Bu,"__esModule",{value:!0});Bu.push=void 0;var cn=(ot(),rt(at)),ca=oi(),ZA=cn.__importDefault(Kt()),KA=cn.__importDefault(ai()),Vs=class{constructor(e,t){this.reset=()=>this._result.read(this._dummyRead,this._state.p),this._dummyRead=()=>this._result.write(this._push,256+this._state.s,this._operation(this._state)),this._push=()=>(this._state.s=this._state.s-1&255,null),this._result=new KA.default,this._state=e,this._operation=t,(0,ca.freezeImmutables)(this)}};cn.__decorate([ca.Immutable,cn.__metadata("design:type",Object)],Vs.prototype,"reset",void 0);cn.__decorate([ca.Immutable,cn.__metadata("design:type",Object)],Vs.prototype,"_dummyRead",void 0);cn.__decorate([ca.Immutable,cn.__metadata("design:type",Object)],Vs.prototype,"_push",void 0);cn.__decorate([ca.Immutable,cn.__metadata("design:type",Object)],Vs.prototype,"_result",void 0);cn.__decorate([ca.Immutable,cn.__metadata("design:type",ZA.default.State)],Vs.prototype,"_state",void 0);cn.__decorate([ca.Immutable,cn.__metadata("design:type",Function)],Vs.prototype,"_operation",void 0);var QA=(i,e)=>new Vs(i,e);Bu.push=QA});var py=be(ku=>{"use strict";Object.defineProperty(ku,"__esModule",{value:!0});ku.rti=void 0;var Ei=(ot(),rt(at)),e2=Ei.__importDefault(Kt()),t2=Ei.__importDefault(ai()),Gs=oi(),Kn=class{constructor(e){this.reset=()=>this._result.read(this._dummyOperandRead,this._state.p),this._dummyOperandRead=()=>this._result.read(this._dummyStackRead,256+this._state.s),this._dummyStackRead=()=>(this._state.s=this._state.s+1&255,this._result.read(this._popP,256+this._state.s)),this._popP=t=>(this._state.flags=(t|32)&-17,this._state.s=this._state.s+1&255,this._result.read(this._popPcl,256+this._state.s)),this._popPcl=t=>(this._state.p=this._state.p&65280|t,this._state.s=this._state.s+1&255,this._result.read(this._popPch,256+this._state.s)),this._popPch=t=>(this._state.p=this._state.p&255|t<<8,null),this._result=new t2.default,this._state=e,(0,Gs.freezeImmutables)(this)}};Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],Kn.prototype,"reset",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],Kn.prototype,"_dummyOperandRead",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],Kn.prototype,"_dummyStackRead",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],Kn.prototype,"_popP",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],Kn.prototype,"_popPcl",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],Kn.prototype,"_popPch",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",Object)],Kn.prototype,"_result",void 0);Ei.__decorate([Gs.Immutable,Ei.__metadata("design:type",e2.default.State)],Kn.prototype,"_state",void 0);var i2=i=>new Kn(i);ku.rti=i2});var my=be(zu=>{"use strict";Object.defineProperty(zu,"__esModule",{value:!0});zu.write=void 0;var xs=(ot(),rt(at)),n2=xs.__importDefault(Kt()),s2=xs.__importDefault(ai()),Ul=oi(),ha=class{constructor(e,t){this.reset=n=>this._result.write(()=>null,n,this._operation(this._state)),this._result=new s2.default,this._state=e,this._operation=t,(0,Ul.freezeImmutables)(this)}};xs.__decorate([Ul.Immutable,xs.__metadata("design:type",Object)],ha.prototype,"reset",void 0);xs.__decorate([Ul.Immutable,xs.__metadata("design:type",Object)],ha.prototype,"_result",void 0);xs.__decorate([Ul.Immutable,xs.__metadata("design:type",n2.default.State)],ha.prototype,"_state",void 0);xs.__decorate([Ul.Immutable,xs.__metadata("design:type",Function)],ha.prototype,"_operation",void 0);var r2=(i,e)=>new ha(i,e);zu.write=r2});var _y=be(ui=>{"use strict";Object.defineProperty(ui,"__esModule",{value:!0});ui.write=ui.rti=ui.push=ui.pull=ui.nullaryOneCycle=ui.rts=ui.readModifyWrite=ui.jsr=ui.branch=void 0;var a2=oy();Object.defineProperty(ui,"branch",{enumerable:!0,get:function(){return a2.branch}});var o2=ly();Object.defineProperty(ui,"jsr",{enumerable:!0,get:function(){return o2.jsr}});var l2=cy();Object.defineProperty(ui,"readModifyWrite",{enumerable:!0,get:function(){return l2.readModifyWrite}});var c2=hy();Object.defineProperty(ui,"rts",{enumerable:!0,get:function(){return c2.rts}});var h2=uy();Object.defineProperty(ui,"nullaryOneCycle",{enumerable:!0,get:function(){return h2.nullaryOneCycle}});var u2=dy();Object.defineProperty(ui,"pull",{enumerable:!0,get:function(){return u2.pull}});var d2=fy();Object.defineProperty(ui,"push",{enumerable:!0,get:function(){return d2.push}});var f2=py();Object.defineProperty(ui,"rti",{enumerable:!0,get:function(){return f2.rti}});var p2=my();Object.defineProperty(ui,"write",{enumerable:!0,get:function(){return p2.write}})});var yy=be(ct=>{"use strict";Object.defineProperty(ct,"__esModule",{value:!0});ct.aac=ct.isc=ct.aax=ct.slo=ct.rla=ct.rra=ct.axs=ct.dcp=ct.alr=ct.arr=ct.rorRmw=ct.rorImmediate=ct.rolRmw=ct.rolImmediate=ct.lsrRmw=ct.lsrImmediate=ct.sbc=ct.cmp=ct.bit=ct.aslRmw=ct.aslImmediate=ct.adc=ct.genUnary=ct.genNullary=ct.genRmw=void 0;function ua(i,e){e.flags=e.flags&-131|i&128|(i?0:2)}function m2(i,e,t){let n=t(i);return ua(n,e),n}ct.genRmw=m2;function _2(i,e){ua(e(i),i)}ct.genNullary=_2;function g2(i,e,t){return ua(t(i,e),e),null}ct.genUnary=g2;function gy(i,e){if(e.flags&8){let t=(i&15)+(e.a&15)+(e.flags&1),n=(i>>>4)+(e.a>>>4)+(t>9?1:0);e.a=t%10|n%10<<4,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|(n>9?1:0)}else{let t=e.a+i+(e.flags&1),n=t&255;e.flags=e.flags&-196|n&128|(n?0:2)|t>>>8|(~(i^e.a)&(n^i)&128)>>>1,e.a=n}return null}ct.adc=gy;function x2(i){let e=i.a;i.a=i.a<<1&255,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}ct.aslImmediate=x2;function y2(i,e){let t=i<<1&255;return e.flags=e.flags&-132|t&128|(t?0:2)|i>>>7,t}ct.aslRmw=y2;function v2(i,e){return e.flags=e.flags&-195|i&192|(i&e.a?0:2),null}ct.bit=v2;function b2(i,e,t){let n=t(e)+(~i&255)+1;e.flags=e.flags&-132|n&128|(n&255?0:2)|n>>>8}ct.cmp=b2;function xy(i,e){if(e.flags&8){let t=(e.a&15)-(i&15)-(~e.flags&1),n=(e.a>>>4)-(i>>>4)-(t<0?1:0);e.a=(t<0?10+t:t)|(n<0?10+n:n)<<4,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|(n<0?0:1)}else{i=~i&255;let t=e.a+i+(e.flags&1),n=t&255;e.flags=e.flags&-196|n&128|(n?0:2)|t>>>8|(~(i^e.a)&(n^i)&128)>>>1,e.a=n}return null}ct.sbc=xy;function S2(i){let e=i.a;i.a=i.a>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}ct.lsrImmediate=S2;function w2(i,e){let t=i>>>1;return e.flags=e.flags&-132|t&128|(t?0:2)|i&1,t}ct.lsrRmw=w2;function M2(i){let e=i.a;i.a=i.a<<1&255|i.flags&1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}ct.rolImmediate=M2;function E2(i,e){let t=i<<1&255|e.flags&1;return e.flags=e.flags&-132|t&128|(t?0:2)|i>>>7,t}ct.rolRmw=E2;function T2(i){let e=i.a;i.a=i.a>>>1|(i.flags&1)<<7,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}ct.rorImmediate=T2;function A2(i,e){let t=i>>>1|(e.flags&1)<<7;return e.flags=e.flags&-132|t&128|(t?0:2)|i&1,t}ct.rorRmw=A2;function C2(i,e){e.a=(e.a&i)>>>1|(e.flags&1?128:0),e.flags=e.flags&-196|(e.a&64)>>>6|(e.a?0:2)|e.a&128|e.a&64^(e.a&32)<<1}ct.arr=C2;function R2(i,e){let t=e.a&i;return e.a=t>>>1,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|t&1,null}ct.alr=R2;function P2(i,e){let t=i+255&255,n=e.a+(~t&255)+1;return e.flags=e.flags&-132|n&128|(n&255?0:2)|n>>>8,t}ct.dcp=P2;function I2(i,e){let t=(e.a&e.x)+(~i&255)+1;return e.x=t&255,e.flags=e.flags&-132|e.x&128|(e.x&255?0:2)|t>>>8,null}ct.axs=I2;function D2(i,e){let t=i>>>1|(e.flags&1)<<7;return e.flags=e.flags&-2|i&1,gy(t,e),t}ct.rra=D2;function L2(i,e){let t=i<<1&255|e.flags&1;return e.flags=e.flags&-2|i>>>7,ua(e.a&=t,e),t}ct.rla=L2;function F2(i,e){e.flags=e.flags&-2|i>>>7;let t=i<<1&255;return e.a=e.a|t,ua(e.a,e),t}ct.slo=F2;function U2(i){let e=i.a&i.x;return ua(e,i),e}ct.aax=U2;function N2(i,e){let t=i+1&255;return xy(t,e),t}ct.isc=N2;function O2(i,e){return e.a&=i,ua(e.a,e),e.flags=e.flags&-2|(e.a&128)>>>7,null}ct.aac=O2});var vy=be(Hu=>{"use strict";Object.defineProperty(Hu,"__esModule",{value:!0});Hu.indirect=void 0;var Ti=(ot(),rt(at)),B2=Ti.__importDefault(Kt()),k2=Ti.__importDefault(ai()),Ws=oi(),Qn=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddressLo,this._state.p),this._fetchAddressLo=n=>(this._address=n,this._state.p=this._state.p+1&65535,this._result.read(this._fetchAddressHi,this._state.p)),this._fetchAddressHi=n=>(this._address|=n<<8,this._state.p=this._state.p+1&65535,this._result.read(this._fetchLo,this._address)),this._fetchLo=n=>(this._operand=n,(this._address&255)===255?this._address&=65280:this._address=this._address+1&65535,this._result.read(this._fetchHi,this._address)),this._fetchHi=n=>(this._operand|=n<<8,this._next(this._operand,this._state)),this._operand=0,this._address=0,this._result=new k2.default,this._state=e,this._next=t,(0,Ws.freezeImmutables)(this)}};Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],Qn.prototype,"reset",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],Qn.prototype,"_fetchAddressLo",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],Qn.prototype,"_fetchAddressHi",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],Qn.prototype,"_fetchLo",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],Qn.prototype,"_fetchHi",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Object)],Qn.prototype,"_result",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",B2.default.State)],Qn.prototype,"_state",void 0);Ti.__decorate([Ws.Immutable,Ti.__metadata("design:type",Function)],Qn.prototype,"_next",void 0);var z2=(i,e)=>new Qn(i,e);Hu.indirect=z2});var Sy=be(Np=>{"use strict";Object.defineProperty(Np,"__esModule",{value:!0});var by=(ot(),rt(at)),H2=by.__importDefault(Lp()),ys=ay(),ht=_y(),vt=by.__importStar(yy()),V2=vy(),G2=Dp(),Up=class{constructor(e){this._state=e}compile(e){let t=H2.default.opcodes[e];switch(t.operation){case 0:return this._createAddressing(t.addressingMode,vt.adc,{deref:!0});case 1:return this._createAddressing(t.addressingMode,(n,s)=>vt.genUnary(n,s,(r,a)=>a.a=a.a&r),{deref:!0});case 2:return t.addressingMode===0?(0,ht.nullaryOneCycle)(this._state,vt.aslImmediate):this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,vt.aslRmw).reset,{writeOp:!0});case 6:return this._createAddressing(t.addressingMode,vt.bit,{deref:!0});case 10:return(0,G2.brk)(this._state);case 17:return this._createAddressing(t.addressingMode,(n,s)=>(vt.cmp(n,s,r=>r.a),null),{deref:!0});case 18:return this._createAddressing(t.addressingMode,(n,s)=>(vt.cmp(n,s,r=>r.x),null),{deref:!0});case 19:return this._createAddressing(t.addressingMode,(n,s)=>(vt.cmp(n,s,r=>r.y),null),{deref:!0});case 20:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,(n,s)=>vt.genRmw(n,s,r=>r-1&255)).reset,{writeOp:!0});case 21:return(0,ht.nullaryOneCycle)(this._state,n=>vt.genNullary(n,s=>s.x=s.x-1&255));case 22:return(0,ht.nullaryOneCycle)(this._state,n=>vt.genNullary(n,s=>s.y=s.y-1&255));case 24:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,(n,s)=>vt.genRmw(n,s,r=>r+1&255)).reset,{writeOp:!0});case 25:return(0,ht.nullaryOneCycle)(this._state,n=>vt.genNullary(n,s=>s.x=s.x+1&255));case 26:return(0,ht.nullaryOneCycle)(this._state,n=>vt.genNullary(n,s=>s.y=s.y+1&255));case 23:return this._createAddressing(t.addressingMode,(n,s)=>vt.genUnary(n,s,(r,a)=>a.a=a.a^r),{deref:!0});case 27:return this._createAddressing(t.addressingMode,(n,s)=>(s.p=n,null));case 28:return(0,ht.jsr)(this._state);case 29:return this._createAddressing(t.addressingMode,(n,s)=>vt.genUnary(n,s,(r,a)=>a.a=r),{deref:!0});case 30:return this._createAddressing(t.addressingMode,(n,s)=>vt.genUnary(n,s,(r,a)=>a.x=r),{deref:!0});case 31:return this._createAddressing(t.addressingMode,(n,s)=>vt.genUnary(n,s,(r,a)=>a.y=r),{deref:!0});case 32:return t.addressingMode===0?(0,ht.nullaryOneCycle)(this._state,vt.lsrImmediate):this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,vt.lsrRmw).reset,{writeOp:!0});case 33:return(0,ht.nullaryOneCycle)(this._state,()=>{});case 34:return this._createAddressing(t.addressingMode,(n,s)=>vt.genUnary(n,s,(r,a)=>a.a|=r),{deref:!0});case 35:return(0,ht.push)(this._state,n=>n.a);case 36:return(0,ht.push)(this._state,n=>n.flags|16);case 37:return(0,ht.pull)(this._state,(n,s)=>vt.genNullary(n,r=>r.a=s));case 38:return(0,ht.pull)(this._state,(n,s)=>n.flags=(s|32)&-17);case 39:return t.addressingMode===0?(0,ht.nullaryOneCycle)(this._state,vt.rolImmediate):this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,vt.rolRmw).reset,{writeOp:!0});case 40:return t.addressingMode===0?(0,ht.nullaryOneCycle)(this._state,vt.rorImmediate):this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,vt.rorRmw).reset,{writeOp:!0});case 41:return(0,ht.rti)(this._state);case 42:return(0,ht.rts)(this._state);case 43:return this._createAddressing(t.addressingMode,vt.sbc,{deref:!0});case 48:return this._createAddressing(t.addressingMode,(0,ht.write)(this._state,n=>n.x).reset,{writeOp:!0});case 49:return this._createAddressing(t.addressingMode,(0,ht.write)(this._state,n=>n.y).reset,{writeOp:!0});case 50:return(0,ht.nullaryOneCycle)(this._state,n=>vt.genNullary(n,s=>s.x=s.a));case 51:return(0,ht.nullaryOneCycle)(this._state,n=>vt.genNullary(n,s=>s.y=s.a));case 52:return(0,ht.nullaryOneCycle)(this._state,n=>vt.genNullary(n,s=>s.x=s.s));case 53:return(0,ht.nullaryOneCycle)(this._state,n=>vt.genNullary(n,s=>s.a=s.x));case 54:return(0,ht.nullaryOneCycle)(this._state,n=>n.s=n.x);case 55:return(0,ht.nullaryOneCycle)(this._state,n=>vt.genNullary(n,s=>s.a=s.y));case 3:return(0,ht.branch)(this._state,n=>(n&1)===0);case 4:return(0,ht.branch)(this._state,n=>(n&1)>0);case 8:return(0,ht.branch)(this._state,n=>(n&2)===0);case 5:return(0,ht.branch)(this._state,n=>(n&2)>0);case 9:return(0,ht.branch)(this._state,n=>(n&128)===0);case 7:return(0,ht.branch)(this._state,n=>(n&128)>0);case 11:return(0,ht.branch)(this._state,n=>(n&64)===0);case 12:return(0,ht.branch)(this._state,n=>(n&64)>0);case 44:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags|=1);case 45:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags|=8);case 46:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags|=4);case 47:return this._createAddressing(t.addressingMode,(0,ht.write)(this._state,n=>n.a).reset,{writeOp:!0});case 13:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags&=-2);case 14:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags&=-9);case 15:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags&=-5);case 16:return(0,ht.nullaryOneCycle)(this._state,n=>n.flags&=-65);case 56:case 57:return this._createAddressing(t.addressingMode,()=>null,{deref:!0});case 67:return this._createAddressing(t.addressingMode,vt.aac);case 64:return this._createAddressing(t.addressingMode,(0,ht.write)(this._state,vt.aax).reset,{writeOp:!0});case 58:return this._createAddressing(t.addressingMode,vt.alr,{deref:!0});case 62:return this._createAddressing(t.addressingMode,(n,s)=>(vt.arr(n,s),null),{deref:!0});case 59:return this._createAddressing(t.addressingMode,vt.axs,{deref:!0});case 68:return this._createAddressing(t.addressingMode,(n,s)=>vt.genUnary(n,s,(r,a)=>a.x=a.a=a.a&r),{deref:!0});case 60:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,vt.dcp).reset,{writeOp:!0});case 66:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,vt.isc).reset,{writeOp:!0});case 61:return this._createAddressing(t.addressingMode,(n,s)=>vt.genUnary(n,s,(r,a)=>a.a=a.x=r),{deref:!0});case 65:return this._createAddressing(t.addressingMode,(n,s)=>vt.genUnary(n,s,(r,a)=>a.s=a.x=a.a=a.s&r),{deref:!0});case 70:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,vt.rla).reset,{writeOp:!0});case 69:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,vt.rra).reset,{writeOp:!0});case 63:return this._createAddressing(t.addressingMode,(0,ht.readModifyWrite)(this._state,vt.slo).reset,{writeOp:!0});default:return null}}_createAddressing(e,t,{deref:n=!1,writeOp:s=!1}={}){switch(n&&e!==1&&(t=(0,ys.dereference)(this._state,t).reset),e){case 1:return(0,ys.immediate)(this._state,t);case 2:return(0,ys.zeroPage)(this._state,t);case 3:return(0,ys.absolute)(this._state,t);case 6:return(0,ys.zeroPageX)(this._state,t);case 9:return(0,ys.zeroPageY)(this._state,t);case 7:return(0,ys.absoluteX)(this._state,t,s);case 10:return(0,ys.absoluteY)(this._state,t,s);case 8:return(0,ys.indexedIndirectX)(this._state,t);case 11:return(0,ys.indirectIndexedY)(this._state,t,s);case 4:return(0,V2.indirect)(this._state,t);default:throw new Error(`invalid addressing mode ${e}`)}}};Np.default=Up});var My=be(kp=>{"use strict";Object.defineProperty(kp,"__esModule",{value:!0});var wy=(ot(),rt(at)),W2=wy.__importDefault(Kt()),Op=Dp(),q2=wy.__importDefault(Sy()),Bp=class{constructor(e,t){this._bus=e,this._rng=t,this.executionState=0,this.state=new W2.default.State,this._invalidInstructionCallback=null,this._interruptPending=!1,this._nmiPending=!1,this._halt=!1,this._pollInterruptsAfterLastInstruction=!1,this._lastInstructionPointer=0,this._operations=new Array(255),this._opBoot=(0,Op.boot)(this.state),this._opIrq=(0,Op.irq)(this.state),this._opNmi=(0,Op.nmi)(this.state);let n=new q2.default(this.state);for(let s=0;s<256;s++)this._operations[s]=n.compile(s);this.reset()}reset(){return this.state.a=this._rng?this._rng.int(255):0,this.state.x=this._rng?this._rng.int(255):0,this.state.y=this._rng?this._rng.int(255):0,this.state.s=253,this.state.p=this._rng?this._rng.int(65535):0,this.state.flags=(this._rng?this._rng.int(255):0)|4|32|16,this.state.irq=!1,this.state.nmi=!1,this.executionState=0,this._interruptPending=!1,this._nmiPending=!1,this._halt=!1,this._lastResult=this._opBoot.reset(void 0),this._lastInstructionPointer=0,this}setInterrupt(e){return this._interruptPending=e,this}isInterrupt(){return this._interruptPending}nmi(){return this._nmiPending=!0,this}halt(){return this._halt=!0,this}resume(){return this._halt=!1,this}isHalt(){return this._halt}setInvalidInstructionCallback(e){return this._invalidInstructionCallback=e,this}getInvalidInstructionCallback(){return this._invalidInstructionCallback}getLastInstructionPointer(){return this._lastInstructionPointer}cycle(){if(this._halt&&(!this._lastResult||this._lastResult.cycleType===0))return this;if(this.executionState===1)return this._fetch(),this;let e;switch(this._lastResult.cycleType){case 0:e=this._bus.read(this._lastResult.address);break;case 1:e=this._lastResult.value,this._bus.write(this._lastResult.address,e);break;default:throw new Error("invalid cycle type")}return this._lastResult.pollInterrupts&&(this._pollInterrupts(),this._lastResult.pollInterrupts=!1,this._pollInterruptsAfterLastInstruction=!1),this._lastResult=this._lastResult.nextStep(e),this._lastResult===null&&(this.executionState=1),this}_fetch(){this._pollInterruptsAfterLastInstruction&&this._pollInterrupts(),this._lastInstructionPointer=this.state.p;let e,t=this._bus.read(this.state.p);if(this.state.nmi?(e=this._opNmi,this._pollInterruptsAfterLastInstruction=!1):this.state.irq?(e=this._opIrq,this._pollInterruptsAfterLastInstruction=!1):(e=this._operations[t],this.state.p=this.state.p+1&65535,this._pollInterruptsAfterLastInstruction=!0),!e){this._invalidInstructionCallback&&this._invalidInstructionCallback(this);return}this.executionState=2,this._lastResult=e.reset(void 0)}_pollInterrupts(){if(this.state.irq=!1,this._nmiPending){this.state.nmi=!0,this._nmiPending=!1;return}this._interruptPending&&!this.state.nmi&&!(this.state.flags&4)&&(this.state.irq=!0)}};kp.default=Bp});var Ry=be(re=>{"use strict";Object.defineProperty(re,"__esModule",{value:!0});re.opTxa=re.opTsx=re.opTay=re.opTax=re.opSty=re.opStx=re.opSta=re.opSei=re.opSed=re.opSec=re.opSbc=re.opRts=re.opRti=re.opRorMem=re.opRorAcc=re.opRolMem=re.opRolAcc=re.opPla=re.opPha=re.opPlp=re.opPhp=re.opOra=re.opNop=re.opLsrMem=re.opLsrAcc=re.opLdy=re.opLdx=re.opLda=re.opJsr=re.opJmp=re.opIny=re.opInx=re.opInc=re.opDey=re.opEor=re.opDex=re.opDec=re.opCpy=re.opCpx=re.opCmp=re.opClv=re.opCli=re.opCld=re.opClc=re.opBrk=re.opBit=re.opAslMem=re.opAslAcc=re.opAnd=re.opAdc=void 0;re.opRla=re.opRra=re.opAtx=re.opAac=re.opIsc=re.opLar=re.opAax=re.opSlo=re.opArr=re.opLax=re.opDcp=re.opAxs=re.opAlr=re.opTya=re.opTxs=void 0;function Ey(i,e){i.s=i.s+1&255,i.flags=(e.read(256+i.s)|32)&-17}function Jt(i,e){i.flags=i.flags&-131|e&128|(e?0:2)}function Ty(i,e,t){if(i.flags&8){let n=(t&15)+(i.a&15)+(i.flags&1),s=(t>>>4)+(i.a>>>4)+(n>9?1:0);i.a=n%10|s%10<<4,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|(s>9?1:0)}else{let n=i.a+t+(i.flags&1),s=n&255;i.flags=i.flags&-196|s&128|(s?0:2)|n>>>8|(~(t^i.a)&(s^t)&128)>>>1,i.a=s}}re.opAdc=Ty;function Ay(i,e,t){i.a&=t,Jt(i,i.a)}re.opAnd=Ay;function X2(i){let e=i.a;i.a=i.a<<1&255,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}re.opAslAcc=X2;function Y2(i,e,t){let n=e.read(t),s=n<<1&255;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n>>>7}re.opAslMem=Y2;function j2(i,e,t){i.flags=i.flags&-195|t&192|(t&i.a?0:2)}re.opBit=j2;function $2(i,e){let t=i.p+1&65535,n=65534;i.nmi&&(n=65530,i.nmi=!1),i.nmi=i.irq=!1,e.write(i.s+256,t>>>8&255),i.s=i.s+255&255,e.write(i.s+256,t&255),i.s=i.s+255&255,e.write(i.s+256,i.flags|16),i.s=i.s+255&255,i.flags|=4,i.p=e.readWord(n)}re.opBrk=$2;function J2(i){i.flags&=-2}re.opClc=J2;function Z2(i){i.flags&=-9}re.opCld=Z2;function K2(i){i.flags&=-5}re.opCli=K2;function Q2(i){i.flags&=-65}re.opClv=Q2;function eC(i,e,t){let n=i.a+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}re.opCmp=eC;function tC(i,e,t){let n=i.x+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}re.opCpx=tC;function iC(i,e,t){let n=i.y+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}re.opCpy=iC;function nC(i,e,t){let n=e.read(t)+255&255;e.write(t,n),Jt(i,n)}re.opDec=nC;function sC(i){i.x=i.x+255&255,Jt(i,i.x)}re.opDex=sC;function rC(i,e,t){i.a=i.a^t,Jt(i,i.a)}re.opEor=rC;function aC(i){i.y=i.y+255&255,Jt(i,i.y)}re.opDey=aC;function oC(i,e,t){let n=e.read(t)+1&255;e.write(t,n),Jt(i,n)}re.opInc=oC;function lC(i){i.x=i.x+1&255,Jt(i,i.x)}re.opInx=lC;function cC(i){i.y=i.y+1&255,Jt(i,i.y)}re.opIny=cC;function hC(i,e,t){i.p=t}re.opJmp=hC;function uC(i,e,t){let n=i.p+1&65535,s=e.read(i.p);e.read(256+i.s),e.write(256+i.s,n>>>8),i.s=i.s+255&255,e.write(256+i.s,n&255),i.s=i.s+255&255,i.p=s|e.read(i.p+1&65535)<<8}re.opJsr=uC;function dC(i,e,t,n){i.a=n===1?t:e.read(t),Jt(i,i.a)}re.opLda=dC;function fC(i,e,t,n){i.x=n===1?t:e.read(t),Jt(i,i.x)}re.opLdx=fC;function pC(i,e,t,n){i.y=n===1?t:e.read(t),Jt(i,i.y)}re.opLdy=pC;function mC(i){let e=i.a;i.a=i.a>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}re.opLsrAcc=mC;function _C(i,e,t){let n=e.read(t),s=n>>>1;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n&1}re.opLsrMem=_C;function gC(){}re.opNop=gC;function xC(i,e,t){i.a|=t,Jt(i,i.a)}re.opOra=xC;function yC(i,e){e.write(256+i.s,i.flags|16),i.s=i.s+255&255}re.opPhp=yC;function vC(i,e){Ey(i,e)}re.opPlp=vC;function bC(i,e){e.write(256+i.s,i.a),i.s=i.s+255&255}re.opPha=bC;function SC(i,e){i.s=i.s+1&255,i.a=e.read(256+i.s),Jt(i,i.a)}re.opPla=SC;function wC(i){let e=i.a;i.a=i.a<<1&255|i.flags&1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}re.opRolAcc=wC;function MC(i,e,t){let n=e.read(t),s=n<<1&255|i.flags&1;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n>>>7}re.opRolMem=MC;function EC(i){let e=i.a;i.a=i.a>>>1|(i.flags&1)<<7,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}re.opRorAcc=EC;function TC(i,e,t){let n=e.read(t),s=n>>>1|(i.flags&1)<<7;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n&1}re.opRorMem=TC;function AC(i,e){let t;Ey(i,e),i.s=i.s+1&255,t=e.read(256+i.s),i.s=i.s+1&255,t|=e.read(256+i.s)<<8,i.p=t}re.opRti=AC;function CC(i,e){let t;e.read(256+i.s),i.s=i.s+1&255,t=e.read(256+i.s),i.s=i.s+1&255,t+=e.read(256+i.s)<<8,i.p=t+1&65535}re.opRts=CC;function Cy(i,e,t){if(i.flags&8){let n=(i.a&15)-(t&15)-(~i.flags&1),s=(i.a>>>4)-(t>>>4)-(n<0?1:0);i.a=(n<0?10+n:n)|(s<0?10+s:s)<<4,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|(s<0?0:1)}else{t=~t&255;let n=i.a+t+(i.flags&1),s=n&255;i.flags=i.flags&-196|s&128|(s?0:2)|n>>>8|(~(t^i.a)&(s^t)&128)>>>1,i.a=s}}re.opSbc=Cy;function RC(i){i.flags|=1}re.opSec=RC;function PC(i){i.flags|=8}re.opSed=PC;function IC(i){i.flags|=4}re.opSei=IC;function DC(i,e,t){e.write(t,i.a)}re.opSta=DC;function LC(i,e,t){e.write(t,i.x)}re.opStx=LC;function FC(i,e,t){e.write(t,i.y)}re.opSty=FC;function UC(i){i.x=i.a,Jt(i,i.a)}re.opTax=UC;function NC(i){i.y=i.a,Jt(i,i.a)}re.opTay=NC;function OC(i){i.x=i.s,Jt(i,i.x)}re.opTsx=OC;function BC(i){i.a=i.x,Jt(i,i.a)}re.opTxa=BC;function kC(i){i.s=i.x}re.opTxs=kC;function zC(i){i.a=i.y,Jt(i,i.a)}re.opTya=zC;function HC(i,e,t){let n=i.a&t;i.a=n>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|n&1}re.opAlr=HC;function VC(i,e,t){let n=(i.a&i.x)+(~t&255)+1;i.x=n&255,i.flags=i.flags&-132|i.x&128|(i.x&255?0:2)|n>>>8}re.opAxs=VC;function GC(i,e,t){let n=e.read(t)+255&255;e.write(t,n);let s=i.a+(~n&255)+1;i.flags=i.flags&-132|s&128|(s&255?0:2)|s>>>8}re.opDcp=GC;function WC(i,e,t){i.a=t,i.x=t,Jt(i,t)}re.opLax=WC;function qC(i,e,t){i.a=(i.a&t)>>>1|(i.flags&1?128:0),i.flags=i.flags&-196|(i.a&64)>>>6|(i.a?0:2)|i.a&128|i.a&64^(i.a&32)<<1}re.opArr=qC;function XC(i,e,t){let n=e.read(t);i.flags=i.flags&-2|n>>>7,n=n<<1&255,e.write(t,n),i.a=i.a|n,Jt(i,i.a)}re.opSlo=XC;function YC(i,e,t){let n=i.x&i.a;e.write(t,n),Jt(i,n)}re.opAax=YC;function jC(i,e,t){i.s=i.a=i.x=i.s&t,Jt(i,i.a)}re.opLar=jC;function $C(i,e,t){let n=e.read(t)+1&255;e.write(t,n),Cy(i,e,n)}re.opIsc=$C;function JC(i,e,t){i.a&=t,Jt(i,i.a),i.flags=i.flags&-2|(i.a&128)>>>7}re.opAac=JC;function ZC(i,e,t){i.a&=t,i.x=i.a,Jt(i,i.a)}re.opAtx=ZC;function KC(i,e,t){let n=e.read(t),s=n>>>1|(i.flags&1)<<7;e.write(t,s),i.flags=i.flags&-2|n&1,Ty(i,e,s)}re.opRra=KC;function QC(i,e,t){let n=e.read(t),s=n<<1&255|i.flags&1;e.write(t,s),i.flags=i.flags&-2|n>>>7,Ay(i,e,s)}re.opRla=QC});var Fy=be(vs=>{"use strict";Object.defineProperty(vs,"__esModule",{value:!0});vs.default=vs.opNmi=vs.opIrq=vs.opBoot=void 0;var Hp=(ot(),rt(at)),eR=Hp.__importDefault(Lp()),tR=Hp.__importDefault(Kt()),Re=Hp.__importStar(Ry());function Py(i,e){i.p=e.readWord(65532)}vs.opBoot=Py;function Iy(i,e,t){let n=i.p;i.nmi&&(t=65530),i.nmi=i.irq=!1,e.write(i.s+256,n>>>8&255),i.s=i.s+255&255,e.write(i.s+256,n&255),i.s=i.s+255&255,e.write(i.s+256,i.flags&-17),i.s=i.s+255&255,i.flags|=4,i.p=e.readWord(t)}function Dy(i,e){Iy(i,e,65534)}vs.opIrq=Dy;function Ly(i,e){Iy(i,e,65530)}vs.opNmi=Ly;var zp=class{constructor(e,t){this._bus=e,this._rng=t,this.executionState=0,this.state=new tR.default.State,this._opCycles=0,this._instructionCallback=null,this._invalidInstructionCallback=null,this._interruptPending=!1,this._nmiPending=!1,this._interuptCheck=0,this._halted=!1,this._operand=0,this._lastInstructionPointer=0,this._currentAddressingMode=12,this._dereference=!1,this.reset()}setInterrupt(e){return this._interruptPending=e,this}isInterrupt(){return this._interruptPending}nmi(){return this._nmiPending=!0,this}halt(){return this._halted=!0,this}resume(){return this._halted=!1,this}isHalt(){return this._halted}setInvalidInstructionCallback(e){return this._invalidInstructionCallback=e,this}getInvalidInstructionCallback(){return this._invalidInstructionCallback}getLastInstructionPointer(){return this._lastInstructionPointer}reset(){return this.state.a=this._rng?this._rng.int(255):0,this.state.x=this._rng?this._rng.int(255):0,this.state.y=this._rng?this._rng.int(255):0,this.state.s=253,this.state.p=this._rng?this._rng.int(65535):0,this.state.flags=(this._rng?this._rng.int(255):0)|4|32|16,this.state.irq=!1,this.state.nmi=!1,this.executionState=0,this._opCycles=7,this._interruptPending=!1,this._nmiPending=!1,this._instructionCallback=Py,this}cycle(){if(this._halted)return this;switch(this.executionState){case 0:case 2:--this._opCycles===0&&(this._dereference&&(this._operand=this._bus.read(this._operand)),this._interuptCheck===1&&this._checkForInterrupts(),this._instructionCallback(this.state,this._bus,this._operand,this._currentAddressingMode),this.executionState=1,this._interuptCheck===0&&this._checkForInterrupts());break;case 1:if(this.state.nmi)return this._instructionCallback=Ly,this._opCycles=6,this.state.nmi=this.state.irq=!1,this._interuptCheck=1,this.executionState=2,this;if(this.state.irq)return this._instructionCallback=Dy,this._opCycles=6,this.state.nmi=this.state.irq=!1,this._interuptCheck=1,this.executionState=2,this;this._fetch();break}return this}_fetch(){let e=eR.default.opcodes[this._bus.read(this.state.p)],t=e.addressingMode,n=!1,s=!1;switch(this._lastInstructionPointer=this.state.p,this._currentAddressingMode=t,this._interuptCheck=0,e.operation){case 0:this._opCycles=0,this._instructionCallback=Re.opAdc,n=!0;break;case 1:this._opCycles=0,this._instructionCallback=Re.opAnd,n=!0;break;case 2:t===0?(this._opCycles=1,this._instructionCallback=Re.opAslAcc):(this._opCycles=3,this._instructionCallback=Re.opAslMem,s=!0);break;case 3:this.state.flags&1?(t=0,this._instructionCallback=Re.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Re.opJmp,this._opCycles=0);break;case 4:this.state.flags&1?(this._instructionCallback=Re.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Re.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 5:this.state.flags&2?(this._instructionCallback=Re.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Re.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 6:this._opCycles=0,this._instructionCallback=Re.opBit,n=!0;break;case 7:this.state.flags&128?(this._instructionCallback=Re.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Re.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 8:this.state.flags&2?(t=0,this._instructionCallback=Re.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Re.opJmp,this._opCycles=0);break;case 9:this.state.flags&128?(t=0,this._instructionCallback=Re.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Re.opJmp,this._opCycles=0);break;case 11:this.state.flags&64?(t=0,this._instructionCallback=Re.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=Re.opJmp,this._opCycles=0);break;case 12:this.state.flags&64?(this._instructionCallback=Re.opJmp,this._opCycles=0):(t=0,this._instructionCallback=Re.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 10:this._opCycles=6,this._instructionCallback=Re.opBrk,this._interuptCheck=1;break;case 13:this._opCycles=1,this._instructionCallback=Re.opClc;break;case 14:this._opCycles=1,this._instructionCallback=Re.opCld;break;case 15:this._opCycles=1,this._instructionCallback=Re.opCli,this._interuptCheck=1;break;case 16:this._opCycles=1,this._instructionCallback=Re.opClv;break;case 17:this._opCycles=0,this._instructionCallback=Re.opCmp,n=!0;break;case 18:this._opCycles=0,this._instructionCallback=Re.opCpx,n=!0;break;case 19:this._opCycles=0,this._instructionCallback=Re.opCpy,n=!0;break;case 20:this._opCycles=3,this._instructionCallback=Re.opDec,s=!0;break;case 21:this._opCycles=1,this._instructionCallback=Re.opDex;break;case 22:this._opCycles=1,this._instructionCallback=Re.opDey;break;case 23:this._opCycles=0,this._instructionCallback=Re.opEor,n=!0;break;case 24:this._opCycles=3,this._instructionCallback=Re.opInc,s=!0;break;case 25:this._opCycles=1,this._instructionCallback=Re.opInx;break;case 26:this._opCycles=1,this._instructionCallback=Re.opIny;break;case 27:this._opCycles=0,this._instructionCallback=Re.opJmp;break;case 28:this._opCycles=5,this._instructionCallback=Re.opJsr;break;case 29:this._opCycles=t===1?0:1,this._instructionCallback=Re.opLda;break;case 30:this._opCycles=t===1?0:1,this._instructionCallback=Re.opLdx;break;case 31:this._opCycles=t===1?0:1,this._instructionCallback=Re.opLdy;break;case 32:t===0?(this._opCycles=1,this._instructionCallback=Re.opLsrAcc):(this._opCycles=3,this._instructionCallback=Re.opLsrMem,s=!0);break;case 33:this._opCycles=1,this._instructionCallback=Re.opNop;break;case 56:case 57:this._opCycles=0,n=!0,this._instructionCallback=Re.opNop;break;case 34:this._opCycles=0,this._instructionCallback=Re.opOra,n=!0;break;case 36:this._opCycles=2,this._instructionCallback=Re.opPhp;break;case 35:this._opCycles=2,this._instructionCallback=Re.opPha;break;case 37:this._opCycles=3,this._instructionCallback=Re.opPla;break;case 38:this._opCycles=3,this._instructionCallback=Re.opPlp,this._interuptCheck=1;break;case 39:t===0?(this._opCycles=1,this._instructionCallback=Re.opRolAcc):(this._opCycles=3,this._instructionCallback=Re.opRolMem,s=!0);break;case 40:t===0?(this._opCycles=1,this._instructionCallback=Re.opRorAcc):(this._opCycles=3,this._instructionCallback=Re.opRorMem,s=!0);break;case 41:this._opCycles=5,this._instructionCallback=Re.opRti;break;case 42:this._opCycles=5,this._instructionCallback=Re.opRts;break;case 43:this._opCycles=0,this._instructionCallback=Re.opSbc,n=!0;break;case 44:this._opCycles=1,this._instructionCallback=Re.opSec;break;case 45:this._opCycles=1,this._instructionCallback=Re.opSed;break;case 46:this._opCycles=1,this._instructionCallback=Re.opSei,this._interuptCheck=1;break;case 47:this._opCycles=1,this._instructionCallback=Re.opSta,s=!0;break;case 48:this._opCycles=1,this._instructionCallback=Re.opStx,s=!0;break;case 49:this._opCycles=1,this._instructionCallback=Re.opSty,s=!0;break;case 50:this._opCycles=1,this._instructionCallback=Re.opTax;break;case 51:this._opCycles=1,this._instructionCallback=Re.opTay;break;case 52:this._opCycles=1,this._instructionCallback=Re.opTsx;break;case 53:this._opCycles=1,this._instructionCallback=Re.opTxa;break;case 54:this._opCycles=1,this._instructionCallback=Re.opTxs;break;case 55:this._opCycles=1,this._instructionCallback=Re.opTya;break;case 62:this._opCycles=0,this._instructionCallback=Re.opArr;break;case 58:this._opCycles=0,this._instructionCallback=Re.opAlr;break;case 59:this._opCycles=0,this._instructionCallback=Re.opAxs;break;case 60:this._opCycles=3,this._instructionCallback=Re.opDcp,s=!0;break;case 61:this._opCycles=0,this._instructionCallback=Re.opLax,n=!0;break;case 63:this._opCycles=3,this._instructionCallback=Re.opSlo,s=!0,n=!1;break;case 64:this._opCycles=1,this._instructionCallback=Re.opAax;break;case 65:this._opCycles=0,this._instructionCallback=Re.opLar,n=!0;break;case 66:this._opCycles=3,this._instructionCallback=Re.opIsc,s=!0;break;case 67:this._opCycles=0,this._instructionCallback=Re.opAac;break;case 68:this._opCycles=0,this._instructionCallback=Re.opAtx;break;case 69:this._opCycles=3,n=!1,s=!0,this._instructionCallback=Re.opRra;break;case 70:this._opCycles=3,n=!1,s=!0,this._instructionCallback=Re.opRla;break;default:this._invalidInstructionCallback&&this._invalidInstructionCallback(this);return}this.state.p=this.state.p+1&65535;let r,a;switch(t){case 1:this._operand=this._bus.read(this.state.p),n=!1,this.state.p=this.state.p+1&65535,this._opCycles++;break;case 2:this._operand=this._bus.read(this.state.p),this.state.p=this.state.p+1&65535,this._opCycles++;break;case 3:this._operand=this._bus.readWord(this.state.p),this.state.p=this.state.p+2&65535,this._opCycles+=2;break;case 4:r=this._bus.readWord(this.state.p),(r&255)===255?this._operand=this._bus.read(r)+(this._bus.read(r&65280)<<8):this._operand=this._bus.readWord(r),this.state.p=this.state.p+2&65535,this._opCycles+=4;break;case 5:r=this._bus.read(this.state.p),r=r&128?-(~(r-1)&255):r,this._operand=this.state.p+r+65537&65535,this.state.p=this.state.p+1&65535,this._opCycles+=(this._operand&65280)!==(this.state.p&65280)?3:2;break;case 6:a=this._bus.read(this.state.p),this._bus.read(a),this._operand=a+this.state.x&255,this.state.p=this.state.p+1&65535,this._opCycles+=2;break;case 7:r=this._bus.readWord(this.state.p),this._operand=r+this.state.x&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(this._operand&65280)!==(r&65280)?3:2,this.state.p=this.state.p+2&65535;break;case 9:a=this._bus.read(this.state.p),this._bus.read(a),this._operand=a+this.state.y&255,this.state.p=this.state.p+1&65535,this._opCycles+=2;break;case 10:r=this._bus.readWord(this.state.p),this._operand=r+this.state.y&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(this._operand&65280)!==(r&65280)?3:2,this.state.p=this.state.p+2&65535;break;case 8:a=this._bus.read(this.state.p),this._bus.read(a),r=a+this.state.x&255,r===255?this._operand=this._bus.read(255)+(this._bus.read(0)<<8):this._operand=this._bus.readWord(r),this._opCycles+=4,this.state.p=this.state.p+1&65535;break;case 11:r=this._bus.read(this.state.p),r===255?r=this._bus.read(255)+(this._bus.read(0)<<8):r=this._bus.readWord(r),this._operand=r+this.state.y&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(r&65280)!==(this._operand&65280)?4:3,this.state.p=this.state.p+1&65535;break}this._dereference=n,n&&this._opCycles++,this.executionState=2}_checkForInterrupts(){this._nmiPending&&(this.state.irq=!1,this.state.nmi=!0,this._nmiPending=!1),this._interruptPending&&!this.state.nmi&&!(this.state.flags&4)&&(this.state.irq=!0)}};vs.default=zp});var Gp=be(Vp=>{"use strict";Object.defineProperty(Vp,"__esModule",{value:!0});var Uy=(ot(),rt(at)),iR=Uy.__importDefault(My()),nR=Uy.__importDefault(Fy()),Nl=class i{constructor(e){this._type=e}create(e,t){switch(this._type){case i.Type.stateMachine:return new iR.default(e,t);case i.Type.batchedAccess:return new nR.default(e,t);default:throw new Error("invalid CPU type")}}};(function(i){let e;(function(t){t[t.stateMachine=0]="stateMachine",t[t.batchedAccess=1]="batchedAccess"})(e=i.Type||(i.Type={}))})(Nl||(Nl={}));Vp.default=Nl});var qp=be(Vu=>{"use strict";Object.defineProperty(Vu,"__esModule",{value:!0});Vu.default=void 0;var sR=(ot(),rt(at)),rR=sR.__importDefault(Gp()),Wp;(function(i){function e(n={}){return Object.assign({tvMode:0,enableAudio:!0,randomSeed:-1,emulatePaddles:!0,frameStart:-1,pcmAudio:!1,cpuType:rR.default.Type.stateMachine},n)}i.create=e;function t(n){switch(n.tvMode){case 0:return 262*228*60;case 1:case 2:return 312*228*50}}i.getClockHz=t})(Wp||(Wp={}));Vu.default=Wp});var Ny=be(Gu=>{"use strict";Object.defineProperty(Gu,"__esModule",{value:!0});Gu.default=void 0;var Xp=class{constructor(e,t){this._content=e,this._sampleRate=t}getLength(){return this._content.length}getContent(){return this._content}getSampleRate(){return this._sampleRate}replaceUnderlyingBuffer(e){this._content=e}};Gu.default=Xp});var Yp=be(da=>{"use strict";Object.defineProperty(da,"__esModule",{value:!0});da.decode=da.__init=void 0;var aR="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",qu=new Uint8Array(256),oR;(function(i){let e;for(e=0;e<256;e++)qu[e]=255;for(e=0;e<64;e++)qu[aR.charCodeAt(e)]=e;qu[61]=0})(oR=da.__init||(da.__init={}));function Wu(i,e){let t=qu[i.charCodeAt(e)];if(t>63)throw new Error('invalid base64 character "'+i[e]+'" at index '+e);return t}function lR(i,e){return(Wu(i,e)<<18)+(Wu(i,e+1)<<12)+(Wu(i,e+2)<<6)+Wu(i,e+3)}function cR(i){let e=0,t=i.length-1;for(;t>=0&&i[t--]==="=";)e++;return e}function hR(i){if(i.length%4!==0)throw new Error("invalid base64 data --- char count mismatch");let e=i.length/4,t=e*3-cR(i),n=new Uint8Array(t),s=0;for(let r=0;r<e;r++){let a=lR(i,r*4);for(let o=0;o<3&&s<t;o++)n[s++]=a>>>8*(2-o)&255}return n}da.decode=hR});var Vy=be(Xu=>{"use strict";Object.defineProperty(Xu,"__esModule",{value:!0});Xu.default=void 0;var Hy=(ot(),rt(at)),uR=Hy.__importDefault(qp()),dR=Hy.__importDefault(Ny()),mo=Yp(),jp=(0,mo.decode)("AQEPAQEBAQEBAQEBAwMDAQ=="),Oy=new Int8Array([1]),Ol=new Int8Array([1,1]),$p=new Int8Array([16,15]),By=(0,mo.decode)("AQICAQEBBAM="),ky=(0,mo.decode)("AQIBAQICBQQCAQMBAQEBBA=="),fR=(0,mo.decode)("AQQBAwIEAQIDAgEBAQEBAQIEAgEEAQECAgEDAgEDAQEBBAEBAQECAQECBgECAgECAQIBAQIBBgIBAgIBAQEBAgICAgcCAwICAQEBAwIBAQIBAQcBAQMBAQIDAwEBAQICAQECAgQDBQEDAQEFAgEBAQIBAgEDAQIFAQECAQEBBQEBAQEBAQEBBgEBAQIBAQEBBAIBAQMBAwYDAgMBAQIBAgQBAQEDAQEBAQMBAgEEAgIDBAEBBAECAQICAgEBBAMBBAQJBQQBBQMBAQMCAgIBBQECAQEBAgMBAgEBAwQCBQICAQIDAQEBAQECAQMDAwIBAgEBAQEBAwMBAgIDAQMBCA=="),pR=(0,mo.decode)("BQYEBQoFAwcECgYDBgQJBg=="),mR=(0,mo.decode)("AgMCAQQBBgoCBAIBAQQFCQMDBAEBAQgFBQUEAQEBCAQCCAMDAQEHBAIHBQEDAQcEAQQIAgEDBAcBAwcDAgEGBgICBAUDAgYGAQMDAgUDBwMEAwICAgUJAwEFAwECAgsFAQUDAQECDAUBAgUCAQEMBgECBQECAQoGAwICBAECBgo="),zy=[Oy,By,By,mR,Ol,Ol,$p,ky,fR,ky,$p,Oy,Ol,Ol,$p,pR],Jp=class{constructor(e){this._config=e}setConfig(e){this._config=e}getKey(e,t){return zy[e]===Ol&&jp[e]*(t+1)===1?0:e<<5|t}getBuffer(e){let t=e>>>5&15,n=e&31,s=zy[t],r=0;for(let f=0;f<s.length;f++)r+=s[f];r=r*jp[t]*(n+1);let a=new Float32Array(r),o=uR.default.getClockHz(this._config)/114,c=0,l=0,u=0,h=!0;for(let f=0;f<r;f++)c++,c===jp[t]*(n+1)&&(c=0,l++,l===s[u]&&(u++,l=0,s.length===u&&(u=0)),h=!(u&1)),a[f]=h?1:-1;return new dR.default(a,o)}};Xu.default=Jp});var Wy=be(ju=>{"use strict";Object.defineProperty(ju,"__esModule",{value:!0});ju.default=void 0;var Gy=(ot(),rt(at)),Zp=Si(),_R=Gy.__importDefault(Vy()),Yu=oa(),Kp=class{constructor(e,t){this._index=e,this._rpc=t,this.bufferChanged=new Zp.Event,this.volumeChanged=new Zp.Event,this.stop=new Zp.Event,this._toneGenerator=new _R.default,this._volume=0}init(){return this._rpc.registerSignalHandler(Yu.SIGNAL_TYPE.waveformAudioBufferChange,this._onBufferChangeSignal.bind(this)).registerSignalHandler(Yu.SIGNAL_TYPE.waveformAudioVolumeChange,this._onVolumeChangeSignal.bind(this)).registerSignalHandler(Yu.SIGNAL_TYPE.audioStop,this._onStopSignal.bind(this)),this}start(e){return Gy.__awaiter(this,void 0,void 0,function*(){let t=yield this._rpc.rpc(Yu.RPC_TYPE.getWaveformAudioParameters(this._index));this._toneGenerator.setConfig(e),this.setVolume(t.volume)})}setVolume(e){return this._volume=e,this}getVolume(){return this._volume}getBuffer(e){return this._toneGenerator.getBuffer(e)}_onVolumeChangeSignal(e){e.index===this._index&&(this._volume=e.value,this.volumeChanged.dispatch(this._volume))}_onBufferChangeSignal(e){e.index===this._index&&this.bufferChanged.dispatch(e.key)}_onStopSignal(e){e===this._index&&this.stop.dispatch(void 0)}};ju.default=Kp});var Yy=be(Ju=>{"use strict";Object.defineProperty(Ju,"__esModule",{value:!0});Ju.default=void 0;var Xy=(ot(),rt(at)),qy=Si(),gR=Xy.__importDefault(_p()),$u=oa(),Qp=class i{constructor(e,t){this._index=e,this._rpc=t,this.newFrame=new qy.Event,this.togglePause=new qy.Event,this._sampleRate=0,this._frameSize=0,this._paused=!1,this._framePool=new gR.default(()=>null),this._frameMap=new WeakMap,this._enabled=!1,this._signalReturnFrame="",this._framePool.event.release.addHandler(i._onReleaseFragment,this),this._signalReturnFrame=$u.SIGNAL_TYPE.pcmAudioReturnFrame(this._index)}init(){return this._rpc.registerSignalHandler($u.SIGNAL_TYPE.pcmAudioNewFrame(this._index),this._onNewFrame.bind(this)).registerSignalHandler($u.SIGNAL_TYPE.pcmAudioTogglePause(this._index),this._onTogglePause.bind(this)),this}start(){return Xy.__awaiter(this,void 0,void 0,function*(){if(this._enabled)return;let e=yield this._rpc.rpc($u.RPC_TYPE.getPCMAudioParameters(this._index));this._sampleRate=e.sampleRate,this._frameSize=e.frameSize,this._paused=e.paused,this._enabled=!0})}stop(){this._enabled=!1}isPaused(){return this._paused}getSampleRate(){return this._sampleRate}getFrameSize(){return this._frameSize}static _onReleaseFragment(e,t){t._frameMap.has(e)&&t._rpc.signal(t._signalReturnFrame,{id:t._frameMap.get(e),buffer:e.buffer},[e.buffer])}_onNewFrame(e){if(!this._enabled)return;let t=this._framePool.get(),n=new Float32Array(e.buffer);t.adopt(n),this._frameMap.set(n,e.id),this.newFrame.dispatch(t)}_onTogglePause(e){e.paused!==this._paused&&(this._paused=e.paused,this.togglePause.dispatch(this._paused))}};Ju.default=Qp});var $y=be(tm=>{"use strict";Object.defineProperty(tm,"__esModule",{value:!0});var jy=oa(),xR=Si(),em=class{constructor(e){this._rpc=e,this.message=new xR.Event}init(){this._rpc.registerSignalHandler(jy.SIGNAL_TYPE.messageFromAsyncIO,e=>this.message.dispatch(e))}send(e){this._rpc.signal(jy.SIGNAL_TYPE.messageToAsyncIO,Array.from(e))}};tm.default=em});var Zy=be(Zu=>{"use strict";Object.defineProperty(Zu,"__esModule",{value:!0});Zu.default=void 0;var Nn=(ot(),rt(at)),Jy=Si(),yR=Ox(),qs=Nn.__importDefault(mu()),vR=Nn.__importDefault(Bx()),bR=Nn.__importDefault(Vx()),SR=Nn.__importDefault(Yx()),wR=Nn.__importDefault(Wy()),MR=Nn.__importDefault(Yy()),ER=fu(),Xs=oa(),TR=Nn.__importDefault($y()),AR=25,im=class{constructor(e){this._stellaWorkerUri=e,this.stateChanged=new Jy.Event,this.frequencyUpdate=new Jy.Event,this._rateLimitEnforced=!0,this._mutex=new ER.Mutex,this._worker=null,this._rpc=null,this._state=qs.default.State.stopped,this._lastError=null,this._emulationContext=null,this._frequency=0,this._waveformChannels=new Array(2),this._pcmChannel=null,this._controlProxy=null,this._controlProxyUpdateHandle=null,this._proxyState=0,this._savedConfig=null}init(){return Nn.__awaiter(this,void 0,void 0,function*(){this._worker=new Worker(this._stellaWorkerUri),this._rpc=new yR.RpcProvider((s,r)=>this._worker.postMessage(s,r)),this._pcmChannel=new MR.default(0,this._rpc).init();for(let s=0;s<2;s++)this._waveformChannels[s]=new wR.default(s,this._rpc).init();let e=new bR.default(this._rpc),t=new SR.default(this._rpc),n=new TR.default(this._rpc);n.init(),e.init(),this._emulationContext=new vR.default(e,t,this._waveformChannels,this._pcmChannel,n),this._worker.onmessage=s=>this._rpc.dispatch(s.data),this._rpc.registerSignalHandler(Xs.SIGNAL_TYPE.emulationFrequencyUpdate,this._onFrequencyUpdate.bind(this)).registerSignalHandler(Xs.SIGNAL_TYPE.emulationError,this._onEmulationError.bind(this)),this._controlProxy=t})}start(e,t,n){return Nn.__awaiter(this,void 0,void 0,function*(){return yield this.stop(),this._mutex.runExclusive(()=>Nn.__awaiter(this,void 0,void 0,function*(){let s=yield this._rpc.rpc(Xs.RPC_TYPE.emulationStart,{buffer:e,config:t,cartridgeType:n});return s===qs.default.State.paused?(this._savedConfig=t,this._emulationContext.setConfig(t),yield this._startProxies(t)):this._savedConfig=null,this._applyState(s)}))})}pause(){return this._mutex.runExclusive(()=>this._rpc.rpc(Xs.RPC_TYPE.emulationPause).then(e=>(this._pauseProxies(),this._applyState(e))))}stop(){return this._mutex.runExclusive(()=>this._rpc.rpc(Xs.RPC_TYPE.emulationStop).then(e=>(this._stopProxies(),this._applyState(e))))}reset(){return this._mutex.runExclusive(()=>Nn.__awaiter(this,void 0,void 0,function*(){let e=yield this._rpc.rpc(Xs.RPC_TYPE.emulationReset);return this._state===qs.default.State.error&&(e===qs.default.State.running||e===qs.default.State.paused)&&this._savedConfig&&(yield this._startProxies(this._savedConfig)),this._applyState(e)}))}resume(){return this._mutex.runExclusive(()=>this._rpc.rpc(Xs.RPC_TYPE.emulationResume).then(e=>(this._resumeProxies(),this._applyState(e))))}setRateLimit(e){return this._rateLimitEnforced=e,this._rpc.rpc(Xs.RPC_TYPE.emulationSetRateLimit,e)}getFrequency(){return this._frequency}getRateLimit(){return this._rateLimitEnforced}getState(){return this._state}getLastError(){return this._lastError}getEmulationContext(){switch(this._state){case qs.default.State.running:case qs.default.State.paused:return this._emulationContext;default:return null}}_fetchLastError(){return this._rpc.rpc(Xs.RPC_TYPE.emulationFetchLastError).then(e=>e?new Error(e):null)}_applyState(e){return e===qs.default.State.error?this._fetchLastError().then(t=>(this._state=e,this._lastError=t,this._stopProxies(),this.stateChanged.dispatch(e),e)):(this._state=e,this.stateChanged.dispatch(e),e)}_onFrequencyUpdate(e){this._frequency=e,this.frequencyUpdate.dispatch(this._frequency)}_onEmulationError(e){this._lastError=new Error(e||""),this._stopProxies(),this._state=qs.default.State.error,this.stateChanged.dispatch(this._state)}_startProxies(e){return Nn.__awaiter(this,void 0,void 0,function*(){yield this._emulationContext.getVideoProxy().start();for(let t=0;t<this._waveformChannels.length;t++)yield this._waveformChannels[t].start(e);yield this._pcmChannel.start(),this._startControlUpdates(),this._proxyState=1})}_stopProxies(){this._proxyState!==0&&(this._emulationContext.getVideoProxy().stop(),this._pcmChannel.stop(),this._stopControlUpdates(),this._proxyState=0)}_pauseProxies(){this._proxyState===1&&(this._stopControlUpdates(),this._proxyState=2)}_resumeProxies(){this._proxyState===2&&(this._startControlUpdates(),this._proxyState=1)}_startControlUpdates(){this._controlProxyUpdateHandle===null&&(this._controlProxyUpdateHandle=setInterval(()=>this._controlProxy.sendUpdate(),AR))}_stopControlUpdates(){this._controlProxyUpdateHandle!==null&&(clearInterval(this._controlProxyUpdateHandle),this._controlProxyUpdateHandle=null)}};Zu.default=im});var Qy=be(Bl=>{"use strict";Object.defineProperty(Bl,"__esModule",{value:!0});Bl.default=void 0;var CR=(ot(),rt(at)),Ky=CR.__importDefault(mu()),_o=class i{constructor(){this._drivers=new Map,this._driversBound=!1}bind(e){return this._driversBound?this:(this._emulationService=e,this._shouldBindDrivers()&&this._bindDrivers(),this._emulationService.stateChanged.addHandler(i._onEmuStateChange,this),this)}unbind(){return this._emulationService?(this._unbindDrivers(),this._emulationService.stateChanged.removeHandler(i._onEmuStateChange,this),this._emulationService=null,this):this}addDriver(e,t){return this._drivers.set(e,new i.DriverContext(e,t)),this._driversBound&&t(this._emulationService.getEmulationContext(),e),this}removeDriver(e){return this._drivers.get(e)?(e.unbind(),this._drivers.delete(e),this):this}static _onEmuStateChange(e,t){t._shouldBindDrivers(e)?t._bindDrivers():t._unbindDrivers()}_shouldBindDrivers(e=this._emulationService?this._emulationService.getState():void 0){return this._emulationService&&(e===Ky.default.State.running||e===Ky.default.State.paused)}_bindDrivers(){this._driversBound||(this._drivers.forEach(e=>e.binder(this._emulationService.getEmulationContext(),e.driver)),this._driversBound=!0)}_unbindDrivers(){this._driversBound&&(this._drivers.forEach(e=>e.driver.unbind()),this._driversBound=!1)}};Bl.default=_o;(function(i){class e{constructor(n,s){this.driver=n,this.binder=s}}i.DriverContext=e})(_o||(_o={}));Bl.default=_o});var xo=be(Rr=>{"use strict";Object.defineProperty(Rr,"__esModule",{value:!0});Rr.fsh=Rr.vsh=void 0;function go(i){return`precision ${i.highpInVsh?"highp":"mediump"} float;`}function RR(i){return`precision ${i.highpInVsh?"highp":"mediump"} float;`}var PR;(function(i){let e;(function(t){t.source=n=>`
            ${RR(n)}

            attribute vec2 a_VertexPosition;
            attribute vec2 a_TextureCoordinate;

            varying vec2 v_TextureCoordinate;

            void main() {
                v_TextureCoordinate = a_TextureCoordinate;
                gl_Position = vec4(a_VertexPosition, 0, 1);
            }
        `})(e=i.plain||(i.plain={}))})(PR=Rr.vsh||(Rr.vsh={}));var IR;(function(i){let e;(function(o){o.source=c=>`
            ${go(c)}

            varying vec2 v_TextureCoordinate;

            uniform sampler2D u_Sampler0;

            void main() {
                gl_FragColor = vec4(texture2D(u_Sampler0, v_TextureCoordinate).rgb, 1.0);
            }
        `})(e=i.blit||(i.blit={}));let t;(function(o){o.source=c=>`
            ${go(c)}

            varying vec2 v_TextureCoordinate;

            uniform sampler2D u_Sampler0;
            uniform float u_Gamma;

            void main() {
                vec4 texel = texture2D(u_Sampler0, v_TextureCoordinate);

                gl_FragColor = vec4(pow(texel.rgb, vec3(u_Gamma)), 1.);
            }
        `})(t=i.blitWithGamma||(i.blitWithGamma={}));let n;(function(o){o.source=c=>`
            ${go(c)}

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
            ${go(c)}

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
        `})(s=i.ntscPass1||(i.ntscPass1={}));let r;(function(o){let c=[1202e-8,22146e-9,13155e-9,1202e-8,49979e-9,11394e-8,12215e-8,5612e-9,170516e-9,237199e-9,16964e-8,285688e-9,984574e-9,.002018683,.002002275,-909882e-9,-.007049081,-.01322286,-.012606931,.00246086,.035868225,.084016453,.1355635,.175261268,.190176552],l=[118847e-9,271306e-9,502642e-9,930833e-9,.001451013,.002064744,.002700432,.003241276,.003524948,-.003350284,-.002491729,-721149e-9,.002164659,.006313635,.011789103,.01854566,.026414396,.03510071,.044196567,.053207202,.061590275,.068803602,.074356193,.077856564,.079052396];function u(h,f){return h.floatTextures||h.halfFloatTextures?`${f}.rgb`:`unpack(${f})`}o.source=h=>`
            ${go(h)}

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

                ${new Array(24).fill(0).map((f,d)=>`
                signal +=
                    (fetch_offset(${d-24}) + fetch_offset(${24-d})) *
                        vec3(${c[d]}, ${l[d]}, ${l[d]});
                `).join(`
`)}

                signal += ${u(h,"texture2D(u_Sampler0, v_TextureCoordinate)")} *
                    vec3(${c[24]}, ${l[24]}, ${l[24]});

                vec3 rgb = yiq2rgb(signal);
                gl_FragColor = vec4(rgb, 1.0);
            }
        `})(r=i.ntscPass2||(i.ntscPass2={}));let a;(function(o){o.source=c=>`
            ${go(c)}

            uniform sampler2D u_Sampler0;
            uniform float u_Level;
            uniform float u_Height;

            varying vec2 v_TextureCoordinate;

            void main() {
                vec3 texel = texture2D(u_Sampler0, v_TextureCoordinate).rgb;

                gl_FragColor = vec4(
                    (step(1.0, mod(v_TextureCoordinate.y * u_Height, 2.0)) * (1.0 - u_Level) + u_Level) * texel, 1.0);
            }
        `})(a=i.scanlines||(i.scanlines={}))})(IR=Rr.fsh||(Rr.fsh={}))});var yo=be(sm=>{"use strict";Object.defineProperty(sm,"__esModule",{value:!0});function ev(i,e,t){let n=i.createShader(e);if(i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw new Error(`failed to compile shader:

${i.getShaderInfoLog(n)}

${t}`);return n}var nm=class i{constructor(e,t,n,s){this._gl=e,this._program=t,this._vsh=n,this._fsh=s,this._attributeLocations=new Map,this._uniformLocations=new Map}static compile(e,t,n,s={a_VertexPosition:0}){let r=ev(e,e.VERTEX_SHADER,t),a=ev(e,e.FRAGMENT_SHADER,n),o=e.createProgram();for(let c of Object.keys(s))e.bindAttribLocation(o,s[c],c);if(e.attachShader(o,r),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(`failed to link program:

${e.getProgramInfoLog(o)}`);return new i(e,o,r,a)}delete(){let e=this._gl;e.deleteProgram(this._program),e.deleteShader(this._vsh),e.deleteShader(this._fsh)}use(){this._gl.useProgram(this._program)}getAttribLocation(e){if(!this._attributeLocations.has(e)){let t=this._gl.getAttribLocation(this._program,e);if(t<0)throw new Error(`invalid attribute ${e}`);this._attributeLocations.set(e,t)}return this._attributeLocations.get(e)}getUniformLocation(e){if(!this._uniformLocations.has(e)){let t=this._gl.getUniformLocation(this._program,e);if(t===null)throw new Error(`invalid uniform ${e}`);this._uniformLocations.set(e,t)}return this._uniformLocations.get(e)}bindVertexAttribArray(e,t,n,s,r,a,o){let c=this._gl;c.bindBuffer(c.ARRAY_BUFFER,t),c.vertexAttribPointer(this.getAttribLocation(e),n,s,r,a,o),c.enableVertexAttribArray(this.getAttribLocation(e))}uniform1i(e,t){this._gl.uniform1i(this.getUniformLocation(e),t)}uniform1f(e,t){this._gl.uniform1f(this.getUniformLocation(e),t)}};sm.default=nm});var iv=be(am=>{"use strict";Object.defineProperty(am,"__esModule",{value:!0});var DR=(ot(),rt(at)),LR=DR.__importDefault(yo()),tv=xo(),rm=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._texture0=null,this._texture1=null,this._framebuffer=null,this._program=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=LR.default.compile(e,tv.vsh.plain.source(this._capabilities),tv.fsh.phosphor.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler_NewImage",0),this._program.uniform1i("u_Sampler_PreviousImage",1),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture0&&e.deleteTexture(this._texture0),this._texture1&&e.deleteTexture(this._texture1),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this._texture0),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture1,0),t.viewport(0,0,this._width,this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4);let n=this._texture1;this._texture1=this._texture0,this._texture0=n}getWidth(){return this._width}getHeight(){return this._height}getTexture(){return this._texture0}resize(e,t){if(!this._initialized)return;this._width=e,this._height=t;let n=this._gl;this._texture0&&n.deleteTexture(this._texture0),this._texture1&&n.deleteTexture(this._texture1),this._texture0=n.createTexture(),this._texture1=n.createTexture(),n.bindFramebuffer(n.FRAMEBUFFER,this._framebuffer),n.viewport(0,0,e,t),n.clearColor(0,0,0,1),n.activeTexture(n.TEXTURE0);for(let s of[this._texture0,this._texture1])n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,s,0),n.clear(n.COLOR_BUFFER_BIT)}configure(e){this._initialized&&(this._program.use(),this._program.uniform1f("u_PhosphorLevel",e))}};am.default=rm});var sv=be(lm=>{"use strict";Object.defineProperty(lm,"__esModule",{value:!0});var FR=(ot(),rt(at)),nv=FR.__importDefault(yo()),Ku=xo(),om=class{constructor(e,t){this._gl=e,this._capabilities=t,this._height=0,this._programPass1=null,this._programPass2=null,this._targetPass1=null,this._targetPass2=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;e.getExtension("WEBGL_color_buffer_float"),e.getExtension("OES_texture_float"),this._programPass1=nv.default.compile(e,Ku.vsh.plain.source(this._capabilities),Ku.fsh.ntscPass1.source(this._capabilities)),this._programPass2=nv.default.compile(e,Ku.vsh.plain.source(this._capabilities),Ku.fsh.ntscPass2.source(this._capabilities)),this._programPass1.use(),this._programPass1.uniform1i("u_Sampler0",0),this._programPass2.use(),this._programPass2.uniform1i("u_Sampler0",0),this._framebuffer=e.createFramebuffer(),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._programPass1.delete(),this._programPass2.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteTexture(this._targetPass1),e.deleteTexture(this._targetPass2),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._initialized=!1}render(e){this._pass(e,this._targetPass1,this._programPass1,960),this._pass(this._targetPass1,this._targetPass2,this._programPass2,480)}getWidth(){return 480}getHeight(){return this._height}getTexture(){return this._targetPass2}resize(e,t){if(!this._initialized)return;if(e!==160)throw new Error("NTSC postprocessor supports only for width = 160");this._height=t;let n=this._gl;this._targetPass1&&n.deleteTexture(this._targetPass1),this._targetPass2&&n.deleteTexture(this._targetPass2),this._targetPass1=n.createTexture(),this._targetPass2=n.createTexture(),n.activeTexture(n.TEXTURE0);for(let s of[this._targetPass1,this._targetPass2])n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,s===this._targetPass2?480:960,t,0,n.RGBA,s===this._targetPass1?this._textureType():n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR)}configure(e){this._initialized&&(this._programPass1.use(),e==="composite"?(this._programPass1.uniform1f("u_Artifacting",1),this._programPass1.uniform1f("u_Fringing",1)):(this._programPass1.uniform1f("u_Artifacting",0),this._programPass1.uniform1f("u_Fringing",0)))}_pass(e,t,n,s){let r=this._gl;n.use(),n.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,r.FLOAT,!1,0,0),n.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,r.FLOAT,!1,0,0),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.bindFramebuffer(r.FRAMEBUFFER,this._framebuffer),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0),r.viewport(0,0,s,this._height),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_STRIP,0,4)}_textureType(){let e=this._gl;return this._capabilities.floatTextures?e.FLOAT:this._capabilities.halfFloatTextures?e.getExtension("OES_texture_half_float").HALF_FLOAT_OES:e.UNSIGNED_BYTE}};lm.default=om});var av=be(hm=>{"use strict";Object.defineProperty(hm,"__esModule",{value:!0});var UR=(ot(),rt(at)),NR=UR.__importDefault(yo()),rv=xo(),cm=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._texture=null,this._program=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=NR.default.compile(e,rv.vsh.plain.source(this._capabilities),rv.fsh.scanlines.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler0",0),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture&&e.deleteTexture(this._texture),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture,0),t.viewport(0,0,this._width,2*this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4)}getWidth(){return this._width}getHeight(){return 2*this._height}getTexture(){return this._texture}resize(e,t){if(!this._initialized)return;this._width=e,this._height=t;let n=this._gl;this._texture&&n.deleteTexture(this._texture),this._texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this._texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,2*t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),this._program.use(),this._program.uniform1f("u_Height",2*this._height)}configure(e){this._initialized&&(this._program.use(),this._program.uniform1f("u_Level",1-e))}};hm.default=cm});var lv=be(dm=>{"use strict";Object.defineProperty(dm,"__esModule",{value:!0});var OR=(ot(),rt(at)),BR=OR.__importDefault(yo()),ov=xo(),um=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._widthFrom=0,this._heightFrom=0,this._widthTo=0,this._heightTo=0,this._texture=null,this._program=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=BR.default.compile(e,ov.vsh.plain.source(this._capabilities),ov.fsh.blit.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler0",0),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture&&e.deleteTexture(this._texture),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture,0),t.viewport(0,0,this._width,this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4)}getWidth(){return this._width}getHeight(){return this._height}getTexture(){return this._texture}resize(e,t){this._widthFrom=e,this._heightFrom=t,this._reconfigure()}configure(e,t){this._widthTo=e,this._heightTo=t,this._reconfigure()}_reconfigure(){if(this._widthFrom<=0||this._heightFrom<=0||this._widthTo<=0||this._heightTo<=0||!this._initialized)return;this._width=this._widthTo>this._widthFrom?Math.floor(this._widthTo/this._widthFrom)*this._widthFrom:this._widthFrom,this._height=this._heightTo>this._heightFrom?Math.floor(this._heightTo/this._heightFrom)*this._heightFrom:this._heightFrom;let e=this._gl;this._texture&&e.deleteTexture(this._texture),this._texture=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,this._width,this._height,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}};dm.default=um});var pm=be(Qu=>{"use strict";Object.defineProperty(Qu,"__esModule",{value:!0});Qu.default=void 0;var kR=Si(),fm=class{constructor(e){this._capacity=e,this.evict=new kR.Event,this._size=0,this._index=0,this._buffer=new Array(this._capacity);for(let t=0;t<this._capacity;t++)this._buffer[t]=null}size(){return this._size}pop(){if(this._size===0)return;let e=this._buffer[this._index];return this._buffer[this._index]=null,this._index=(this._index+1)%this._capacity,this._size--,e}push(e){return this._size===this._capacity&&this.evict.dispatch(this.pop()),this._buffer[(this._index+this._size++)%this._capacity]=e,this}forEach(e){for(let t=0;t<this._size;t++)e(this._buffer[(this._index+t)%this._capacity]);return this}clear(){for(let e=0;e<this._capacity;e++)this._buffer[e]=null;return this._size=0,this._index=0,this}capacity(){return this._capacity}};Qu.default=fm});var uv=be(ed=>{"use strict";Object.defineProperty(ed,"__esModule",{value:!0});ed.detect=void 0;function hv(i,e){let t=i.createTexture(),n=i.createFramebuffer();i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,t),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,64,64,0,i.RGBA,e,null),i.bindFramebuffer(i.FRAMEBUFFER,n),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,t,0);let s=i.checkFramebufferStatus(i.FRAMEBUFFER);return i.deleteFramebuffer(n),i.deleteTexture(t),s===i.FRAMEBUFFER_COMPLETE}function zR(i){return i.getExtension("WEBGL_color_buffer_float"),i.getExtension("OES_texture_float")?hv(i,i.FLOAT):!1}function HR(i){i.getExtension("EXT_color_buffer_half_float");let e=i.getExtension("OES_texture_half_float");return e?hv(i,e.HALF_FLOAT_OES):!1}function cv(i,e,t){let n=i.getShaderPrecisionFormat(e,t);return!!n&&n.precision>0}function VR(i=null){if(!i){let e=document.createElement("canvas");e.width=64,e.height=64,i=e.getContext("webgl")||e.getContext("experimental-webgl")}return i?{floatTextures:zR(i),halfFloatTextures:HR(i),highpInFsh:cv(i,i.FRAGMENT_SHADER,i.HIGH_FLOAT),highpInVsh:cv(i,i.VERTEX_SHADER,i.HIGH_FLOAT)}:null}ed.detect=VR});var fv=be(_m=>{"use strict";Object.defineProperty(_m,"__esModule",{value:!0});var vo=(ot(),rt(at)),dv=xo(),GR=vo.__importDefault(yo()),WR=vo.__importDefault(iv()),qR=vo.__importDefault(sv()),XR=vo.__importDefault(av()),YR=vo.__importDefault(lv()),jR=vo.__importDefault(pm()),$R=uv(),JR=5,mm=class i{constructor(e,t={}){this._canvas=e,this._onContextLost=s=>{s.preventDefault(),this._gl=null,this._mainProgram=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._sourceTexture=null,this._phosphorProcessor=null,this._ntscProcessor=null,this._integerScalingProcessor=null,this._scanlineProcessor=null,this._processors=[]},this._onContextRestored=()=>{this._getRenderingContext(),this.init()},this._config=null,this._gl=null,this._video=null,this._capabilities=null,this._mainProgram=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._sourceTexture=null,this._anmiationFrameHandle=0,this._phosphorProcessor=null,this._ntscProcessor=null,this._scanlineProcessor=null,this._integerScalingProcessor=null,this._processors=[],this._pendingFrames=new jR.default(3),this._consecutiveUnderflows=0,this._hasFrame=!1;let n={gamma:1,scalingMode:"qis",phosphorLevel:.5,scanlineLevel:.2,tvEmulation:"composite"};this._config=Object.assign(Object.assign({},n),t),this._getRenderingContext(),this._canvas.addEventListener("webglcontextlost",this._onContextLost),this._canvas.addEventListener("webglcontextrestored",this._onContextRestored),this._pendingFrames.evict.addHandler(s=>s.release())}init(){return this._gl?(this._phosphorProcessor=new WR.default(this._gl,this._capabilities),this._ntscProcessor=new qR.default(this._gl,this._capabilities),this._scanlineProcessor=new XR.default(this._gl,this._capabilities),this._integerScalingProcessor=new YR.default(this._gl,this._capabilities),this._updateCanvasSize(),this._mainProgram=GR.default.compile(this._gl,dv.vsh.plain.source(this._capabilities),dv.fsh.blitWithGamma.source(this._capabilities)),this._mainProgram.use(),this._mainProgram.uniform1i("u_Sampler0",0),this._createVertexCoordinateBuffer(),this._createTextureCoordinateBuffer(),this._configureSourceTexture(),this._applyConfiguration(),this):this}close(){let e=this._gl;if(this._cancelDraw(),this.unbind(),e)return this._mainProgram.delete(),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),e.deleteTexture(this._sourceTexture),this._ntscProcessor.destroy(),this._phosphorProcessor.destroy(),this._scanlineProcessor.destroy(),this._integerScalingProcessor.destroy(),this;this._canvas.removeEventListener("webglcontextlost",this._onContextLost),this._canvas.removeEventListener("webglcontextrestored",this._onContextRestored),this._pendingFrames.forEach(t=>t.release())}resize(e,t){return this._updateCanvasSize(e,t),this._updateVertexBuffer(),this._video&&(this._configureProcessors(),this._scheduleDraw()),this._hasFrame&&this._draw(),this}getCanvas(){return this._canvas}bind(e){return this._video?this:(this._video=e,this._video.newFrame.addHandler(i._frameHandler,this),this._configureProcessors(),this._scheduleDraw(),this)}unbind(){return this._video?(this._cancelDraw(),this._video.newFrame.removeHandler(i._frameHandler,this),this._video=null,this._pendingFrames.forEach(e=>e.release()),this._pendingFrames.clear(),this):this}getConfig(){return this._config}updateConfig(e){return this}static _frameHandler(e,t){t._pendingFrames.size()===t._pendingFrames.capacity()&&(t._pendingFrames.forEach(n=>n.release()),t._pendingFrames.clear()),t._pendingFrames.push(e),t._scheduleDraw()}_getRenderingContext(){let e={alpha:!1,depth:!1,antialias:!1};if(this._gl=this._canvas.getContext("webgl",e)||this._canvas.getContext("experimental-webgl",e),!this._gl)throw new Error("unable to acquire webgl context");this._capabilities=(0,$R.detect)(this._gl)}_scheduleDraw(){this._anmiationFrameHandle===0&&(this._anmiationFrameHandle=requestAnimationFrame(()=>this._onAnimationFrame()))}_cancelDraw(){this._anmiationFrameHandle!==0&&cancelAnimationFrame(this._anmiationFrameHandle),this._anmiationFrameHandle=0}_onAnimationFrame(){let e=this._gl;if(this._anmiationFrameHandle=0,this._pendingFrames.size()===0){this._consecutiveUnderflows++<=JR&&this._scheduleDraw();return}this._consecutiveUnderflows=0,this._scheduleDraw();let t=this._pendingFrames.pop();e&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._sourceTexture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t.get()),t.release(),this._hasFrame=!0,this._draw())}_draw(){if(!this._gl)return;let e=this._gl,t=this._sourceTexture;for(let n of this._processors)n.render(t),t=n.getTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,this._config.scalingMode==="none"?e.NEAREST:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,this._config.scalingMode==="none"?e.NEAREST:e.LINEAR),this._mainProgram.use(),this._mainProgram.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,e.FLOAT,!1,0,0),this._mainProgram.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,e.FLOAT,!1,0,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_STRIP,0,4)}_createVertexCoordinateBuffer(){if(!this._gl)return;let e=this._gl,t=e.drawingBufferWidth,n=e.drawingBufferHeight,s=t>0?2/t:1,r=n>0?2/n:1,a,o,c,l;4/3*n<=t?(o=2,a=4/3*n*s,l=1,c=Math.floor(-4/3*n)/2*s):(o=t/(4/3)*r,a=2,l=Math.floor(t/(4/3))/2*r,c=-1);let u=[c+a,l,c,l,c+a,l-o,c,l-o];this._vertexCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(u),e.STATIC_DRAW)}_updateVertexBuffer(){this._gl&&(this._gl.deleteBuffer(this._vertexCoordinateBuffer),this._createVertexCoordinateBuffer())}_createTextureCoordinateBuffer(){if(!this._gl)return;let e=this._gl,t=[1,1,0,1,1,0,0,0];this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t),e.STATIC_DRAW)}_updateCanvasSize(e,t){(typeof e>"u"||typeof t>"u")&&(e=this.getCanvas().clientWidth,t=this.getCanvas().clientHeight);let n=window.devicePixelRatio||1;this.getCanvas().width=e*n,this.getCanvas().height=t*n}_configureSourceTexture(){if(!this._gl)return;let e=this._gl;this._sourceTexture||(this._sourceTexture=e.createTexture()),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._sourceTexture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,1)}_configureProcessors(){if(!this._video||!this._gl)return;switch(this._phosphorProcessor.configure(this._config.phosphorLevel),this._scanlineProcessor.configure(this._config.scanlineLevel),this._integerScalingProcessor.configure(this._gl.drawingBufferWidth,this._gl.drawingBufferHeight),this._config.tvEmulation){case"composite":this._ntscProcessor.configure("composite");break;case"svideo":this._ntscProcessor.configure("svideo");break}let e=this._video.getWidth(),t=this._video.getHeight();for(let n of this._processors)n.resize(e,t),e=n.getWidth(),t=n.getHeight()}_applyConfiguration(){this._gl&&(this._mainProgram.use(),this._mainProgram.uniform1f("u_Gamma",this._config.gamma),this._processors=[],this._config.tvEmulation!=="none"&&(this._ntscProcessor.init(),this._processors.push(this._ntscProcessor)),this._config.phosphorLevel>0&&(this._phosphorProcessor.init(),this._processors.push(this._phosphorProcessor)),this._config.scanlineLevel>0&&(this._scanlineProcessor.init(),this._processors.push(this._scanlineProcessor)),this._config.scalingMode==="qis"&&(this._integerScalingProcessor.init(),this._processors.push(this._integerScalingProcessor)),this._configureProcessors())}};_m.default=mm});var pv=be(td=>{"use strict";Object.defineProperty(td,"__esModule",{value:!0});td.default=void 0;var gm=class i{constructor(e){this._cache=e,this._context=null,this._source=null,this._gain=null,this._audio=null,this._volume=0,this._masterVolume=1}init(e,t){this._context=e,this._gain=this._context.createGain(),this._gain.connect(t)}bind(e){this._audio||(this._audio=e,this._volume=this._audio.getVolume(),this._updateGain(),this._audio.volumeChanged.addHandler(i._onVolumeChanged,this),this._audio.bufferChanged.addHandler(i._onBufferChanged,this),this._audio.stop.addHandler(i._onStop,this))}unbind(){this._audio&&(this._audio.volumeChanged.removeHandler(i._onVolumeChanged,this),this._audio.bufferChanged.removeHandler(i._onBufferChanged,this),this._audio.stop.removeHandler(i._onStop,this),this._source&&(this._source.stop(),this._source=null),this._audio=null)}setMasterVolume(e){this._masterVolume=e,this._updateGain()}static _onVolumeChanged(e,t){t._volume=e,t._updateGain()}static _onBufferChanged(e,t){if(!t._cache.has(e)){let r=t._audio.getBuffer(e),a=t._context.createBuffer(1,r.getLength(),r.getSampleRate());a.getChannelData(0).set(r.getContent()),t._cache.set(e,a)}let n=t._cache.get(e),s=t._context.createBufferSource();t._source&&t._source.stop(),s.loop=!0,s.buffer=n,s.connect(t._gain),s.start(),t._source=s}static _onStop(e,t){t._source&&(t._source.stop(),t._source=null)}_updateGain(){this._gain.gain.value=this._volume*this._masterVolume}};td.default=gm});var mv=be(id=>{"use strict";Object.defineProperty(id,"__esModule",{value:!0});id.default=void 0;var xm=class{constructor(){this._buffer=new Float32Array(2),this._fractionalIndex=0,this._needsData=!1,this._ratio=0,this.reset(1,1)}reset(e,t){this._ratio=e/t,this._needsData=!1,this._fractionalIndex=0;for(let n=0;n<2;n++)this._buffer[n]=0}get(){let e=(1-this._fractionalIndex)*this._buffer[0]+this._fractionalIndex*this._buffer[1];return this._fractionalIndex+=this._ratio,this._fractionalIndex>1&&(this._fractionalIndex-=1,this._needsData=!0),e}push(e){this._buffer[0]=this._buffer[1],this._buffer[1]=e,this._needsData=!1}needsData(){return this._needsData}};id.default=xm});var gv=be(nd=>{"use strict";Object.defineProperty(nd,"__esModule",{value:!0});nd.default=void 0;var _v=(ot(),rt(at)),ZR=_v.__importDefault(pm()),KR=_v.__importDefault(mv()),ym=class i{constructor(e=1024){this._hostFragmentSize=e,this._outputSampleRate=0,this._bufferSize=0,this._volume=1,this._gain=null,this._processor=null,this._bufferUnderrun=!1,this._fragmentRing=null,this._fragmentSize=0,this._inputSampleRate=0,this._fragmentIndex=0,this._currentFragment=null,this._lastFragment=null,this._resampler=new KR.default}init(e,t){this._outputSampleRate=e.sampleRate,this._gain=e.createGain(),this._gain.gain.value=this._volume,this._gain.connect(t),this._processor=e.createScriptProcessor(this._hostFragmentSize,1,1),this._bufferSize=this._processor.bufferSize,this._processor.connect(this._gain),this._processor.onaudioprocess=s=>this._processAudio(s),e.createBuffer(1,1,e.sampleRate).getChannelData(0).set([0])}bind(e){this.unbind(),this._audio=e,this._fragmentSize=e.getFrameSize(),this._inputSampleRate=e.getSampleRate(),this._fragmentIndex=0,this._lastFragment=null,this._bufferUnderrun=!0,this._fragmentRing=new ZR.default(Math.ceil(4*this._bufferSize/this._outputSampleRate/this._fragmentSize*this._inputSampleRate)),this._fragmentRing.evict.addHandler(t=>t.release()),this._audio.newFrame.addHandler(i._onNewFragment,this),this._resampler.reset(this._inputSampleRate,this._outputSampleRate)}unbind(){this._audio&&(this._audio.newFrame.removeHandler(i._onNewFragment,this),this._lastFragment&&(this._lastFragment.release(),this._lastFragment=null),this._currentFragment&&(this._currentFragment.release(),this._currentFragment=null),this._fragmentRing&&(this._fragmentRing.forEach(e=>e.release()),this._fragmentRing.clear(),this._fragmentRing=null))}setMasterVolume(e){this._volume=e}static _onNewFragment(e,t){t._fragmentRing.push(e),t._currentFragment||(t._currentFragment=t._fragmentRing.pop(),t._fragmentIndex=0)}_processAudio(e){if(!this._audio)return;let t=e.outputBuffer.getChannelData(0),n=0,s=a=>{let o=this._lastFragment&&this._lastFragment.get();for(;n<a;)this._resampler.needsData()&&(this._resampler.push(this._audio&&this._audio.isPaused()||!o?0:o[this._fragmentIndex++]*this._volume),this._fragmentIndex>=this._fragmentSize&&(this._fragmentIndex=0)),t[n++]=this._resampler.get()};this._currentFragment&&this._bufferUnderrun&&(s(this._bufferSize>>>1),this._bufferUnderrun=!1);let r=this._currentFragment&&this._currentFragment.get();for(;n<this._bufferSize&&this._currentFragment;)this._resampler.needsData()&&(this._resampler.push(r[this._fragmentIndex++]*this._volume),this._fragmentIndex>=this._fragmentSize&&(this._fragmentIndex=0,this._lastFragment&&this._lastFragment.release(),this._lastFragment=this._currentFragment,this._currentFragment=this._fragmentRing.pop(),r=this._currentFragment&&this._currentFragment.get())),t[n++]=this._resampler.get();n<this._bufferSize&&(this._bufferUnderrun=!0),s(this._bufferSize)}};nd.default=ym});var bv=be(ad=>{"use strict";Object.defineProperty(ad,"__esModule",{value:!0});ad.default=void 0;var bo=(ot(),rt(at)),vv=fu(),QR=bo.__importDefault(pv()),eP=bo.__importDefault(gv()),kl=["touchstart","click","keydown"],xv=window.AudioContext||window.webkitAudioContext;function sd(i,e=500){return new Promise(t=>{i.then(()=>t()),setTimeout(t,e)})}var rd=class{constructor(){if(this._interactionListener=()=>{let e=this.context;this.interactionRequired=!1,kl.forEach(t=>document.removeEventListener(t,this._interactionListener)),this.mutex.runExclusive(()=>bo.__awaiter(this,void 0,void 0,function*(){return yield sd(e.resume()),new Promise(t=>setTimeout(()=>bo.__awaiter(this,void 0,void 0,function*(){yield sd(e.suspend()),t()}),100))}))},this.mutex=new vv.Mutex,this.context=null,this.interactionRequired=!0,!!xv){this.context=new xv;try{this.context.destination.channelCount=1}catch{console.warn("audio driver: failed to set channel count")}kl.forEach(e=>document.addEventListener(e,this._interactionListener))}}stopListening(){kl.forEach(e=>document.removeEventListener(e,this._interactionListener))}},yv=new rd,vm=class{constructor(e=0,t=0,n){this._touchListener=()=>{kl.forEach(s=>document.removeEventListener(s,this._touchListener,!0)),this._context&&(this._context.resume(),setTimeout(()=>{this._mutex.runExclusive(()=>this._suspended?this._context.suspend():this._context.resume())},10))},this._context=null,this._merger=null,this._waveformChannels=null,this._pcmChannels=null,this._channels=null,this._cache=new Map,this._mutex=new vv.Mutex,this._suspended=!0,this._isBound=!1,this._waveformChannels=new Array(e),this._pcmChannels=new Array(t);for(let s=0;s<e;s++)this._waveformChannels[s]=new QR.default(this._cache);for(let s=0;s<t;s++)this._pcmChannels[s]=new eP.default(n);this._channels=[...this._waveformChannels,...this._pcmChannels]}init(){let e=yv;yv=new rd,this._context=e.context,e.stopListening(),this._mutex=e.mutex,e.interactionRequired&&kl.forEach(t=>document.addEventListener(t,this._touchListener,!0)),this._merger=this._context.createChannelMerger(this._channels.length),this._merger.connect(this._context.destination),this._channels.forEach(t=>t.init(this._context,this._merger))}bind(e=[],t=[]){if(!this._isBound){if(e.length!==this._waveformChannels.length)throw new Error(`invalid number of waveform sources: expected ${this._waveformChannels.length}, got ${e.length}`);if(t.length!==this._pcmChannels.length)throw new Error(`invalid number of waveform sources: expected ${this._pcmChannels.length}, got ${t.length}`);this._waveformChannels.forEach((n,s)=>n.bind(e[s])),this._pcmChannels.forEach((n,s)=>n.bind(t[s])),this._isBound=!0,this.resume()}}unbind(){this._isBound&&(this._channels.forEach(e=>e.unbind()),this._isBound=!1,this.pause())}setMasterVolume(e,t){this._channels[e].setMasterVolume(t)}pause(){return this._mutex.runExclusive(()=>bo.__awaiter(this,void 0,void 0,function*(){this._suspended||(this._suspended=!0,yield sd(this._context.suspend()))}))}resume(){return this._mutex.runExclusive(()=>bo.__awaiter(this,void 0,void 0,function*(){this._suspended&&(this._suspended=!1,yield sd(this._context.resume()))}))}close(){this._mutex.runExclusive(()=>this._context.close())}};ad.default=vm});var wv=be(od=>{"use strict";Object.defineProperty(od,"__esModule",{value:!0});od.default=void 0;var bm=(ot(),rt(at)),Sv=bm.__importDefault(bv()),Sm=class{constructor(e){this._fragmentSize=e,this._pcmAudio=!1,this._volume=1}init(){}bind(e,t){if(!this._channels){this._channels=[...t],(!this._driver||this._pcmAudio!==e)&&(this._driver&&this._driver.close(),this._driver=e?new Sv.default(0,this._channels.length,this._fragmentSize):new Sv.default(this._channels.length,0,this._fragmentSize),this._driver.init()),e?this._driver.bind([],this._channels):this._driver.bind(this._channels,[]);for(let n=0;n<this._channels.length;n++)this._driver.setMasterVolume(n,this._volume);this._pcmAudio=e}}unbind(){this._channels&&(this._driver.unbind(),this._channels=null)}setMasterVolume(e){if(this._volume=e,this._channels)for(let t=0;t<this._channels.length;t++)this._driver.setMasterVolume(t,this._volume)}getMasterVolume(){return this._volume}pause(){return bm.__awaiter(this,void 0,void 0,function*(){this._driver&&(yield this._driver.pause())})}resume(){return bm.__awaiter(this,void 0,void 0,function*(){this._driver&&(yield this._driver.resume())})}};od.default=Sm});var Mv=be(zl=>{"use strict";Object.defineProperty(zl,"__esModule",{value:!0});zl.default=void 0;var wm=Si();function On(i){return{type:0,swtch:i}}function Mm(i){return{type:1,trigger:i}}var So=class i{constructor(e,t=i.defaultMappings){this._target=e,this.toggleFullscreen=new wm.Event,this.hardReset=new wm.Event,this.togglePause=new wm.Event,this._keydownListener=null,this._keyupListener=null,this._joystick0=null,this._joystick1=null,this._controlPanel=null,this._dispatchTable={},this._compiledMappings=new Map,this._compileMappings(t)}bind(e,t,n){this._joystick0||(this._joystick0=e,this._joystick1=t,this._controlPanel=n,this._updateActionTable(),this._keydownListener=s=>{if(!this._compiledMappings.has(s.keyCode))return;let r=(s.shiftKey?4:0)|(s.ctrlKey?1:0)|(s.altKey?2:0);if(!this._compiledMappings.get(s.keyCode).has(r))return;let a=this._compiledMappings.get(s.keyCode).get(r);if(typeof a<"u"){s.preventDefault();let o=this._dispatchTable[a];switch(o.type){case 0:o.swtch.toggle(!0);break;case 1:o.trigger.dispatch(void 0);break;default:}}},this._keyupListener=s=>{if(this._compiledMappings.has(s.keyCode))for(let r of this._compiledMappings.get(s.keyCode).values()){s.preventDefault();let a=this._dispatchTable[r];switch(a.type){case 0:a.swtch.toggle(!1);break;default:}}},this._target.addEventListener("keydown",this._keydownListener),this._target.addEventListener("keyup",this._keyupListener))}unbind(){this._joystick0&&(this._target.removeEventListener("keydown",this._keydownListener),this._target.removeEventListener("keyup",this._keyupListener),this._joystick0=this._joystick1=this._controlPanel=null,this._keydownListener=this._keyupListener=null)}_updateActionTable(){this._dispatchTable[12]=Mm(this.toggleFullscreen),this._dispatchTable[13]=Mm(this.hardReset),this._dispatchTable[14]=Mm(this.togglePause),this._dispatchTable[0]=On(this._controlPanel.getSelectSwitch()),this._dispatchTable[1]=On(this._controlPanel.getResetButton()),this._dispatchTable[2]=On(this._joystick0.getLeft()),this._dispatchTable[3]=On(this._joystick0.getRight()),this._dispatchTable[4]=On(this._joystick0.getUp()),this._dispatchTable[5]=On(this._joystick0.getDown()),this._dispatchTable[10]=On(this._joystick0.getFire()),this._dispatchTable[6]=On(this._joystick1.getLeft()),this._dispatchTable[7]=On(this._joystick1.getRight()),this._dispatchTable[8]=On(this._joystick1.getUp()),this._dispatchTable[9]=On(this._joystick1.getDown()),this._dispatchTable[11]=On(this._joystick1.getFire())}_compileMappings(e){let t=(n,s,r)=>{if(r&-8)throw new Error(`invalid modifier set ${r}`);this._compiledMappings.has(s)||this._compiledMappings.set(s,new Map),this._compiledMappings.get(s).set(r,n)};e.forEach(n=>{let s=n.action;(Array.isArray(n.spec)?n.spec:[n.spec]).forEach(a=>t(s,typeof a=="object"?a.keycode:a,typeof a=="object"?a.modifiers:0))})}};zl.default=So;(function(i){i.defaultMappings=[{action:0,spec:{keycode:32,modifiers:4}},{action:1,spec:{keycode:13,modifiers:4}},{action:2,spec:[65,37]},{action:3,spec:[68,39]},{action:4,spec:[87,38]},{action:5,spec:[83,40]},{action:10,spec:[32,86]},{action:6,spec:74},{action:7,spec:76},{action:8,spec:73},{action:9,spec:75},{action:11,spec:66},{action:12,spec:13},{action:13,spec:{keycode:82,modifiers:4}},{action:14,spec:80}]})(So||(So={}));zl.default=So});var Ev=be(Tm=>{"use strict";Object.defineProperty(Tm,"__esModule",{value:!0});var tP=Si(),Em=class{constructor(e=500,t=200){this._maxTapLength=e,this._timeout=t,this.trigger=new tP.Event,this._dispatch=!1,this._touching=!1,this._lastTouchEligible=!1,this._lastTouchStart=0,this._lastTouchEnd=0}startTouch(){this._lastTouchStart=Date.now(),!this._touching&&(this._touching=!0,this._dispatch=this._lastTouchEligible&&this._lastTouchStart-this._lastTouchEnd<this._timeout)}endTouch(){this._lastTouchEnd=Date.now(),this._dispatch&&(this._dispatch=!1,this.trigger.dispatch(void 0)),this._touching&&(this._touching=!1,this._lastTouchEligible=this._lastTouchStart-this._lastTouchEnd<this._maxTapLength)}cancelTouch(){this.endTouch(),this._lastTouchEligible=!1}isDispatching(){return this._dispatch}};Tm.default=Em});var Tv=be(Rm=>{"use strict";Object.defineProperty(Rm,"__esModule",{value:!0});var iP=(ot(),rt(at)),nP=Si(),sP=iP.__importDefault(Ev()),Am=class{constructor(e,t=15,n=!1){this._canvas=e,this._joystickSensitivity=t,this._leftHanded=n,this._onTouchStart=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=new Cm(s.changedTouches.item(r),this._canvas),o=a.touch.identifier;if((this._leftHanded?a.x>.5:a.x<=.5)?a.y<=.5?a.type="alt":a.type=this._isAlt?"pause":"fire":a.y<=.5?a.type=this._isAlt?"select":"joystick":a.type=this._isAlt?"reset":"joystick",!(this._pendingTouches.has(o)||this._pendingTouches.has(a.type)))switch(this._pendingTouches.set(o,a),this._pendingTouches.set(a.type,a),a.type){case"alt":this._isAlt=!0,this._fullscreenDoubleTapDetector.startTouch();break;case"fire":this._joystick.getFire().toggle(!0);break;case"pause":this.togglePause.dispatch(void 0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"select":this._select.toggle(!0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"reset":this._reset.toggle(!0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"joystick":break;default:throw new Error("invalid touch type")}}s.preventDefault()},this._onTouchEnd=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=this._pendingTouches.get(s.changedTouches.item(r).identifier);if(a){switch(a.type){case"alt":this._isAlt=!1,this._fullscreenDoubleTapDetector.endTouch();break;case"fire":this._joystick.getFire().toggle(!1);break;case"select":this._select.toggle(!1);break;case"reset":this._reset.toggle(!1);break;case"joystick":this._joystick.getDown().toggle(!1),this._joystick.getUp().toggle(!1),this._joystick.getLeft().toggle(!1),this._joystick.getRight().toggle(!1);break;case"pause":break;default:throw new Error("invalid touch type")}this._pendingTouches.delete(a.type),this._pendingTouches.delete(a.touch.identifier)}}s.preventDefault()},this._onTouchMove=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=s.changedTouches.item(r),o=this._pendingTouches.get(a.identifier);if(!o||o.type!=="joystick")continue;let c=a.clientX-o.x0,l=a.clientY-o.y0,u=Math.sqrt(c*c+l*l),h=Math.abs(l/u),f=Math.abs(c/u),d=u>this._joystickSensitivity;this._joystick.getLeft().toggle(d&&c<0&&f>.5),this._joystick.getRight().toggle(d&&c>0&&f>.5),this._joystick.getUp().toggle(d&&l<0&&h>.5),this._joystick.getDown().toggle(d&&l>0&&h>.5),u>3*this._joystickSensitivity&&(o.x0+=c/u*(u-3*this._joystickSensitivity),o.y0+=l/u*(u-3*this._joystickSensitivity))}s.preventDefault()},this.togglePause=new nP.Event,this._fullscreenDoubleTapDetector=new sP.default,this._bound=!1,this._joystick=null,this._select=null,this._reset=null,this._isAlt=!1,this._pendingTouches=new Map,this.toggleFullscreen=this._fullscreenDoubleTapDetector.trigger}static isSupported(){return"ontouchstart"in window}bind(e,t){this._bound||(this._bound=!0,this._joystick=e,this._select=t.getSelectSwitch(),this._reset=t.getResetButton(),this._bindListeners())}unbind(){this._bound&&(this._unbindListeners(),this._bound=!1,this._joystick=this._reset=this._select=null)}_bindListeners(){this._canvas.addEventListener("touchstart",this._onTouchStart),this._canvas.addEventListener("touchend",this._onTouchEnd),this._canvas.addEventListener("touchmove",this._onTouchMove)}_unbindListeners(){this._canvas.removeEventListener("touchstart",this._onTouchStart),this._canvas.removeEventListener("touchend",this._onTouchEnd),this._canvas.removeEventListener("touchmove",this._onTouchMove)}},Cm=class{constructor(e,t){this.touch=e,this.type="unknown";let n=t.getBoundingClientRect();this.x=(e.clientX-n.left)/n.width,this.y=(e.clientY-n.top)/n.height,this.x0=e.clientX,this.y0=e.clientY}};Rm.default=Am});var Av=be(Im=>{"use strict";Object.defineProperty(Im,"__esModule",{value:!0});var Pm=class{constructor(){this._x=-1,this._listener=this._onDocumentMouseMove.bind(this)}bind(e){this._paddle||(this._paddle=e,this._x=-1,document.addEventListener("mousemove",this._listener))}unbind(){this._paddle&&(document.removeEventListener("mousemove",this._listener),this._paddle=null)}_onDocumentMouseMove(e){if(this._x>=0){let t=e.screenX-this._x,n=this._paddle.getValue();n+=-t/window.innerWidth/.9,n<0&&(n=0),n>1&&(n=1),this._paddle.setValue(n)}this._x=e.screenX}};Im.default=Pm});var Cv=be(Lm=>{"use strict";Object.defineProperty(Lm,"__esModule",{value:!0});var Dm=class{constructor(){this._state=!1,this._dirty=!1}toggle(e){e!==this._state&&(this._state=e,this._dirty=!0)}setState(e){this._state=e,this._dirty=!1}sync(e){this._dirty&&(e.toggle(this._state),this._dirty=!1)}};Lm.default=Dm});var Rv=be(wo=>{"use strict";Object.defineProperty(wo,"__esModule",{value:!0});wo.axis=wo.button=void 0;function rP(i,e){return{type:"button",index:i,target:e}}wo.button=rP;function aP(i,e,t){return{type:"axis",index:i,sign:e,target:t}}wo.axis=aP});var Pv=be(Mo=>{"use strict";Object.defineProperty(Mo,"__esModule",{value:!0});Mo.defaultMapping=void 0;var Xi=Rv();Mo.defaultMapping=[(0,Xi.button)(12,"up"),(0,Xi.button)(13,"down"),(0,Xi.button)(14,"left"),(0,Xi.button)(15,"right"),(0,Xi.button)(8,"select"),(0,Xi.button)(9,"start"),...[0,1,2,3,10,11].map(i=>(0,Xi.button)(i,"fire")),...[4,5,6,7].map(i=>(0,Xi.button)(i,"pause")),(0,Xi.axis)(0,"negative","left"),(0,Xi.axis)(0,"positive","right"),(0,Xi.axis)(1,"negative","up"),(0,Xi.axis)(1,"positive","down"),(0,Xi.axis)(2,"negative","left"),(0,Xi.axis)(2,"positive","right"),(0,Xi.axis)(3,"negative","up"),(0,Xi.axis)(3,"positive","down")];Mo.default=Mo.defaultMapping});var Dv=be(fa=>{"use strict";Object.defineProperty(fa,"__esModule",{value:!0});fa.auxTargets=fa.joystickTargets=void 0;var oP=(ot(),rt(at)),lP=Si(),cP=oP.__importDefault(Cv()),Iv=Pv(),hP=50;fa.joystickTargets=["left","right","up","down","fire","start","select","pause"];fa.auxTargets=["start","select","pause"];function uP(i){return typeof i=="object"?i.pressed:i>.5}var Fm=class i{constructor(){this._onGamepadConnect=()=>this.probeGamepads(),this._onGamepadDisconnect=()=>this.probeGamepads(),this.gamepadCountChanged=new lP.Event,this._shadows=null,this._mappings=new Map,this._mappingStates=new WeakMap,this._mappingTargets=new WeakMap,this._bound=!1,this._joysticks=[],this._auxSwitches={},this._gamepadCount=0,this._lastPoll=0,this.setMapping(Iv.defaultMapping)}static probeGamepadCount(){let e=0,t=navigator.getGamepads();for(let n=0;n<t.length;n++)t[n]&&e++;return e}init(){if(!navigator.getGamepads)throw new Error("gamepad API not available");this.probeGamepads(),window.addEventListener("gamepadconnected",this._onGamepadConnect),window.addEventListener("gamepaddisconnected",this._onGamepadDisconnect)}deinit(){this.unbind(),window.removeEventListener("gamepadconnected",this._onGamepadConnect),window.removeEventListener("gamepaddisconnected",this._onGamepadDisconnect)}bind(e=[],t={}){this._bound||(this._bound=!0,this._joysticks=e,this._auxSwitches=t,this._bound=!0,this._shadows=new WeakMap,this._controlledSwitches().forEach(n=>{let s=new cP.default;this._shadows.set(n,s),s.setState(n.read()),n.beforeRead.addHandler(i._onBeforeSwitchRead,this)}))}unbind(){this._bound&&(this._controlledSwitches().forEach(e=>e.beforeRead.removeHandler(i._onBeforeSwitchRead,this)),this._shadows=null,this._auxSwitches={},this._joysticks=[],this._bound=!1)}getGamepadCount(){return this._gamepadCount}setMapping(e,t){typeof t<"u"&&this._mappings.set(t,e);let n=new Map,s=[];for(let r of e)s.indexOf(r.target)&&(s.push(r.target),n.set(r.target,!1));this._mappingStates.set(e,n),this._mappingTargets.set(e,s)}clearMapping(e){this._mappings.delete(e)}poll(){this._readGamepads()}static _onBeforeSwitchRead(e,t){t.poll()}probeGamepads(){let e=i.probeGamepadCount();e!==this._gamepadCount&&(this._gamepadCount=e,this.gamepadCountChanged.dispatch(this._gamepadCount))}_getSwitchForTarget(e,t=null){if(this._auxSwitches[e])return this._auxSwitches[e];if(!t)return null;switch(e){case"up":return t.getUp();case"down":return t.getDown();case"left":return t.getLeft();case"right":return t.getRight();case"fire":return t.getFire();default:return null}}_controlledSwitches(){let e=[...Object.keys(this._auxSwitches).map(t=>this._auxSwitches[t])];for(let t of this._joysticks)e.push(t.getLeft(),t.getRight(),t.getUp(),t.getDown(),t.getFire());return e}_readGamepads(){let e=Date.now();if(this._gamepadCount===0||e-this._lastPoll<hP)return;this._lastPoll=e;let t=navigator.getGamepads(),n=0;for(let s=0;s<t.length;s++){let r=t[s];if(!r)continue;let a=this._mappings.get(r.id)||Iv.defaultMapping,o=this._mappingStates.get(a),c=this._mappingTargets.get(a);for(let l of c)o.set(l,!1);for(let l of a)switch(l.type){case"button":let u=r.buttons[l.index];typeof u<"u"&&uP(u)&&o.set(l.target,!0);break;case"axis":let h=r.axes[l.index];typeof h<"u"&&(l.sign==="positive"?h>.5:h<-.5)&&o.set(l.target,!0);break}for(let l of c){let u=this._getSwitchForTarget(l,this._joysticks[n]);if(!u)continue;let h=this._shadows.get(u);h.toggle(o.get(l)),h.sync(u)}n++}}};fa.default=Fm});var Uv={};xd(Uv,{default:()=>dP});var Lv,Ys,Fv,bn,dP,Nv=c_(()=>{Lv=[["requestFullscreen","exitFullscreen","fullscreenElement","fullscreenEnabled","fullscreenchange","fullscreenerror"],["webkitRequestFullscreen","webkitExitFullscreen","webkitFullscreenElement","webkitFullscreenEnabled","webkitfullscreenchange","webkitfullscreenerror"],["webkitRequestFullScreen","webkitCancelFullScreen","webkitCurrentFullScreenElement","webkitCancelFullScreen","webkitfullscreenchange","webkitfullscreenerror"],["mozRequestFullScreen","mozCancelFullScreen","mozFullScreenElement","mozFullScreenEnabled","mozfullscreenchange","mozfullscreenerror"],["msRequestFullscreen","msExitFullscreen","msFullscreenElement","msFullscreenEnabled","MSFullscreenChange","MSFullscreenError"]],Ys=(()=>{if(typeof document>"u")return!1;let i=Lv[0],e={};for(let t of Lv)if(t?.[1]in document){for(let[s,r]of t.entries())e[i[s]]=r;return e}return!1})(),Fv={change:Ys.fullscreenchange,error:Ys.fullscreenerror},bn={request(i=document.documentElement,e){return new Promise((t,n)=>{let s=()=>{bn.off("change",s),t()};bn.on("change",s);let r=i[Ys.requestFullscreen](e);r instanceof Promise&&r.then(s).catch(n)})},exit(){return new Promise((i,e)=>{if(!bn.isFullscreen){i();return}let t=()=>{bn.off("change",t),i()};bn.on("change",t);let n=document[Ys.exitFullscreen]();n instanceof Promise&&n.then(t).catch(e)})},toggle(i,e){return bn.isFullscreen?bn.exit():bn.request(i,e)},onchange(i){bn.on("change",i)},onerror(i){bn.on("error",i)},on(i,e){let t=Fv[i];t&&document.addEventListener(t,e,!1)},off(i,e){let t=Fv[i];t&&document.removeEventListener(t,e,!1)},raw:Ys};Object.defineProperties(bn,{isFullscreen:{get:()=>!!document[Ys.fullscreenElement]},element:{enumerable:!0,get:()=>document[Ys.fullscreenElement]??void 0},isEnabled:{enumerable:!0,get:()=>!!document[Ys.fullscreenEnabled]}});Ys||(bn={isEnabled:!1});dP=bn});var Ov=be(Eo=>{"use strict";Object.defineProperty(Eo,"__esModule",{value:!0});Eo.isIOS=Eo.isSafari=void 0;Eo.isSafari="safari"in window;Eo.isIOS=!!navigator.platform.match(/iPhone|iPad|iPod/)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1});var Bv=be(Nm=>{"use strict";Object.defineProperty(Nm,"__esModule",{value:!0});var fP=(ot(),rt(at)),Pr=fP.__importDefault((Nv(),rt(Uv))),pP=Ov(),ld=pP.isIOS,Um=class{constructor(e,t=1e5,n="stellerator-fullscreen"){this._videoDriver=e,this._zIndex=t,this._fullscreenClass=n,this._resizeListener=()=>{this._resizeHandle||(this._resizeHandle=setTimeout(()=>{this._resizeHandle=null,this._adjustSizeForFullscreen()},100))},this._resizeHandle=null,this._changeListener=this._onChange.bind(this),this._engaged=!1}engage(){this._engaged||(this._engaged=!0,ld||!Pr.default?(this._adjustSizeForFullscreen(),window.addEventListener("resize",this._resizeListener),this._engaged=!0):(Pr.default.on("change",this._changeListener),Pr.default.request(this._videoDriver.getCanvas())))}disengage(){this._engaged&&(ld||!Pr.default?(this._resetSize(),window.removeEventListener("resize",this._resizeListener),this._engaged=!1):Pr.default.exit())}toggle(){this._engaged?this.disengage():this.engage()}isEngaged(){return this._engaged}_onChange(){Pr.default&&(Pr.default.isFullscreen?(window.addEventListener("resize",this._resizeListener),this._adjustSizeForFullscreen()):(this._resetSize(),window.removeEventListener("resize",this._resizeListener),Pr.default.off("change",this._changeListener),this._engaged=!1))}_resetSize(){let e=this._videoDriver.getCanvas();this._resizeHandle&&(clearTimeout(this._resizeHandle),this._resizeHandle=null),e.style.width="",e.style.height="",e.style.maxWidth="",e.style.maxHeight="",ld&&(e.style.position="",e.style.top="",e.style.left="",e.style.zIndex=""),document.body.classList.remove(this._fullscreenClass),setTimeout(()=>this._videoDriver.resize(),0)}_adjustSizeForFullscreen(){let e=this._videoDriver.getCanvas();this._videoDriver.resize(window.innerWidth,window.innerHeight),e.style.width=window.innerWidth+"px",e.style.height=window.innerHeight+"px",e.style.maxWidth=window.innerWidth+"px",e.style.maxHeight=window.innerHeight+"px",ld&&(e.style.position="fixed",e.style.top="0",e.style.left="0",e.style.zIndex=""+this._zIndex),document.body.classList.add(this._fullscreenClass)}};Nm.default=Um});var kv=be(cd=>{"use strict";Object.defineProperty(cd,"__esModule",{value:!0});cd.default=void 0;var Om;(function(i){let e;(function(s){s.vanilla_2k="vanilla_2k",s.vanilla_4k="vanilla_4k",s.bankswitch_2k_cv="bankswitch_2k_cv",s.bankswitch_8k_F8="bankswitch_8k_F8",s.bankswitch_8k_E0="bankswitch_8k_E0",s.bankswitch_8k_3F="bankswitch_8k_3F",s.bankswitch_8k_FE="bankswitch_8k_FE",s.bankswitch_8k_UA="bankswitch_8k_UA",s.bankswitch_8k_DPC="bankswitch_8k_DPC",s.bankswitch_8k_econobanking="bankswitch_8k_econobanking",s.bankswitch_8k_pp="bankswitch_8k_pp",s.bankswitch_12k_FA="bankswitch_12k_FA",s.bankswitch_16k_F6="bankswitch_16k_F6",s.bankswitch_16k_E7="bankswitch_16k_E7",s.bankswitch_FA2="bankswitch_FA2",s.bankswitch_32k_F4="bankswitch_32k_F4",s.bankswitch_64k_F0="bankswitch_64k_F0",s.bankswitch_64k_EF="bankswitch_64k_EF",s.bankswitch_3E="bankswitch_3E",s.bankswitch_supercharger="bankswitch_supercharger",s.bankswitch_dpc_plus="bankswitch_dpc_plus",s.bankswitch_cdf="bankswitch_cdf",s.unknown="unknown"})(e=i.CartridgeType||(i.CartridgeType={}));function t(){return[e.vanilla_2k,e.vanilla_4k,e.bankswitch_2k_cv,e.bankswitch_8k_F8,e.bankswitch_8k_E0,e.bankswitch_8k_3F,e.bankswitch_8k_FE,e.bankswitch_8k_UA,e.bankswitch_8k_econobanking,e.bankswitch_8k_pp,e.bankswitch_12k_FA,e.bankswitch_8k_DPC,e.bankswitch_16k_F6,e.bankswitch_16k_E7,e.bankswitch_FA2,e.bankswitch_32k_F4,e.bankswitch_3E,e.bankswitch_64k_F0,e.bankswitch_64k_EF,e.bankswitch_supercharger,e.bankswitch_dpc_plus,e.bankswitch_cdf,e.unknown]}i.getAllTypes=t;function n(s){switch(s){case e.vanilla_2k:return"plain 2k";case e.vanilla_4k:return"plain 4k";case e.bankswitch_2k_cv:return"2k CommaVideo scheme";case e.bankswitch_8k_F8:return"bankswitched 8k, F8 (Atari) scheme";case e.bankswitch_8k_E0:return"bankswitched 8k, E0 (Parker Bros.) scheme";case e.bankswitch_8k_3F:return"bankswitched 8k, 3F (Tigervision) scheme";case e.bankswitch_8k_FE:return"bankswitched 8k, FE (Activision) scheme";case e.bankswitch_8k_UA:return"bankswitched 8k, UA (Pleiades) scheme";case e.bankswitch_8k_pp:return"bankswitched 8k, Pink Panther scheme";case e.bankswitch_12k_FA:return"bankswitched 12k, FA (CBS) scheme";case e.bankswitch_8k_DPC:return"bankswitched 8k + DPC";case e.bankswitch_8k_econobanking:return"bankswitched 8k, econobanking scheme";case e.bankswitch_16k_F6:return"bankswitched 16k, F6 (Atari) scheme";case e.bankswitch_16k_E7:return"bankswitched 16k, E7 (M-Network) scheme";case e.bankswitch_FA2:return"bankswitched 28k/29k, FA2 (modified CBS) scheme";case e.bankswitch_32k_F4:return"bankswitched 32k, F4 (Atari) scheme";case e.bankswitch_3E:return"bankswitched 3E (Tigervision + RAM) scheme";case e.bankswitch_64k_F0:return"bankswitched 64k, F0 (Megaboy) scheme";case e.bankswitch_64k_EF:return"bankswitched 64k, EFSC (Homestar Runner) scheme";case e.bankswitch_supercharger:return"bankswitched supercharger";case e.bankswitch_dpc_plus:return"bankswitched DPC+";case e.bankswitch_cdf:return"bankswitched CDF";case e.unknown:return"unknown"}}i.describeCartridgeType=n})(Om||(Om={}));cd.default=Om});var zv=be(hd=>{"use strict";Object.defineProperty(hd,"__esModule",{value:!0});hd.default=void 0;var mP=Si(),Bm=class i{constructor(){this.stateChange=new mP.Event,this._state=!1,this._boundSwitch=null}bind(e){this.unbind(),this._boundSwitch=e,this._boundSwitch.toggle(this._state),this._boundSwitch.stateChanged.addHandler(i._onBoundStateChange,this),this._setState(this._boundSwitch.read())}unbind(){this._boundSwitch&&(this._boundSwitch.stateChanged.removeHandler(i._onBoundStateChange,this),this._boundSwitch=null)}toggle(e){return this._boundSwitch?this._boundSwitch.toggle(e):this._setState(e),this}read(){return this._state}static _onBoundStateChange(e,t){t._setState(e)}_setState(e){e!==this._state&&(this._state=e,this.stateChange.dispatch(this._state))}};hd.default=Bm});var Hv=be(ud=>{"use strict";Object.defineProperty(ud,"__esModule",{value:!0});ud.default=void 0;var _P=(ot(),rt(at)),Hl=_P.__importDefault(zv()),km=class{constructor(){this._reset=new Hl.default,this._select=new Hl.default,this._difficultyPlayer1=new Hl.default,this._difficultyPlayer2=new Hl.default,this._color=new Hl.default,this._boundControlPanel=null}bind(e){this.unbind(),this._boundControlPanel=e,this._reset.bind(this._boundControlPanel.getResetButton()),this._select.bind(this._boundControlPanel.getSelectSwitch()),this._difficultyPlayer1.bind(this._boundControlPanel.getDifficultySwitchP0()),this._difficultyPlayer2.bind(this._boundControlPanel.getDifficultySwitchP1()),this._color.bind(this._boundControlPanel.getColorSwitch()),this._difficultyPlayer1.toggle(!0),this._difficultyPlayer2.toggle(!0)}unbind(){this._boundControlPanel&&(this._reset.unbind(),this._select.unbind(),this._difficultyPlayer1.unbind(),this._difficultyPlayer2.unbind(),this._color.unbind(),this._boundControlPanel=null)}reset(){return this._reset}select(){return this._select}difficultyPlayer1(){return this._difficultyPlayer1}difficultyPlayer2(){return this._difficultyPlayer2}color(){return this._color}};ud.default=km});var Vv=be(Hm=>{"use strict";Object.defineProperty(Hm,"__esModule",{value:!0});var gP=Si(),zm=class i{constructor(){this.message=new gP.Event,this._io=null}bind(e){this._io||(e&&e.message.addHandler(i._onAsyncIOMessage,this),this._io=e)}unbind(){this._io&&(this._io.message.removeHandler(i._onAsyncIOMessage,this),this._io=null)}send(e){this._io&&this._io.send(e)}static _onAsyncIOMessage(e,t){t.message.dispatch(e)}};Hm.default=zm});var Wv=be($s=>{"use strict";Object.defineProperty($s,"__esModule",{value:!0});$s.default=$s.Stellerator=void 0;var Yt=(ot(),rt(at)),xP=fu(),yP=Si(),pa=Yt.__importDefault(mu()),vP=Yt.__importDefault(Zy()),bP=Yt.__importDefault(Qy()),SP=Yt.__importDefault(fv()),wP=Yt.__importDefault(wv()),MP=Yt.__importDefault(Mv()),EP=Yt.__importDefault(Tv()),TP=Yt.__importDefault(Av()),AP=Yt.__importDefault(Dv()),CP=Yt.__importDefault(Bv()),Vm=Yt.__importDefault(kv()),RP=Yt.__importDefault(qp()),PP=Yp(),IP=Yt.__importDefault(Hv()),Gv=Yt.__importDefault(Gp()),DP=Yt.__importDefault(Vv());function LP(i=js.CpuAccuracy.cycle){switch(i){case js.CpuAccuracy.cycle:return Gv.default.Type.stateMachine;case js.CpuAccuracy.instruction:return Gv.default.Type.batchedAccess;default:throw new Error(`invalid CPU Accuracy: ${i}`)}}var js=class i{constructor(e=null,t,n={}){this._pauseHandler=()=>{switch(this._emulationService.getState()){case pa.default.State.paused:this.resume();break;case pa.default.State.running:this.pause();break}},this._canvasElt=null,this._config=null,this._emulationService=null,this._serviceInitialized=null,this._videoDriver=null,this._fullscreenVideo=null,this._audioDriver=null,this._keyboardIO=null,this._asyncIO=null,this._touchIO=null,this._paddle=null,this._gamepad=null,this._controlPanel=new IP.default,this._state=i.State.stopped,this._driverManager=new bP.default,this._mutex=new xP.Mutex,this._canvasElt=e,this._config=Object.assign({gamma:1,scalingMode:i.ScalingMode.qis,tvEmulation:i.TvEmulation.svideo,phosphorLevel:.5,scanlineLevel:.2,audio:!0,volume:.5,enableKeyboard:!0,enableTouch:!0,touchLeftHanded:!1,touchJoystickSensitivity:15,keyboardTarget:document,fullscreenViaKeyboard:!0,paddleViaMouse:!0,pauseViaKeyboard:!0,pauseViaTouch:!0,fullscreenViaTouch:!0,enableGamepad:!0,resetViaKeyboard:!0},n),this._emulationService=new vP.default(t),this.frequencyUpdate=this._emulationService.frequencyUpdate;let s=new yP.Event;this._emulationService.stateChanged.addHandler(r=>s.dispatch(this._mapState(r))),this.stateChange=s,this._createDrivers(),this._driverManager.addDriver(this._controlPanel,r=>this._controlPanel.bind(r.getControlPanel())),this._driverManager.bind(this._emulationService),this._serviceInitialized=this._emulationService.init().then(void 0,r=>{throw console.log(r),r})}setGamma(e){return this._config.gamma=e,this._createVideoDriver(),this}getGamma(){return this._config.gamma}setScalingMode(e){return this._config.scalingMode=e,this._createVideoDriver(),this}getScalingMode(){return this._config.scalingMode}setTvEmulation(e){return this._config.tvEmulation=e,this._createVideoDriver(),this}getTvEmulation(){return this._config.tvEmulation}setPhosphorLevel(e){return this._config.phosphorLevel=e,this._createVideoDriver(),this}getPhosphorLevel(){return this._config.phosphorLevel}setScanlineLevel(e){return this._config.scanlineLevel=e,this._createVideoDriver(),this}getScanlineLevel(){return this._config.scanlineLevel}toggleFullscreen(e){return this._fullscreenVideo?(typeof e>"u"?this._fullscreenVideo.toggle():e?this._fullscreenVideo.engage():this._fullscreenVideo.disengage(),this):this}isFullscreen(){return this._fullscreenVideo?this._fullscreenVideo.isEngaged():!1}setVolume(e){return this._audioDriver&&this._audioDriver.setMasterVolume(Math.max(Math.min(e,1),0)),this}audioEnabled(){return!!this._audioDriver}getVolume(){return this._audioDriver?this._audioDriver.getMasterVolume():0}resize(){return this._videoDriver&&this._videoDriver.resize(),this}getState(){return this._state}getControlPanel(){return this._controlPanel}setCanvas(e){return this._canvasElt=e,this._createVideoDriver(),this._createTouchDriver(),this}releaseCanvas(){return this._removeVideoDriver(),this._removeTouchDriver(),this._canvasElt=null,this}start(e,t,n={}){return this._mutex.runExclusive(()=>Yt.__awaiter(this,void 0,void 0,function*(){typeof e=="string"&&(e=(0,PP.decode)(e));let s=RP.default.create({tvMode:this._convertTvMode(t),pcmAudio:!0});return typeof n.randomSeed<"u"&&n.randomSeed>0&&(s.randomSeed=n.randomSeed),typeof n.emulatePaddles<"u"&&(s.emulatePaddles=n.emulatePaddles),typeof n.frameStart<"u"&&(s.frameStart=n.frameStart),s.cpuType=LP(n.cpuAccuracy),yield this._serviceInitialized,this._state=this._mapState(yield this._emulationService.start(e,Object.assign(Object.assign({},s),{asyncIO:n.asyncIO}),n.cartridgeType))}))}run(e,t,n={}){return Yt.__awaiter(this,void 0,void 0,function*(){if((yield this.start(e,t,n))===i.State.paused)return this.resume()})}pause(){return Yt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Yt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.pause())}))})}resume(){return Yt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Yt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.resume())}))})}stop(){return Yt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Yt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.stop())}))})}reset(){return Yt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Yt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.reset())}))})}lastError(){return this._emulationService.getLastError()}asyncIOSend(e){return this._asyncIO.send(e),this}_convertTvMode(e){switch(e){case i.TvMode.ntsc:return 0;case i.TvMode.pal:return 1;case i.TvMode.secam:return 2;default:throw new Error(`invalid TV mode '${e}'`)}}_createDrivers(){if(this._createVideoDriver(),this._config.audio)try{this._audioDriver=new wP.default,this._audioDriver.init(),this._audioDriver.setMasterVolume(this._config.volume),this._driverManager.addDriver(this._audioDriver,e=>this._audioDriver.bind(!0,[e.getPCMChannel()])),this._emulationService.stateChanged.addHandler(e=>{switch(e){case pa.default.State.running:this._audioDriver.resume();break;default:this._audioDriver.pause();break}})}catch(e){console.error(`failed to initialize audio: ${e&&e.message}`)}this._createTouchDriver(),this._config.enableKeyboard&&(this._keyboardIO=new MP.default(this._config.keyboardTarget),this._driverManager.addDriver(this._keyboardIO,e=>this._keyboardIO.bind(e.getJoystick(0),e.getJoystick(1),e.getControlPanel())),this._config.fullscreenViaKeyboard&&this._keyboardIO.toggleFullscreen.addHandler(()=>this._fullscreenVideo&&this._fullscreenVideo.toggle()),this._config.pauseViaKeyboard&&this._keyboardIO.togglePause.addHandler(this._pauseHandler),this._config.resetViaKeyboard&&this._keyboardIO.hardReset.addHandler(()=>this.reset())),this._config.enableGamepad&&(this._gamepad=new AP.default,this._gamepad.init(),this._driverManager.addDriver(this._gamepad,e=>this._gamepad.bind([e.getJoystick(0),e.getJoystick(1)],{start:e.getControlPanel().getResetButton(),select:e.getControlPanel().getSelectSwitch()}))),this._config.paddleViaMouse&&(this._paddle=new TP.default,this._driverManager.addDriver(this._paddle,e=>this._paddle.bind(e.getPaddle(0)))),this._asyncIO=new DP.default,this.asyncIOMessage=this._asyncIO.message,this._driverManager.addDriver(this._asyncIO,(e,t)=>t.bind(e.getAsyncIO()))}_removeVideoDriver(){this._videoDriver&&(this._videoDriver.unbind(),this._driverManager.removeDriver(this._videoDriver),this._fullscreenVideo.disengage(),this._fullscreenVideo=null,this._videoDriver=null)}_createVideoDriver(){this._videoDriver&&this._removeVideoDriver(),this._canvasElt&&(this._videoDriver=new SP.default(this._canvasElt,{gamma:this._config.gamma,scalingMode:this._config.scalingMode,tvEmulation:this._config.tvEmulation,phosphorLevel:this._config.phosphorLevel,scanlineLevel:this._config.scanlineLevel}).init(),this._driverManager.addDriver(this._videoDriver,e=>this._videoDriver.bind(e.getVideo())),this._fullscreenVideo=new CP.default(this._videoDriver))}_removeTouchDriver(){this._touchIO&&(this._touchIO.unbind(),this._driverManager.removeDriver(this._touchIO),this._touchIO=null)}_createTouchDriver(){this._touchIO&&this._removeTouchDriver(),this._config.enableTouch&&(this._touchIO=new EP.default(this._canvasElt,this._config.touchJoystickSensitivity,this._config.touchLeftHanded),this._driverManager.addDriver(this._touchIO,e=>this._touchIO.bind(e.getJoystick(0),e.getControlPanel())),this._config.pauseViaTouch&&this._touchIO.togglePause.addHandler(this._pauseHandler),this._config.fullscreenViaTouch&&this._touchIO.toggleFullscreen.addHandler(()=>this._fullscreenVideo&&this._fullscreenVideo.toggle()))}_mapState(e){switch(e){case pa.default.State.stopped:return i.State.stopped;case pa.default.State.running:return i.State.running;case pa.default.State.paused:return i.State.paused;case pa.default.State.error:return i.State.error;default:throw new Error("cannot happen")}}};$s.Stellerator=js;$s.default=js;(function(i){let e;(function(a){a.ntsc="ntsc",a.pal="pal",a.secam="secam"})(e=i.TvMode||(i.TvMode={}));let t;(function(a){a.composite="composite",a.svideo="svideo",a.none="none"})(t=i.TvEmulation||(i.TvEmulation={}));let n;(function(a){a.qis="qis",a.bilinear="bilinear",a.none="none"})(n=i.ScalingMode||(i.ScalingMode={})),i.CartridgeType=Vm.default.CartridgeType,i.describeCartridgeType=Vm.default.describeCartridgeType,i.allCartridgeTypes=Vm.default.getAllTypes;let s;(function(a){a.running="running",a.paused="paused",a.stopped="stopped",a.error="error"})(s=i.State||(i.State={}));let r;(function(a){a.cycle="cycle",a.instruction="instruction"})(r=i.CpuAccuracy||(i.CpuAccuracy={}))})(js=$s.Stellerator||($s.Stellerator={}));$s.default=js});var Jc="180";var O_=0,af=1,B_=2;var of=1,Zc=2,ls=3,Is=0,en=1,rn=2,Fs=0,Hr=1,lf=2,cf=3,hf=4,k_=5,rr=100,z_=101,H_=102,V_=103,G_=104,W_=200,q_=201,X_=202,Y_=203,Sc=204,wc=205,j_=206,$_=207,J_=208,Z_=209,K_=210,Q_=211,e0=212,t0=213,i0=214,Kc=0,Qc=1,eh=2,Vr=3,th=4,ih=5,nh=6,sh=7,uf=0,n0=1,s0=2,Us=0,r0=1,a0=2,o0=3,rh=4,l0=5,c0=6,h0=7;var df=300,Xr=301,Yr=302,ah=303,oh=304,_l=306,Ra=1e3,sr=1001,Mc=1002,Mn=1003,u0=1004;var gl=1005;var nn=1006,lh=1007;var dr=1008;var Xn=1009,ff=1010,pf=1011,Ya=1012,ch=1013,fr=1014,cs=1015,ja=1016,hh=1017,uh=1018,$a=1020,mf=35902,_f=35899,gf=1021,xf=1022,An=1023,Pa=1026,Ja=1027,yf=1028,dh=1029,vf=1030,fh=1031;var ph=1033,xl=33776,yl=33777,vl=33778,bl=33779,mh=35840,_h=35841,gh=35842,xh=35843,yh=36196,vh=37492,bh=37496,Sh=37808,wh=37809,Mh=37810,Eh=37811,Th=37812,Ah=37813,Ch=37814,Rh=37815,Ph=37816,Ih=37817,Dh=37818,Lh=37819,Fh=37820,Uh=37821,Nh=36492,Oh=36494,Bh=36495,kh=36283,zh=36284,Hh=36285,Vh=36286;var Ho=2300,Ec=2301,bc=2302,Yd=2400,jd=2401,$d=2402;var d0=3200,f0=3201;var bf=0,p0=1,Ns="",Di="srgb",Gr="srgb-linear",Vo="linear",kt="srgb";var zr=7680;var Jd=519,m0=512,_0=513,g0=514,Sf=515,x0=516,y0=517,v0=518,b0=519,Zd=35044;var wf="300 es",qn=2e3,Go=2001;var Ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yd=Math.PI/180,Wo=180/Math.PI;function Za(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ni[i&255]+Ni[i>>8&255]+Ni[i>>16&255]+Ni[i>>24&255]+"-"+Ni[e&255]+Ni[e>>8&255]+"-"+Ni[e>>16&15|64]+Ni[e>>24&255]+"-"+Ni[t&63|128]+Ni[t>>8&255]+"-"+Ni[t>>16&255]+Ni[t>>24&255]+Ni[n&255]+Ni[n>>8&255]+Ni[n>>16&255]+Ni[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function vb(i,e){return(i%e+e)%e}function vd(i,e,t){return(1-t)*i+t*e}function Do(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(h!==y||c!==f||l!==d||u!==g){let m=1-o,p=c*f+l*d+u*g+h*y,C=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let D=Math.sqrt(M),P=Math.atan2(D,p*C);m=Math.sin(m*P)/D,o=Math.sin(o*P)/D}let b=o*C;if(c=c*m+f*b,l=l*m+d*b,u=u*m+g*b,h=h*m+y*b,m===1-o){let D=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=D,l*=D,u*=D,h*=D}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-o*d,e[t+2]=l*g+u*d+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(u_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(u_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bd.copy(this).projectOnVector(e),this.sub(bd)}reflect(e){return this.sub(bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bd=new B,u_=new En,St=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],C=s[1],M=s[4],b=s[7],D=s[2],P=s[5],U=s[8];return r[0]=a*y+o*C+c*D,r[3]=a*m+o*M+c*P,r[6]=a*p+o*b+c*U,r[1]=l*y+u*C+h*D,r[4]=l*m+u*M+h*P,r[7]=l*p+u*b+h*U,r[2]=f*y+d*C+g*D,r[5]=f*m+d*M+g*P,r[8]=f*p+d*b+g*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Sd.makeScale(e,t)),this}rotate(e){return this.premultiply(Sd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sd=new St;function Mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function S0(){let i=qo("canvas");return i.style.display="block",i}var d_={};function Ia(i){i in d_||(d_[i]=!0,console.warn(i))}function w0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var f_=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),p_=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bb(){let i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=Ca(s.r),s.g=Ca(s.g),s.b=Ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ia("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ia("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:e,whitePoint:n,transfer:Vo,toXYZ:f_,fromXYZ:p_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:f_,fromXYZ:p_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),i}var Lt=bb();function Ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ca(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _a,Tc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_a===void 0&&(_a=qo("canvas")),_a.width=e.width,_a.height=e.height;let s=_a.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_a}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ps(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ps(t[n]/255)*255):t[n]=Ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sb=0,Da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wd(s[a].image)):r.push(wd(s[a]))}else r=wd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wb=0,Md=new B,sn=class i extends Ds{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=sr,s=sr,r=nn,a=dr,o=An,c=Xn,l=i.DEFAULT_ANISOTROPY,u=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=Za(),this.name="",this.source=new Da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ra:e.x=e.x-Math.floor(e.x);break;case sr:e.x=e.x<0?0:1;break;case Mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ra:e.y=e.y-Math.floor(e.y);break;case sr:e.y=e.y<0?0:1;break;case Mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=df;sn.DEFAULT_ANISOTROPY=1;var Bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,b=(d+1)/2,D=(p+1)/2,P=(u+f)/4,U=(h+y)/4,F=(g+m)/4;return M>b&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=P/n,r=U/n):b>D?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=P/s,r=F/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=U/r,s=F/r),this.set(n,s,r,t),this}let C=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(C)<.001&&(C=1),this.x=(m-g)/C,this.y=(h-y)/C,this.z=(f-u)/C,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ac=class extends Ds{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new sn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Da(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class extends Ac{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xo=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),tc.subVectors(this.max,Lo),ga.subVectors(e.a,Lo),xa.subVectors(e.b,Lo),ya.subVectors(e.c,Lo),Zs.subVectors(xa,ga),Ks.subVectors(ya,xa),Nr.subVectors(ga,ya);let t=[0,-Zs.z,Zs.y,0,-Ks.z,Ks.y,0,-Nr.z,Nr.y,Zs.z,0,-Zs.x,Ks.z,0,-Ks.x,Nr.z,0,-Nr.x,-Zs.y,Zs.x,0,-Ks.y,Ks.x,0,-Nr.y,Nr.x,0];return!Ed(t,ga,xa,ya,tc)||(t=[1,0,0,0,1,0,0,0,1],!Ed(t,ga,xa,ya,tc))?!1:(ic.crossVectors(Zs,Ks),t=[ic.x,ic.y,ic.z],Ed(t,ga,xa,ya,tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Es=[new B,new B,new B,new B,new B,new B,new B,new B],Vn=new B,ec=new ar,ga=new B,xa=new B,ya=new B,Zs=new B,Ks=new B,Nr=new B,Lo=new B,tc=new B,ic=new B,Or=new B;function Ed(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Or.fromArray(i,r);let o=s.x*Math.abs(Or.x)+s.y*Math.abs(Or.y)+s.z*Math.abs(Or.z),c=e.dot(Or),l=t.dot(Or),u=n.dot(Or);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Mb=new ar,Fo=new B,Td=new B,La=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fo.subVectors(e,this.center);let t=Fo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fo.copy(e.center).add(Td)),this.expandByPoint(Fo.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ts=new B,Ad=new B,nc=new B,Qs=new B,Cd=new B,sc=new B,Rd=new B,Yo=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ad.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),Qs.copy(this.origin).sub(Ad);let r=e.distanceTo(t)*.5,a=-this.direction.dot(nc),o=Qs.dot(this.direction),c=-Qs.dot(nc),l=Qs.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let y=1/u;h*=y,f*=y,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ad).addScaledVector(nc,f),d}intersectSphere(e,t){Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),s=Ts.dot(Ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,s,r){Cd.subVectors(t,e),sc.subVectors(n,e),Rd.crossVectors(Cd,sc);let a=this.direction.dot(Rd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qs.subVectors(this.origin,e);let c=o*this.direction.dot(sc.crossVectors(Qs,sc));if(c<0)return null;let l=o*this.direction.dot(Cd.cross(Qs));if(l<0||c+l>a)return null;let u=-o*Qs.dot(Rd);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class i{constructor(e,t,n,s,r,a,o,c,l,u,h,f,d,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,f,d,g,y,m)}set(e,t,n,s,r,a,o,c,l,u,h,f,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/va.setFromMatrixColumn(e,0).length(),r=1/va.setFromMatrixColumn(e,1).length(),a=1/va.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,y=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,y=l*h;t[0]=f+y*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=y+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,y=l*h;t[0]=f-y*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,y=o*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+y,t[1]=c*h,t[5]=y*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=y-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-y*h}else if(e.order==="XZY"){let f=a*c,d=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+y,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eb,e,Tb)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),er.crossVectors(n,un),er.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),er.crossVectors(n,un)),er.normalize(),rc.crossVectors(un,er),s[0]=er.x,s[4]=rc.x,s[8]=un.x,s[1]=er.y,s[5]=rc.y,s[9]=un.y,s[2]=er.z,s[6]=rc.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],C=n[3],M=n[7],b=n[11],D=n[15],P=s[0],U=s[4],F=s[8],E=s[12],w=s[1],I=s[5],G=s[9],q=s[13],Q=s[2],j=s[6],Z=s[10],ue=s[14],ee=s[3],Me=s[7],Ue=s[11],Pe=s[15];return r[0]=a*P+o*w+c*Q+l*ee,r[4]=a*U+o*I+c*j+l*Me,r[8]=a*F+o*G+c*Z+l*Ue,r[12]=a*E+o*q+c*ue+l*Pe,r[1]=u*P+h*w+f*Q+d*ee,r[5]=u*U+h*I+f*j+d*Me,r[9]=u*F+h*G+f*Z+d*Ue,r[13]=u*E+h*q+f*ue+d*Pe,r[2]=g*P+y*w+m*Q+p*ee,r[6]=g*U+y*I+m*j+p*Me,r[10]=g*F+y*G+m*Z+p*Ue,r[14]=g*E+y*q+m*ue+p*Pe,r[3]=C*P+M*w+b*Q+D*ee,r[7]=C*U+M*I+b*j+D*Me,r[11]=C*F+M*G+b*Z+D*Ue,r[15]=C*E+M*q+b*ue+D*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*o*f+n*l*f+s*o*d-n*c*d)+y*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*u-r*c*u)+m*(+t*l*h-t*o*d-r*a*h+n*a*d+r*o*u-n*l*u)+p*(-s*o*u-t*c*h+t*o*f+s*a*h-n*a*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],C=h*m*l-y*f*l+y*c*d-o*m*d-h*c*p+o*f*p,M=g*f*l-u*m*l-g*c*d+a*m*d+u*c*p-a*f*p,b=u*y*l-g*h*l+g*o*d-a*y*d-u*o*p+a*h*p,D=g*h*c-u*y*c-g*o*f+a*y*f+u*o*m-a*h*m,P=t*C+n*M+s*b+r*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return e[0]=C*U,e[1]=(y*f*r-h*m*r-y*s*d+n*m*d+h*s*p-n*f*p)*U,e[2]=(o*m*r-y*c*r+y*s*l-n*m*l-o*s*p+n*c*p)*U,e[3]=(h*c*r-o*f*r-h*s*l+n*f*l+o*s*d-n*c*d)*U,e[4]=M*U,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*U,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*U,e[7]=(a*f*r-u*c*r+u*s*l-t*f*l-a*s*d+t*c*d)*U,e[8]=b*U,e[9]=(g*h*r-u*y*r-g*n*d+t*y*d+u*n*p-t*h*p)*U,e[10]=(a*y*r-g*o*r+g*n*l-t*y*l-a*n*p+t*o*p)*U,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*d-t*o*d)*U,e[12]=D*U,e[13]=(u*y*s-g*h*s+g*n*f-t*y*f-u*n*m+t*h*m)*U,e[14]=(g*o*s-a*y*s-g*n*c+t*y*c+a*n*m-t*o*m)*U,e[15]=(a*h*s-u*o*s+u*n*c-t*h*c-a*n*f+t*o*f)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,g=r*h,y=a*u,m=a*h,p=o*h,C=c*l,M=c*u,b=c*h,D=n.x,P=n.y,U=n.z;return s[0]=(1-(y+p))*D,s[1]=(d+b)*D,s[2]=(g-M)*D,s[3]=0,s[4]=(d-b)*P,s[5]=(1-(f+p))*P,s[6]=(m+C)*P,s[7]=0,s[8]=(g+M)*U,s[9]=(m-C)*U,s[10]=(1-(f+y))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=va.set(s[0],s[1],s[2]).length(),a=va.set(s[4],s[5],s[6]).length(),o=va.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let l=1/r,u=1/a,h=1/o;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,t.setFromRotationMatrix(Gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=qn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===qn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Go)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=qn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===qn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Go)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},va=new B,Gn=new jt,Eb=new B(0,0,0),Tb=new B(1,1,1),er=new B,rc=new B,un=new B,m_=new jt,__=new En,pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return m_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(m_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return __.setFromEuler(this),this.setFromQuaternion(__,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ab=0,g_=new B,ba=new En,As=new jt,ac=new B,Uo=new B,Cb=new B,Rb=new En,x_=new B(1,0,0),y_=new B(0,1,0),v_=new B(0,0,1),b_={type:"added"},Pb={type:"removed"},Sa={type:"childadded",child:null},Pd={type:"childremoved",child:null},Bi=class i extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new pn,n=new En,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new St}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.multiply(ba),this}rotateOnWorldAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.premultiply(ba),this}rotateX(e){return this.rotateOnAxis(x_,e)}rotateY(e){return this.rotateOnAxis(y_,e)}rotateZ(e){return this.rotateOnAxis(v_,e)}translateOnAxis(e,t){return g_.copy(e).applyQuaternion(this.quaternion),this.position.add(g_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(x_,e)}translateY(e){return this.translateOnAxis(y_,e)}translateZ(e){return this.translateOnAxis(v_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ac.copy(e):ac.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(Uo,ac,this.up):As.lookAt(ac,Uo,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),ba.setFromRotationMatrix(As),this.quaternion.premultiply(ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(b_),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pb),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(b_),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,Cb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,Rb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bi.DEFAULT_UP=new B(0,1,0);Bi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new B,Cs=new B,Id=new B,Rs=new B,wa=new B,Ma=new B,S_=new B,Dd=new B,Ld=new B,Fd=new B,Ud=new Bt,Nd=new Bt,Od=new Bt,nr=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wn.subVectors(s,t),Cs.subVectors(n,t),Id.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(Cs),c=Wn.dot(Id),l=Cs.dot(Cs),u=Cs.dot(Id),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rs.x),c.addScaledVector(a,Rs.y),c.addScaledVector(o,Rs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ud.setScalar(0),Nd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(e,t),Nd.fromBufferAttribute(e,n),Od.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ud,r.x),a.addScaledVector(Nd,r.y),a.addScaledVector(Od,r.z),a}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),Cs.subVectors(e,t),Wn.cross(Cs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),Wn.cross(Cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;wa.subVectors(s,n),Ma.subVectors(r,n),Dd.subVectors(e,n);let c=wa.dot(Dd),l=Ma.dot(Dd);if(c<=0&&l<=0)return t.copy(n);Ld.subVectors(e,s);let u=wa.dot(Ld),h=Ma.dot(Ld);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(wa,a);Fd.subVectors(e,r);let d=wa.dot(Fd),g=Ma.dot(Fd);if(g>=0&&d<=g)return t.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ma,o);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return S_.subVectors(r,s),o=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(S_,o);let p=1/(m+y+f);return a=y*p,o=f*p,t.copy(n).addScaledVector(wa,a).addScaledVector(Ma,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},M0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},oc={h:0,s:0,l:0};function Bd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Lt.workingColorSpace){if(e=vb(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bd(a,r,e+1/3),this.g=Bd(a,r,e),this.b=Bd(a,r,e-1/3)}return Lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Di){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Di){let n=M0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Di){return Lt.workingToColorSpace(Oi.copy(this),e),Math.round(Rt(Oi.r*255,0,255))*65536+Math.round(Rt(Oi.g*255,0,255))*256+Math.round(Rt(Oi.b*255,0,255))}getHexString(e=Di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Oi.copy(this),t);let n=Oi.r,s=Oi.g,r=Oi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Oi.copy(this),t),e.r=Oi.r,e.g=Oi.g,e.b=Oi.b,e}getStyle(e=Di){Lt.workingToColorSpace(Oi.copy(this),e);let t=Oi.r,n=Oi.g,s=Oi.b;return e!==Di?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(oc);let n=vd(tr.h,oc.h,t),s=vd(tr.s,oc.s,t),r=vd(tr.l,oc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oi=new Tt;Tt.NAMES=M0;var Ib=0,or=class extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=Hr,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=wc,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(n.blending=this.blending),this.side!==Is&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sc&&(n.blendSrc=this.blendSrc),this.blendDst!==wc&&(n.blendDst=this.blendDst),this.blendEquation!==rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ki=class extends or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ci=new B,lc=new Ce,Db=0,fn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Db++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=cs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXY(t,lc.x,lc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix3(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Do(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Do(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Do(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Do(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Do(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zd&&(e.usage=this.usage),e}};var jo=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $o=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lb=0,wn=new jt,kd=new Bi,Ea=new B,dn=new ar,No=new ar,yi=new B,Qi=class i extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?$o:jo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return kd.lookAt(e),kd.updateMatrix(),this.applyMatrix4(kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(yi.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(yi),yi.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(yi)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new La);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];No.setFromBufferAttribute(o),this.morphTargetsRelative?(yi.addVectors(dn.min,No.min),dn.expandByPoint(yi),yi.addVectors(dn.max,No.max),dn.expandByPoint(yi)):(dn.expandByPoint(No.min),dn.expandByPoint(No.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)yi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)yi.fromBufferAttribute(o,l),c&&(Ea.fromBufferAttribute(e,l),yi.add(Ea)),s=Math.max(s,n.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let F=0;F<n.count;F++)o[F]=new B,c[F]=new B;let l=new B,u=new B,h=new B,f=new Ce,d=new Ce,g=new Ce,y=new B,m=new B;function p(F,E,w){l.fromBufferAttribute(n,F),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,F),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,w),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),o[F].add(y),o[E].add(y),o[w].add(y),c[F].add(m),c[E].add(m),c[w].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let F=0,E=C.length;F<E;++F){let w=C[F],I=w.start,G=w.count;for(let q=I,Q=I+G;q<Q;q+=3)p(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let M=new B,b=new B,D=new B,P=new B;function U(F){D.fromBufferAttribute(s,F),P.copy(D);let E=o[F];M.copy(E),M.sub(D.multiplyScalar(D.dot(E))).normalize(),b.crossVectors(P,E);let I=b.dot(c[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,I)}for(let F=0,E=C.length;F<E;++F){let w=C[F],I=w.start,G=w.count;for(let q=I,Q=I+G;q<Q;q+=3)U(e.getX(q+0)),U(e.getX(q+1)),U(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,u=new B,h=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yi.fromBufferAttribute(e,t),yi.normalize(),e.setXYZ(t,yi.x,yi.y,yi.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new fn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},w_=new jt,Br=new Yo,cc=new La,M_=new B,hc=new B,uc=new B,dc=new B,zd=new B,fc=new B,E_=new B,pc=new B,Li=class extends Bi{constructor(e=new Qi,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){fc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(zd.fromBufferAttribute(h,e),a?fc.addScaledVector(zd,u):fc.addScaledVector(zd.sub(t),u))}t.add(fc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),Br.copy(e.ray).recast(e.near),!(cc.containsPoint(Br.origin)===!1&&(Br.intersectSphere(cc,M_)===null||Br.origin.distanceToSquared(M_)>(e.far-e.near)**2))&&(w_.copy(r).invert(),Br.copy(e.ray).applyMatrix4(w_),!(n.boundingBox!==null&&Br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],C=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=C,D=M;b<D;b+=3){let P=o.getX(b),U=o.getX(b+1),F=o.getX(b+2);s=mc(this,p,e,n,l,u,h,P,U,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let C=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);s=mc(this,a,e,n,l,u,h,C,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],C=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=C,D=M;b<D;b+=3){let P=b,U=b+1,F=b+2;s=mc(this,p,e,n,l,u,h,P,U,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let C=m,M=m+1,b=m+2;s=mc(this,a,e,n,l,u,h,C,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Fb(i,e,t,n,s,r,a,o){let c;if(e.side===en?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Is,o),c===null)return null;pc.copy(o),pc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pc);return l<t.near||l>t.far?null:{distance:l,point:pc.clone(),object:i}}function mc(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,hc),i.getVertexPosition(c,uc),i.getVertexPosition(l,dc);let u=Fb(i,e,t,n,hc,uc,dc,E_);if(u){let h=new B;nr.getBarycoord(E_,hc,uc,dc,h),s&&(u.uv=nr.getInterpolatedAttribute(s,o,c,l,h,new Ce)),r&&(u.uv1=nr.getInterpolatedAttribute(r,o,c,l,h,new Ce)),a&&(u.normal=nr.getInterpolatedAttribute(a,o,c,l,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new B,materialIndex:0};nr.getNormal(hc,uc,dc,f.normal),u.face=f,u.barycoord=h}return u}var Tn=class i extends Qi{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(h,2));function g(y,m,p,C,M,b,D,P,U,F,E){let w=b/U,I=D/F,G=b/2,q=D/2,Q=P/2,j=U+1,Z=F+1,ue=0,ee=0,Me=new B;for(let Ue=0;Ue<Z;Ue++){let Pe=Ue*I-q;for(let st=0;st<j;st++){let gt=st*w-G;Me[y]=gt*C,Me[m]=Pe*M,Me[p]=Q,l.push(Me.x,Me.y,Me.z),Me[y]=0,Me[m]=0,Me[p]=P>0?1:-1,u.push(Me.x,Me.y,Me.z),h.push(st/U),h.push(1-Ue/F),ue+=1}}for(let Ue=0;Ue<F;Ue++)for(let Pe=0;Pe<U;Pe++){let st=f+Pe+j*Ue,gt=f+Pe+j*(Ue+1),De=f+(Pe+1)+j*(Ue+1),We=f+(Pe+1)+j*Ue;c.push(st,gt,We),c.push(gt,De,We),ee+=6}o.addGroup(d,ee,E),d+=ee,f+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function jr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ki(i){let e={};for(let t=0;t<i.length;t++){let n=jr(i[t]);for(let s in n)e[s]=n[s]}return e}function Ub(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var E0={clone:jr,merge:ki},Nb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ob=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nb,this.fragmentShader=Ob,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=Ub(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jo=class extends Bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ir=new B,T_=new Ce,A_=new Ce,vi=class extends Jo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(yd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,T_,A_),t.subVectors(A_,T_)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ta=-90,Aa=1,Rc=class extends Bi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vi(Ta,Aa,e,t);s.layers=this.layers,this.add(s);let r=new vi(Ta,Aa,e,t);r.layers=this.layers,this.add(r);let a=new vi(Ta,Aa,e,t);a.layers=this.layers,this.add(a);let o=new vi(Ta,Aa,e,t);o.layers=this.layers,this.add(o);let c=new vi(Ta,Aa,e,t);c.layers=this.layers,this.add(c);let l=new vi(Ta,Aa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zo=class extends sn{constructor(e=[],t=Xr,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pc=class extends os{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Fs});r.uniforms.tEquirect.value=t;let a=new Li(s,r),o=t.minFilter;return t.minFilter===dr&&(t.minFilter=nn),new Rc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ht=class extends Bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bb={type:"move"},Ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ko=class extends Bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Hd=new B,kb=new B,zb=new St,rs=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hd.subVectors(n,t).cross(kb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zb.getNormalMatrix(e),s=this.coplanarPoint(Hd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},kr=new La,Hb=new Ce(.5,.5),_c=new B,Na=class{constructor(e=new rs,t=new rs,n=new rs,s=new rs,r=new rs,a=new rs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],C=r[12],M=r[13],b=r[14],D=r[15];if(s[0].setComponents(l-a,d-u,p-g,D-C).normalize(),s[1].setComponents(l+a,d+u,p+g,D+C).normalize(),s[2].setComponents(l+o,d+h,p+y,D+M).normalize(),s[3].setComponents(l-o,d-h,p-y,D-M).normalize(),n)s[4].setComponents(c,f,m,b).normalize(),s[5].setComponents(l-c,d-f,p-m,D-b).normalize();else if(s[4].setComponents(l-c,d-f,p-m,D-b).normalize(),t===qn)s[5].setComponents(l+c,d+f,p+m,D+b).normalize();else if(t===Go)s[5].setComponents(c,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=Hb.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_c.x=s.normal.x>0?e.max.x:e.min.x,_c.y=s.normal.y>0?e.max.y:e.min.y,_c.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_c)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qo=class extends sn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},el=class extends sn{constructor(e,t,n=fr,s,r,a,o=Mn,c=Mn,l,u=Pa,h=1){if(u!==Pa&&u!==Ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tl=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Oa=class i extends Qi{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new B,u=new Ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ba=class i extends Qi{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,y=[],m=n/2,p=0;C(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function C(){let b=new B,D=new B,P=0,U=(t-e)/n;for(let F=0;F<=r;F++){let E=[],w=F/r,I=w*(t-e)+e;for(let G=0;G<=s;G++){let q=G/s,Q=q*c+o,j=Math.sin(Q),Z=Math.cos(Q);D.x=I*j,D.y=-w*n+m,D.z=I*Z,h.push(D.x,D.y,D.z),b.set(j,U,Z).normalize(),f.push(b.x,b.y,b.z),d.push(q,1-w),E.push(g++)}y.push(E)}for(let F=0;F<s;F++)for(let E=0;E<r;E++){let w=y[E][F],I=y[E+1][F],G=y[E+1][F+1],q=y[E][F+1];(e>0||E!==0)&&(u.push(w,I,q),P+=3),(t>0||E!==r-1)&&(u.push(I,G,q),P+=3)}l.addGroup(p,P,0),p+=P}function M(b){let D=g,P=new Ce,U=new B,F=0,E=b===!0?e:t,w=b===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let I=g;for(let G=0;G<=s;G++){let Q=G/s*c+o,j=Math.cos(Q),Z=Math.sin(Q);U.x=E*Z,U.y=m*w,U.z=E*j,h.push(U.x,U.y,U.z),f.push(0,w,0),P.x=j*.5+.5,P.y=Z*.5*w+.5,d.push(P.x,P.y),g++}for(let G=0;G<s;G++){let q=D+G,Q=I+G;b===!0?u.push(Q,Q+1,q):u.push(Q+1,Q,q),F+=3}l.addGroup(p,F,b===!0?1:2),p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ce:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,c=new jt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ka=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ic=class extends ka{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var gc=new B,Vd=new Tf,Gd=new Tf,Wd=new Tf,za=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(gc.subVectors(s[0],s[1]).add(s[0]),l=gc);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(gc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Vd.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,y,m),Gd.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,y,m),Wd.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Vd.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Gd.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Wd.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Vd.calc(c),Gd.calc(c),Wd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function C_(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Vb(i,e){let t=1-i;return t*t*e}function Gb(i,e){return 2*(1-i)*i*e}function Wb(i,e){return i*i*e}function ko(i,e,t,n){return Vb(i,e)+Gb(i,t)+Wb(i,n)}function qb(i,e){let t=1-i;return t*t*t*e}function Xb(i,e){let t=1-i;return 3*t*t*i*e}function Yb(i,e){return 3*(1-i)*i*i*e}function jb(i,e){return i*i*i*e}function zo(i,e,t,n,s){return qb(i,e)+Xb(i,t)+Yb(i,n)+jb(i,s)}var il=class extends _n{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zo(e,s.x,r.x,a.x,o.x),zo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dc=class extends _n{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zo(e,s.x,r.x,a.x,o.x),zo(e,s.y,r.y,a.y,o.y),zo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends _n{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lc=class extends _n{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends _n{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ko(e,s.x,r.x,a.x),ko(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends _n{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ko(e,s.x,r.x,a.x),ko(e,s.y,r.y,a.y),ko(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(C_(o,c.x,l.x,u.x,h.x),C_(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Fc=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:za,CubicBezierCurve:il,CubicBezierCurve3:Dc,EllipseCurve:ka,LineCurve:nl,LineCurve3:Lc,QuadraticBezierCurve:sl,QuadraticBezierCurve3:rl,SplineCurve:al}),Uc=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Fc[s.type]().fromJSON(s))}return this}},ol=class extends Uc{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new nl(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new sl(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new il(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new al(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ka(e,t,n,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ls=class extends ol{constructor(e){super(e),this.uuid=Za(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ol().fromJSON(s))}return this}};function $b(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=T0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=e1(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<o&&(o=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return ll(r,a,t,o,c,l,0),a}function T0(i,e,t,n,s){let r;if(s===u1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=R_(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=R_(a/n|0,i[a],i[a+1],r);return r&&Ha(r,r.next)&&(hl(r),r=r.next),r}function Wr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ha(t,t.next)||Zt(t.prev,t,t.next)===0)){if(hl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ll(i,e,t,n,s,r,a){if(!i)return;!a&&r&&r1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Zb(i,n,s,r):Jb(i)){e.push(c.i,i.i,l.i),hl(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Kb(Wr(i),e),ll(i,e,t,n,s,r,2)):a===2&&Qb(i,e,t,n,s,r):ll(Wr(i),e,t,n,s,r,1);break}}}function Jb(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Bo(s,o,r,c,a,l,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zb(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(u,h,f),y=Math.max(o,c,l),m=Math.max(u,h,f),p=Kd(d,g,e,t,n),C=Kd(y,m,e,t,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=p&&b&&b.z<=C;){if(M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Bo(o,u,c,h,l,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=d&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Bo(o,u,c,h,l,f,b.x,b.y)&&Zt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Bo(o,u,c,h,l,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=C;){if(b.x>=d&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Bo(o,u,c,h,l,f,b.x,b.y)&&Zt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Kb(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ha(n,s)&&C0(n,t,t.next,s)&&cl(n,s)&&cl(s,n)&&(e.push(n.i,t.i,s.i),hl(t),hl(t.next),t=i=s),t=t.next}while(t!==i);return Wr(t)}function Qb(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&l1(a,o)){let c=R0(a,o);a=Wr(a,a.next),c=Wr(c,c.next),ll(a,e,t,n,s,r,0),ll(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function e1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=T0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(o1(l))}s.sort(t1);for(let r=0;r<s.length;r++)t=i1(s[r],t);return t}function t1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function i1(i,e){let t=n1(i,e);if(!t)return e;let n=R0(t,i);return Wr(n,n.next),Wr(t,t.next)}function n1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ha(i,t))return t;do{if(Ha(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&A0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);cl(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&s1(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function s1(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function r1(i,e,t,n){let s=i;do s.z===0&&(s.z=Kd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,a1(s)}function a1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Kd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function o1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function A0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Bo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&A0(i,e,t,n,s,r,a,o)}function l1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!c1(i,e)&&(cl(i,e)&&cl(e,i)&&h1(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||Ha(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ha(i,e){return i.x===e.x&&i.y===e.y}function C0(i,e,t,n){let s=yc(Zt(i,e,t)),r=yc(Zt(i,e,n)),a=yc(Zt(t,n,i)),o=yc(Zt(t,n,e));return!!(s!==r&&a!==o||s===0&&xc(i,t,e)||r===0&&xc(i,n,e)||a===0&&xc(t,i,n)||o===0&&xc(t,e,n))}function xc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function yc(i){return i>0?1:i<0?-1:0}function c1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&C0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function cl(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function h1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function R0(i,e){let t=Qd(i.i,i.x,i.y),n=Qd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function R_(i,e,t,n){let s=Qd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ef=class{static triangulate(e,t,n=2){return $b(e,t,n)}},as=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];P_(e),I_(n,e);let a=e.length;t.forEach(P_);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,I_(n,t[c]);let o=ef.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function P_(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function I_(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Va=class i extends Qi{constructor(e=new Ls([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:d1,M,b=!1,D,P,U,F;p&&(M=p.getSpacedPoints(u),b=!0,f=!1,D=p.computeFrenetFrames(u,!1),P=new B,U=new B,F=new B),f||(m=0,d=0,g=0,y=0);let E=o.extractPoints(l),w=E.shape,I=E.holes;if(!as.isClockWise(w)){w=w.reverse();for(let J=0,ae=I.length;J<ae;J++){let oe=I[J];as.isClockWise(oe)&&(I[J]=oe.reverse())}}function q(J){let oe=10000000000000001e-36,se=J[0];for(let _e=1;_e<=J.length;_e++){let fe=_e%J.length,Te=J[fe],ft=Te.x-se.x,tt=Te.y-se.y,T=ft*ft+tt*tt,x=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(se.x),Math.abs(se.y)),V=oe*x*x;if(T<=V){J.splice(fe,1),_e--;continue}se=Te}}q(w),I.forEach(q);let Q=I.length,j=w;for(let J=0;J<Q;J++){let ae=I[J];w=w.concat(ae)}function Z(J,ae,oe){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ae,oe)}let ue=w.length;function ee(J,ae,oe){let se,_e,fe,Te=J.x-ae.x,ft=J.y-ae.y,tt=oe.x-J.x,T=oe.y-J.y,x=Te*Te+ft*ft,V=Te*T-ft*tt;if(Math.abs(V)>Number.EPSILON){let z=Math.sqrt(x),ce=Math.sqrt(tt*tt+T*T),ne=ae.x-ft/z,qe=ae.y+Te/z,Se=oe.x-T/ce,ke=oe.y+tt/ce,Ye=((Se-ne)*T-(ke-qe)*tt)/(Te*T-ft*tt);se=ne+Te*Ye-J.x,_e=qe+ft*Ye-J.y;let de=se*se+_e*_e;if(de<=2)return new Ce(se,_e);fe=Math.sqrt(de/2)}else{let z=!1;Te>Number.EPSILON?tt>Number.EPSILON&&(z=!0):Te<-Number.EPSILON?tt<-Number.EPSILON&&(z=!0):Math.sign(ft)===Math.sign(T)&&(z=!0),z?(se=-ft,_e=Te,fe=Math.sqrt(x)):(se=Te,_e=ft,fe=Math.sqrt(x/2))}return new Ce(se/fe,_e/fe)}let Me=[];for(let J=0,ae=j.length,oe=ae-1,se=J+1;J<ae;J++,oe++,se++)oe===ae&&(oe=0),se===ae&&(se=0),Me[J]=ee(j[J],j[oe],j[se]);let Ue=[],Pe,st=Me.concat();for(let J=0,ae=Q;J<ae;J++){let oe=I[J];Pe=[];for(let se=0,_e=oe.length,fe=_e-1,Te=se+1;se<_e;se++,fe++,Te++)fe===_e&&(fe=0),Te===_e&&(Te=0),Pe[se]=ee(oe[se],oe[fe],oe[Te]);Ue.push(Pe),st=st.concat(Pe)}let gt;if(m===0)gt=as.triangulateShape(j,I);else{let J=[],ae=[];for(let oe=0;oe<m;oe++){let se=oe/m,_e=d*Math.cos(se*Math.PI/2),fe=g*Math.sin(se*Math.PI/2)+y;for(let Te=0,ft=j.length;Te<ft;Te++){let tt=Z(j[Te],Me[Te],fe);Ie(tt.x,tt.y,-_e),se===0&&J.push(tt)}for(let Te=0,ft=Q;Te<ft;Te++){let tt=I[Te];Pe=Ue[Te];let T=[];for(let x=0,V=tt.length;x<V;x++){let z=Z(tt[x],Pe[x],fe);Ie(z.x,z.y,-_e),se===0&&T.push(z)}se===0&&ae.push(T)}}gt=as.triangulateShape(J,ae)}let De=gt.length,We=g+y;for(let J=0;J<ue;J++){let ae=f?Z(w[J],st[J],We):w[J];b?(U.copy(D.normals[0]).multiplyScalar(ae.x),P.copy(D.binormals[0]).multiplyScalar(ae.y),F.copy(M[0]).add(U).add(P),Ie(F.x,F.y,F.z)):Ie(ae.x,ae.y,0)}for(let J=1;J<=u;J++)for(let ae=0;ae<ue;ae++){let oe=f?Z(w[ae],st[ae],We):w[ae];b?(U.copy(D.normals[J]).multiplyScalar(oe.x),P.copy(D.binormals[J]).multiplyScalar(oe.y),F.copy(M[J]).add(U).add(P),Ie(F.x,F.y,F.z)):Ie(oe.x,oe.y,h/u*J)}for(let J=m-1;J>=0;J--){let ae=J/m,oe=d*Math.cos(ae*Math.PI/2),se=g*Math.sin(ae*Math.PI/2)+y;for(let _e=0,fe=j.length;_e<fe;_e++){let Te=Z(j[_e],Me[_e],se);Ie(Te.x,Te.y,h+oe)}for(let _e=0,fe=I.length;_e<fe;_e++){let Te=I[_e];Pe=Ue[_e];for(let ft=0,tt=Te.length;ft<tt;ft++){let T=Z(Te[ft],Pe[ft],se);b?Ie(T.x,T.y+M[u-1].y,M[u-1].x+oe):Ie(T.x,T.y,h+oe)}}}X(),te();function X(){let J=s.length/3;if(f){let ae=0,oe=ue*ae;for(let se=0;se<De;se++){let _e=gt[se];Ne(_e[2]+oe,_e[1]+oe,_e[0]+oe)}ae=u+m*2,oe=ue*ae;for(let se=0;se<De;se++){let _e=gt[se];Ne(_e[0]+oe,_e[1]+oe,_e[2]+oe)}}else{for(let ae=0;ae<De;ae++){let oe=gt[ae];Ne(oe[2],oe[1],oe[0])}for(let ae=0;ae<De;ae++){let oe=gt[ae];Ne(oe[0]+ue*u,oe[1]+ue*u,oe[2]+ue*u)}}n.addGroup(J,s.length/3-J,0)}function te(){let J=s.length/3,ae=0;ye(j,ae),ae+=j.length;for(let oe=0,se=I.length;oe<se;oe++){let _e=I[oe];ye(_e,ae),ae+=_e.length}n.addGroup(J,s.length/3-J,1)}function ye(J,ae){let oe=J.length;for(;--oe>=0;){let se=oe,_e=oe-1;_e<0&&(_e=J.length-1);for(let fe=0,Te=u+m*2;fe<Te;fe++){let ft=ue*fe,tt=ue*(fe+1),T=ae+se+ft,x=ae+_e+ft,V=ae+_e+tt,z=ae+se+tt;nt(T,x,V,z)}}}function Ie(J,ae,oe){c.push(J),c.push(ae),c.push(oe)}function Ne(J,ae,oe){At(J),At(ae),At(oe);let se=s.length/3,_e=C.generateTopUV(n,s,se-3,se-2,se-1);R(_e[0]),R(_e[1]),R(_e[2])}function nt(J,ae,oe,se){At(J),At(ae),At(se),At(ae),At(oe),At(se);let _e=s.length/3,fe=C.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);R(fe[0]),R(fe[1]),R(fe[3]),R(fe[1]),R(fe[2]),R(fe[3])}function At(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function R(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return f1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fc[s.type]().fromJSON(s)),new i(n,e.options)}},d1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ce(r,a),new Ce(o,c),new Ce(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new Ce(a,1-c),new Ce(l,1-h),new Ce(f,1-g),new Ce(y,1-p)]:[new Ce(o,1-c),new Ce(u,1-h),new Ce(d,1-g),new Ce(m,1-p)]}};function f1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bi=class i extends Qi{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,d=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let C=p*f-a;for(let M=0;M<l;M++){let b=M*h-r;g.push(b,-C,0),y.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let C=0;C<o;C++){let M=C+l*p,b=C+l*(p+1),D=C+1+l*(p+1),P=C+1+l*p;d.push(M,b,P),d.push(b,D,P)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(y,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ul=class i extends Qi{constructor(e=new Ls([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(a,2));function l(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;as.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let C=g[m];as.isClockWise(C)===!0&&(g[m]=C.reverse())}let y=as.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let C=g[m];d=d.concat(C)}for(let m=0,p=d.length;m<p;m++){let C=d[m];s.push(C.x,C.y,0),r.push(0,0,1),a.push(C.x,C.y)}for(let m=0,p=y.length;m<p;m++){let C=y[m],M=C[0]+h,b=C[1]+h,D=C[2]+h;n.push(M,b,D),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return p1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function p1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var lr=class i extends Qi{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new B,f=new B,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let C=[],M=p/n,b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let D=0;D<=t;D++){let P=D/t;h.x=-e*Math.cos(s+P*r)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(s+P*r)*Math.sin(a+M*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(P+b,1-M),C.push(l++)}u.push(C)}for(let p=0;p<n;p++)for(let C=0;C<t;C++){let M=u[p][C+1],b=u[p][C],D=u[p+1][C],P=u[p+1][C+1];(p!==0||a>0)&&d.push(M,b,P),(p!==n-1||c<Math.PI)&&d.push(b,D,P)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(y,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ga=class i extends Qi{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new B,h=new B,f=new B;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,C=(s+1)*d+g;a.push(y,m,C),a.push(m,p,C)}this.setIndex(a),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var dl=class i extends Qi{constructor(e=new rl(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,c=new B,l=new Ce,u=new B,h=[],f=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function y(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),C(),p()}function m(M){u=e.getPointAt(M/t,u);let b=a.normals[M],D=a.binormals[M];for(let P=0;P<=s;P++){let U=P/s*Math.PI*2,F=Math.sin(U),E=-Math.cos(U);c.x=E*b.x+F*D.x,c.y=E*b.y+F*D.y,c.z=E*b.z+F*D.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){let D=(s+1)*(M-1)+(b-1),P=(s+1)*M+(b-1),U=(s+1)*M+b,F=(s+1)*(M-1)+b;g.push(D,P,F),g.push(P,U,F)}}function C(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)l.x=M/t,l.y=b/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Fc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Wa=class extends or{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bf,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Nc=class extends or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=d0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oc=class extends or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break i}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends qr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jd:r=e,o=2*t-n;break;case $d:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jd:a=e,c=2*n-t;break;case $d:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,C=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*y+.5*g,b=d*m-d*y;for(let D=0;D!==o;++D)r[D]=p*a[u+D]+C*a[l+D]+M*a[c+D]+b*a[h+D];return r}},kc=class extends qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},zc=class extends qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vc(t,this.TimeBufferType),this.values=vc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vc(e.times,Array),values:vc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ho:t=this.InterpolantFactoryMethodDiscrete;break;case Ec:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&m1(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[f+g]||y!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Ec;var cr=class extends gn{constructor(e,t,n){super(e,t,n)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Ho;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Hc.prototype.ValueTypeName="color";var Vc=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Vc.prototype.ValueTypeName="number";var Gc=class extends qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)En.slerpFlat(r,0,a,l-o,a,l,c);return r}},fl=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}};fl.prototype.ValueTypeName="quaternion";fl.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends gn{constructor(e,t,n){super(e,t,n)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Ho;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Wc.prototype.ValueTypeName="vector";var qc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},P0=new qc,Xc=class{constructor(e){this.manager=e!==void 0?e:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var qa=class extends Bi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},pl=class extends qa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qd=new jt,D_=new B,L_=new B,Yc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Na,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;D_.setFromMatrixPosition(e.matrixWorld),t.position.copy(D_),L_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(L_),t.updateMatrixWorld(),qd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tf=class extends Yc{constructor(){super(new vi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Wo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xa=class extends qa{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bi.DEFAULT_UP),this.updateMatrix(),this.target=new Bi,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},F_=new jt,Oo=new B,Xd=new B,nf=class extends Yc{constructor(){super(new vi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new Bt(2,1,1,1),new Bt(0,1,1,1),new Bt(3,1,1,1),new Bt(1,1,1,1),new Bt(3,0,1,1),new Bt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Oo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Oo),Xd.copy(n.position),Xd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xd),n.updateMatrixWorld(),s.makeTranslation(-Oo.x,-Oo.y,-Oo.z),F_.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(F_,n.coordinateSystem,n.reversedDepth)}},ur=class extends qa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},jc=class extends Jo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var $c=class extends vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Af="\\[\\]\\.:\\/",_1=new RegExp("["+Af+"]","g"),Cf="[^"+Af+"]",g1="[^"+Af.replace("\\.","")+"]",x1=/((?:WC+[\/:])*)/.source.replace("WC",Cf),y1=/(WCOD+)?/.source.replace("WCOD",g1),v1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cf),b1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cf),S1=new RegExp("^"+x1+y1+v1+b1+"$"),w1=["material","materials","bones","map"],sf=class{constructor(e,t,n){let s=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_1,"")}static parseTrackName(e){let t=S1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=sf;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZP=new Float32Array(1);var U_=new jt,ml=class{constructor(e,t,n=0,s=1/0){this.ray=new Yo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return U_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(U_),this}intersectObject(e,t=!0,n=[]){return rf(e,this,n,t),n.sort(N_),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rf(e[s],this,n,t);return n.sort(N_),n}};function N_(i,e){return i.distance-e.distance}function rf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)rf(r[a],e,t,!0)}}function Rf(i,e,t,n){let s=M1(n);switch(t){case gf:return i*e;case yf:return i*e/s.components*s.byteLength;case dh:return i*e/s.components*s.byteLength;case vf:return i*e*2/s.components*s.byteLength;case fh:return i*e*2/s.components*s.byteLength;case xf:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case ph:return i*e*4/s.components*s.byteLength;case xl:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _h:case xh:return Math.max(i,16)*Math.max(e,8)/4;case mh:case gh:return Math.max(i,8)*Math.max(e,8)/2;case yh:case vh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nh:case Oh:case Bh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kh:case zh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hh:case Vh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function M1(i){switch(i){case Xn:case ff:return{byteLength:1,components:1};case Ya:case pf:case ja:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case fr:case ch:case cs:return{byteLength:4,components:1};case mf:case _f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jc);function eg(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function E1(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var T1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A1=`#ifdef USE_ALPHAHASH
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
#endif`,C1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D1=`#ifdef USE_AOMAP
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
#endif`,L1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F1=`#ifdef USE_BATCHING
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
#endif`,U1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k1=`#ifdef USE_IRIDESCENCE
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
#endif`,z1=`#ifdef USE_BUMPMAP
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
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$1=`#define PI 3.141592653589793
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
} // validated`,J1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z1=`vec3 transformedNormal = objectNormal;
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
#endif`,K1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iS="gl_FragColor = linearToOutputTexel( gl_FragColor );",nS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sS=`#ifdef USE_ENVMAP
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
#endif`,rS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,aS=`#ifdef USE_ENVMAP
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
#endif`,oS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lS=`#ifdef USE_ENVMAP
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
#endif`,cS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fS=`#ifdef USE_GRADIENTMAP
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
}`,pS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_S=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gS=`uniform bool receiveShadow;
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
#endif`,xS=`#ifdef USE_ENVMAP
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
#endif`,yS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,SS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wS=`PhysicalMaterial material;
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
#endif`,MS=`struct PhysicalMaterial {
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
}`,ES=`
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
#endif`,TS=`#if defined( RE_IndirectDiffuse )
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
#endif`,AS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,LS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,US=`#if defined( USE_POINTS_UV )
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
#endif`,NS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HS=`#ifdef USE_MORPHTARGETS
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
#endif`,VS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,WS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jS=`#ifdef USE_NORMALMAP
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
#endif`,$S=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ew=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ow=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hw=`float getShadowMask() {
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
}`,uw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dw=`#ifdef USE_SKINNING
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
#endif`,fw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pw=`#ifdef USE_SKINNING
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
#endif`,mw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_w=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yw=`#ifdef USE_TRANSMISSION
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
#endif`,vw=`#ifdef USE_TRANSMISSION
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
#endif`,bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ew=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tw=`uniform sampler2D t2D;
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
}`,Aw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iw=`#include <common>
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
}`,Dw=`#if DEPTH_PACKING == 3200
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
}`,Lw=`#define DISTANCE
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
}`,Fw=`#define DISTANCE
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
}`,Uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ow=`uniform float scale;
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
}`,Bw=`uniform vec3 diffuse;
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
}`,kw=`#include <common>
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
}`,zw=`uniform vec3 diffuse;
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
}`,Hw=`#define LAMBERT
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
}`,Vw=`#define LAMBERT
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
}`,Gw=`#define MATCAP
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
}`,Ww=`#define MATCAP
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
}`,qw=`#define NORMAL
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
}`,Xw=`#define NORMAL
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
}`,Yw=`#define PHONG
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
}`,jw=`#define PHONG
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
}`,$w=`#define STANDARD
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
}`,Jw=`#define STANDARD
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
}`,Zw=`#define TOON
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
}`,Kw=`#define TOON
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
}`,Qw=`uniform float size;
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
}`,eM=`uniform vec3 diffuse;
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
}`,tM=`#include <common>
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
}`,iM=`uniform vec3 color;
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
}`,nM=`uniform float rotation;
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
}`,sM=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:T1,alphahash_pars_fragment:A1,alphamap_fragment:C1,alphamap_pars_fragment:R1,alphatest_fragment:P1,alphatest_pars_fragment:I1,aomap_fragment:D1,aomap_pars_fragment:L1,batching_pars_vertex:F1,batching_vertex:U1,begin_vertex:N1,beginnormal_vertex:O1,bsdfs:B1,iridescence_fragment:k1,bumpmap_pars_fragment:z1,clipping_planes_fragment:H1,clipping_planes_pars_fragment:V1,clipping_planes_pars_vertex:G1,clipping_planes_vertex:W1,color_fragment:q1,color_pars_fragment:X1,color_pars_vertex:Y1,color_vertex:j1,common:$1,cube_uv_reflection_fragment:J1,defaultnormal_vertex:Z1,displacementmap_pars_vertex:K1,displacementmap_vertex:Q1,emissivemap_fragment:eS,emissivemap_pars_fragment:tS,colorspace_fragment:iS,colorspace_pars_fragment:nS,envmap_fragment:sS,envmap_common_pars_fragment:rS,envmap_pars_fragment:aS,envmap_pars_vertex:oS,envmap_physical_pars_fragment:xS,envmap_vertex:lS,fog_vertex:cS,fog_pars_vertex:hS,fog_fragment:uS,fog_pars_fragment:dS,gradientmap_pars_fragment:fS,lightmap_pars_fragment:pS,lights_lambert_fragment:mS,lights_lambert_pars_fragment:_S,lights_pars_begin:gS,lights_toon_fragment:yS,lights_toon_pars_fragment:vS,lights_phong_fragment:bS,lights_phong_pars_fragment:SS,lights_physical_fragment:wS,lights_physical_pars_fragment:MS,lights_fragment_begin:ES,lights_fragment_maps:TS,lights_fragment_end:AS,logdepthbuf_fragment:CS,logdepthbuf_pars_fragment:RS,logdepthbuf_pars_vertex:PS,logdepthbuf_vertex:IS,map_fragment:DS,map_pars_fragment:LS,map_particle_fragment:FS,map_particle_pars_fragment:US,metalnessmap_fragment:NS,metalnessmap_pars_fragment:OS,morphinstance_vertex:BS,morphcolor_vertex:kS,morphnormal_vertex:zS,morphtarget_pars_vertex:HS,morphtarget_vertex:VS,normal_fragment_begin:GS,normal_fragment_maps:WS,normal_pars_fragment:qS,normal_pars_vertex:XS,normal_vertex:YS,normalmap_pars_fragment:jS,clearcoat_normal_fragment_begin:$S,clearcoat_normal_fragment_maps:JS,clearcoat_pars_fragment:ZS,iridescence_pars_fragment:KS,opaque_fragment:QS,packing:ew,premultiplied_alpha_fragment:tw,project_vertex:iw,dithering_fragment:nw,dithering_pars_fragment:sw,roughnessmap_fragment:rw,roughnessmap_pars_fragment:aw,shadowmap_pars_fragment:ow,shadowmap_pars_vertex:lw,shadowmap_vertex:cw,shadowmask_pars_fragment:hw,skinbase_vertex:uw,skinning_pars_vertex:dw,skinning_vertex:fw,skinnormal_vertex:pw,specularmap_fragment:mw,specularmap_pars_fragment:_w,tonemapping_fragment:gw,tonemapping_pars_fragment:xw,transmission_fragment:yw,transmission_pars_fragment:vw,uv_pars_fragment:bw,uv_pars_vertex:Sw,uv_vertex:ww,worldpos_vertex:Mw,background_vert:Ew,background_frag:Tw,backgroundCube_vert:Aw,backgroundCube_frag:Cw,cube_vert:Rw,cube_frag:Pw,depth_vert:Iw,depth_frag:Dw,distanceRGBA_vert:Lw,distanceRGBA_frag:Fw,equirect_vert:Uw,equirect_frag:Nw,linedashed_vert:Ow,linedashed_frag:Bw,meshbasic_vert:kw,meshbasic_frag:zw,meshlambert_vert:Hw,meshlambert_frag:Vw,meshmatcap_vert:Gw,meshmatcap_frag:Ww,meshnormal_vert:qw,meshnormal_frag:Xw,meshphong_vert:Yw,meshphong_frag:jw,meshphysical_vert:$w,meshphysical_frag:Jw,meshtoon_vert:Zw,meshtoon_frag:Kw,points_vert:Qw,points_frag:eM,shadow_vert:tM,shadow_frag:iM,sprite_vert:nM,sprite_frag:sM},ze={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},hs={basic:{uniforms:ki([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:ki([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:ki([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:ki([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:ki([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:ki([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:ki([ze.points,ze.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:ki([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:ki([ze.common,ze.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:ki([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:ki([ze.sprite,ze.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:ki([ze.common,ze.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:ki([ze.lights,ze.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};hs.physical={uniforms:ki([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Gh={r:0,b:0,g:0},$r=new pn,rM=new jt;function aM(i,e,t,n,s,r,a){let o=new Tt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function y(M){let b=!1,D=g(M);D===null?p(o,c):D&&D.isColor&&(p(D,1),b=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){let D=g(b);D&&(D.isCubeTexture||D.mapping===_l)?(u===void 0&&(u=new Li(new Tn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:jr(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,U,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),$r.copy(b.backgroundRotation),$r.x*=-1,$r.y*=-1,$r.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rM.makeRotationFromEuler($r)),u.material.toneMapped=Lt.getTransfer(D.colorSpace)!==kt,(h!==D||f!==D.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=D,f=D.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new Li(new bi(2,2),new mn({name:"BackgroundMaterial",uniforms:jr(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Lt.getTransfer(D.colorSpace)!==kt,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||f!==D.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=D,f=D.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,b){M.getRGB(Gh,Ef(i)),n.buffers.color.setClear(Gh.r,Gh.g,Gh.b,b,a)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:y,addToRenderList:m,dispose:C}}function oM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(w,I,G,q,Q){let j=!1,Z=h(q,G,I);r!==Z&&(r=Z,l(r.object)),j=d(w,q,G,Q),j&&g(w,q,G,Q),Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,b(w,I,G,q),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,I,G){let q=G.wireframe===!0,Q=n[w.id];Q===void 0&&(Q={},n[w.id]=Q);let j=Q[I.id];j===void 0&&(j={},Q[I.id]=j);let Z=j[q];return Z===void 0&&(Z=f(c()),j[q]=Z),Z}function f(w){let I=[],G=[],q=[];for(let Q=0;Q<t;Q++)I[Q]=0,G[Q]=0,q[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:q,object:w,attributes:{},index:null}}function d(w,I,G,q){let Q=r.attributes,j=I.attributes,Z=0,ue=G.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let Ue=Q[ee],Pe=j[ee];if(Pe===void 0&&(ee==="instanceMatrix"&&w.instanceMatrix&&(Pe=w.instanceMatrix),ee==="instanceColor"&&w.instanceColor&&(Pe=w.instanceColor)),Ue===void 0||Ue.attribute!==Pe||Pe&&Ue.data!==Pe.data)return!0;Z++}return r.attributesNum!==Z||r.index!==q}function g(w,I,G,q){let Q={},j=I.attributes,Z=0,ue=G.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let Ue=j[ee];Ue===void 0&&(ee==="instanceMatrix"&&w.instanceMatrix&&(Ue=w.instanceMatrix),ee==="instanceColor"&&w.instanceColor&&(Ue=w.instanceColor));let Pe={};Pe.attribute=Ue,Ue&&Ue.data&&(Pe.data=Ue.data),Q[ee]=Pe,Z++}r.attributes=Q,r.attributesNum=Z,r.index=q}function y(){let w=r.newAttributes;for(let I=0,G=w.length;I<G;I++)w[I]=0}function m(w){p(w,0)}function p(w,I){let G=r.newAttributes,q=r.enabledAttributes,Q=r.attributeDivisors;G[w]=1,q[w]===0&&(i.enableVertexAttribArray(w),q[w]=1),Q[w]!==I&&(i.vertexAttribDivisor(w,I),Q[w]=I)}function C(){let w=r.newAttributes,I=r.enabledAttributes;for(let G=0,q=I.length;G<q;G++)I[G]!==w[G]&&(i.disableVertexAttribArray(G),I[G]=0)}function M(w,I,G,q,Q,j,Z){Z===!0?i.vertexAttribIPointer(w,I,G,Q,j):i.vertexAttribPointer(w,I,G,q,Q,j)}function b(w,I,G,q){y();let Q=q.attributes,j=G.getAttributes(),Z=I.defaultAttributeValues;for(let ue in j){let ee=j[ue];if(ee.location>=0){let Me=Q[ue];if(Me===void 0&&(ue==="instanceMatrix"&&w.instanceMatrix&&(Me=w.instanceMatrix),ue==="instanceColor"&&w.instanceColor&&(Me=w.instanceColor)),Me!==void 0){let Ue=Me.normalized,Pe=Me.itemSize,st=e.get(Me);if(st===void 0)continue;let gt=st.buffer,De=st.type,We=st.bytesPerElement,X=De===i.INT||De===i.UNSIGNED_INT||Me.gpuType===ch;if(Me.isInterleavedBufferAttribute){let te=Me.data,ye=te.stride,Ie=Me.offset;if(te.isInstancedInterleavedBuffer){for(let Ne=0;Ne<ee.locationSize;Ne++)p(ee.location+Ne,te.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ne=0;Ne<ee.locationSize;Ne++)m(ee.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let Ne=0;Ne<ee.locationSize;Ne++)M(ee.location+Ne,Pe/ee.locationSize,De,Ue,ye*We,(Ie+Pe/ee.locationSize*Ne)*We,X)}else{if(Me.isInstancedBufferAttribute){for(let te=0;te<ee.locationSize;te++)p(ee.location+te,Me.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let te=0;te<ee.locationSize;te++)m(ee.location+te);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let te=0;te<ee.locationSize;te++)M(ee.location+te,Pe/ee.locationSize,De,Ue,Pe*We,Pe/ee.locationSize*te*We,X)}}else if(Z!==void 0){let Ue=Z[ue];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(ee.location,Ue);break;case 3:i.vertexAttrib3fv(ee.location,Ue);break;case 4:i.vertexAttrib4fv(ee.location,Ue);break;default:i.vertexAttrib1fv(ee.location,Ue)}}}}C()}function D(){F();for(let w in n){let I=n[w];for(let G in I){let q=I[G];for(let Q in q)u(q[Q].object),delete q[Q];delete I[G]}delete n[w]}}function P(w){if(n[w.id]===void 0)return;let I=n[w.id];for(let G in I){let q=I[G];for(let Q in q)u(q[Q].object),delete q[Q];delete I[G]}delete n[w.id]}function U(w){for(let I in n){let G=n[I];if(G[w.id]===void 0)continue;let q=G[w.id];for(let Q in q)u(q[Q].object),delete q[Q];delete G[w.id]}}function F(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:m,disableUnusedAttributes:C}}function lM(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*f[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function cM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==An&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let F=U===ja&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Xn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==cs&&!F)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:C,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:D,maxSamples:P}}function hM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new rs,o=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let C=r?0:n,M=C*4,b=p.clippingState||null;c.value=b,b=u(g,f,M,d);for(let D=0;D!==M;++D)b[D]=t[D];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,C=f.matrixWorldInverse;o.getNormalMatrix(C),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,b=d;M!==y;++M,b+=4)a.copy(h[M]).applyMatrix4(C,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function uM(i){let e=new WeakMap;function t(a,o){return o===ah?a.mapping=Xr:o===oh&&(a.mapping=Yr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ah||o===oh)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Pc(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Qa=4,I0=[.125,.215,.35,.446,.526,.582],Kr=20,Pf=new jc,D0=new Tt,If=null,Df=0,Lf=0,Ff=!1,Zr=(1+Math.sqrt(5))/2,Ka=1/Zr,L0=[new B(-Zr,Ka,0),new B(Zr,Ka,0),new B(-Ka,0,Zr),new B(Ka,0,Zr),new B(0,Zr,-Ka),new B(0,Zr,Ka),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],dM=new B,Xh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=dM}=r;If=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(If,Df,Lf),this._renderer.xr.enabled=Ff,e.scissorTest=!1,Wh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),If=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:ja,format:An,colorSpace:Gr,depthBuffer:!1},s=F0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=F0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fM(r)),this._blurMaterial=pM(r,e,t)}return s}_compileMaterial(e){let t=new Li(this._lodPlanes[0],e);this._renderer.compile(t,Pf)}_sceneToCubeUV(e,t,n,s,r){let c=new vi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(D0),h.toneMapping=Us,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new Ki({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Li(new Tn,y),p=!1,C=e.background;C?C.isColor&&(y.color.copy(C),e.background=null,p=!0):(y.color.copy(D0),p=!0);for(let M=0;M<6;M++){let b=M%3;b===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):b===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let D=this._cubeSize;Wh(s,b*D,M>2?D:0,D,D),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=C}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xr||e.mapping===Yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Li(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Wh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Pf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=L0[(s-r-1)%L0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Li(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Kr-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):Kr;m>Kr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kr}`);let p=[],C=0;for(let U=0;U<Kr;++U){let F=U/y,E=Math.exp(-F*F/2);p.push(E),U===0?C+=E:U<m&&(C+=2*E)}for(let U=0;U<p.length;U++)p[U]=p[U]/C;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let b=this._sizeLods[s],D=3*b*(s>M-Qa?s-M+Qa:0),P=4*(this._cubeSize-b);Wh(t,D,P,3*b,2*b),c.setRenderTarget(t),c.render(h,Pf)}};function fM(i){let e=[],t=[],n=[],s=i,r=i-Qa+1+I0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Qa?c=I0[a-i+Qa-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,y=3,m=2,p=1,C=new Float32Array(y*g*d),M=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let P=0;P<d;P++){let U=P%3*2/3-1,F=P>2?0:-1,E=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];C.set(E,y*g*P),M.set(f,m*g*P);let w=[P,P,P,P,P,P];b.set(w,p*g*P)}let D=new Qi;D.setAttribute("position",new fn(C,y)),D.setAttribute("uv",new fn(M,m)),D.setAttribute("faceIndex",new fn(b,p)),e.push(D),s>Qa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function F0(i,e,t){let n=new os(i,e,t);return n.texture.mapping=_l,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function pM(i,e,t){let n=new Float32Array(Kr),s=new B(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wf(),fragmentShader:`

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
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function U0(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wf(),fragmentShader:`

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
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function N0(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function Wf(){return`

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
	`}function mM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ah||c===oh,u=c===Xr||c===Yr;if(l||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Xh(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Xh(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _M(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ia("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gM(i,e,t,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let C=d.array;y=d.version;for(let M=0,b=C.length;M<b;M+=3){let D=C[M+0],P=C[M+1],U=C[M+2];f.push(D,P,P,U,U,D)}}else if(g!==void 0){let C=g.array;y=g.version;for(let M=0,b=C.length/3-1;M<b;M+=3){let D=M+0,P=M+1,U=M+2;f.push(D,P,P,U,U,D)}}else return;let m=new(Mf(f)?$o:jo)(f,1);m.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function xM(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,g);let p=0;for(let C=0;C<g;C++)p+=d[C]*y[C];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function yM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vM(i,e,t){let n=new WeakMap,s=new Bt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let E=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let b=o.attributes.position.count*M,D=1;b>e.maxTextureSize&&(D=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let P=new Float32Array(b*D*4*h),U=new Xo(P,b,D,h);U.type=cs,U.needsUpdate=!0;let F=M*4;for(let w=0;w<h;w++){let I=m[w],G=p[w],q=C[w],Q=b*D*4*w;for(let j=0;j<I.count;j++){let Z=j*F;d===!0&&(s.fromBufferAttribute(I,j),P[Q+Z+0]=s.x,P[Q+Z+1]=s.y,P[Q+Z+2]=s.z,P[Q+Z+3]=0),g===!0&&(s.fromBufferAttribute(G,j),P[Q+Z+4]=s.x,P[Q+Z+5]=s.y,P[Q+Z+6]=s.z,P[Q+Z+7]=0),y===!0&&(s.fromBufferAttribute(q,j),P[Q+Z+8]=s.x,P[Q+Z+9]=s.y,P[Q+Z+10]=s.z,P[Q+Z+11]=q.itemSize===4?s.w:1)}}f={count:h,texture:U,size:new Ce(b,D)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function bM(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var tg=new sn,O0=new el(1,1),ig=new Xo,ng=new Cc,sg=new Zo,B0=[],k0=[],z0=new Float32Array(16),H0=new Float32Array(9),V0=new Float32Array(4);function to(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=B0[s];if(r===void 0&&(r=new Float32Array(s),B0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _i(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jh(i,e){let t=k0[e];t===void 0&&(t=new Int32Array(e),k0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function SM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_i(t,e))return;i.uniform2fv(this.addr,e),gi(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_i(t,e))return;i.uniform3fv(this.addr,e),gi(t,e)}}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_i(t,e))return;i.uniform4fv(this.addr,e),gi(t,e)}}function TM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_i(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gi(t,e)}else{if(_i(t,n))return;V0.set(n),i.uniformMatrix2fv(this.addr,!1,V0),gi(t,n)}}function AM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_i(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gi(t,e)}else{if(_i(t,n))return;H0.set(n),i.uniformMatrix3fv(this.addr,!1,H0),gi(t,n)}}function CM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_i(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gi(t,e)}else{if(_i(t,n))return;z0.set(n),i.uniformMatrix4fv(this.addr,!1,z0),gi(t,n)}}function RM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_i(t,e))return;i.uniform2iv(this.addr,e),gi(t,e)}}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_i(t,e))return;i.uniform3iv(this.addr,e),gi(t,e)}}function DM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_i(t,e))return;i.uniform4iv(this.addr,e),gi(t,e)}}function LM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function FM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_i(t,e))return;i.uniform2uiv(this.addr,e),gi(t,e)}}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_i(t,e))return;i.uniform3uiv(this.addr,e),gi(t,e)}}function NM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_i(t,e))return;i.uniform4uiv(this.addr,e),gi(t,e)}}function OM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(O0.compareFunction=Sf,r=O0):r=tg,t.setTexture2D(e||r,s)}function BM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ng,s)}function kM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sg,s)}function zM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ig,s)}function HM(i){switch(i){case 5126:return SM;case 35664:return wM;case 35665:return MM;case 35666:return EM;case 35674:return TM;case 35675:return AM;case 35676:return CM;case 5124:case 35670:return RM;case 35667:case 35671:return PM;case 35668:case 35672:return IM;case 35669:case 35673:return DM;case 5125:return LM;case 36294:return FM;case 36295:return UM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return OM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return kM;case 36289:case 36303:case 36311:case 36292:return zM}}function VM(i,e){i.uniform1fv(this.addr,e)}function GM(i,e){let t=to(e,this.size,2);i.uniform2fv(this.addr,t)}function WM(i,e){let t=to(e,this.size,3);i.uniform3fv(this.addr,t)}function qM(i,e){let t=to(e,this.size,4);i.uniform4fv(this.addr,t)}function XM(i,e){let t=to(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function YM(i,e){let t=to(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jM(i,e){let t=to(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $M(i,e){i.uniform1iv(this.addr,e)}function JM(i,e){i.uniform2iv(this.addr,e)}function ZM(i,e){i.uniform3iv(this.addr,e)}function KM(i,e){i.uniform4iv(this.addr,e)}function QM(i,e){i.uniform1uiv(this.addr,e)}function eE(i,e){i.uniform2uiv(this.addr,e)}function tE(i,e){i.uniform3uiv(this.addr,e)}function iE(i,e){i.uniform4uiv(this.addr,e)}function nE(i,e,t){let n=this.cache,s=e.length,r=jh(t,s);_i(n,r)||(i.uniform1iv(this.addr,r),gi(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||tg,r[a])}function sE(i,e,t){let n=this.cache,s=e.length,r=jh(t,s);_i(n,r)||(i.uniform1iv(this.addr,r),gi(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ng,r[a])}function rE(i,e,t){let n=this.cache,s=e.length,r=jh(t,s);_i(n,r)||(i.uniform1iv(this.addr,r),gi(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||sg,r[a])}function aE(i,e,t){let n=this.cache,s=e.length,r=jh(t,s);_i(n,r)||(i.uniform1iv(this.addr,r),gi(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ig,r[a])}function oE(i){switch(i){case 5126:return VM;case 35664:return GM;case 35665:return WM;case 35666:return qM;case 35674:return XM;case 35675:return YM;case 35676:return jM;case 5124:case 35670:return $M;case 35667:case 35671:return JM;case 35668:case 35672:return ZM;case 35669:case 35673:return KM;case 5125:return QM;case 36294:return eE;case 36295:return tE;case 36296:return iE;case 35678:case 36198:case 36298:case 36306:case 35682:return nE;case 35679:case 36299:case 36307:return sE;case 35680:case 36300:case 36308:case 36293:return rE;case 36289:case 36303:case 36311:case 36292:return aE}}var Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=HM(t.type)}},Of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oE(t.type)}},Bf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Uf=/(\w+)(\])?(\[|\.)?/g;function G0(i,e){i.seq.push(e),i.map[e.id]=e}function lE(i,e,t){let n=i.name,s=n.length;for(Uf.lastIndex=0;;){let r=Uf.exec(n),a=Uf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){G0(t,l===void 0?new Nf(o,i,e):new Of(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Bf(o),G0(t,h)),t=h}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);lE(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function W0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cE=37297,hE=0;function uE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var q0=new St;function dE(i){Lt._getMatrix(q0,Lt.workingColorSpace,i);let e=`mat3( ${q0.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(i)){case Vo:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function X0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+uE(i.getShaderSource(e),o)}else return r}function fE(i,e){let t=dE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pE(i,e){let t;switch(e){case r0:t="Linear";break;case a0:t="Reinhard";break;case o0:t="Cineon";break;case rh:t="ACESFilmic";break;case c0:t="AgX";break;case h0:t="Neutral";break;case l0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qh=new B;function mE(){Lt.getLuminanceCoefficients(qh);let i=qh.x.toFixed(4),e=qh.y.toFixed(4),t=qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _E(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function gE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sl(i){return i!==""}function Y0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function j0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yE=/^[ \t]*#include +<([\w\d./]+)>/gm;function kf(i){return i.replace(yE,bE)}var vE=new Map;function bE(i,e){let t=Mt[e];if(t===void 0){let n=vE.get(e);if(n!==void 0)t=Mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kf(t)}var SE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(i){return i.replace(SE,wE)}function wE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function J0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ME(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===of?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ls&&(e="SHADOWMAP_TYPE_VSM"),e}function EE(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xr:case Yr:e="ENVMAP_TYPE_CUBE";break;case _l:e="ENVMAP_TYPE_CUBE_UV";break}return e}function TE(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yr:e="ENVMAP_MODE_REFRACTION";break}return e}function AE(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uf:e="ENVMAP_BLENDING_MULTIPLY";break;case n0:e="ENVMAP_BLENDING_MIX";break;case s0:e="ENVMAP_BLENDING_ADD";break}return e}function CE(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function RE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ME(t),l=EE(t),u=TE(t),h=AE(t),f=CE(t),d=_E(t),g=gE(r),y=s.createProgram(),m,p,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sl).join(`
`),p.length>0&&(p+=`
`)):(m=[J0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),p=[J0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Us?"#define TONE_MAPPING":"",t.toneMapping!==Us?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Us?pE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,fE("linearToOutputTexel",t.outputColorSpace),mE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sl).join(`
`)),a=kf(a),a=Y0(a,t),a=j0(a,t),o=kf(o),o=Y0(o,t),o=j0(o,t),a=$0(a),o=$0(o),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=C+m+a,b=C+p+o,D=W0(s,s.VERTEX_SHADER,M),P=W0(s,s.FRAGMENT_SHADER,b);s.attachShader(y,D),s.attachShader(y,P),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function U(I){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(y)||"",q=s.getShaderInfoLog(D)||"",Q=s.getShaderInfoLog(P)||"",j=G.trim(),Z=q.trim(),ue=Q.trim(),ee=!0,Me=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ee=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,D,P);else{let Ue=X0(s,D,"vertex"),Pe=X0(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+j+`
`+Ue+`
`+Pe)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(Z===""||ue==="")&&(Me=!1);Me&&(I.diagnostics={runnable:ee,programLog:j,vertexShader:{log:Z,prefix:m},fragmentShader:{log:ue,prefix:p}})}s.deleteShader(D),s.deleteShader(P),F=new eo(s,y),E=xE(s,y)}let F;this.getUniforms=function(){return F===void 0&&U(this),F};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(y,cE)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hE++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=D,this.fragmentShader=P,this}var PE=0,zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hf(e),t.set(e,n)),n}},Hf=class{constructor(e){this.id=PE++,this.code=e,this.usedTimes=0}};function IE(i,e,t,n,s,r,a){let o=new Fa,c=new zf,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,w,I,G,q){let Q=G.fog,j=q.geometry,Z=E.isMeshStandardMaterial?G.environment:null,ue=(E.isMeshStandardMaterial?t:e).get(E.envMap||Z),ee=ue&&ue.mapping===_l?ue.image.height:null,Me=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let Ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pe=Ue!==void 0?Ue.length:0,st=0;j.morphAttributes.position!==void 0&&(st=1),j.morphAttributes.normal!==void 0&&(st=2),j.morphAttributes.color!==void 0&&(st=3);let gt,De,We,X;if(Me){let lt=hs[Me];gt=lt.vertexShader,De=lt.fragmentShader}else gt=E.vertexShader,De=E.fragmentShader,c.update(E),We=c.getVertexShaderID(E),X=c.getFragmentShaderID(E);let te=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),Ie=q.isInstancedMesh===!0,Ne=q.isBatchedMesh===!0,nt=!!E.map,At=!!E.matcap,R=!!ue,J=!!E.aoMap,ae=!!E.lightMap,oe=!!E.bumpMap,se=!!E.normalMap,_e=!!E.displacementMap,fe=!!E.emissiveMap,Te=!!E.metalnessMap,ft=!!E.roughnessMap,tt=E.anisotropy>0,T=E.clearcoat>0,x=E.dispersion>0,V=E.iridescence>0,z=E.sheen>0,ce=E.transmission>0,ne=tt&&!!E.anisotropyMap,qe=T&&!!E.clearcoatMap,Se=T&&!!E.clearcoatNormalMap,ke=T&&!!E.clearcoatRoughnessMap,Ye=V&&!!E.iridescenceMap,de=V&&!!E.iridescenceThicknessMap,Le=z&&!!E.sheenColorMap,Ze=z&&!!E.sheenRoughnessMap,$e=!!E.specularMap,Oe=!!E.specularColorMap,pt=!!E.specularIntensityMap,N=ce&&!!E.transmissionMap,ge=ce&&!!E.thicknessMap,xe=!!E.gradientMap,He=!!E.alphaMap,me=E.alphaTest>0,he=!!E.alphaHash,Je=!!E.extensions,Ke=Us;E.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let mt={shaderID:Me,shaderType:E.type,shaderName:E.name,vertexShader:gt,fragmentShader:De,defines:E.defines,customVertexShaderID:We,customFragmentShaderID:X,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Ne,batchingColor:Ne&&q._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&q.instanceColor!==null,instancingMorph:Ie&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Gr,alphaToCoverage:!!E.alphaToCoverage,map:nt,matcap:At,envMap:R,envMapMode:R&&ue.mapping,envMapCubeUVHeight:ee,aoMap:J,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:f&&_e,emissiveMap:fe,normalMapObjectSpace:se&&E.normalMapType===p0,normalMapTangentSpace:se&&E.normalMapType===bf,metalnessMap:Te,roughnessMap:ft,anisotropy:tt,anisotropyMap:ne,clearcoat:T,clearcoatMap:qe,clearcoatNormalMap:Se,clearcoatRoughnessMap:ke,dispersion:x,iridescence:V,iridescenceMap:Ye,iridescenceThicknessMap:de,sheen:z,sheenColorMap:Le,sheenRoughnessMap:Ze,specularMap:$e,specularColorMap:Oe,specularIntensityMap:pt,transmission:ce,transmissionMap:N,thicknessMap:ge,gradientMap:xe,opaque:E.transparent===!1&&E.blending===Hr&&E.alphaToCoverage===!1,alphaMap:He,alphaTest:me,alphaHash:he,combine:E.combine,mapUv:nt&&y(E.map.channel),aoMapUv:J&&y(E.aoMap.channel),lightMapUv:ae&&y(E.lightMap.channel),bumpMapUv:oe&&y(E.bumpMap.channel),normalMapUv:se&&y(E.normalMap.channel),displacementMapUv:_e&&y(E.displacementMap.channel),emissiveMapUv:fe&&y(E.emissiveMap.channel),metalnessMapUv:Te&&y(E.metalnessMap.channel),roughnessMapUv:ft&&y(E.roughnessMap.channel),anisotropyMapUv:ne&&y(E.anisotropyMap.channel),clearcoatMapUv:qe&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Se&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:de&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&y(E.sheenRoughnessMap.channel),specularMapUv:$e&&y(E.specularMap.channel),specularColorMapUv:Oe&&y(E.specularColorMap.channel),specularIntensityMapUv:pt&&y(E.specularIntensityMap.channel),transmissionMapUv:N&&y(E.transmissionMap.channel),thicknessMapUv:ge&&y(E.thicknessMap.channel),alphaMapUv:He&&y(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(se||tt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!j.attributes.uv&&(nt||He),fog:!!Q,useFog:E.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:q.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:st,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:nt&&E.map.isVideoTexture===!0&&Lt.getTransfer(E.map.colorSpace)===kt,decodeVideoTextureEmissive:fe&&E.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(E.emissiveMap.colorSpace)===kt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===rn,flipSided:E.side===en,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Je&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&E.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function p(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)w.push(I),w.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(C(w,E),M(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function C(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function M(E,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),E.push(o.mask)}function b(E){let w=g[E.type],I;if(w){let G=hs[w];I=E0.clone(G.uniforms)}else I=E.uniforms;return I}function D(E,w){let I;for(let G=0,q=u.length;G<q;G++){let Q=u[G];if(Q.cacheKey===w){I=Q,++I.usedTimes;break}}return I===void 0&&(I=new RE(i,w,E,r),u.push(I)),I}function P(E){if(--E.usedTimes===0){let w=u.indexOf(E);u[w]=u[u.length-1],u.pop(),E.destroy()}}function U(E){c.remove(E)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:D,releaseProgram:P,releaseShaderCache:U,programs:u,dispose:F}}function DE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function LE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Z0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function K0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,f,d,g,y,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function o(h,f,d,g,y,m){let p=a(h,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,y,m){let p=a(h,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||LE),n.length>1&&n.sort(f||Z0),s.length>1&&s.sort(f||Z0)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function FE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new K0,i.set(n,[a])):s>=r.length?(a=new K0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function UE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Tt};break;case"SpotLight":t={position:new B,direction:new B,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function NE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var OE=0;function BE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kE(i){let e=new UE,t=NE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new jt,a=new jt;function o(l){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,C=0,M=0,b=0,D=0,P=0,U=0;l.sort(BE);for(let E=0,w=l.length;E<w;E++){let I=l[E],G=I.color,q=I.intensity,Q=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=G.r*q,h+=G.g*q,f+=G.b*q;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(I.sh.coefficients[Z],q);U++}else if(I.isDirectionalLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ue=I.shadow,ee=t.get(I);ee.shadowIntensity=ue.intensity,ee.shadowBias=ue.bias,ee.shadowNormalBias=ue.normalBias,ee.shadowRadius=ue.radius,ee.shadowMapSize=ue.mapSize,n.directionalShadow[d]=ee,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=I.shadow.matrix,C++}n.directional[d]=Z,d++}else if(I.isSpotLight){let Z=e.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(G).multiplyScalar(q),Z.distance=Q,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[y]=Z;let ue=I.shadow;if(I.map&&(n.spotLightMap[D]=I.map,D++,ue.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[y]=ue.matrix,I.castShadow){let ee=t.get(I);ee.shadowIntensity=ue.intensity,ee.shadowBias=ue.bias,ee.shadowNormalBias=ue.normalBias,ee.shadowRadius=ue.radius,ee.shadowMapSize=ue.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=j,b++}y++}else if(I.isRectAreaLight){let Z=e.get(I);Z.color.copy(G).multiplyScalar(q),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=Z,m++}else if(I.isPointLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let ue=I.shadow,ee=t.get(I);ee.shadowIntensity=ue.intensity,ee.shadowBias=ue.bias,ee.shadowNormalBias=ue.normalBias,ee.shadowRadius=ue.radius,ee.shadowMapSize=ue.mapSize,ee.shadowCameraNear=ue.camera.near,ee.shadowCameraFar=ue.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=Z,g++}else if(I.isHemisphereLight){let Z=e.get(I);Z.skyColor.copy(I.color).multiplyScalar(q),Z.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[p]=Z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let F=n.hash;(F.directionalLength!==d||F.pointLength!==g||F.spotLength!==y||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==C||F.numPointShadows!==M||F.numSpotShadows!==b||F.numSpotMaps!==D||F.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=b+D-P,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=U,F.directionalLength=d,F.pointLength=g,F.spotLength=y,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=C,F.numPointShadows=M,F.numSpotShadows=b,F.numSpotMaps=D,F.numLightProbes=U,n.version=OE++)}function c(l,u){let h=0,f=0,d=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,C=l.length;p<C;p++){let M=l[p];if(M.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(M.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:n}}function Q0(i){let e=new kE(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function zE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Q0(i),e.set(s,[o])):r>=a.length?(o=new Q0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var HE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VE=`uniform sampler2D shadow_pass;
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
}`;function GE(i,e,t){let n=new Na,s=new Ce,r=new Ce,a=new Bt,o=new Nc({depthPacking:f0}),c=new Oc,l={},u=t.maxTextureSize,h={[Is]:en,[en]:Is,[rn]:rn},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:HE,fragmentShader:VE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Qi;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Li(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=of;let p=this.type;this.render=function(P,U,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let E=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Fs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let q=p!==ls&&this.type===ls,Q=p===ls&&this.type!==ls;for(let j=0,Z=P.length;j<Z;j++){let ue=P[j],ee=ue.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let Me=ee.getFrameExtents();if(s.multiply(Me),r.copy(ee.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Me.x),s.x=r.x*Me.x,ee.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Me.y),s.y=r.y*Me.y,ee.mapSize.y=r.y)),ee.map===null||q===!0||Q===!0){let Pe=this.type!==ls?{minFilter:Mn,magFilter:Mn}:{};ee.map!==null&&ee.map.dispose(),ee.map=new os(s.x,s.y,Pe),ee.map.texture.name=ue.name+".shadowMap",ee.camera.updateProjectionMatrix()}i.setRenderTarget(ee.map),i.clear();let Ue=ee.getViewportCount();for(let Pe=0;Pe<Ue;Pe++){let st=ee.getViewport(Pe);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),G.viewport(a),ee.updateMatrices(ue,Pe),n=ee.getFrustum(),b(U,F,ee.camera,ue,this.type)}ee.isPointLightShadow!==!0&&this.type===ls&&C(ee,F),ee.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,w,I)};function C(P,U){let F=e.update(y);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new os(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(U,null,F,f,y,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(U,null,F,d,y,null)}function M(P,U,F,E){let w=null,I=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(I!==void 0)w=I;else if(w=F.isPointLight===!0?c:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let G=w.uuid,q=U.uuid,Q=l[G];Q===void 0&&(Q={},l[G]=Q);let j=Q[q];j===void 0&&(j=w.clone(),Q[q]=j,U.addEventListener("dispose",D)),w=j}if(w.visible=U.visible,w.wireframe=U.wireframe,E===ls?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:h[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let G=i.properties.get(w);G.light=F}return w}function b(P,U,F,E,w){if(P.visible===!1)return;if(P.layers.test(U.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&w===ls)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);let q=e.update(P),Q=P.material;if(Array.isArray(Q)){let j=q.groups;for(let Z=0,ue=j.length;Z<ue;Z++){let ee=j[Z],Me=Q[ee.materialIndex];if(Me&&Me.visible){let Ue=M(P,Me,E,w);P.onBeforeShadow(i,P,U,F,q,Ue,ee),i.renderBufferDirect(F,null,q,Ue,P,ee),P.onAfterShadow(i,P,U,F,q,Ue,ee)}}}else if(Q.visible){let j=M(P,Q,E,w);P.onBeforeShadow(i,P,U,F,q,j,null),i.renderBufferDirect(F,null,q,j,P,null),P.onAfterShadow(i,P,U,F,q,j,null)}}let G=P.children;for(let q=0,Q=G.length;q<Q;q++)b(G[q],U,F,E,w)}function D(P){P.target.removeEventListener("dispose",D);for(let F in l){let E=l[F],w=P.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}var WE={[Kc]:Qc,[eh]:nh,[th]:sh,[Vr]:ih,[Qc]:Kc,[nh]:eh,[sh]:th,[ih]:Vr};function qE(i,e){function t(){let N=!1,ge=new Bt,xe=null,He=new Bt(0,0,0,0);return{setMask:function(me){xe!==me&&!N&&(i.colorMask(me,me,me,me),xe=me)},setLocked:function(me){N=me},setClear:function(me,he,Je,Ke,mt){mt===!0&&(me*=Ke,he*=Ke,Je*=Ke),ge.set(me,he,Je,Ke),He.equals(ge)===!1&&(i.clearColor(me,he,Je,Ke),He.copy(ge))},reset:function(){N=!1,xe=null,He.set(-1,0,0,0)}}}function n(){let N=!1,ge=!1,xe=null,He=null,me=null;return{setReversed:function(he){if(ge!==he){let Je=e.get("EXT_clip_control");he?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ge=he;let Ke=me;me=null,this.setClear(Ke)}},getReversed:function(){return ge},setTest:function(he){he?te(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(he){xe!==he&&!N&&(i.depthMask(he),xe=he)},setFunc:function(he){if(ge&&(he=WE[he]),He!==he){switch(he){case Kc:i.depthFunc(i.NEVER);break;case Qc:i.depthFunc(i.ALWAYS);break;case eh:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case th:i.depthFunc(i.EQUAL);break;case ih:i.depthFunc(i.GEQUAL);break;case nh:i.depthFunc(i.GREATER);break;case sh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}He=he}},setLocked:function(he){N=he},setClear:function(he){me!==he&&(ge&&(he=1-he),i.clearDepth(he),me=he)},reset:function(){N=!1,xe=null,He=null,me=null,ge=!1}}}function s(){let N=!1,ge=null,xe=null,He=null,me=null,he=null,Je=null,Ke=null,mt=null;return{setTest:function(lt){N||(lt?te(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(lt){ge!==lt&&!N&&(i.stencilMask(lt),ge=lt)},setFunc:function(lt,Ci,$i){(xe!==lt||He!==Ci||me!==$i)&&(i.stencilFunc(lt,Ci,$i),xe=lt,He=Ci,me=$i)},setOp:function(lt,Ci,$i){(he!==lt||Je!==Ci||Ke!==$i)&&(i.stencilOp(lt,Ci,$i),he=lt,Je=Ci,Ke=$i)},setLocked:function(lt){N=lt},setClear:function(lt){mt!==lt&&(i.clearStencil(lt),mt=lt)},reset:function(){N=!1,ge=null,xe=null,He=null,me=null,he=null,Je=null,Ke=null,mt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,C=null,M=null,b=null,D=null,P=null,U=new Tt(0,0,0),F=0,E=!1,w=null,I=null,G=null,q=null,Q=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ue=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ee)[1]),Z=ue>=1):ee.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),Z=ue>=2);let Me=null,Ue={},Pe=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),gt=new Bt().fromArray(Pe),De=new Bt().fromArray(st);function We(N,ge,xe,He){let me=new Uint8Array(4),he=i.createTexture();i.bindTexture(N,he),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<xe;Je++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,He,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ge+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return he}let X={};X[i.TEXTURE_2D]=We(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=We(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=We(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=We(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(Vr),oe(!1),se(af),te(i.CULL_FACE),J(Fs);function te(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function ye(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Ie(N,ge){return h[N]!==ge?(i.bindFramebuffer(N,ge),h[N]=ge,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ge),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ne(N,ge){let xe=d,He=!1;if(N){xe=f.get(ge),xe===void 0&&(xe=[],f.set(ge,xe));let me=N.textures;if(xe.length!==me.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Je=me.length;he<Je;he++)xe[he]=i.COLOR_ATTACHMENT0+he;xe.length=me.length,He=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,He=!0);He&&i.drawBuffers(xe)}function nt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let At={[rr]:i.FUNC_ADD,[z_]:i.FUNC_SUBTRACT,[H_]:i.FUNC_REVERSE_SUBTRACT};At[V_]=i.MIN,At[G_]=i.MAX;let R={[W_]:i.ZERO,[q_]:i.ONE,[X_]:i.SRC_COLOR,[Sc]:i.SRC_ALPHA,[K_]:i.SRC_ALPHA_SATURATE,[J_]:i.DST_COLOR,[j_]:i.DST_ALPHA,[Y_]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[Z_]:i.ONE_MINUS_DST_COLOR,[$_]:i.ONE_MINUS_DST_ALPHA,[Q_]:i.CONSTANT_COLOR,[e0]:i.ONE_MINUS_CONSTANT_COLOR,[t0]:i.CONSTANT_ALPHA,[i0]:i.ONE_MINUS_CONSTANT_ALPHA};function J(N,ge,xe,He,me,he,Je,Ke,mt,lt){if(N===Fs){y===!0&&(ye(i.BLEND),y=!1);return}if(y===!1&&(te(i.BLEND),y=!0),N!==k_){if(N!==m||lt!==E){if((p!==rr||b!==rr)&&(i.blendEquation(i.FUNC_ADD),p=rr,b=rr),lt)switch(N){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lf:i.blendFunc(i.ONE,i.ONE);break;case cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}C=null,M=null,D=null,P=null,U.set(0,0,0),F=0,m=N,E=lt}return}me=me||ge,he=he||xe,Je=Je||He,(ge!==p||me!==b)&&(i.blendEquationSeparate(At[ge],At[me]),p=ge,b=me),(xe!==C||He!==M||he!==D||Je!==P)&&(i.blendFuncSeparate(R[xe],R[He],R[he],R[Je]),C=xe,M=He,D=he,P=Je),(Ke.equals(U)===!1||mt!==F)&&(i.blendColor(Ke.r,Ke.g,Ke.b,mt),U.copy(Ke),F=mt),m=N,E=!1}function ae(N,ge){N.side===rn?ye(i.CULL_FACE):te(i.CULL_FACE);let xe=N.side===en;ge&&(xe=!xe),oe(xe),N.blending===Hr&&N.transparent===!1?J(Fs):J(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let He=N.stencilWrite;o.setTest(He),He&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(N){w!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),w=N)}function se(N){N!==O_?(te(i.CULL_FACE),N!==I&&(N===af?i.cullFace(i.BACK):N===B_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),I=N}function _e(N){N!==G&&(Z&&i.lineWidth(N),G=N)}function fe(N,ge,xe){N?(te(i.POLYGON_OFFSET_FILL),(q!==ge||Q!==xe)&&(i.polygonOffset(ge,xe),q=ge,Q=xe)):ye(i.POLYGON_OFFSET_FILL)}function Te(N){N?te(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function ft(N){N===void 0&&(N=i.TEXTURE0+j-1),Me!==N&&(i.activeTexture(N),Me=N)}function tt(N,ge,xe){xe===void 0&&(Me===null?xe=i.TEXTURE0+j-1:xe=Me);let He=Ue[xe];He===void 0&&(He={type:void 0,texture:void 0},Ue[xe]=He),(He.type!==N||He.texture!==ge)&&(Me!==xe&&(i.activeTexture(xe),Me=xe),i.bindTexture(N,ge||X[N]),He.type=N,He.texture=ge)}function T(){let N=Ue[Me];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ye(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(N){gt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),gt.copy(N))}function Ze(N){De.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),De.copy(N))}function $e(N,ge){let xe=l.get(ge);xe===void 0&&(xe=new WeakMap,l.set(ge,xe));let He=xe.get(N);He===void 0&&(He=i.getUniformBlockIndex(ge,N.name),xe.set(N,He))}function Oe(N,ge){let He=l.get(ge).get(N);c.get(ge)!==He&&(i.uniformBlockBinding(ge,He,N.__bindingPointIndex),c.set(ge,He))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Me=null,Ue={},h={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,C=null,M=null,b=null,D=null,P=null,U=new Tt(0,0,0),F=0,E=!1,w=null,I=null,G=null,q=null,Q=null,gt.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:ye,bindFramebuffer:Ie,drawBuffers:Ne,useProgram:nt,setBlending:J,setMaterial:ae,setFlipSided:oe,setCullFace:se,setLineWidth:_e,setPolygonOffset:fe,setScissorTest:Te,activeTexture:ft,bindTexture:tt,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:V,texImage2D:Ye,texImage3D:de,updateUBOMapping:$e,uniformBlockBinding:Oe,texStorage2D:Se,texStorage3D:ke,texSubImage2D:z,texSubImage3D:ce,compressedTexSubImage2D:ne,compressedTexSubImage3D:qe,scissor:Le,viewport:Ze,reset:pt}}function XE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return d?new OffscreenCanvas(T,x):qo("canvas")}function y(T,x,V){let z=1,ce=tt(T);if((ce.width>V||ce.height>V)&&(z=V/Math.max(ce.width,ce.height)),z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ne=Math.floor(z*ce.width),qe=Math.floor(z*ce.height);h===void 0&&(h=g(ne,qe));let Se=x?g(ne,qe):h;return Se.width=ne,Se.height=qe,Se.getContext("2d").drawImage(T,0,0,ne,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ne+"x"+qe+")."),Se}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,x,V,z,ce=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ne=x;if(x===i.RED&&(V===i.FLOAT&&(ne=i.R32F),V===i.HALF_FLOAT&&(ne=i.R16F),V===i.UNSIGNED_BYTE&&(ne=i.R8)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.R8UI),V===i.UNSIGNED_SHORT&&(ne=i.R16UI),V===i.UNSIGNED_INT&&(ne=i.R32UI),V===i.BYTE&&(ne=i.R8I),V===i.SHORT&&(ne=i.R16I),V===i.INT&&(ne=i.R32I)),x===i.RG&&(V===i.FLOAT&&(ne=i.RG32F),V===i.HALF_FLOAT&&(ne=i.RG16F),V===i.UNSIGNED_BYTE&&(ne=i.RG8)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RG8UI),V===i.UNSIGNED_SHORT&&(ne=i.RG16UI),V===i.UNSIGNED_INT&&(ne=i.RG32UI),V===i.BYTE&&(ne=i.RG8I),V===i.SHORT&&(ne=i.RG16I),V===i.INT&&(ne=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),V===i.UNSIGNED_INT&&(ne=i.RGB32UI),V===i.BYTE&&(ne=i.RGB8I),V===i.SHORT&&(ne=i.RGB16I),V===i.INT&&(ne=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),V===i.UNSIGNED_INT&&(ne=i.RGBA32UI),V===i.BYTE&&(ne=i.RGBA8I),V===i.SHORT&&(ne=i.RGBA16I),V===i.INT&&(ne=i.RGBA32I)),x===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),x===i.RGBA){let qe=ce?Vo:Lt.getTransfer(z);V===i.FLOAT&&(ne=i.RGBA32F),V===i.HALF_FLOAT&&(ne=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ne=qe===kt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function b(T,x){let V;return T?x===null||x===fr||x===$a?V=i.DEPTH24_STENCIL8:x===cs?V=i.DEPTH32F_STENCIL8:x===Ya&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fr||x===$a?V=i.DEPTH_COMPONENT24:x===cs?V=i.DEPTH_COMPONENT32F:x===Ya&&(V=i.DEPTH_COMPONENT16),V}function D(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Mn&&T.minFilter!==nn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function P(T){let x=T.target;x.removeEventListener("dispose",P),F(x),x.isVideoTexture&&u.delete(x)}function U(T){let x=T.target;x.removeEventListener("dispose",U),w(x)}function F(T){let x=n.get(T);if(x.__webglInit===void 0)return;let V=T.source,z=f.get(V);if(z){let ce=z[x.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&E(T),Object.keys(z).length===0&&f.delete(V)}n.remove(T)}function E(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let V=T.source,z=f.get(V);delete z[x.__cacheKey],a.memory.textures--}function w(T){let x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(x.__webglFramebuffer[z]))for(let ce=0;ce<x.__webglFramebuffer[z].length;ce++)i.deleteFramebuffer(x.__webglFramebuffer[z][ce]);else i.deleteFramebuffer(x.__webglFramebuffer[z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[z])}else{if(Array.isArray(x.__webglFramebuffer))for(let z=0;z<x.__webglFramebuffer.length;z++)i.deleteFramebuffer(x.__webglFramebuffer[z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let z=0;z<x.__webglColorRenderbuffer.length;z++)x.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let V=T.textures;for(let z=0,ce=V.length;z<ce;z++){let ne=n.get(V[z]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(V[z])}n.remove(T)}let I=0;function G(){I=0}function q(){let T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function Q(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function j(T,x){let V=n.get(T);if(T.isVideoTexture&&Te(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let z=T.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,T,x);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function Z(T,x){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){X(V,T,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function ue(T,x){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){X(V,T,x);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function ee(T,x){let V=n.get(T);if(T.version>0&&V.__version!==T.version){te(V,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}let Me={[Ra]:i.REPEAT,[sr]:i.CLAMP_TO_EDGE,[Mc]:i.MIRRORED_REPEAT},Ue={[Mn]:i.NEAREST,[u0]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[dr]:i.LINEAR_MIPMAP_LINEAR},Pe={[m0]:i.NEVER,[b0]:i.ALWAYS,[_0]:i.LESS,[Sf]:i.LEQUAL,[g0]:i.EQUAL,[v0]:i.GEQUAL,[x0]:i.GREATER,[y0]:i.NOTEQUAL};function st(T,x){if(x.type===cs&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===nn||x.magFilter===lh||x.magFilter===gl||x.magFilter===dr||x.minFilter===nn||x.minFilter===lh||x.minFilter===gl||x.minFilter===dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Me[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Me[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Me[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ue[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ue[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Mn||x.minFilter!==gl&&x.minFilter!==dr||x.type===cs&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function gt(T,x){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",P));let z=x.source,ce=f.get(z);ce===void 0&&(ce={},f.set(z,ce));let ne=Q(x);if(ne!==T.__cacheKey){ce[ne]===void 0&&(ce[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ce[ne].usedTimes++;let qe=ce[T.__cacheKey];qe!==void 0&&(ce[T.__cacheKey].usedTimes--,qe.usedTimes===0&&E(x)),T.__cacheKey=ne,T.__webglTexture=ce[ne].texture}return V}function De(T,x,V){return Math.floor(Math.floor(T/V)/x)}function We(T,x,V,z){let ne=T.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,V,z,x.data);else{ne.sort((de,Le)=>de.start-Le.start);let qe=0;for(let de=1;de<ne.length;de++){let Le=ne[qe],Ze=ne[de],$e=Le.start+Le.count,Oe=De(Ze.start,x.width,4),pt=De(Le.start,x.width,4);Ze.start<=$e+1&&Oe===pt&&De(Ze.start+Ze.count-1,x.width,4)===Oe?Le.count=Math.max(Le.count,Ze.start+Ze.count-Le.start):(++qe,ne[qe]=Ze)}ne.length=qe+1;let Se=i.getParameter(i.UNPACK_ROW_LENGTH),ke=i.getParameter(i.UNPACK_SKIP_PIXELS),Ye=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let de=0,Le=ne.length;de<Le;de++){let Ze=ne[de],$e=Math.floor(Ze.start/4),Oe=Math.ceil(Ze.count/4),pt=$e%x.width,N=Math.floor($e/x.width),ge=Oe,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,pt,N,ge,xe,V,z,x.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ye)}}function X(T,x,V){let z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(z=i.TEXTURE_3D);let ce=gt(T,x),ne=x.source;t.bindTexture(z,T.__webglTexture,i.TEXTURE0+V);let qe=n.get(ne);if(ne.version!==qe.__version||ce===!0){t.activeTexture(i.TEXTURE0+V);let Se=Lt.getPrimaries(Lt.workingColorSpace),ke=x.colorSpace===Ns?null:Lt.getPrimaries(x.colorSpace),Ye=x.colorSpace===Ns||Se===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let de=y(x.image,!1,s.maxTextureSize);de=ft(x,de);let Le=r.convert(x.format,x.colorSpace),Ze=r.convert(x.type),$e=M(x.internalFormat,Le,Ze,x.colorSpace,x.isVideoTexture);st(z,x);let Oe,pt=x.mipmaps,N=x.isVideoTexture!==!0,ge=qe.__version===void 0||ce===!0,xe=ne.dataReady,He=D(x,de);if(x.isDepthTexture)$e=b(x.format===Ja,x.type),ge&&(N?t.texStorage2D(i.TEXTURE_2D,1,$e,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,$e,de.width,de.height,0,Le,Ze,null));else if(x.isDataTexture)if(pt.length>0){N&&ge&&t.texStorage2D(i.TEXTURE_2D,He,$e,pt[0].width,pt[0].height);for(let me=0,he=pt.length;me<he;me++)Oe=pt[me],N?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Oe.width,Oe.height,Le,Ze,Oe.data):t.texImage2D(i.TEXTURE_2D,me,$e,Oe.width,Oe.height,0,Le,Ze,Oe.data);x.generateMipmaps=!1}else N?(ge&&t.texStorage2D(i.TEXTURE_2D,He,$e,de.width,de.height),xe&&We(x,de,Le,Ze)):t.texImage2D(i.TEXTURE_2D,0,$e,de.width,de.height,0,Le,Ze,de.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){N&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,$e,pt[0].width,pt[0].height,de.depth);for(let me=0,he=pt.length;me<he;me++)if(Oe=pt[me],x.format!==An)if(Le!==null)if(N){if(xe)if(x.layerUpdates.size>0){let Je=Rf(Oe.width,Oe.height,x.format,x.type);for(let Ke of x.layerUpdates){let mt=Oe.data.subarray(Ke*Je/Oe.data.BYTES_PER_ELEMENT,(Ke+1)*Je/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ke,Oe.width,Oe.height,1,Le,mt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Oe.width,Oe.height,de.depth,Le,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,$e,Oe.width,Oe.height,de.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Oe.width,Oe.height,de.depth,Le,Ze,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,$e,Oe.width,Oe.height,de.depth,0,Le,Ze,Oe.data)}else{N&&ge&&t.texStorage2D(i.TEXTURE_2D,He,$e,pt[0].width,pt[0].height);for(let me=0,he=pt.length;me<he;me++)Oe=pt[me],x.format!==An?Le!==null?N?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,Oe.width,Oe.height,Le,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,me,$e,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Oe.width,Oe.height,Le,Ze,Oe.data):t.texImage2D(i.TEXTURE_2D,me,$e,Oe.width,Oe.height,0,Le,Ze,Oe.data)}else if(x.isDataArrayTexture)if(N){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,$e,de.width,de.height,de.depth),xe)if(x.layerUpdates.size>0){let me=Rf(de.width,de.height,x.format,x.type);for(let he of x.layerUpdates){let Je=de.data.subarray(he*me/de.data.BYTES_PER_ELEMENT,(he+1)*me/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,de.width,de.height,1,Le,Ze,Je)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Le,Ze,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,de.width,de.height,de.depth,0,Le,Ze,de.data);else if(x.isData3DTexture)N?(ge&&t.texStorage3D(i.TEXTURE_3D,He,$e,de.width,de.height,de.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Le,Ze,de.data)):t.texImage3D(i.TEXTURE_3D,0,$e,de.width,de.height,de.depth,0,Le,Ze,de.data);else if(x.isFramebufferTexture){if(ge)if(N)t.texStorage2D(i.TEXTURE_2D,He,$e,de.width,de.height);else{let me=de.width,he=de.height;for(let Je=0;Je<He;Je++)t.texImage2D(i.TEXTURE_2D,Je,$e,me,he,0,Le,Ze,null),me>>=1,he>>=1}}else if(pt.length>0){if(N&&ge){let me=tt(pt[0]);t.texStorage2D(i.TEXTURE_2D,He,$e,me.width,me.height)}for(let me=0,he=pt.length;me<he;me++)Oe=pt[me],N?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Le,Ze,Oe):t.texImage2D(i.TEXTURE_2D,me,$e,Le,Ze,Oe);x.generateMipmaps=!1}else if(N){if(ge){let me=tt(de);t.texStorage2D(i.TEXTURE_2D,He,$e,me.width,me.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,Ze,de)}else t.texImage2D(i.TEXTURE_2D,0,$e,Le,Ze,de);m(x)&&p(z),qe.__version=ne.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function te(T,x,V){if(x.image.length!==6)return;let z=gt(T,x),ce=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+V);let ne=n.get(ce);if(ce.version!==ne.__version||z===!0){t.activeTexture(i.TEXTURE0+V);let qe=Lt.getPrimaries(Lt.workingColorSpace),Se=x.colorSpace===Ns?null:Lt.getPrimaries(x.colorSpace),ke=x.colorSpace===Ns||qe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Ye=x.isCompressedTexture||x.image[0].isCompressedTexture,de=x.image[0]&&x.image[0].isDataTexture,Le=[];for(let he=0;he<6;he++)!Ye&&!de?Le[he]=y(x.image[he],!0,s.maxCubemapSize):Le[he]=de?x.image[he].image:x.image[he],Le[he]=ft(x,Le[he]);let Ze=Le[0],$e=r.convert(x.format,x.colorSpace),Oe=r.convert(x.type),pt=M(x.internalFormat,$e,Oe,x.colorSpace),N=x.isVideoTexture!==!0,ge=ne.__version===void 0||z===!0,xe=ce.dataReady,He=D(x,Ze);st(i.TEXTURE_CUBE_MAP,x);let me;if(Ye){N&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,pt,Ze.width,Ze.height);for(let he=0;he<6;he++){me=Le[he].mipmaps;for(let Je=0;Je<me.length;Je++){let Ke=me[Je];x.format!==An?$e!==null?N?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je,0,0,Ke.width,Ke.height,$e,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je,pt,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je,0,0,Ke.width,Ke.height,$e,Oe,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je,pt,Ke.width,Ke.height,0,$e,Oe,Ke.data)}}}else{if(me=x.mipmaps,N&&ge){me.length>0&&He++;let he=tt(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,pt,he.width,he.height)}for(let he=0;he<6;he++)if(de){N?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Le[he].width,Le[he].height,$e,Oe,Le[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,pt,Le[he].width,Le[he].height,0,$e,Oe,Le[he].data);for(let Je=0;Je<me.length;Je++){let mt=me[Je].image[he].image;N?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je+1,0,0,mt.width,mt.height,$e,Oe,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je+1,pt,mt.width,mt.height,0,$e,Oe,mt.data)}}else{N?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,$e,Oe,Le[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,pt,$e,Oe,Le[he]);for(let Je=0;Je<me.length;Je++){let Ke=me[Je];N?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je+1,0,0,$e,Oe,Ke.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je+1,pt,$e,Oe,Ke.image[he])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),ne.__version=ce.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ye(T,x,V,z,ce,ne){let qe=r.convert(V.format,V.colorSpace),Se=r.convert(V.type),ke=M(V.internalFormat,qe,Se,V.colorSpace),Ye=n.get(x),de=n.get(V);if(de.__renderTarget=x,!Ye.__hasExternalTextures){let Le=Math.max(1,x.width>>ne),Ze=Math.max(1,x.height>>ne);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ne,ke,Le,Ze,x.depth,0,qe,Se,null):t.texImage2D(ce,ne,ke,Le,Ze,0,qe,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),fe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,ce,de.__webglTexture,0,_e(x)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,ce,de.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(T,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let z=x.depthTexture,ce=z&&z.isDepthTexture?z.type:null,ne=b(x.stencilBuffer,ce),qe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=_e(x);fe(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ne,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ne,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ne,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qe,i.RENDERBUFFER,T)}else{let z=x.textures;for(let ce=0;ce<z.length;ce++){let ne=z[ce],qe=r.convert(ne.format,ne.colorSpace),Se=r.convert(ne.type),ke=M(ne.internalFormat,qe,Se,ne.colorSpace),Ye=_e(x);V&&fe(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,ke,x.width,x.height):fe(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye,ke,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ke,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(x.depthTexture);z.__renderTarget=x,(!z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j(x.depthTexture,0);let ce=z.__webglTexture,ne=_e(x);if(x.depthTexture.format===Pa)fe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(x.depthTexture.format===Ja)fe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function nt(T){let x=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let z=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),z){let ce=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,z.removeEventListener("dispose",ce)};z.addEventListener("dispose",ce),x.__depthDisposeCallback=ce}x.__boundDepthTexture=z}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let z=T.texture.mipmaps;z&&z.length>0?Ne(x.__webglFramebuffer[0],T):Ne(x.__webglFramebuffer,T)}else if(V){x.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[z]),x.__webglDepthbuffer[z]===void 0)x.__webglDepthbuffer[z]=i.createRenderbuffer(),Ie(x.__webglDepthbuffer[z],T,!1);else{let ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=x.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ne)}}else{let z=T.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ie(x.__webglDepthbuffer,T,!1);else{let ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(T,x,V){let z=n.get(T);x!==void 0&&ye(z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&nt(T)}function R(T){let x=T.texture,V=n.get(T),z=n.get(x);T.addEventListener("dispose",U);let ce=T.textures,ne=T.isWebGLCubeRenderTarget===!0,qe=ce.length>1;if(qe||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=x.version,a.memory.textures++),ne){V.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[Se]=[];for(let ke=0;ke<x.mipmaps.length;ke++)V.__webglFramebuffer[Se][ke]=i.createFramebuffer()}else V.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let Se=0;Se<x.mipmaps.length;Se++)V.__webglFramebuffer[Se]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(qe)for(let Se=0,ke=ce.length;Se<ke;Se++){let Ye=n.get(ce[Se]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&fe(T)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Se=0;Se<ce.length;Se++){let ke=ce[Se];V.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Se]);let Ye=r.convert(ke.format,ke.colorSpace),de=r.convert(ke.type),Le=M(ke.internalFormat,Ye,de,ke.colorSpace,T.isXRRenderTarget===!0),Ze=_e(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Le,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,V.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),st(i.TEXTURE_CUBE_MAP,x);for(let Se=0;Se<6;Se++)if(x.mipmaps&&x.mipmaps.length>0)for(let ke=0;ke<x.mipmaps.length;ke++)ye(V.__webglFramebuffer[Se][ke],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke);else ye(V.__webglFramebuffer[Se],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(x)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Se=0,ke=ce.length;Se<ke;Se++){let Ye=ce[Se],de=n.get(Ye),Le=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Le=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,de.__webglTexture),st(Le,Ye),ye(V.__webglFramebuffer,T,Ye,i.COLOR_ATTACHMENT0+Se,Le,0),m(Ye)&&p(Le)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Se=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,z.__webglTexture),st(Se,x),x.mipmaps&&x.mipmaps.length>0)for(let ke=0;ke<x.mipmaps.length;ke++)ye(V.__webglFramebuffer[ke],T,x,i.COLOR_ATTACHMENT0,Se,ke);else ye(V.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Se,0);m(x)&&p(Se),t.unbindTexture()}T.depthBuffer&&nt(T)}function J(T){let x=T.textures;for(let V=0,z=x.length;V<z;V++){let ce=x[V];if(m(ce)){let ne=C(T),qe=n.get(ce).__webglTexture;t.bindTexture(ne,qe),p(ne),t.unbindTexture()}}}let ae=[],oe=[];function se(T){if(T.samples>0){if(fe(T)===!1){let x=T.textures,V=T.width,z=T.height,ce=i.COLOR_BUFFER_BIT,ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qe=n.get(T),Se=x.length>1;if(Se)for(let Ye=0;Ye<x.length;Ye++)t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer);let ke=T.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Ye=0;Ye<x.length;Ye++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qe.__webglColorRenderbuffer[Ye]);let de=n.get(x[Ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,V,z,0,0,V,z,ce,i.NEAREST),c===!0&&(ae.length=0,oe.length=0,ae.push(i.COLOR_ATTACHMENT0+Ye),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ae.push(ne),oe.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Ye=0;Ye<x.length;Ye++){t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.RENDERBUFFER,qe.__webglColorRenderbuffer[Ye]);let de=n.get(x[Ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function _e(T){return Math.min(s.maxSamples,T.samples)}function fe(T){let x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Te(T){let x=a.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function ft(T,x){let V=T.colorSpace,z=T.format,ce=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==Gr&&V!==Ns&&(Lt.getTransfer(V)===kt?(z!==An||ce!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),x}function tt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=ue,this.setTextureCube=ee,this.rebindTextures=At,this.setupRenderTarget=R,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=fe}function YE(i,e){function t(n,s=Ns){let r,a=Lt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ff)return i.BYTE;if(n===pf)return i.SHORT;if(n===Ya)return i.UNSIGNED_SHORT;if(n===ch)return i.INT;if(n===fr)return i.UNSIGNED_INT;if(n===cs)return i.FLOAT;if(n===ja)return i.HALF_FLOAT;if(n===gf)return i.ALPHA;if(n===xf)return i.RGB;if(n===An)return i.RGBA;if(n===Pa)return i.DEPTH_COMPONENT;if(n===Ja)return i.DEPTH_STENCIL;if(n===yf)return i.RED;if(n===dh)return i.RED_INTEGER;if(n===vf)return i.RG;if(n===fh)return i.RG_INTEGER;if(n===ph)return i.RGBA_INTEGER;if(n===xl||n===yl||n===vl||n===bl)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mh||n===_h||n===gh||n===xh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yh||n===vh||n===bh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yh||n===vh)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sh||n===wh||n===Mh||n===Eh||n===Th||n===Ah||n===Ch||n===Rh||n===Ph||n===Ih||n===Dh||n===Lh||n===Fh||n===Uh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Th)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ah)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ch)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ph)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ih)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nh||n===Oh||n===Bh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nh)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kh||n===zh||n===Hh||n===Vh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===kh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$a?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$E=`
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

}`,Vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:jE,fragmentShader:$E,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Li(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gf=class extends Ds{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new Vf,p={},C=t.getContextAttributes(),M=null,b=null,D=[],P=[],U=new Ce,F=null,E=new vi;E.viewport=new Bt;let w=new vi;w.viewport=new Bt;let I=[E,w],G=new $c,q=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=D[X];return te===void 0&&(te=new Ua,D[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=D[X];return te===void 0&&(te=new Ua,D[X]=te),te.getGripSpace()},this.getHand=function(X){let te=D[X];return te===void 0&&(te=new Ua,D[X]=te),te.getHandSpace()};function j(X){let te=P.indexOf(X.inputSource);if(te===-1)return;let ye=D[te];ye!==void 0&&(ye.update(X.inputSource,X.frame,l||a),ye.dispatchEvent({type:X.type,data:X.inputSource}))}function Z(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ue);for(let X=0;X<D.length;X++){let te=P[X];te!==null&&(P[X]=null,D[X].disconnect(te))}q=null,Q=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(M),d=null,f=null,h=null,s=null,b=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ue),C.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(U),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ie=null,Ne=null;C.depth&&(Ne=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=C.stencil?Ja:Pa,Ie=C.stencil?$a:fr);let nt={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new os(f.textureWidth,f.textureHeight,{format:An,type:Xn,depthTexture:new el(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new os(d.framebufferWidth,d.framebufferHeight,{format:An,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(X){for(let te=0;te<X.removed.length;te++){let ye=X.removed[te],Ie=P.indexOf(ye);Ie>=0&&(P[Ie]=null,D[Ie].disconnect(ye))}for(let te=0;te<X.added.length;te++){let ye=X.added[te],Ie=P.indexOf(ye);if(Ie===-1){for(let nt=0;nt<D.length;nt++)if(nt>=P.length){P.push(ye),Ie=nt;break}else if(P[nt]===null){P[nt]=ye,Ie=nt;break}if(Ie===-1)break}let Ne=D[Ie];Ne&&Ne.connect(ye)}}let ee=new B,Me=new B;function Ue(X,te,ye){ee.setFromMatrixPosition(te.matrixWorld),Me.setFromMatrixPosition(ye.matrixWorld);let Ie=ee.distanceTo(Me),Ne=te.projectionMatrix.elements,nt=ye.projectionMatrix.elements,At=Ne[14]/(Ne[10]-1),R=Ne[14]/(Ne[10]+1),J=(Ne[9]+1)/Ne[5],ae=(Ne[9]-1)/Ne[5],oe=(Ne[8]-1)/Ne[0],se=(nt[8]+1)/nt[0],_e=At*oe,fe=At*se,Te=Ie/(-oe+se),ft=Te*-oe;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ft),X.translateZ(Te),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ne[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let tt=At+Te,T=R+Te,x=_e-ft,V=fe+(Ie-ft),z=J*R/T*tt,ce=ae*R/T*tt;X.projectionMatrix.makePerspective(x,V,z,ce,tt,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Pe(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let te=X.near,ye=X.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),G.near=w.near=E.near=te,G.far=w.far=E.far=ye,(q!==G.near||Q!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),q=G.near,Q=G.far),G.layers.mask=X.layers.mask|6,E.layers.mask=G.layers.mask&3,w.layers.mask=G.layers.mask&5;let Ie=X.parent,Ne=G.cameras;Pe(G,Ie);for(let nt=0;nt<Ne.length;nt++)Pe(Ne[nt],Ie);Ne.length===2?Ue(G,E,w):G.projectionMatrix.copy(E.projectionMatrix),st(X,G,Ie)};function st(X,te,ye){ye===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(ye.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Wo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(X){return p[X]};let gt=null;function De(X,te){if(u=te.getViewerPose(l||a),g=te,u!==null){let ye=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ie=!1;ye.length!==G.cameras.length&&(G.cameras.length=0,Ie=!0);for(let R=0;R<ye.length;R++){let J=ye[R],ae=null;if(d!==null)ae=d.getViewport(J);else{let se=h.getViewSubImage(f,J);ae=se.viewport,R===0&&(e.setRenderTargetTextures(b,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(b))}let oe=I[R];oe===void 0&&(oe=new vi,oe.layers.enable(R),oe.viewport=new Bt,I[R]=oe),oe.matrix.fromArray(J.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(J.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ae.x,ae.y,ae.width,ae.height),R===0&&(G.matrix.copy(oe.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ie===!0&&G.cameras.push(oe)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let R=h.getDepthInformation(ye[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Ne&&Ne.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let R=0;R<ye.length;R++){let J=ye[R].camera;if(J){let ae=p[J];ae||(ae=new tl,p[J]=ae);let oe=h.getCameraImage(J);ae.sourceTexture=oe}}}}for(let ye=0;ye<D.length;ye++){let Ie=P[ye],Ne=D[ye];Ie!==null&&Ne!==void 0&&Ne.update(Ie,te,l||a)}gt&&gt(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let We=new eg;We.setAnimationLoop(De),this.setAnimationLoop=function(X){gt=X},this.dispose=function(){}}},Jr=new pn,JE=new jt;function ZE(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ef(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,C,M,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,C,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let C=e.get(p),M=C.envMap,b=C.envMapRotation;M&&(m.envMap.value=M,Jr.copy(b),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),m.envMapRotation.value.setFromMatrix4(JE.makeRotationFromEuler(Jr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,C,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*C,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,C){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let C=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function KE(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,M){let b=M.program;n.uniformBlockBinding(C,b)}function l(C,M){let b=s[C.id];b===void 0&&(g(C),b=u(C),s[C.id]=b,C.addEventListener("dispose",m));let D=M.program;n.updateUBOMapping(C,D);let P=e.render.frame;r[C.id]!==P&&(f(C),r[C.id]=P)}function u(C){let M=h();C.__bindingPointIndex=M;let b=i.createBuffer(),D=C.__size,P=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,D,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function h(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){let M=s[C.id],b=C.uniforms,D=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,U=b.length;P<U;P++){let F=Array.isArray(b[P])?b[P]:[b[P]];for(let E=0,w=F.length;E<w;E++){let I=F[E];if(d(I,P,E,D)===!0){let G=I.__offset,q=Array.isArray(I.value)?I.value:[I.value],Q=0;for(let j=0;j<q.length;j++){let Z=q[j],ue=y(Z);typeof Z=="number"||typeof Z=="boolean"?(I.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,G+Q,I.__data)):Z.isMatrix3?(I.__data[0]=Z.elements[0],I.__data[1]=Z.elements[1],I.__data[2]=Z.elements[2],I.__data[3]=0,I.__data[4]=Z.elements[3],I.__data[5]=Z.elements[4],I.__data[6]=Z.elements[5],I.__data[7]=0,I.__data[8]=Z.elements[6],I.__data[9]=Z.elements[7],I.__data[10]=Z.elements[8],I.__data[11]=0):(Z.toArray(I.__data,Q),Q+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(C,M,b,D){let P=C.value,U=M+"_"+b;if(D[U]===void 0)return typeof P=="number"||typeof P=="boolean"?D[U]=P:D[U]=P.clone(),!0;{let F=D[U];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return D[U]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function g(C){let M=C.uniforms,b=0,D=16;for(let U=0,F=M.length;U<F;U++){let E=Array.isArray(M[U])?M[U]:[M[U]];for(let w=0,I=E.length;w<I;w++){let G=E[w],q=Array.isArray(G.value)?G.value:[G.value];for(let Q=0,j=q.length;Q<j;Q++){let Z=q[Q],ue=y(Z),ee=b%D,Me=ee%ue.boundary,Ue=ee+Me;b+=Me,Ue!==0&&D-Ue<ue.storage&&(b+=D-Ue),G.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=b,b+=ue.storage}}}let P=b%D;return P>0&&(b+=D-P),C.__size=b,C.__cache={},this}function y(C){let M={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(M.boundary=4,M.storage=4):C.isVector2?(M.boundary=8,M.storage=8):C.isVector3||C.isColor?(M.boundary=16,M.storage=12):C.isVector4?(M.boundary=16,M.storage=16):C.isMatrix3?(M.boundary=48,M.storage=48):C.isMatrix4?(M.boundary=64,M.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),M}function m(C){let M=C.target;M.removeEventListener("dispose",m);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let C in s)i.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Yh=class{constructor(e={}){let{canvas:t=S0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,C=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,D=!1;this._outputColorSpace=Di;let P=0,U=0,F=null,E=-1,w=null,I=new Bt,G=new Bt,q=null,Q=new Tt(0),j=0,Z=t.width,ue=t.height,ee=1,Me=null,Ue=null,Pe=new Bt(0,0,Z,ue),st=new Bt(0,0,Z,ue),gt=!1,De=new Na,We=!1,X=!1,te=new jt,ye=new B,Ie=new Bt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function At(){return F===null?ee:1}let R=n;function J(S,k){return t.getContext(S,k)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jc}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",me,!1),R===null){let k="webgl2";if(R=J(k,S),R===null)throw J(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ae,oe,se,_e,fe,Te,ft,tt,T,x,V,z,ce,ne,qe,Se,ke,Ye,de,Le,Ze,$e,Oe,pt;function N(){ae=new _M(R),ae.init(),$e=new YE(R,ae),oe=new cM(R,ae,e,$e),se=new qE(R,ae),oe.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),_e=new yM(R),fe=new DE,Te=new XE(R,ae,se,fe,oe,$e,_e),ft=new uM(b),tt=new mM(b),T=new E1(R),Oe=new oM(R,T),x=new gM(R,T,_e,Oe),V=new bM(R,x,T,_e),de=new vM(R,oe,Te),Se=new hM(fe),z=new IE(b,ft,tt,ae,oe,Oe,Se),ce=new ZE(b,fe),ne=new FE,qe=new zE(ae),Ye=new aM(b,ft,tt,se,V,d,c),ke=new GE(b,V,oe),pt=new KE(R,_e,oe,se),Le=new lM(R,ae,_e),Ze=new xM(R,ae,_e),_e.programs=z.programs,b.capabilities=oe,b.extensions=ae,b.properties=fe,b.renderLists=ne,b.shadowMap=ke,b.state=se,b.info=_e}N();let ge=new Gf(b,R);this.xr=ge,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=ae.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ae.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(S){S!==void 0&&(ee=S,this.setSize(Z,ue,!1))},this.getSize=function(S){return S.set(Z,ue)},this.setSize=function(S,k,Y=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=S,ue=k,t.width=Math.floor(S*ee),t.height=Math.floor(k*ee),Y===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(Z*ee,ue*ee).floor()},this.setDrawingBufferSize=function(S,k,Y){Z=S,ue=k,ee=Y,t.width=Math.floor(S*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Pe)},this.setViewport=function(S,k,Y,$){S.isVector4?Pe.set(S.x,S.y,S.z,S.w):Pe.set(S,k,Y,$),se.viewport(I.copy(Pe).multiplyScalar(ee).round())},this.getScissor=function(S){return S.copy(st)},this.setScissor=function(S,k,Y,$){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,k,Y,$),se.scissor(G.copy(st).multiplyScalar(ee).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(S){se.setScissorTest(gt=S)},this.setOpaqueSort=function(S){Me=S},this.setTransparentSort=function(S){Ue=S},this.getClearColor=function(S){return S.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,Y=!0){let $=0;if(S){let W=!1;if(F!==null){let pe=F.texture.format;W=pe===ph||pe===fh||pe===dh}if(W){let pe=F.texture.type,Fe=pe===Xn||pe===fr||pe===Ya||pe===$a||pe===hh||pe===uh,Ve=Ye.getClearColor(),Xe=Ye.getClearAlpha(),it=Ve.r,ut=Ve.g,Qe=Ve.b;Fe?(g[0]=it,g[1]=ut,g[2]=Qe,g[3]=Xe,R.clearBufferuiv(R.COLOR,0,g)):(y[0]=it,y[1]=ut,y[2]=Qe,y[3]=Xe,R.clearBufferiv(R.COLOR,0,y))}else $|=R.COLOR_BUFFER_BIT}k&&($|=R.DEPTH_BUFFER_BIT),Y&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ye.dispose(),ne.dispose(),qe.dispose(),fe.dispose(),ft.dispose(),tt.dispose(),V.dispose(),Oe.dispose(),pt.dispose(),z.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",$i),ge.removeEventListener("sessionend",Ri),di.stop()};function xe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let S=_e.autoReset,k=ke.enabled,Y=ke.autoUpdate,$=ke.needsUpdate,W=ke.type;N(),_e.autoReset=S,ke.enabled=k,ke.autoUpdate=Y,ke.needsUpdate=$,ke.type=W}function me(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function he(S){let k=S.target;k.removeEventListener("dispose",he),Je(k)}function Je(S){Ke(S),fe.remove(S)}function Ke(S){let k=fe.get(S).programs;k!==void 0&&(k.forEach(function(Y){z.releaseProgram(Y)}),S.isShaderMaterial&&z.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,Y,$,W,pe){k===null&&(k=Ne);let Fe=W.isMesh&&W.matrixWorld.determinant()<0,Ve=Ms(S,k,Y,$,W);se.setMaterial($,Fe);let Xe=Y.index,it=1;if($.wireframe===!0){if(Xe=x.getWireframeAttribute(Y),Xe===void 0)return;it=2}let ut=Y.drawRange,Qe=Y.attributes.position,xt=ut.start*it,Dt=(ut.start+ut.count)*it;pe!==null&&(xt=Math.max(xt,pe.start*it),Dt=Math.min(Dt,(pe.start+pe.count)*it)),Xe!==null?(xt=Math.max(xt,0),Dt=Math.min(Dt,Xe.count)):Qe!=null&&(xt=Math.max(xt,0),Dt=Math.min(Dt,Qe.count));let Ut=Dt-xt;if(Ut<0||Ut===1/0)return;Oe.setup(W,$,Ve,Y,Xe);let _t,Et=Le;if(Xe!==null&&(_t=T.get(Xe),Et=Ze,Et.setIndex(_t)),W.isMesh)$.wireframe===!0?(se.setLineWidth($.wireframeLinewidth*At()),Et.setMode(R.LINES)):Et.setMode(R.TRIANGLES);else if(W.isLine){let et=$.linewidth;et===void 0&&(et=1),se.setLineWidth(et*At()),W.isLineSegments?Et.setMode(R.LINES):W.isLineLoop?Et.setMode(R.LINE_LOOP):Et.setMode(R.LINE_STRIP)}else W.isPoints?Et.setMode(R.POINTS):W.isSprite&&Et.setMode(R.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ia("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Et.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let et=W._multiDrawStarts,zt=W._multiDrawCounts,yt=W._multiDrawCount,pi=Xe?T.get(Xe).bytesPerElement:1,hn=fe.get($).currentProgram.getUniforms();for(let qt=0;qt<yt;qt++)hn.setValue(R,"_gl_DrawID",qt),Et.render(et[qt]/pi,zt[qt])}else if(W.isInstancedMesh)Et.renderInstances(xt,Ut,W.count);else if(Y.isInstancedBufferGeometry){let et=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,zt=Math.min(Y.instanceCount,et);Et.renderInstances(xt,Ut,zt)}else Et.render(xt,Ut)};function mt(S,k,Y){S.transparent===!0&&S.side===rn&&S.forceSinglePass===!1?(S.side=en,S.needsUpdate=!0,Ui(S,k,Y),S.side=Is,S.needsUpdate=!0,Ui(S,k,Y),S.side=rn):Ui(S,k,Y)}this.compile=function(S,k,Y=null){Y===null&&(Y=S),p=qe.get(Y),p.init(k),M.push(p),Y.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),S!==Y&&S.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let $=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let Fe=0;Fe<pe.length;Fe++){let Ve=pe[Fe];mt(Ve,Y,W),$.add(Ve)}else mt(pe,Y,W),$.add(pe)}),p=M.pop(),$},this.compileAsync=function(S,k,Y=null){let $=this.compile(S,k,Y);return new Promise(W=>{function pe(){if($.forEach(function(Fe){fe.get(Fe).currentProgram.isReady()&&$.delete(Fe)}),$.size===0){W(S);return}setTimeout(pe,10)}ae.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let lt=null;function Ci(S){lt&&lt(S)}function $i(){di.stop()}function Ri(){di.start()}let di=new eg;di.setAnimationLoop(Ci),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(S){lt=S,ge.setAnimationLoop(S),S===null?di.stop():di.start()},ge.addEventListener("sessionstart",$i),ge.addEventListener("sessionend",Ri),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(k),k=ge.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,k,F),p=qe.get(S,M.length),p.init(k),M.push(p),te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),De.setFromProjectionMatrix(te,qn,k.reversedDepth),X=this.localClippingEnabled,We=Se.init(this.clippingPlanes,X),m=ne.get(S,C.length),m.init(),C.push(m),ge.enabled===!0&&ge.isPresenting===!0){let pe=b.xr.getDepthSensingMesh();pe!==null&&fi(pe,k,-1/0,b.sortObjects)}fi(S,k,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(Me,Ue),nt=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,nt&&Ye.addToRenderList(m,S),this.info.render.frame++,We===!0&&Se.beginShadows();let Y=p.state.shadowsArray;ke.render(Y,S,k),We===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,W=m.transmissive;if(p.setupLights(),k.isArrayCamera){let pe=k.cameras;if(W.length>0)for(let Fe=0,Ve=pe.length;Fe<Ve;Fe++){let Xe=pe[Fe];ts($,W,S,Xe)}nt&&Ye.render(S);for(let Fe=0,Ve=pe.length;Fe<Ve;Fe++){let Xe=pe[Fe];es(m,S,Xe,Xe.viewport)}}else W.length>0&&ts($,W,S,k),nt&&Ye.render(S),es(m,S,k);F!==null&&U===0&&(Te.updateMultisampleRenderTarget(F),Te.updateRenderTargetMipmap(F)),S.isScene===!0&&S.onAfterRender(b,S,k),Oe.resetDefaultState(),E=-1,w=null,M.pop(),M.length>0?(p=M[M.length-1],We===!0&&Se.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function fi(S,k,Y,$){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||De.intersectsSprite(S)){$&&Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(te);let Fe=V.update(S),Ve=S.material;Ve.visible&&m.push(S,Fe,Ve,Y,Ie.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||De.intersectsObject(S))){let Fe=V.update(S),Ve=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ie.copy(S.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ie.copy(Fe.boundingSphere.center)),Ie.applyMatrix4(S.matrixWorld).applyMatrix4(te)),Array.isArray(Ve)){let Xe=Fe.groups;for(let it=0,ut=Xe.length;it<ut;it++){let Qe=Xe[it],xt=Ve[Qe.materialIndex];xt&&xt.visible&&m.push(S,Fe,xt,Y,Ie.z,Qe)}}else Ve.visible&&m.push(S,Fe,Ve,Y,Ie.z,null)}}let pe=S.children;for(let Fe=0,Ve=pe.length;Fe<Ve;Fe++)fi(pe[Fe],k,Y,$)}function es(S,k,Y,$){let W=S.opaque,pe=S.transmissive,Fe=S.transparent;p.setupLightsView(Y),We===!0&&Se.setGlobalState(b.clippingPlanes,Y),$&&se.viewport(I.copy($)),W.length>0&&zn(W,k,Y),pe.length>0&&zn(pe,k,Y),Fe.length>0&&zn(Fe,k,Y),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function ts(S,k,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new os(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?ja:Xn,minFilter:dr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));let pe=p.state.transmissionRenderTarget[$.id],Fe=$.viewport||I;pe.setSize(Fe.z*b.transmissionResolutionScale,Fe.w*b.transmissionResolutionScale);let Ve=b.getRenderTarget(),Xe=b.getActiveCubeFace(),it=b.getActiveMipmapLevel();b.setRenderTarget(pe),b.getClearColor(Q),j=b.getClearAlpha(),j<1&&b.setClearColor(16777215,.5),b.clear(),nt&&Ye.render(Y);let ut=b.toneMapping;b.toneMapping=Us;let Qe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),We===!0&&Se.setGlobalState(b.clippingPlanes,$),zn(S,Y,$),Te.updateMultisampleRenderTarget(pe),Te.updateRenderTargetMipmap(pe),ae.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Dt=0,Ut=k.length;Dt<Ut;Dt++){let _t=k[Dt],Et=_t.object,et=_t.geometry,zt=_t.material,yt=_t.group;if(zt.side===rn&&Et.layers.test($.layers)){let pi=zt.side;zt.side=en,zt.needsUpdate=!0,ws(Et,Y,$,et,zt,yt),zt.side=pi,zt.needsUpdate=!0,xt=!0}}xt===!0&&(Te.updateMultisampleRenderTarget(pe),Te.updateRenderTargetMipmap(pe))}b.setRenderTarget(Ve,Xe,it),b.setClearColor(Q,j),Qe!==void 0&&($.viewport=Qe),b.toneMapping=ut}function zn(S,k,Y){let $=k.isScene===!0?k.overrideMaterial:null;for(let W=0,pe=S.length;W<pe;W++){let Fe=S[W],Ve=Fe.object,Xe=Fe.geometry,it=Fe.group,ut=Fe.material;ut.allowOverride===!0&&$!==null&&(ut=$),Ve.layers.test(Y.layers)&&ws(Ve,k,Y,Xe,ut,it)}}function ws(S,k,Y,$,W,pe){S.onBeforeRender(b,k,Y,$,W,pe),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(b,k,Y,$,S,pe),W.transparent===!0&&W.side===rn&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,b.renderBufferDirect(Y,k,$,W,S,pe),W.side=Is,W.needsUpdate=!0,b.renderBufferDirect(Y,k,$,W,S,pe),W.side=rn):b.renderBufferDirect(Y,k,$,W,S,pe),S.onAfterRender(b,k,Y,$,W,pe)}function Ui(S,k,Y){k.isScene!==!0&&(k=Ne);let $=fe.get(S),W=p.state.lights,pe=p.state.shadowsArray,Fe=W.state.version,Ve=z.getParameters(S,W.state,pe,k,Y),Xe=z.getProgramCacheKey(Ve),it=$.programs;$.environment=S.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(S.isMeshStandardMaterial?tt:ft).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,it===void 0&&(S.addEventListener("dispose",he),it=new Map,$.programs=it);let ut=it.get(Xe);if(ut!==void 0){if($.currentProgram===ut&&$.lightsStateVersion===Fe)return Qt(S,Ve),ut}else Ve.uniforms=z.getUniforms(S),S.onBeforeCompile(Ve,b),ut=z.acquireProgram(Ve,Xe),it.set(Xe,ut),$.uniforms=Ve.uniforms;let Qe=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Qe.clippingPlanes=Se.uniform),Qt(S,Ve),$.needsLights=is(S),$.lightsStateVersion=Fe,$.needsLights&&(Qe.ambientLightColor.value=W.state.ambient,Qe.lightProbe.value=W.state.probe,Qe.directionalLights.value=W.state.directional,Qe.directionalLightShadows.value=W.state.directionalShadow,Qe.spotLights.value=W.state.spot,Qe.spotLightShadows.value=W.state.spotShadow,Qe.rectAreaLights.value=W.state.rectArea,Qe.ltc_1.value=W.state.rectAreaLTC1,Qe.ltc_2.value=W.state.rectAreaLTC2,Qe.pointLights.value=W.state.point,Qe.pointLightShadows.value=W.state.pointShadow,Qe.hemisphereLights.value=W.state.hemi,Qe.directionalShadowMap.value=W.state.directionalShadowMap,Qe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Qe.spotShadowMap.value=W.state.spotShadowMap,Qe.spotLightMatrix.value=W.state.spotLightMatrix,Qe.spotLightMap.value=W.state.spotLightMap,Qe.pointShadowMap.value=W.state.pointShadowMap,Qe.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=ut,$.uniformsList=null,ut}function Sn(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=eo.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Qt(S,k){let Y=fe.get(S);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Ms(S,k,Y,$,W){k.isScene!==!0&&(k=Ne),Te.resetTextureUnits();let pe=k.fog,Fe=$.isMeshStandardMaterial?k.environment:null,Ve=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Gr,Xe=($.isMeshStandardMaterial?tt:ft).get($.envMap||Fe),it=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ut=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Qe=!!Y.morphAttributes.position,xt=!!Y.morphAttributes.normal,Dt=!!Y.morphAttributes.color,Ut=Us;$.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ut=b.toneMapping);let _t=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Et=_t!==void 0?_t.length:0,et=fe.get($),zt=p.state.lights;if(We===!0&&(X===!0||S!==w)){let ei=S===w&&$.id===E;Se.setState($,S,ei)}let yt=!1;$.version===et.__version?(et.needsLights&&et.lightsStateVersion!==zt.state.version||et.outputColorSpace!==Ve||W.isBatchedMesh&&et.batching===!1||!W.isBatchedMesh&&et.batching===!0||W.isBatchedMesh&&et.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&et.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&et.instancing===!1||!W.isInstancedMesh&&et.instancing===!0||W.isSkinnedMesh&&et.skinning===!1||!W.isSkinnedMesh&&et.skinning===!0||W.isInstancedMesh&&et.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&et.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&et.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&et.instancingMorph===!1&&W.morphTexture!==null||et.envMap!==Xe||$.fog===!0&&et.fog!==pe||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Se.numPlanes||et.numIntersection!==Se.numIntersection)||et.vertexAlphas!==it||et.vertexTangents!==ut||et.morphTargets!==Qe||et.morphNormals!==xt||et.morphColors!==Dt||et.toneMapping!==Ut||et.morphTargetsCount!==Et)&&(yt=!0):(yt=!0,et.__version=$.version);let pi=et.currentProgram;yt===!0&&(pi=Ui($,k,W));let hn=!1,qt=!1,Pi=!1,Ft=pi.getUniforms(),li=et.uniforms;if(se.useProgram(pi.program)&&(hn=!0,qt=!0,Pi=!0),$.id!==E&&(E=$.id,qt=!0),hn||w!==S){se.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ft.setValue(R,"projectionMatrix",S.projectionMatrix),Ft.setValue(R,"viewMatrix",S.matrixWorldInverse);let Nt=Ft.map.cameraPosition;Nt!==void 0&&Nt.setValue(R,ye.setFromMatrixPosition(S.matrixWorld)),oe.logarithmicDepthBuffer&&Ft.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ft.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,qt=!0,Pi=!0)}if(W.isSkinnedMesh){Ft.setOptional(R,W,"bindMatrix"),Ft.setOptional(R,W,"bindMatrixInverse");let ei=W.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),Ft.setValue(R,"boneTexture",ei.boneTexture,Te))}W.isBatchedMesh&&(Ft.setOptional(R,W,"batchingTexture"),Ft.setValue(R,"batchingTexture",W._matricesTexture,Te),Ft.setOptional(R,W,"batchingIdTexture"),Ft.setValue(R,"batchingIdTexture",W._indirectTexture,Te),Ft.setOptional(R,W,"batchingColorTexture"),W._colorsTexture!==null&&Ft.setValue(R,"batchingColorTexture",W._colorsTexture,Te));let Pt=Y.morphAttributes;if((Pt.position!==void 0||Pt.normal!==void 0||Pt.color!==void 0)&&de.update(W,Y,pi),(qt||et.receiveShadow!==W.receiveShadow)&&(et.receiveShadow=W.receiveShadow,Ft.setValue(R,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(li.envMap.value=Xe,li.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(li.envMapIntensity.value=k.environmentIntensity),qt&&(Ft.setValue(R,"toneMappingExposure",b.toneMappingExposure),et.needsLights&&Fr(li,Pi),pe&&$.fog===!0&&ce.refreshFogUniforms(li,pe),ce.refreshMaterialUniforms(li,$,ee,ue,p.state.transmissionRenderTarget[S.id]),eo.upload(R,Sn(et),li,Te)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(eo.upload(R,Sn(et),li,Te),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ft.setValue(R,"center",W.center),Ft.setValue(R,"modelViewMatrix",W.modelViewMatrix),Ft.setValue(R,"normalMatrix",W.normalMatrix),Ft.setValue(R,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let ei=$.uniformsGroups;for(let Nt=0,mi=ei.length;Nt<mi;Nt++){let Ii=ei[Nt];pt.update(Ii,pi),pt.bind(Ii,pi)}}return pi}function Fr(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function is(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(S,k,Y){let $=fe.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),fe.get(S.texture).__webglTexture=k,fe.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let Y=fe.get(S);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};let ns=R.createFramebuffer();this.setRenderTarget=function(S,k=0,Y=0){F=S,P=k,U=Y;let $=!0,W=null,pe=!1,Fe=!1;if(S){let Xe=fe.get(S);if(Xe.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(Xe.__webglFramebuffer===void 0)Te.setupRenderTarget(S);else if(Xe.__hasExternalTextures)Te.rebindTextures(S,fe.get(S.texture).__webglTexture,fe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Qe=S.depthTexture;if(Xe.__boundDepthTexture!==Qe){if(Qe!==null&&fe.has(Qe)&&(S.width!==Qe.image.width||S.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(S)}}let it=S.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Fe=!0);let ut=fe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ut[k])?W=ut[k][Y]:W=ut[k],pe=!0):S.samples>0&&Te.useMultisampledRTT(S)===!1?W=fe.get(S).__webglMultisampledFramebuffer:Array.isArray(ut)?W=ut[Y]:W=ut,I.copy(S.viewport),G.copy(S.scissor),q=S.scissorTest}else I.copy(Pe).multiplyScalar(ee).floor(),G.copy(st).multiplyScalar(ee).floor(),q=gt;if(Y!==0&&(W=ns),se.bindFramebuffer(R.FRAMEBUFFER,W)&&$&&se.drawBuffers(S,W),se.viewport(I),se.scissor(G),se.setScissorTest(q),pe){let Xe=fe.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,Xe.__webglTexture,Y)}else if(Fe){let Xe=k;for(let it=0;it<S.textures.length;it++){let ut=fe.get(S.textures[it]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+it,ut.__webglTexture,Y,Xe)}}else if(S!==null&&Y!==0){let Xe=fe.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Xe.__webglTexture,Y)}E=-1},this.readRenderTargetPixels=function(S,k,Y,$,W,pe,Fe,Ve=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Xe=Xe[Fe]),Xe){se.bindFramebuffer(R.FRAMEBUFFER,Xe);try{let it=S.textures[Ve],ut=it.format,Qe=it.type;if(!oe.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-$&&Y>=0&&Y<=S.height-W&&(S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ve),R.readPixels(k,Y,$,W,$e.convert(ut),$e.convert(Qe),pe))}finally{let it=F!==null?fe.get(F).__webglFramebuffer:null;se.bindFramebuffer(R.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(S,k,Y,$,W,pe,Fe,Ve=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Xe=Xe[Fe]),Xe)if(k>=0&&k<=S.width-$&&Y>=0&&Y<=S.height-W){se.bindFramebuffer(R.FRAMEBUFFER,Xe);let it=S.textures[Ve],ut=it.format,Qe=it.type;if(!oe.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,xt),R.bufferData(R.PIXEL_PACK_BUFFER,pe.byteLength,R.STREAM_READ),S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ve),R.readPixels(k,Y,$,W,$e.convert(ut),$e.convert(Qe),0);let Dt=F!==null?fe.get(F).__webglFramebuffer:null;se.bindFramebuffer(R.FRAMEBUFFER,Dt);let Ut=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await w0(R,Ut,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,xt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,pe),R.deleteBuffer(xt),R.deleteSync(Ut),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,Y=0){let $=Math.pow(2,-Y),W=Math.floor(S.image.width*$),pe=Math.floor(S.image.height*$),Fe=k!==null?k.x:0,Ve=k!==null?k.y:0;Te.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,Fe,Ve,W,pe),se.unbindTexture()};let Ur=R.createFramebuffer(),Hn=R.createFramebuffer();this.copyTextureToTexture=function(S,k,Y=null,$=null,W=0,pe=null){pe===null&&(W!==0?(Ia("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=W,W=0):pe=0);let Fe,Ve,Xe,it,ut,Qe,xt,Dt,Ut,_t=S.isCompressedTexture?S.mipmaps[pe]:S.image;if(Y!==null)Fe=Y.max.x-Y.min.x,Ve=Y.max.y-Y.min.y,Xe=Y.isBox3?Y.max.z-Y.min.z:1,it=Y.min.x,ut=Y.min.y,Qe=Y.isBox3?Y.min.z:0;else{let Pt=Math.pow(2,-W);Fe=Math.floor(_t.width*Pt),Ve=Math.floor(_t.height*Pt),S.isDataArrayTexture?Xe=_t.depth:S.isData3DTexture?Xe=Math.floor(_t.depth*Pt):Xe=1,it=0,ut=0,Qe=0}$!==null?(xt=$.x,Dt=$.y,Ut=$.z):(xt=0,Dt=0,Ut=0);let Et=$e.convert(k.format),et=$e.convert(k.type),zt;k.isData3DTexture?(Te.setTexture3D(k,0),zt=R.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Te.setTexture2DArray(k,0),zt=R.TEXTURE_2D_ARRAY):(Te.setTexture2D(k,0),zt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);let yt=R.getParameter(R.UNPACK_ROW_LENGTH),pi=R.getParameter(R.UNPACK_IMAGE_HEIGHT),hn=R.getParameter(R.UNPACK_SKIP_PIXELS),qt=R.getParameter(R.UNPACK_SKIP_ROWS),Pi=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,_t.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,_t.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,it),R.pixelStorei(R.UNPACK_SKIP_ROWS,ut),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Qe);let Ft=S.isDataArrayTexture||S.isData3DTexture,li=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let Pt=fe.get(S),ei=fe.get(k),Nt=fe.get(Pt.__renderTarget),mi=fe.get(ei.__renderTarget);se.bindFramebuffer(R.READ_FRAMEBUFFER,Nt.__webglFramebuffer),se.bindFramebuffer(R.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let Ii=0;Ii<Xe;Ii++)Ft&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fe.get(S).__webglTexture,W,Qe+Ii),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fe.get(k).__webglTexture,pe,Ut+Ii)),R.blitFramebuffer(it,ut,Fe,Ve,xt,Dt,Fe,Ve,R.DEPTH_BUFFER_BIT,R.NEAREST);se.bindFramebuffer(R.READ_FRAMEBUFFER,null),se.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||fe.has(S)){let Pt=fe.get(S),ei=fe.get(k);se.bindFramebuffer(R.READ_FRAMEBUFFER,Ur),se.bindFramebuffer(R.DRAW_FRAMEBUFFER,Hn);for(let Nt=0;Nt<Xe;Nt++)Ft?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pt.__webglTexture,W,Qe+Nt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pt.__webglTexture,W),li?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ei.__webglTexture,pe,Ut+Nt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ei.__webglTexture,pe),W!==0?R.blitFramebuffer(it,ut,Fe,Ve,xt,Dt,Fe,Ve,R.COLOR_BUFFER_BIT,R.NEAREST):li?R.copyTexSubImage3D(zt,pe,xt,Dt,Ut+Nt,it,ut,Fe,Ve):R.copyTexSubImage2D(zt,pe,xt,Dt,it,ut,Fe,Ve);se.bindFramebuffer(R.READ_FRAMEBUFFER,null),se.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else li?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(zt,pe,xt,Dt,Ut,Fe,Ve,Xe,Et,et,_t.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(zt,pe,xt,Dt,Ut,Fe,Ve,Xe,Et,_t.data):R.texSubImage3D(zt,pe,xt,Dt,Ut,Fe,Ve,Xe,Et,et,_t):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,pe,xt,Dt,Fe,Ve,Et,et,_t.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,pe,xt,Dt,_t.width,_t.height,Et,_t.data):R.texSubImage2D(R.TEXTURE_2D,pe,xt,Dt,Fe,Ve,Et,et,_t);R.pixelStorei(R.UNPACK_ROW_LENGTH,yt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pi),R.pixelStorei(R.UNPACK_SKIP_PIXELS,hn),R.pixelStorei(R.UNPACK_SKIP_ROWS,qt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Pi),pe===0&&k.generateMipmaps&&R.generateMipmap(zt),se.unbindTexture()},this.initRenderTarget=function(S){fe.get(S).__webglFramebuffer===void 0&&Te.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Te.setTextureCube(S,0):S.isData3DTexture?Te.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Te.setTexture2DArray(S,0):Te.setTexture2D(S,0),se.unbindTexture()},this.resetState=function(){P=0,U=0,F=null,se.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};var si=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]};function ri(i,e=0,t=e){let n=new Qo(i);return n.colorSpace=Di,n.anisotropy=8,e&&(n.wrapS=n.wrapT=Ra,n.repeat.set(e,t)),n}var ag=7,Cn=()=>(ag=ag*16807%2147483647)/2147483647;function og(){let[i,e]=si(256,256);e.fillStyle="#76552c",e.fillRect(0,0,256,256);let t=(n,s)=>{for(let[r,a]of[[62,"#40281a"],[50,"#94642e"],[36,"#b39763"],[22,"#6a3a20"],[9,"#b39763"]])e.fillStyle=a,e.beginPath(),e.roundRect(n-r,s-r,r*2,r*2,r*.82),e.fill()};for(let[n,s]of[[64,64],[192,192],[64,320],[64,192],[192,64]])t(n,s);return i}function Qr(i="#7a4a26",e="#4d2a12",t=0){let[n,s]=si(512,512);s.fillStyle=i,s.fillRect(0,0,512,512),s.strokeStyle=e;for(let r=0;r<150;r++){let a=Cn()*512,o=Cn()*14;s.globalAlpha=.05+Cn()*.2,s.lineWidth=.6+Cn()*2.4,s.beginPath(),s.moveTo(0,a),s.bezierCurveTo(170,a+o,340,a-o,512,a),s.stroke()}s.globalAlpha=.75,s.fillStyle="#1c0d05";for(let r=0;r<t;r++)s.fillRect(0,r*512/t,512,4);return n}function lg(){let[i,e]=si(512,512);e.fillStyle="#7c3f17",e.fillRect(0,0,512,512);let t=["#a9581f","#c6752b","#5d2c10","#8d4a1c","#d08a3e"];e.lineWidth=2;for(let n=0;n<9e3;n++){let s=Cn()*512,r=Cn()*512,a=Cn()*6.3;e.strokeStyle=t[n%5],e.globalAlpha=.55,e.beginPath(),e.moveTo(s,r),e.lineTo(s+Math.cos(a)*8,r+Math.sin(a)*8),e.stroke()}return i}function cg(){let[i,e]=si(512,512);[[256,"#3a1d0e"],[236,"#d9812a"],[196,"#f0d9a8"],[160,"#8e3b16"],[118,"#e3a63f"],[74,"#3a1d0e"],[36,"#d9812a"]].forEach(([t,n])=>{e.fillStyle=n,e.beginPath(),e.arc(256,256,t,0,7),e.fill()}),e.globalAlpha=.12;for(let t=0;t<5e3;t++)e.fillStyle=t%2?"#000":"#fff",e.fillRect(Cn()*512,Cn()*512,2,5);return i}function hg(i){let[e,t]=si(256,320),n=t.createLinearGradient(0,0,0,320),s=i<5||i>=20?["#050a1c","#16244a"]:i<7?["#33406e","#f0a26a"]:i<17?["#4b93d1","#c9e4f2"]:i<19?["#46558f","#f28a4a"]:["#141c40","#7a4a62"];if(n.addColorStop(0,s[0]),n.addColorStop(1,s[1]),t.fillStyle=n,t.fillRect(0,0,256,320),i<5||i>=19)for(let r=0;r<60;r++)t.fillStyle=`rgba(255,255,255,${.3+Cn()*.7})`,t.fillRect(Cn()*256,Cn()*210,1.6,1.6);t.fillStyle=i<6||i>=19?"#04070f":"#2f4a2c",t.beginPath(),t.moveTo(0,320);for(let r=0;r<=256;r+=8)t.lineTo(r,262+Math.sin(r/17)*9+Math.sin(r/7)*5);return t.lineTo(256,320),t.fill(),e}function ug(i,e){let[t,n]=si(380,500);n.fillStyle="#f0e4c4",n.fillRect(0,0,380,500),n.textAlign="center",n.fillStyle="#2c1a0f";let s=50;do n.font=`800 ${--s}px "Avenir Next Condensed", Arial, sans-serif`;while(s>20&&n.measureText(i.name.toUpperCase()).width>340);return n.fillText(i.name.toUpperCase(),190,70,340),$h.forEach((r,a)=>{n.fillStyle=r,n.fillRect(0,96+a*8,380,6)}),e&&!i.own?n.drawImage(e,i.at%6*360,Math.floor(i.at/6)*270,360,270,20,146,340,255):(n.fillStyle="#c8452b",n.fillRect(20,146,340,255)),n.fillStyle="#2c1a0f",n.font='700 32px "Avenir Next Condensed", Arial, sans-serif',n.fillText(i.manual?"GAME MANUAL":"CONTROLS",190,458),t}function dg(i,e){let[t,n]=si(256,256);n.textAlign="center",n.textBaseline="middle";for(let{n:s,label:r,turn:a}of i){let o=128-Math.sin(a)*104,c=128-Math.cos(a)*104;s===e&&(n.fillStyle="#ffb43c",n.beginPath(),n.arc(o,c,23,0,7),n.fill()),n.fillStyle=s===e?"#241006":"#f3e6c8",n.font=`800 ${r?25:34}px "Avenir Next", Arial, sans-serif`,n.fillText(r??s,o,c+1)}return t}function fg(){let[i,e]=si(360,480);e.fillStyle="#c8452b",e.fillRect(0,0,360,480),e.textAlign="center",e.fillStyle="#fff1cf",e.font='900 78px "Avenir Next Condensed", Arial, sans-serif',e.fillText("WHAT'S ON",180,92,325),e.fillStyle="#17120f",e.beginPath(),e.roundRect(50,140,260,200,34),e.fill(),e.fillStyle="#b9d9cf",e.beginPath(),e.roundRect(68,158,176,164,28),e.fill(),e.fillStyle="#ffb43c";for(let t of[190,235])e.beginPath(),e.arc(277,t,15,0,7),e.fill();return e.fillStyle="#17120f",e.font="800 70px Georgia, serif",e.fillText("4-9",156,264),e.fillStyle="#fff1cf",e.font='700 34px "Avenir Next Condensed", Arial, sans-serif',e.fillText("FILMS AND CHANNELS",180,415,325),i}function pg(i,e,t){let[n,s]=si(360,480),r=t?'900 74px "Avenir Next Condensed", Arial, sans-serif':"700 60px Georgia, serif";if(s.fillStyle=t?"#1f6f6a":"#e6dcc0",s.fillRect(0,0,360,480),s.textAlign="center",s.fillStyle=t?"#ffd891":"#221a14",s.font=r,s.fillText(i,180,78,330),t)["#c8452b","#e38b2c","#f0c04a"].forEach((a,o)=>{s.fillStyle=a,s.beginPath(),s.arc(180,320,130-o*34,0,7),s.fill()}),s.fillStyle="#17120f",s.fillRect(166,215,28,120),s.beginPath(),s.roundRect(100,325,160,80,12),s.fill(),s.fillStyle="#d6301a",s.beginPath(),s.arc(128,350,14,0,7),s.fill(),s.fillStyle="#ffd891",s.font='700 24px "Avenir Next Condensed", Arial, sans-serif',s.fillText(e,180,455,330);else{s.fillRect(20,100,320,3),s.font="700 36px Georgia, serif",s.fillText("WHO TAPS ON",180,148,320),s.fillText("A DEAD WIRE?",180,188,320),s.fillStyle="#8b8068",s.fillRect(20,210,205,130);for(let a=0;a<22;a++)for(let[o,c,l]of[[20,97,12],[128,97,12],[238,102,0]])a>=l&&s.fillRect(o,216+a*11,c-a*13%17,4)}return n}var $h=["#c8452b","#e38b2c","#f0c04a","#3f8f86"];function mg({name:i,count:e}){let[t,n]=si(360,384);n.drawImage(Qr("#9a5f30","#542c10"),0,0,360,384),n.strokeStyle="#3a1d0a",n.lineWidth=6,n.strokeRect(12,12,336,360),n.fillStyle="#b99a52",n.fillRect(24,44,312,200),n.fillStyle="#f3e6c8",n.fillRect(36,56,288,176),n.fillStyle="#2c1a0f",n.textAlign="center";let s=c=>`800 ${c}px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif`,r=i.toUpperCase().split(" "),a=[""];n.font=s(62);for(let c of r){let l=(a.at(-1)+" "+c).trim();n.measureText(l).width>268&&a.at(-1)?a.push(c):a[a.length-1]=l}let o=a.length>2?[a[0],a.slice(1).join(" ")]:a;return o.forEach((c,l)=>n.fillText(c,180,132+(l-(o.length-1)/2)*56,268)),n.font='600 32px "Avenir Next Condensed", Arial, sans-serif',n.fillText(e===1?"1 cartridge":`${e} cartridges`,180,218,268),t}function _g(i,e){let[t,n]=si(864,120);if(n.fillStyle="#f3e6c8",n.fillRect(0,0,864,120),n.strokeStyle="#c8452b",n.lineWidth=6,n.strokeRect(9,9,846,102),n.fillStyle="#2c1a0f",n.textAlign="center",n.textBaseline="middle",n.font='800 62px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif',n.fillText(i.toUpperCase(),432,64,e?600:800),e){n.fillStyle="#c8452b";for(let s of[-1,1])n.beginPath(),n.moveTo(432+s*385,60),n.lineTo(432+s*345,34),n.lineTo(432+s*345,86),n.fill()}return t}function gg(i,e){if(i.blank){let[a,o]=si(360,384);return o.fillStyle="#f7f1e1",o.fillRect(0,0,360,384),o.strokeStyle="#b9ac8f",o.lineWidth=3,o.setLineDash([14,10]),o.strokeRect(16,16,328,352),o.setLineDash([]),o.fillStyle="#23409a",o.textAlign="center",o.font='700 66px "Marker Felt", "Comic Sans MS", "Segoe Print", cursive',o.fillText("LOAD",180,102,300),o.fillText("YOUR OWN",180,176,300),o.strokeStyle="#c8452b",o.lineWidth=20,o.lineCap="round",o.beginPath(),o.moveTo(180,222),o.lineTo(180,332),o.moveTo(125,277),o.lineTo(235,277),o.stroke(),a}let[t,n]=si(360,384);n.fillStyle="#14100d",n.fillRect(0,0,360,384),n.fillStyle="#f3e6c8";let s=38,r=(i.short??i.name).toUpperCase();do n.font=`800 ${--s}px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif`;while(s>17&&n.measureText(r).width>332);if(n.textBaseline="middle",n.fillText(r,14,42,332),$h.forEach((a,o)=>{n.fillStyle=a,n.fillRect(0,78+o*7,360,5)}),e&&!i.own)n.drawImage(e,i.at%6*360,Math.floor(i.at/6)*270,360,270,0,110,360,270);else{let a=parseInt(i.id.slice(-2),16)||0;n.fillStyle=["#e9d9b4","#d9e0c4","#e6cdb8","#cddcdc"][a>>6],n.fillRect(0,110,360,270),$h.map((o,c)=>$h[(c+a)%4]).forEach((o,c)=>{n.strokeStyle=o,n.lineWidth=17,n.beginPath(),n.arc(180,390,190-c*24,Math.PI,0),n.stroke()}),n.fillStyle="#4a2a14",n.font='700 24px "Avenir Next Condensed", Arial, sans-serif',n.textAlign="center",n.fillText("YOUR OWN CARTRIDGE",180,150)}return t}var an=matchMedia("(prefers-reduced-motion: reduce)"),Ct=(i,e,t)=>new B(i,e,t),xg=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,Jh={couch:{at:Ct(.26,.93,0),wide:4.3,high:2.12,from:Ct(0,.2,1),tall:{at:Ct(0,.95,0),wide:1.5,high:1.9}},tv:{at:Ct(-.07,.905,.1),wide:1,high:.8,from:Ct(0,0,1),still:!0,tall:{at:Ct(-.09,.905,.1),wide:.86,high:.7}},full:{at:Ct(-.1,.905,.06),wide:.75,high:.59,from:Ct(0,0,1),still:!0},radio:{at:Ct(-.04,1.44,.05),wide:.95,high:.52,from:Ct(0,.05,1)},shelf:{at:Ct(1.7,1.17,-.3),wide:1.42,high:1.68,from:Ct(-.06,.02,1)},console:{at:Ct(0,.6,.75),wide:1.25,high:.95,from:Ct(0,.55,1),tall:{wide:.95}}},Zh=6,xn={w:.185,h:.205,d:.036};function yg(i,e,t,n){n.forEach((v,A)=>{v.turn=2.2-A*4.4/(n.length-1)});let s=new Yh({canvas:i,antialias:!0,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=Zc,s.toneMapping=rh,s.toneMappingExposure=1.15;let r=new Ko;r.background=new Tt("#0d0705");let a=new vi(34,1,.05,20),o=[],c=[],l=v=>new Wa({roughness:.75,...v}),u=(v,A,H,Ae,ve,K=r)=>{let le=new Li(v,A);return le.position.set(H,Ae,ve),le.castShadow=le.receiveShadow=!0,K.add(le),le},h=(v,A,H,Ae,ve,K,le,Ge)=>u(new Tn(v,A,H),Ae,ve,K,le,Ge),f=(v,A,H,Ae,ve,K,le,Ge=v)=>u(new Ba(v,Ge,A,24),H,Ae,ve,K,le),d=(v,A,H,Ae,ve,K,le,Ge,je=r)=>{let Ee=new Ls,It=v/2,Wt=A/2;Ee.moveTo(-It+Ae,-Wt),Ee.lineTo(It-Ae,-Wt),Ee.quadraticCurveTo(It,-Wt,It,-Wt+Ae),Ee.lineTo(It,Wt-Ae),Ee.quadraticCurveTo(It,Wt,It-Ae,Wt),Ee.lineTo(-It+Ae,Wt),Ee.quadraticCurveTo(-It,Wt,-It,Wt-Ae),Ee.lineTo(-It,-Wt+Ae),Ee.quadraticCurveTo(-It,-Wt,-It+Ae,-Wt);let ss=new Va(Ee,{depth:H-.02,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:3});return ss.translate(0,0,-(H-.02)/2),u(ss,ve,K,le,Ge,je)},g=(v,A,H,Ae,ve,K,le,Ge,je=r)=>{let Ee=new Li(new Tn(H,Ae,ve),new Ki({visible:!1}));return Ee.position.set(K,le,Ge),Ee.userData={act:v,name:A},je.add(Ee),c.push(Ee),Ee},y=ri(Qr()),m=l({map:y,roughness:.5}),p=l({color:"#17120f",roughness:.55}),C=l({color:"#d9ccb0",roughness:.6}),M=l({color:"#c9c4bb",roughness:.28,metalness:.85}),b=l({map:ri(Qr("#5a3217","#2c1406",8),1,1)});u(new bi(9,3.4),l({map:ri(og(),15,5.7),roughness:.95}),0,1.7,-.55);let D=h(9,.62,.03,l({map:ri(Qr("#5a3217","#2c1406",0),5,1),roughness:.6}),0,.31,-.53);D.castShadow=!1,h(9,.035,.06,m,0,.635,-.52);let P=u(new bi(9,6),l({map:ri(lg(),7,5),roughness:1}),0,0,2.3);P.rotation.x=-Math.PI/2;let U=u(new Oa(1.15,60),l({map:ri(cg()),roughness:1}),0,.006,1.1);U.rotation.x=-Math.PI/2;let F=new Ki;u(new bi(.72,.9),F,-1.72,1.55,-.535).castShadow=!1;for(let[v,A,H,Ae]of[[.8,.05,0,.46],[.8,.05,0,-.46],[.05,.96,-.38,0],[.05,.96,.38,0],[.03,.9,0,0],[.72,.03,0,.08]])h(v,A,.05,C,-1.72+H,1.55+Ae,-.52);let E=l({color:"#c2621d",roughness:1,side:rn}),w=[];for(let v of[-1,1]){let A=new bi(.34,1.3,40,1),H=A.attributes.position;for(let ve=0;ve<H.count;ve++)H.setZ(ve,Math.sin(H.getX(ve)*95)*.022);A.computeVertexNormals();let Ae=u(A,E,-1.72+v*.52,1.46,-.46);Ae.userData.s=v,w.push(Ae)}g("curtains","The curtains",1.4,1.3,.04,-1.72,1.46,-.44);let I=new ur("#cfe2ff",0,3.2,1.5);I.position.set(-1.72,1.5,.1),r.add(I);let G=0,q=1;f(.012,1.5,M,-1.72,2.12,-.45).rotation.z=Math.PI/2;let Q=()=>{let v=(Date.now()/36e5+8)%24,A=ri(hg(v));q=v>=6&&v<18.5?1:.06,F.map?.dispose(),F.map=A,F.needsUpdate=!0};Q(),setInterval(Q,6e5),h(2.3,.4,.5,m,0,.3,-.24);for(let v of[-.75,0,.75])h(.7,.3,.02,b,v,.3,.015),f(.014,.03,M,v+.28,.3,.035).rotation.x=Math.PI/2;for(let v of[-1,1])for(let A of[-.4,-.06])f(.022,.12,p,v,.05,A,r,.013);let j=new Ht;j.position.set(0,.905,-.2),r.add(j),d(1.12,.76,.46,.05,m,0,0,0,j),d(.82,.66,.03,.06,p,-.1,0,.235,j),d(.2,.64,.03,.02,l({color:"#2a211b",roughness:.4}),.425,0,.235,j);for(let v of[-.4,.4])f(.02,.05,p,v,-.39,.1,j);let Z=[.205,.035].map((v,A)=>{let H=new Ht;return H.position.set(.425,v,.27),j.add(H),f(.047,.04,C,0,0,0,H).rotation.x=Math.PI/2,h(.014,.082,.02,M,0,0,.026,H),h(.012,.02,.006,l({color:"#d6301a"}),0,.029,.037,H),g(A?"louder":"channel",A?"Volume":"Next channel",.09,.09,.1,0,0,0,H),H}),ue=new Ki({transparent:!0}),ee=u(new bi(.19,.19),ue,.425,.205,.262,j);ee.castShadow=ee.receiveShadow=!1;for(let v of n)g("tune:"+v.n,`Channel ${v.label??v.n}: ${v.name}`,.044,.044,.03,.425-Math.sin(v.turn)*.077,.205+Math.cos(v.turn)*.077,.27,j);let Me=0;for(let v=0;v<8;v++)h(.14,.007,.01,p,.425,-.075-v*.02,.255,j);let Ue=(v,A,H,Ae,ve,K,le)=>{let[Ge,je]=si(64,64);je.fillStyle="#ffd891",je.beginPath(),je.arc(32,32,31,0,7),je.fill(),je.fillStyle="#241006",je.font="italic 800 50px Georgia, serif",je.textAlign="center",je.textBaseline="middle",je.fillText("i",30,34);let Ee=u(new Oa(H,32),new Ki({map:ri(Ge),transparent:!0}),Ae,ve,K,le);Ee.castShadow=!1,g(v,A,H*2.6,H*2.6,.03,Ae,ve,K,le)};Ue("info:tv","About what is on",.03,.425,-.27,.262,j);let Pe=new bi(.76,.6,32,24),st=Pe.attributes.position;for(let v=0;v<st.count;v++){let A=st.getX(v)/.38,H=st.getY(v)/.3;st.setZ(v,.022*(1-(A*A+H*H)/2))}let gt=ri(e);gt.generateMipmaps=!1,gt.minFilter=nn;let De=new mn({uniforms:{map:{value:gt},power:{value:0},snow:{value:0},time:{value:0},bar:{value:0},noise:{value:0},grey:{value:0}},vertexShader:"varying vec2 at; void main(){ at=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
    }`});u(Pe,De,-.1,0,.253,j).castShadow=!1,g("screen","The television",.76,.6,.03,-.1,0,.26,j);let We=new ur("#fff",0,5,1.6);We.position.set(-.1,.9,.55),r.add(We);let X=new Ht;X.position.set(-.05,1.415,-.2),r.add(X),d(.66,.24,.2,.035,l({color:"#a8431c",roughness:.38}),0,0,0,X),d(.6,.19,.01,.02,C,0,0,.1,X);for(let v of[-.24,.24])f(.012,.025,p,v,-.12,0,X);let te=ri(t);te.generateMipmaps=!1,te.minFilter=nn;let ye=new Ki({map:te,toneMapped:!1});u(new bi(.42,.158),ye,-.075,0,.1165,X).castShadow=!1,h(.436,.172,.008,p,-.075,0,.111,X);let Ie=new Ht;Ie.position.set(.22,.035,.125),X.add(Ie),f(.042,.03,p,0,0,0,Ie).rotation.x=Math.PI/2,h(.008,.035,.01,C,0,.018,.016,Ie);for(let v=0;v<5;v++)h(.1,.006,.008,p,.22,-.035-v*.012,.113,X);Ue("info:radio","About this song",.015,.277,.073,.118,X);let Ne=f(.004,.5,M,.24,.33,-.06,X);Ne.rotation.z=-.4,Ne.position.x=.35,u(new lr(.011),M,.448,.56,-.06,X),g("radio","The radio",.66,.24,.24,0,0,0,X);let nt=[0,1,2].flatMap(v=>[-1,1].map(A=>{let H=new Li(new Ga(.4+v*.1,.005,8,40,.75),new Ki({color:"#ffc45a",transparent:!0,opacity:0,toneMapped:!1}));return H.rotation.z=(A<0?Math.PI:0)-.375,H.position.z=.02,H.userData.i=v,X.add(H),H})),At=new ur("#ffae4a",0,1.6,1.8);At.position.set(0,.05,.35),X.add(At);let R=new Ht;R.position.set(0,.36,1.02),r.add(R),d(2.14,.045,.62,.02,m,-.02,0,0,R);for(let v of[-.98,.94])for(let A of[-.24,.24])f(.022,.36,m,v,-.18,A,R,.014);let J=new Ht;J.position.set(-.04,.03,-.02),R.add(J);let ae=new Ls;[[-.19,0],[.2,0],[.2,.055],[.05,.075],[-.04,.125],[-.19,.125]].forEach(([v,A],H)=>H?ae.lineTo(v,A):ae.moveTo(v,A));let oe=new Va(ae,{depth:.68,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2});oe.translate(0,0,-.34),oe.rotateY(-Math.PI/2),u(oe,p,0,0,0,J),h(.68,.045,.012,l({map:ri(Qr("#9a5f30","#542c10"),2,.3),roughness:.4}),0,.03,.208,J);for(let v=0;v<9;v++)h(.66,.004,.006,l({color:"#2b2420"}),0,.077-v*.0019,.065+v*.0145,J);h(.24,.006,.06,l({color:"#050403"}),0,.13,-.085,J);let se=["power","color","left","right","select","reset"],_e={power:"Power",color:"Colour or black and white",left:"Left difficulty",right:"Right difficulty",select:"Game select",reset:"Game reset"},fe=["POWER","COLOUR","LEFT","RIGHT","SELECT","RESET"],Te={};se.forEach((v,A)=>{let H=[-.29,-.23,-.165,.165,.23,.29][A],Ae=new Ht;Ae.position.set(H,.128,-.105),J.add(Ae),f(.016,.008,M,0,0,0,Ae);let ve=new Ht;Ae.add(ve),f(.0065,.05,M,0,.026,0,ve,.0045),ve.rotation.x=-.42,Te[v]={lever:ve,to:-.42},g("switch:"+v,_e[v],.06,.09,.13,0,.03,.02,Ae);let[K,le]=si(128,32);le.fillStyle="#e8dcc0",le.font="700 23px Arial",le.textAlign="center",le.fillText(fe[A],64,24);let Ge=u(new bi(.058,.0145),new Ki({map:ri(K),transparent:!0}),H,.1275,-.062,J);Ge.rotation.x=-Math.PI/2,Ge.castShadow=!1});let ft=u(new lr(.006),new Ki({color:"#3a0a06",toneMapped:!1}),-.29,.13,-.15,J);g("console","The console",.68,.1,.25,0,.05,.11,J);let tt=new Ht;tt.position.set(-.56,.03,.08),R.add(tt),d(.17,.17,.05,.012,p,0,.025,0,tt).rotation.x=-Math.PI/2,u(new Ga(.055,.005,8,32),l({color:"#b5371d"}),0,.052,.005,tt).rotation.x=Math.PI/2;let T=f(.017,.016,l({color:"#d6301a",roughness:.35}),-.06,.056,-.06,tt),x=new Ht;x.position.y=.05,tt.add(x),f(.012,.14,p,0,.07,0,x,.019),u(new lr(.014),p,0,.14,0,x);for(let[v,A,H,Ae,ve,K,le,Ge]of[["up","Push forward",.05,.14,.05,0,.13,0],["up","Push forward",.08,.05,.07,0,.06,-.085],["left","Left",.075,.06,.12,-.072,.045,.022],["right","Right",.075,.06,.16,.072,.045,0],["down","Pull back",.08,.075,.08,0,.035,.08],["fire","Fire",.056,.05,.056,-.062,.062,-.062]])g("joy:"+v,A,H,Ae,ve,K,le,Ge,tt);let V=[["up",0,-1,0],["down",0,1,Math.PI],["left",-1,0,Math.PI/2],["right",1,0,-Math.PI/2]].map(([v,A,H,Ae])=>{let ve=new Ls;ve.moveTo(0,.024),ve.lineTo(.022,-.012),ve.lineTo(-.022,-.012);let K=new Li(new ul(ve),new Ki({color:"#ffd891",transparent:!0,opacity:0,toneMapped:!1}));return K.rotation.set(-Math.PI/2,0,Ae),K.position.set(A*.118,H<0?.075:.03,H*.118),K.userData.id=v,tt.add(K),K}),z={x:0,z:0,vx:0,vz:0},ce=new Ht;ce.position.set(-.84,.095,.03),ce.rotation.set(-1,.1,.06),ce.visible=!1,R.add(ce);let ne=l({roughness:.5}),qe=l({color:"#e9dfc4"});u(new Tn(.19,.25,.008),[qe,qe,qe,qe,ne,qe],0,0,0,ce),g("manual","Read the manual",.2,.26,.03,0,0,0,ce);let Se=null,ke=new Ht;ke.position.set(.87,.085,.05),ke.rotation.set(-1.05,-.08,-.08),R.add(ke),u(new Tn(.17,.227,.008),[qe,qe,qe,qe,l({map:ri(fg()),roughness:.4}),qe],0,0,0,ke),g("guide","The TV guide",.18,.24,.03,0,0,0,ke);let Ye=(...v)=>u(new dl(new za(v),40,.006,6),p,0,0,0);Ye(Ct(-.5,.41,1.02),Ct(-.42,.395,.86),Ct(-.3,.39,.8),Ct(-.22,.42,.82)),Ye(Ct(.2,.44,.82),Ct(.3,.4,.74),Ct(.42,.392,.8),Ct(.52,.41,.95)),Ye(Ct(.6,.41,.95),Ct(.66,.39,.74),Ct(.72,.1,.62),Ct(.8,.02,.4),Ct(.98,.06,.1),Ct(1,.5,-.3));let de=new Ht;de.position.set(.555,.05,.05),de.rotation.x=.25,R.add(de),d(.3,.17,.05,.015,C,0,.012,0,de).rotation.x=-Math.PI/2;let[Le,Ze]=si(512,256);Ze.fillStyle="#d9ccb0",Ze.fillRect(0,0,512,256),Ze.fillStyle="#241a14",Ze.font='800 50px "Avenir Next Condensed", Arial, sans-serif',Ze.textAlign="center",["RADIO","TV","GAMES"].forEach((v,A)=>Ze.fillText(v,92+A*164,50,150)),Ze.font="700 24px Arial",Ze.fillText("SWITCHBOX",256,234),Ze.beginPath(),Ze.roundRect(50,126,412,44,14),Ze.fill();let $e=u(new bi(.28,.14),l({map:ri(Le)}),0,.0385,0,de);$e.rotation.x=-Math.PI/2;let Oe=h(.03,.03,.034,l({color:"#d6301a",roughness:.35}),0,.05,.012,de),pt={radio:-.09,tv:0,games:.09};for(let[v,A]of Object.entries(pt))g("turn:"+v,{radio:"Turn the switch to Radio",tv:"Turn the switch to TV",games:"Turn the switch to Games"}[v],.09,.07,.16,A,.04,0,de);let N=new Ht;N.position.set(-1.12,0,.12),r.add(N),f(.15,.03,M,0,.015,0,N),f(.012,1.3,M,0,.65,0,N);let ge=l({color:"#e0892f",emissive:"#e07a1e",emissiveIntensity:.9,side:rn});u(new Ba(.13,.22,.27,40,1,!0),ge,0,1.36,0,N).castShadow=!1,g("lamp","The lamp",.36,.28,.3,0,1.36,0,N);let xe=new Xa("#ffd3a0",9,7,1.15,.8,1.4);xe.position.set(-1,2.25,1.5),xe.target.position.set(.35,.5,-.1),xe.castShadow=!0,xe.shadow.mapSize.set(2048,2048),xe.shadow.bias=-4e-4,xe.shadow.normalBias=.02,r.add(xe,xe.target);let He=new ur("#ffb970",1.6,3,1.7);He.position.set(-1.12,1.4,.2),r.add(He);let me=new pl("#ffd9a8","#3a1c0c",.55);r.add(me);let he=new Ht;he.position.set(.86,.5,-.2),r.add(he),f(.075,.13,l({color:"#d98a2b"}),0,.065,0,he,.055);let Je=l({color:"#3f6b2c",side:rn,roughness:.9});for(let v=0;v<15;v++){let A=new bi(.035,.32,1,8),H=A.attributes.position;for(let ve=0;ve<H.count;ve++){let K=(H.getY(ve)+.16)/.32;H.setX(ve,H.getX(ve)*Math.sin(K*2.7+.35)),H.setZ(ve,K*K*.15),H.setY(ve,K*.3)}A.computeVertexNormals();let Ae=u(A,Je,0,.12,0,he);Ae.rotation.y=v*2.4,Ae.scale.setScalar(.5+v*7%5*.11)}[["paper","The Daily Switch","All the news from every year at once",.3,.4,-.84,-.4],["magazine","Fire Button","MAKE YOUR OWN ATARI THINGS",.22,.293,-.76,-.1]].forEach(([v,A,H,Ae,ve,K,le],Ge)=>{let je=new Ht;je.position.set(K,.5+ve/2,le),je.rotation.set(-.2,.12-Ge*.05,0),r.add(je);let Ee=l({map:ri(pg(A,H,!!Ge)),roughness:Ge?.4:.95}),It=l({color:"#cfc4a6"});u(new Tn(Ae,ve,Ge?.006:.014),[It,It,It,It,Ee,It],0,0,0,je),g("read:"+v,A,Ae,ve,.03,0,0,0,je)});let Ke=new Ht;Ke.position.set(1.7,1.12,-.42),r.add(Ke);let mt=new Xa("#ffe2b4",7,4,.75,.9,1.5);mt.position.set(1.7,2.35,1.25),mt.target=Ke,r.add(mt);let lt=new Map,Ci=l({color:"#1d1916",roughness:.6}),$i=l({color:"#cfc4ab",roughness:.6}),Ri=l({color:"#23493f",roughness:1}),di=l({map:ri(Qr("#9a5f30","#542c10")),roughness:.45}),fi=xn.w+.025,es=xn.h+.036,ts=Zh*fi+.05,zn=v=>v*es+.03,ws=0,Ui=[],Sn=null,Qt=null,Ms=(v,A)=>{A.remove(v),v.traverse(H=>H.geometry?.dispose())};function Fr(v){if(v===ws)return;Ui.forEach(H=>Ms(H,Ke)),Ui=[],ws=v;let A=zn(v);for(let H of[-1,1])Ui.push(h(.025,A,.17,m,H*ts/2,0,0,Ke));for(let H=0;H<=ws;H++)Ui.push(h(ts,.018,.17,m,0,A/2-H*es-.008,0,Ke));Ui.push(h(ts,A,.01,b,0,0,-.08,Ke)),is.position.y=A/2+.055,Hn.scale.y=A,Jh.shelf.high=A+.2}let is=new Ht,ns=l({roughness:.5});Ke.add(is),h(.62,.1,.02,di,0,0,.03,is),u(new bi(.6,.0833),ns,0,0,.0412,is).castShadow=!1;let Ur=[-1,1].map(v=>g("shelf:"+v,v<0?"The shelf before":"The next shelf",.12,.11,.04,v*.25,0,.04,is)),Hn=g("closed:","Close the drawer",ts,1,.02,0,0,.13,Ke);Hn.userData.off=!0;let S=(v,A,H,Ae)=>Ct((v%H-(H-1)/2)*fi,Ae/2-.02-(Math.floor(v/H)+1)*es+.018+xn.h/2,.015),k=v=>{v.art.map?.dispose(),v.art.map=v.art.emissiveMap=ri(v.cart.drawer?mg(v.cart):gg(v.cart,Se)),v.art.needsUpdate=!0,v.painted=v.cart.name+"|"+(v.cart.count??""),v.hit.userData.name=v.cart.drawer?`${v.cart.name}: ${v.cart.count===1?"1 cartridge":v.cart.count+" cartridges"}. Open the drawer`:v.cart.name};function Y(v){let A=lt.get(v.id);if(A)return A.cart=v,A.painted!==v.name+"|"+(v.count??"")&&k(A),A;let H=new Ht,Ae=new Wa({roughness:.45,emissive:"#ffffff",emissiveIntensity:.1}),ve=v.drawer?.1:xn.d;return r.add(H),v.drawer?(h(xn.w+.012,xn.h+.008,ve,di,0,0,0,H),u(new lr(.013,20,14),M,0,-.068,ve/2+.014,H)):d(xn.w-.02,xn.h-.02,xn.d,.008,v.blank?$i:Ci,0,0,0,H),u(new bi(xn.w-.022,xn.h-.03),Ae,0,0,ve/2+.0012,H).castShadow=!1,H.position.copy(Ke.position),A={cart:v,g:H,art:Ae,hit:g("cart:"+v.id,v.name,xn.w,xn.h,ve+.02,0,0,0,H),state:"shelf",home:null,t:1,match:!0,up:0,size:1},A.hit.userData.off=!0,lt.set(v.id,A),k(A),A}function $({name:v,items:A,drawer:H,many:Ae}){Fr(Math.max(6,Math.ceil(A.length/Zh)));let ve=zn(ws),K=new Map([...lt].map(([je,Ee])=>[je,Ee.home])),le=Sn;ns.map?.dispose(),ns.map=ri(_g(v,Ae>1)),ns.needsUpdate=!0;for(let je of Ur)je.userData.off=Ae<2;for(let je of lt.values())je.home=null,je.deep=!1;A.forEach((je,Ee)=>{Y(je).home=S(Ee,A.length,Zh,ve).add(Ke.position)});let Ge=H&&lt.get(H.id)?.home;if(Sn=H?.id??null,Hn.userData.off=!H,Qt&&(Ms(Qt,r),Qt=null),H){let je=H.items.length,Ee=je>15?Zh:Math.max(3,Math.min(5,je)),It=Math.max(1,Math.ceil(je/Ee)),Wt=Ee*fi+.05,ss=zn(It);Qt=new Ht,Qt.position.copy(Ke.position),Qt.position.z+=.24,r.add(Qt),h(Wt,ss,.012,Ri,0,0,-.03,Qt);for(let ma of[-1,1])h(.02,ss+.04,.07,di,ma*(Wt+.02)/2,0,0,Qt),h(Wt+.04,.02,.07,di,0,ma*(ss+.02)/2,0,Qt);H.items.forEach((ma,Zl)=>{let Kl=Y(ma);Kl.home=S(Zl,je,Ee,ss).add(Qt.position),Kl.deep=!0})}for(let[je,Ee]of lt){if(Ee.hit.userData.off=Ee.state==="shelf"&&(!Ee.home||!!H&&!Ee.deep),Ee.state!=="shelf")continue;let It=K.get(je);if(Ee.home&&!It)Ee.deep&&Ge&&Sn!==le?(Ee.path=[Ge.clone(),null],Ee.t=an.matches?1:0):(Ee.t=1,Ee.size=an.matches?1:.7);else if(Ee.home&&It&&It.distanceTo(Ee.home)>.001)Ee.path=[Ee.g.position.clone(),null],Ee.t=an.matches?1:0;else if(!Ee.home&&It){let Wt=!H&&le&&Ee.wasDeep&&lt.get(le)?.home;Wt&&!an.matches?(Ee.path=[Ee.g.position.clone(),Wt.clone()],Ee.t=0):(Ee.t=1,Ee.art.map?.dispose())}}for(let je of lt.values())je.wasDeep=je.deep}function W(v){let A=lt.get(v);A&&(Ms(A.g,r),A.art.map?.dispose(),A.art.dispose(),c.splice(c.indexOf(A.hit),1),lt.delete(v))}let pe=Ct(-.04,.36+.03+.18,1.02-.02-.085),Fe=pe.clone().add(Ct(0,.3,0)),Ve=new En,Xe=new En().setFromEuler(new pn(-.12,0,0));function it(v,A){let H=lt.get(v);!H||H.state===A||(H.path=[H.g.position.clone(),...A==="slot"?[Fe,pe]:H.state==="slot"?[Fe,null]:[null]],H.state=A,H.t=an.matches?1:0,H.hit.userData.off=A==="shelf"&&(!H.home||!!Sn&&!H.deep))}let ut=v=>v.state==="held"?Qe():v.state==="slot"?pe:v.home??Ke.position,Qe=()=>{let v=Ft("shelf");return v.eye.clone().lerp(v.at,.5)},xt=1,Dt=1,Ut=0,_t=0,Et="couch",et=null,zt=null,yt=1,pi=Ct(0,0,0),hn=Ct(0,0,0),qt=Ct(0,1,4),Pi=Ct(0,1,0);function Ft(v){let A=(xt-_t)/Math.max(1,Dt-Ut),H={...Jh[v],...A<.95?Jh[v].tall:{}},Ae=Math.tan(a.fov*Math.PI/360),ve=Math.max(H.high/2/Ae,H.wide/2/(Ae*A));return{at:H.at,eye:H.at.clone().add(H.from.clone().normalize().multiplyScalar(ve)),still:H.still}}function li(){let v=Ut,A=innerWidth,H=innerHeight;xt=A,Dt=H,s.setPixelRatio(Math.min(devicePixelRatio,2)),s.setSize(A,H,!1);let Ae=Math.max(120,H-v);if(a.aspect=(A-_t)/Ae,a.setViewOffset(A-_t,Ae,0,0,A,H),yt>=1){let ve=Ft(Et);qt.copy(ve.eye),Pi.copy(ve.at)}}function Pt(v){v!==Et&&(Et=v,et={eye:qt.clone(),aim:Pi.clone()},yt=an.matches?1:0)}addEventListener("resize",li),li();let ei=new ml,Nt=new Ce,mi=null,Ii=()=>{},Ro=()=>{},$l=v=>(Nt.set(v.clientX/innerWidth*2-1,1-v.clientY/innerHeight*2),ei.setFromCamera(Nt,a),ei.intersectObjects(c.filter(A=>!A.userData.off),!1)[0]?.object.userData??null);i.addEventListener("pointermove",v=>{pi.set(v.clientX/innerWidth*2-1,1-v.clientY/innerHeight*2,0),v.pointerType==="mouse"&&(mi=$l(v),i.style.cursor=mi?"pointer":"",Ro(mi,v.clientX,v.clientY))}),i.addEventListener("pointerleave",()=>{mi=null,Ro(null)});let Po=v=>/^(switch|joy):/.test(v?.act??""),_d=()=>{let v=tt.localToWorld(Ct(0,.07,0)).project(a);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};addEventListener("pointermove",v=>{let A=Ji?.hit?.act??"";if(!A.startsWith("joy:")||A==="joy:fire"||Math.hypot(v.clientX-Ji.x,v.clientY-Ji.y)<14)return;let[H,Ae]=_d(),ve=v.clientX-H,K=v.clientY-Ae,le="joy:"+(Math.abs(ve)>Math.abs(K)?ve<0?"left":"right":K<0?"up":"down");le!==A&&(Ii(A,!1),Ji.hit={act:le},Ii(le,!0))}),addEventListener("pointercancel",()=>{Po(Ji?.hit)&&Ii(Ji.hit.act,!1),Ji=null});let Ji=null;i.addEventListener("pointerdown",v=>{Ji={x:v.clientX,y:v.clientY,hit:$l(v)},Po(Ji.hit)&&Ii(Ji.hit.act,!0)}),addEventListener("pointerup",v=>{let A=Ji;Ji=null,A?.hit&&(Po(A.hit)?Ii(A.hit.act,!1):Math.hypot(v.clientX-A.x,v.clientY-A.y)<12&&Ii(A.hit.act))});let bt={on:"tv",channel:4,volume:.7,power:0,wanted:1,snow:0,sound:0,night:!1,play:!1,joy:{x:0,y:0,fire:!1}},Io=si(4,3)[0].getContext("2d",{willReadFrequently:!0}),Jl=new Tt("#888"),Zi=new Tt,Js=performance.now(),_=0,L=.4,O=(v,A,H)=>v+(A-v)*Math.min(1,H);return s.setAnimationLoop(v=>{if(bt.rest)return;let A=Math.min(.1,(v-Js)/1e3);Js=v;for(let K of o)K(A);if(bt.power=an.matches?bt.wanted:bt.wanted>bt.power?Math.min(1,bt.power+A*2.2):Math.max(0,bt.power-A*2.4),bt.snow=Math.max(0,bt.snow-A*1.6),De.uniforms.power.value=bt.power,De.uniforms.snow.value=an.matches?0:Math.min(1,bt.snow),De.uniforms.time.value=v/1e3%100,De.uniforms.bar.value=O(De.uniforms.bar.value,bt.bar?1:0,A*4),De.uniforms.noise.value=O(De.uniforms.noise.value,bt.noise?1:0,A*4),De.uniforms.grey.value=O(De.uniforms.grey.value,bt.grey?1:0,A*6),bt.power>0&&(gt.needsUpdate=!0),te.needsUpdate=!0,v-_>90&&bt.power>0){_=v,Io.drawImage(e,0,0,4,3);let K=Io.getImageData(0,0,4,3).data,le=0,Ge=0,je=0;for(let Ee=0;Ee<48;Ee+=4)le+=K[Ee],Ge+=K[Ee+1],je+=K[Ee+2];Zi.setRGB(le/3060,Ge/3060,je/3060,Di),bt.grey&&Zi.setScalar(Zi.r*.2126+Zi.g*.7152+Zi.b*.0722),L=Math.max(Zi.r,Zi.g,Zi.b),L>.001&&Zi.multiplyScalar(1/L)}Jl.lerp(Zi,Math.min(1,A*5)),We.color.copy(Jl),We.intensity=O(We.intensity,bt.power*(.35+Math.sqrt(L)*(bt.night?4.6:3)),A*5);let H=bt.night?.05:1;xe.intensity=O(xe.intensity,9*H,A*4),mt.intensity=O(mt.intensity,Et==="shelf"?9:5*H,A*4),He.intensity=O(He.intensity,1.6*(bt.night?0:1),A*4),me.intensity=O(me.intensity,bt.night?.13:.55,A*4),ge.emissiveIntensity=O(ge.emissiveIntensity,bt.night?.02:.9,A*5);let Ae=bt.on==="radio";At.intensity=O(At.intensity,Ae?.7+bt.sound*1.4:.05,A*6),Ie.rotation.z=O(Ie.rotation.z,Ae?-1.2:.9,A*5),bt.channel!==Me&&(Me=bt.channel,ue.map?.dispose(),ue.map=ri(dg(n,Me)),ue.needsUpdate=!0),Z[0].rotation.z=O(Z[0].rotation.z,n.find(K=>K.n===Me)?.turn??0,A*10),Z[1].rotation.z=O(Z[1].rotation.z,2.2-bt.volume*4.4,A*10),Oe.position.x=O(Oe.position.x,pt[bt.on],A*14);for(let K of nt){let le=(v/1500+K.userData.i/3)%1;K.scale.setScalar(.85+le*.35),K.material.opacity=bt.play&&Ae&&!an.matches?Math.sin(le*Math.PI)*(.3+Math.min(.7,bt.sound*3)):0}for(let K of Object.values(Te))K.lever.rotation.x=O(K.lever.rotation.x,K.to,A*25);let ve={z:-bt.joy.x*.34,x:-bt.joy.y*.34};for(let K of["x","z"]){if(an.matches)z[K]=ve[K];else for(let le=0;le<4;le++)z["v"+K]+=((ve[K]-z[K])*900-z["v"+K]*(ve[K]?30:9))*(A/4),z[K]+=z["v"+K]*(A/4);z[K]=Math.max(-.5,Math.min(.5,z[K])),x.rotation[K]=z[K]}T.position.y=bt.joy.fire?.049:.056;for(let K of V){let{x:le,y:Ge}=bt.joy,je={up:Ge>0,down:Ge<0,left:le<0,right:le>0}[K.userData.id],Ee=mi?.act.startsWith("joy:");K.material.opacity=O(K.material.opacity,je||mi?.act==="joy:"+K.userData.id?1:Ee?.45:0,A*14),K.material.color.set(je?"#ff6a3c":"#ffd891")}G=an.matches?+!!bt.shut:O(G,bt.shut?1:0,A*3.2);for(let K of w){let le=K.userData.s,Ge=.34+G*.37;K.scale.x=Ge/.34,K.position.x=-1.72+le*(.69-Ge/2)}I.intensity=O(I.intensity,q*(1-G)*(bt.night?1.5:.7),A*4),ce.visible&&ce.scale.setScalar(O(ce.scale.x,1,A*5));for(let K of lt.values()){if(K.g.visible=K.state!=="shelf"||!!K.home||K.t<1,!K.g.visible)continue;K.size=O(K.size,1,A*9),K.g.scale.setScalar(K.size);let le=ut(K);if(K.t<1){K.t=Math.min(1,K.t+A/(K.path.length>2?1.5:.65));let Ge=K.path.length-1,je=K.t*Ge,Ee=Math.min(Ge-1,Math.floor(je));K.g.position.lerpVectors(K.path[Ee]??le,K.path[Ee+1]??le,xg(je-Ee))}else{let Ge=K.state==="shelf"&&(mi?.act==="cart:"+K.cart.id||K.pick)?.09:0;K.up=O(K.up,Ge,A*12),K.g.position.copy(le),K.g.position.z+=K.up}K.state==="held"&&!an.matches?K.g.rotation.y=Math.sin(v/1100)*.13:K.g.quaternion.slerp(K.state==="slot"?Xe:Ve,Math.min(1,A*8)),K.dim=O(K.dim??1,K.state!=="shelf"?1:K.match?Sn&&!K.deep?.22:1:.13,A*8),K.art.color.setScalar(K.dim),K.art.emissiveIntensity=O(K.art.emissiveIntensity,K.state==="held"?.6:.1*K.dim,A*6)}if(yt<1){yt=Math.min(1,yt+A/1.1);let K=Ft(Et),le=xg(yt);qt.lerpVectors(et.eye,K.eye,le),Pi.lerpVectors(et.aim,K.at,le)}else{let K=Ft(Et);qt.copy(K.eye),Pi.copy(K.at)}hn.lerp(an.matches||Jh[Et].still?Ct(0,0,0):pi,Math.min(1,A*3)),a.position.copy(qt),a.position.x+=hn.x*.1,a.position.y+=hn.y*.05,a.lookAt(Pi),s.render(r,a)}),{state:bt,look:Pt,arrange:$,made:Y,forget:W,send:it,get view(){return Et},act:v=>Ii=v,over:v=>Ro=v,foot:v=>{Math.abs(v-Ut)>2&&(Ut=v,li())},every:v=>o.push(v),flip:(v,A)=>Te[v].to=A?.42:-.42,power:v=>ft.material.color.set(v?"#ff3b22":"#3a0a06"),side:v=>{v!==_t&&(_t=v,et={eye:qt.clone(),aim:Pi.clone()},li(),yt=an.matches?1:.35)},booklet:v=>{ce.visible=!!v,v&&(ne.map?.dispose(),ne.map=ri(ug(v,Se)),ne.needsUpdate=!0,ce.scale.setScalar(.01))},dress:v=>{Se=v;for(let A of lt.values())!A.cart.own&&!A.cart.drawer&&k(A)},show:v=>{for(let[A,H]of lt)H.match=!v||v.has(A)},point:v=>{for(let[A,H]of lt)H.pick=A===v},where:v=>{let A=c.find(Ae=>Ae.userData.act===v),H=A.getWorldPosition(Ct(0,0,0)).project(a);return[(H.x+1)/2*innerWidth,(1-H.y)/2*innerHeight]},info:()=>s.info.render}}var Kh=(i,e,t,n,s,r=1)=>{let a=n+s+t*i/8;return{wide:i,lines:e,tall:t,paper:n,inks:s,turns:r,row:a,size:a*e/t*r}},vg={"two-tone":Kh(96,116,2,1,1),"four-own":Kh(96,116,2,1,1,2),"fine-cells":Kh(80,96,1,0,10),"fine-four":Kh(80,96,1,0,10,2)},qf=3579545/3/152;function bg(i,e,t,n,s){let r=0,a=Math.floor(s/i.tall)*i.row,o=s%i.tall*i.wide+n;for(let c=0;c<2;c++){let l=t+c%i.turns*(i.size/i.turns)+a,u=i.paper?e[l]>>1:0,h=e[l+i.paper+i.inks+(o>>3)]>>7-(o&7)&1;r=r*16384+(h?e[l+i.paper+(n>>3)%i.inks]>>1:u)*128+u}return r}var QE=i=>[i>>21,i>>14&127,i>>7&127,i&127];function Sg(i){let e=i.map(n=>n.map(s=>(s/255)**2.2)),t=new Map;return n=>{let s=t.get(n);if(!s){let r=QE(n);t.size>1e5&&t.clear(),t.set(n,s=[0,1,2].map(a=>Math.round(255*(r.reduce((o,c)=>o+e[c][a],0)/4)**(1/2.2))))}return s}}var wl=864e5,Ml=36e5;function Qh({rate:i,zone:e,sessions:t,films:n},s){let r=((s+e*Ml)%wl+wl)%wl,a=t.length-1;t.forEach((d,g)=>{r>=d.from*Ml&&(a=g)}),r<t[0].from*Ml&&(a=t.length-1);let o=t[a],c=(r-o.from*Ml+wl)%wl,l=s-c+((t[(a+1)%t.length].from-o.from+24)%24||24)*Ml,u=o.films.reduce((d,g)=>d+n[g].pictures,0),h=Math.floor(c/1e3*i),f=h%u;for(let d=0;d<o.films.length;d++){let g=o.films[d];if(f<n[g].pictures)return{film:g,picture:f,place:d,session:a,ends:l,next:o.films[(d+1)%o.films.length],turn:`${a}:${h-f}`};f-=n[g].pictures}}var wg=[[0,0,0],[74,74,74],[111,111,111],[142,142,142],[170,170,170],[192,192,192],[214,214,214],[236,236,236],[72,72,0],[105,105,15],[134,134,29],[162,162,42],[187,187,53],[210,210,64],[232,232,74],[252,252,84],[124,44,0],[144,72,17],[162,98,33],[180,122,48],[195,144,61],[210,164,74],[223,183,85],[236,200,96],[144,28,0],[163,57,21],[181,83,40],[198,108,58],[213,130,74],[227,151,89],[240,170,103],[252,188,116],[148,0,0],[167,26,26],[184,50,50],[200,72,72],[214,92,92],[228,111,111],[240,128,128],[252,144,144],[132,0,100],[151,25,122],[168,48,143],[184,70,162],[198,89,179],[212,108,195],[224,124,210],[236,140,224],[80,0,132],[104,25,154],[125,48,173],[146,70,192],[164,89,208],[181,108,224],[197,124,238],[212,140,252],[20,0,144],[51,26,163],[78,50,181],[104,72,198],[127,92,213],[149,111,227],[169,128,240],[188,144,252],[0,0,148],[24,26,167],[45,50,184],[66,72,200],[84,92,214],[101,111,228],[117,128,240],[132,144,252],[0,28,136],[24,59,157],[45,87,176],[66,114,194],[84,138,210],[101,160,225],[117,181,239],[132,200,252],[0,48,100],[24,80,128],[45,109,152],[66,136,176],[84,160,197],[101,183,217],[117,204,235],[132,224,252],[0,64,48],[24,98,78],[45,129,105],[66,158,130],[84,184,153],[101,209,174],[117,231,194],[132,252,212],[0,68,0],[26,102,26],[50,132,50],[72,160,72],[92,186,92],[111,210,111],[128,232,128],[144,252,144],[20,60,0],[53,95,24],[82,126,45],[110,156,66],[135,183,84],[158,208,101],[180,231,117],[200,252,132],[48,56,0],[80,89,22],[109,118,43],[136,146,62],[160,171,79],[183,194,95],[204,216,110],[224,236,124],[72,44,0],[105,77,20],[134,106,38],[162,134,56],[187,159,71],[210,182,86],[232,204,99],[252,224,112]];function Mg(){let i=document.createElement("video");i.playsInline=i.muted=!0,i.crossOrigin="anonymous",i.preload="auto";let e="",t=0,n=0,s=!1;return{video:i,keep(r,a,o){let c=performance.now();if((r!==e||i.error&&c-t>3e3)&&(e=r,t=c,n=0,i.src=r),i.error||(o&&(i.volume=o),i.muted===!!o&&(i.muted=!o),i.paused&&!i.ended&&!s&&(s=!0,i.play().catch(()=>{i.muted=!0}).finally(()=>{setTimeout(()=>s=!1,300)})),i.readyState<1))return!1;let l=a-i.currentTime;if(Math.abs(l)>.6)!i.seeking&&c-n>1500&&a<i.duration-.1&&(n=c,i.currentTime=Math.max(0,a+.1));else{let u=Math.abs(l)>.05?1+Math.max(-.06,Math.min(.06,l/3)):1;i.playbackRate!==u&&(i.playbackRate=u)}return i.readyState>1&&!i.seeking},stop(){e&&(e="",i.pause(),i.removeAttribute("src"),i.load())}}}var no="https://picture-house.retroverse.studio",us=[{n:3,label:"2/3",name:"Games"},{n:4,look:"two-tone",name:"Two-tone"},{n:5,look:"four-own",name:"Four-tone"},{n:6,look:"fine-cells",name:"Fine cells"},{n:7,look:"fine-four",name:"Fine cells, four tones"},{n:8,look:"test-card",name:"Test card"},{n:9,look:"film",name:"Original"}],tu=new Image;tu.src="testcard.png";var ra=()=>na==="test-card",iu=Mg(),$f=i=>na==="film"&&!!i?.original,Cg=()=>Ig(na==="film"?"fine-cells":na),Rg=0,Pg=i=>!Gt?.screens?.length||Gt.screens.some(e=>e.id===i),eT={"four-own":"two-tone","fine-four":"fine-cells"},Ig=i=>Pg(i)?i:eT[i]??i,Dg=i=>i==="fine-cells"&&!Pg(i)?"moviecart":i,Lg=()=>{let i=_r();return!i||!$f(i.film)?(iu.stop(),!1):iu.keep(`${no}/originals/${i.film.id}.mp4?v=${sa}`,(i.picture+El()%864e5/1e3*Gt.rate%1)/Gt.rate,Rg)},Fg=(i,e)=>{Rg=e,i?Lg():iu.stop()},na="two-tone",Jf=i=>{na=i},Ug=()=>na,Ng=i=>i==="test-card"?"Colour bars, greys and a circle, for setting up your television. Drawn by an Atari 2600.":i==="film"?"The film itself, as it was made, at the same moment as the other channels.":Gt?.screens?.find(e=>e.id===Dg(Ig(i)))?.about??"",jf=4,Og=240,tT=Sg(wg),Gt=null,Bg=0,mr=null,sa=null,eu="",ea=null,pr=new Map,io=document.createElement("canvas"),Eg=io.getContext("2d"),ta=new Map,El=()=>Date.now()+Bg;async function kg(){let i=async s=>{let r=await fetch(no+s,{cache:"no-store"});if(!r.ok)throw new Error(s+" "+r.status);return r.json()},e=Date.now(),t=await i("/now"),n=Date.now();if(Bg=t.time-(e+n)/2,sa!==t.version){let s=await i("/programme.json");Gt={...s,zone:s.zone.hours},sa=t.version,ta.clear(),pr.clear(),ia()}}function zg(i){if(!pr.has(i)){let e={data:null};pr.set(i,e),pr.size>10&&pr.delete(pr.keys().next().value),fetch(no+i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).then(t=>{e.data=new Uint8Array(t)}).catch(()=>setTimeout(()=>pr.delete(i),3e3))}return pr.get(i).data}var Xf=(i,e)=>zg(`/reels/${Dg(Cg())}/${i.id}.reel?from=${e-e%Og}&v=${sa}`),Tg=i=>zg(`/reels/sound/${i.id}.snd?v=${sa}`),nu=i=>i.title+(i.year&&!i.guide?`, ${i.year}`:"");function _r(){if(!Gt)return null;let i=Qh(Gt,El()),e=Gt.films[i.film];return{film:e,next:Gt.films[i.next],picture:i.picture,left:(e.pictures-i.picture)/Gt.rate,show:Gt.sessions[i.session].name}}var Yf=null,Ag=null;async function Hg(){if(!Yf||Ag!==sa){let i=sa,e=await fetch(no+"/stories.json",{cache:"no-store"});if(!e.ok)throw new Error("stories "+e.status);Yf=await e.json(),Ag=i}return Yf}function Vg(i=14){if(!Gt)return[];let e=[],t=El();for(let n=0;n<i*3&&e.length<i;n++){let s=Qh(Gt,t),r=Gt.films[s.film],a=t-s.picture/Gt.rate*1e3,o=Math.min(s.ends,a+r.pictures/Gt.rate*1e3);(!r.guide||!e.length)&&e.push({film:r,starts:a,stops:o,show:Gt.sessions[s.session].name}),t=o+40}return e}function Gg(i,e,t){if(ra())return!tu.complete||!tu.naturalWidth?!1:(i.imageSmoothingEnabled=!1,i.fillStyle="#000",i.fillRect(0,0,e,t),i.drawImage(tu,0,t*.045,e,t*.91),!0);let n=_r(),s=vg[Cg()];if(!n)return!1;if($f(n.film))return Lg()?(i.imageSmoothingEnabled=!0,i.drawImage(iu.video,0,0,e,t),eu="",!0):!1;let r=Xf(n.film,n.picture),a=n.picture+8*Gt.rate;a<n.film.pictures?Xf(n.film,a):Xf(n.next,0);let o=na+n.film.id+":"+n.picture;if(r&&o!==eu){eu=o,(!ea||io.width!==s.wide||io.height!==s.lines)&&(io.width=s.wide,io.height=s.lines,ea=Eg.createImageData(s.wide,s.lines));for(let c=0,l=0;c<s.lines;c++)for(let u=0;u<s.wide;u++,l+=4){let h=tT(bg(s,r,n.picture%Og*s.size,u,c));ea.data[l]=h[0],ea.data[l+1]=h[1],ea.data[l+2]=h[2],ea.data[l+3]=255}Eg.putImageData(ea,0,0)}return eu?(i.imageSmoothingEnabled=!1,i.drawImage(io,0,0,e,t),!0):!1}function ia(){mr&&(mr.node.stop(),mr=null)}function iT(i,e,t){if(ta.has(e))return ta.get(e);let n=Math.floor((e.pictures/Gt.rate-jf)*qf),s=qf/i.sampleRate,r=i.createBuffer(1,Math.floor(n/s),i.sampleRate),a=r.getChannelData(0);for(let o=0;o<a.length;o++){let c=Math.floor(o*s);a[o]=((t[c>>1]>>(c&1?0:4)&15)-7.5)/7.5}return ta.size>3&&ta.delete(ta.keys().next().value),ta.set(e,r),r}function Wg(i,e){if(!Gt||i?.state!=="running")return ia();let t=Qh(Gt,El()),n=Gt.films[t.film],s=Gt.films[t.next];if($f(n))return ia();s.sound&&Tg(s);let r=(t.picture+El()%864e5/1e3*Gt.rate%1)/Gt.rate-jf;mr&&(mr.film!==n||Math.abs(i.currentTime-mr.from-r)>.12)&&ia();let a=n.sound&&Tg(n);if(mr||!a||r>n.pictures/Gt.rate-jf-.1)return;let o=i.createBufferSource();o.buffer=iT(i,n,a),o.connect(e),o.start(i.currentTime+Math.max(0,-r),Math.max(0,r)),mr={film:n,from:i.currentTime-r,node:o}}var Tl=["Swirl","Silk","Julia","Mandala","Ribbons","Deep dive","Lava lamp"];var qg=[0,.7,.8,.45,0,.8,.35],Al=512,sT=`#version 300 es
in vec2 at; out vec2 uv; void main() { uv = at * .5 + .5; gl_Position = vec4(at, 0., 1.); }`,Xg=`#version 300 es
precision highp float; in vec2 uv; out vec4 ink; uniform sampler2D before, sound; uniform vec2 size; uniform float t, bass, mid, high, beat, soft, drift, melt, k, folds; uniform int a, b;
#define TAU 6.2831853
float wave(float x) { return texture(sound, vec2(x, .5)).r; }
float ends(float x) { return smoothstep(0., .12, x) * smoothstep(1., .88, x); }
mat2 turn(float x) { float c = cos(x), s = sin(x); return mat2(c, -s, s, c); }
vec3 pal(float x) { return mix(vec3(.5), vec3(.76, .72, .78), soft) + mix(.5, .24, soft) * cos(TAU * (x + vec3(0., .33, .67) + drift)); }`,rT=`${Xg}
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
void main() { vec2 p = (uv * 2. - 1.) * vec2(size.x / size.y, 1.); vec3 c = one(a, p); if (melt > 0.) c = mix(c, one(b, p), melt); ink = vec4(clamp(c, 0., 1.), 1.); }`,aT=`${Xg} uniform float scope;
void main() {
  vec3 c = texture(before, uv).rgb; float y = wave(uv.x) * .42 * ends(uv.x), rise = (wave(uv.x + .004) * ends(uv.x + .004) - wave(uv.x - .004) * ends(uv.x - .004)) * .42 / (.016 * size.x / size.y), d = abs(uv.y * 2. - 1. - y) / sqrt(1. + rise * rise);
  c = mix(c, vec3(1., .98, .94), clamp(smoothstep(.009, .003, d) * .95 + .008 / (d + .012) * .55, 0., 1.) * scope); c *= 1. - .3 * dot(uv - .5, uv - .5) * 2.;
  ink = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + fract(t)) * 43758.5453) - .5) / 160., 1.);
}`;function Yg(i,e){let t=i.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!t)return null;let n=matchMedia("(prefers-reduced-motion: reduce)"),s=!!t.getExtension("EXT_color_buffer_float")||!!t.getExtension("EXT_color_buffer_half_float"),r=De=>{let We=t.createProgram();for(let[te,ye]of[[t.VERTEX_SHADER,sT],[t.FRAGMENT_SHADER,De]]){let Ie=t.createShader(te);if(t.shaderSource(Ie,ye),t.compileShader(Ie),!t.getShaderParameter(Ie,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(Ie));t.attachShader(We,Ie)}t.bindAttribLocation(We,0,"at"),t.linkProgram(We);let X={};return{p:We,at:te=>X[te]??=t.getUniformLocation(We,te)}},a=r(rT),o=r(aT);t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let c=()=>{let De=t.createTexture();t.bindTexture(t.TEXTURE_2D,De);for(let[We,X]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,We,X);return De},l=new Float32Array(Al),u=c(),h=[0,1].map(()=>({x:c(),f:t.createFramebuffer()})),f=new Uint8Array(1024),d=new Uint8Array(512),g=1,y=0,m=0,p=0,C=0,M=Math.random()*200,b=Math.random(),D=0,P=0,U=0,F=.3,E=0,w=1.5,I=0,G=0,q=0,Q=0,j=6,Z=0,ue=()=>{};function ee(){let De=Math.min(devicePixelRatio||1,2),We=Math.round(innerWidth*De),X=Math.round(innerHeight*De);(i.width!==We||i.height!==X)&&(i.width=We,i.height=X);let te=Math.min(1,1500/Math.max(We,X))*g,ye=Math.max(2,Math.round(We*te)),Ie=Math.max(2,Math.round(X*te));if(!(ye===y&&Ie===m)){y=ye,m=Ie;for(let{x:Ne,f:nt}of h)t.bindTexture(t.TEXTURE_2D,Ne),s?t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,y,m,0,t.RGBA,t.HALF_FLOAT,null):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,y,m,0,t.RGBA,t.UNSIGNED_BYTE,null),t.bindFramebuffer(t.FRAMEBUFFER,nt),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ne,0),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT)}}function Me(De,We){let X=e(),te=(J,ae,oe,se)=>J+(ae-J)*(1-Math.exp(-De*(ae>J?oe:se))),ye=.25+.15*Math.sin(We*.9),Ie=.25+.1*Math.sin(We*.61),Ne=.15;if(X){X.getByteTimeDomainData(f),X.getByteFrequencyData(d);let J=(ae,oe)=>{let se=0;for(let _e=ae;_e<oe;_e++)se+=d[_e];return se/(oe-ae)/255};ye=J(1,6),Ie=J(6,60),Ne=J(60,220)}let nt=0,At=.02;if(X){for(let J=1;J<480;J++)if(f[J-1]<128&&f[J]>=128){nt=J;break}for(let J of f)At=Math.max(At,Math.abs(J-128)/128);w+=(Math.min(7,.8/At)-w)*Math.min(1,De*3)}let R=Array.from({length:Al},(J,ae)=>X?(f[nt+ae]-128)/128*w:.35*Math.sin(ae*.05+We*1.4)*Math.sin(ae*.011-We*.5));for(let J=0;J<Al;J++){let ae=0,oe=0;for(let se=Math.max(0,J-11);se<=Math.min(Al-1,J+11);se++)ae+=R[se],oe++;l[J]+=(ae/oe-l[J])*(1-Math.exp(-De*16))}F=te(F,ye,.8,.8),E=te(E,Math.max(0,Math.min(1,(ye-F)*5)),9,2.5),D=te(D,ye,8,3),P=te(P,Ie,6,3),U=te(U,Ne,6,3)}function Ue(De,We,X){t.useProgram(De.p),t.bindFramebuffer(t.FRAMEBUFFER,We?.f??null);let[te,ye]=We?[y,m]:[i.width,i.height];t.viewport(0,0,te,ye),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,u),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,X.x),t.uniform1i(De.at("before"),0),t.uniform1i(De.at("sound"),1),t.uniform2f(De.at("size"),te,ye);let Ie=q*q*(3-2*q),Ne={t:M,bass:D,mid:P,high:U,beat:E,drift:b,folds:j,melt:Ie,k:Math.min(3,Pe*60),soft:.5+.5*Math.sin(M*.045),scope:qg[I]*(1-Ie)+qg[G]*Ie};for(let nt in Ne)t.uniform1f(De.at(nt),Ne[nt]);t.uniform1i(De.at("a"),I),t.uniform1i(De.at("b"),G),t.drawArrays(t.TRIANGLES,0,3)}let Pe=1/60;function st(De){p=requestAnimationFrame(st);let We=(De-C)/1e3;C=De,Pe=Math.min(.1,Math.max(.001,We)),ee(),Me(Pe,De/1e3);let X=n.matches?.3:1;M+=Pe*X*(.55+1.1*P+.5*E),b+=Pe*X*(.008+.02*E),Z=We>.024&&We<.5?Z+1:Math.max(0,Z-.5),Z>40&&g>.35&&(g*=.75,Z=0),Q+=Pe,q>0||G!==I?(q=Math.min(1,q+Pe/4),q>=1&&(I=G,q=0,Q=0)):Q>26&&gt(0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,u),t.texImage2D(t.TEXTURE_2D,0,t.R16F,Al,1,0,t.RED,t.FLOAT,l),Ue(a,h[1],h[0]),h.reverse(),Ue(o,null,h[0])}function gt(De){q>.5&&(I=G);let We=Tl.length;if(G=De?(G+De+We)%We:(I+1+Math.floor(Math.random()*(We-1)))%We,G===I){q=0;return}q=.001,G===3&&(j=[5,6,8,10][Math.floor(Math.random()*4)]),ue(Tl[G])}return{next:gt,start(De){ue=De,!p&&(C=performance.now(),Q=0,Z=0,p=requestAnimationFrame(st),ue(Tl[G]))},stop(){cancelAnimationFrame(p),p=0},set(De){I=G=De,q=0,Q=0,ue(Tl[De])},state:()=>({name:Tl[G],running:!!p,fine:g,wide:y,bass:D,mid:P,beat:E,melt:q})}}var $g="https://radio.retroverse.studio",Jg="https://switchbox-radio.retroverse.studio/",oT=[[2,"Test Pattern"],[6,"Breakfast"],[10,"Music"],[12,"Afternoon"],[18,"Cartridge Classics"],[21,"Late Night"]],Zf=36e5,yn=new Audio;yn.crossOrigin="anonymous";yn.preload="none";var on=null,aa=null,so=null,Rl=0,Pl=!1;async function Zg(){try{let i=await fetch($g+"/np/now-playing.json",{cache:"no-store"});if(!i.ok)throw 0;let e=await i.json();on=e.now&&Date.now()/1e3-e.now.started<1200?e:null}catch{on=null}return on}function su(i,e){return aa||(aa=i.createAnalyser(),aa.fftSize=1024,so=new Uint8Array(aa.fftSize),i.createMediaElementSource(yn).connect(aa).connect(e)),Pl=!0,yn.src=$g+"/live",yn.play().catch(()=>{Pl=!1})}function ru(){Pl=!1,yn.src&&(yn.pause(),yn.removeAttribute("src"),yn.load())}var Os=()=>Pl&&!yn.paused&&yn.readyState>2,au=()=>Pl&&!Os(),Kg=()=>Os()?aa:null,Qf=()=>Rl;function Qg(){let i=Math.floor((Date.now()+8*Zf)/864e5)*864e5-8*Zf,e=[0,1].flatMap(n=>oT.map(([s,r])=>({name:r,starts:i+(n*24+s)*Zf}))),t=e.findIndex(n=>n.starts>Date.now());return e.slice(t,t+3)}var jg='"Avenir Next Condensed", "Arial Narrow", Arial, sans-serif',Cl=0,Kf=1.5;function ex(i,e,t,n,s){if(i.fillStyle=s?"#1b0d02":"#0b0602",i.fillRect(0,0,e,t),i.textBaseline="middle",i.fillStyle=s?"#ffb43c":"#5b3510",i.font=`700 25px ${jg}`,i.fillText("SWITCHBOX RADIO",18,26),i.textAlign="right",i.fillText(s?Os()?(on?.show??"ON AIR").toUpperCase():au()?"TUNING IN":"READY":"OFF",e-18,26),i.textAlign="left",!s){Rl=0;return}let r=on?.now,a=r?[r.title,r.game].filter(Boolean).join("   \xB7   "):"The station is not answering";i.font=`800 42px ${jg}`,i.fillStyle="#ffd891";let o=i.measureText(a).width,c=e-36;i.save(),i.beginPath(),i.rect(18,44,c,56),i.clip(),o<=c?(Cl=0,i.fillText(a,18,73)):(Cl=(Cl+n*42)%(o+90),i.fillText(a,18-Cl,73),i.fillText(a,18-Cl+o+90,73)),i.restore(),i.strokeStyle="rgba(255,180,60,.16)",i.lineWidth=1,i.beginPath();for(let h=18;h<e;h+=43)i.moveTo(h,106),i.lineTo(h,t-10);for(let h of[106,142,t-14])i.moveTo(18,h),i.lineTo(e-18,h);i.stroke();let l=142,u=0;if(i.strokeStyle="#ffb43c",i.shadowColor="#ff8a1c",i.shadowBlur=9,i.lineWidth=3,i.beginPath(),Os()){aa.getByteTimeDomainData(so);let h=0;for(let g=1;g<400;g++)if(so[g-1]<128&&so[g]>=128){h=g;break}let f=560,d=.02;for(let g of so)d=Math.max(d,Math.abs(g-128)/128);Kf+=(Math.min(9,.85/d)-Kf)*.06;for(let g=0;g<f;g++){let y=(so[h+g]-128)/128;u+=y*y;let m=18+g/(f-1)*c,p=l-Math.max(-1,Math.min(1,y*Kf))*33;g?i.lineTo(m,p):i.moveTo(m,p)}Rl=Math.max(Math.sqrt(u/f),Rl*.9)}else Rl=0,i.moveTo(18,l),i.lineTo(e-18,l);i.stroke(),i.shadowBlur=0}var jm={};xd(jm,{flip:()=>Xl,isRunning:()=>Wm,pause:()=>To,press:()=>qm,resume:()=>ql,screen:()=>Gm,start:()=>Xm,stop:()=>Wl,volume:()=>Ym});var FP=yb(Wv(),1),UP=i=>{let e=i;for(;e&&typeof e!="function";)e=e.Stellerator??e.default;return e},NP=UP(FP),Vl=document.getElementById("tube"),OP=Vl.getContext.bind(Vl);Vl.getContext=(i,e)=>OP(i,{...e,preserveDrawingBuffer:!0});var Xv=new EventTarget,BP={left:37,right:39,up:38,down:40,fire:32,left2:74,right2:76,up2:73,down2:75,fire2:66},bs=null,Gl=!1,qv=Promise.resolve(),dd=i=>qv=qv.catch(()=>{}).then(i),Gm=Vl,Wm=()=>Gl,qm=(i,e)=>{let t=new Event(e?"keydown":"keyup");Object.assign(t,{keyCode:BP[i],shiftKey:!1,ctrlKey:!1,altKey:!1}),Xv.dispatchEvent(t)},Xm=(i,e,t,n,s="ntsc",r=!1)=>dd(async()=>{if(bs??=new NP(Vl,"emulator-worker.js",{keyboardTarget:Xv,fullscreenViaKeyboard:!1,pauseViaKeyboard:!1,resetViaKeyboard:!1,enableGamepad:!0,enableTouch:!1,tvEmulation:"composite",scalingMode:"qis",phosphorLevel:.5,scanlineLevel:0}),bs.setVolume(t),await bs.run(i,s,{...e&&{cartridgeType:e},...r&&s!=="ntsc"&&{frameStart:20}})==="error")throw bs.lastError()??new Error("The cartridge would not start.");Gl=!0,bs.resize();for(let o of["color","left","right"])Xl(o,n[o])}),Wl=()=>dd(async()=>{Gl=!1,await bs?.stop()}),To=()=>dd(()=>Gl&&bs.pause()),ql=()=>dd(()=>Gl&&bs.resume()),Ym=i=>bs?.setVolume(i);function Xl(i,e){let t=bs?.getControlPanel();t&&{color:()=>t.color().toggle(!e),left:()=>t.difficultyPlayer1().toggle(!e),right:()=>t.difficultyPlayer2().toggle(!e),select:()=>t.select().toggle(e),reset:()=>t.reset().toggle(e)}[i]?.()}var Dr="retroverse",$m="yours";var kP={"two-voices":"Two Voices","deep-six":"The Deep Six",labs:"Hands-on Labs",keepers:"Keepers"},zP=i=>"drawer-"+i,Ai=i=>i.startsWith("drawer-"),Yl=i=>i.startsWith("own-"),Ao=(i,e)=>typeof i=="string"&&i.trim()?i.trim().slice(0,40):e,Yv=(i,e)=>{let t=1;for(;e(i+t);)t++;return i+t},Yi=(i,e)=>i.shelves.find(t=>t.id===e);function Bn(i,e){let t=r=>i.shelves.find(a=>a.items.includes(r)),n=t(e);if(n)return{shelf:n.id,drawer:null};let s=Object.keys(i.drawers).find(r=>i.drawers[r].items.includes(e));return s?{shelf:t(s)?.id,drawer:s}:null}var jl=(i,e)=>e.drawer?i.drawers[e.drawer]:Yi(i,e.shelf),jv=i=>i.shelves.flatMap(e=>e.items.flatMap(t=>Ai(t)?i.drawers[t].items:[t]));function Ir(i,e){for(let t of[...i.shelves,...Object.values(i.drawers)])t.items=t.items.filter(n=>n!==e);i.hidden=i.hidden.filter(t=>t!==e)}function Co(i,e){let t={id:Yv("shelf-",n=>Yi(i,n)),name:Ao(e,"Shelf "+(i.shelves.length+1)),items:[]};return i.shelves.push(t),t}function Lr(i,e,t){let n=e.name.replace(/ \d+$/,""),s=+(e.name.match(/ (\d+)$/)?.[1]??1),r=e,a=s;for(;r.items.length>=47;){let o=`${n} ${++a}`;r=i.shelves.find(c=>c.name===o)??Co(i,o)}return r.items.push(t),r}function fd(i,e,t){Ir(i,e);let n=Yl(e)?$m:Dr,s=Yl(e)?"Your cartridges":"RetroVerse",r=t[e],a=r&&zP(r),o=()=>Yi(i,n)??i.shelves.find(c=>c.items.length<47)??Co(i,s);if(a&&(i.drawers[a]||(i.drawers[a]={name:kP[r]??r,items:[]},Lr(i,o(),a)),i.drawers[a].items.length<48)){i.drawers[a].items.push(e);return}Lr(i,o(),e)}var Jm=i=>Object.fromEntries(i.filter(e=>e.set).map(e=>[e.id,e.set])),Zm=(i,e=[])=>pd({shelves:[{id:Dr,name:"RetroVerse",items:[]},{id:$m,name:"Your cartridges",items:[]}],drawers:{},hidden:[]},i,e);function pd(i,e,t=[]){let n=new Set([...e.map(h=>h.id),...t]),s=new Set,r=Jm(e),a=h=>Array.isArray(h)?h:[],o=h=>a(h).filter(f=>n.has(f)&&!s.has(f)&&s.add(f)),c={shelves:[],drawers:{},hidden:o(i?.hidden)},l=i?.drawers&&typeof i.drawers=="object"?i.drawers:{},u=[];for(let h of a(i?.shelves)){if(!h||typeof h.id!="string"||Yi(c,h.id))continue;let f=[];for(let y of a(h.items))typeof y=="string"&&(Ai(y)?Object.hasOwn(l,y)&&l[y]&&!c.drawers[y]&&(c.drawers[y]={name:Ao(l[y].name,"Drawer"),items:o(l[y].items)},u.push(...c.drawers[y].items.splice(48)),f.push(y)):f.push(...o([y])));let d=f.splice(47),g={id:h.id,name:Ao(h.name,"Shelf"),items:f};c.shelves.push(g),d.length&&u.push(...d.map(y=>[y,g]))}c.shelves.length||c.shelves.push({id:Dr,name:"RetroVerse",items:[]});for(let h of u)Array.isArray(h)?Lr(c,h[1],h[0]):fd(c,h,r);for(let h of n)s.has(h)||fd(c,h,r);return c}var $v=(i,e)=>e.shelf!==Dr&&Yi(i,e.shelf)||Yi(i,$m)||i.shelves.find(t=>t.id!==Dr)||Co(i,"Your cartridges");function Jv(i,e,t){return Ir(i,e),Lr(i,t,e)}function Km(i,e,t){let n=Yv("drawer-own-",s=>i.drawers[s]);return i.drawers[n]={name:Ao(t,"Drawer"),items:[]},Lr(i,e,n),n}function Zv(i,e,t){let n=0;if(!Ai(t)){let r=Yi(i,t);if(!r)return e.length;for(let a of e)r.items.includes(a)||(Ir(i,a),Lr(i,r,a));return 0}let s=i.drawers[t];if(!s)return e.length;for(let r of e.filter(a=>a!==t)){let a=Ai(r)?[...i.drawers[r].items]:[r];for(let o of a)s.items.includes(o)||(s.items.length>=48?n++:(Ir(i,o),s.items.push(o)));Ai(r)&&!i.drawers[r].items.length&&(Ir(i,r),delete i.drawers[r])}return n}function Kv(i,e,t){let n=jl(i,t);n.items=[...n.items.filter(s=>e.includes(s)),...n.items.filter(s=>!e.includes(s))]}function Qv(i,e,t){let n=jl(i,e);n.items=[...n.items].sort((s,r)=>t(s).localeCompare(t(r),void 0,{numeric:!0,sensitivity:"base"}))}function eb(i,e){for(let t of e){let n=Ai(t)?[...i.drawers[t].items]:[t];Ir(i,t),Ai(t)&&delete i.drawers[t];for(let s of n)Ir(i,s),i.hidden.push(s)}}var Qm=(i,e,t)=>{for(let n of e)fd(i,n,Jm(t))},tb=(i,e)=>Ir(i,e);function ib(i,e,t){let n=Ai(e)?i.drawers[e]:Yi(i,e);n&&(n.name=Ao(t,n.name))}function nb(i,e,t){if(Ai(e)){let r=Yi(i,Bn(i,e).shelf),a=r.items.indexOf(e),o=i.drawers[e].items;r.items.splice(a,1,...o),delete i.drawers[e];for(let c of r.items.splice(47))Lr(i,r,c);return!0}if(i.shelves.length<2)return!1;let n=Yi(i,e);i.shelves=i.shelves.filter(r=>r!==n);let s=Jm(t);for(let r of n.items)Ai(r)?Lr(i,i.shelves[0],r):fd(i,r,s);return!0}var HP=i=>{let e="";for(let t=0;t<i.length;t+=32768)e+=String.fromCharCode(...i.subarray(t,t+32768));return btoa(e)},VP=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),e_=i=>i>=1024&&i<=1<<20;async function t_(i){return"own-"+[...new Uint8Array(await crypto.subtle.digest("SHA-256",i)).subarray(0,8)].map(t=>t.toString(16).padStart(2,"0")).join("")}var sb=(i,e)=>JSON.stringify({switchbox:1,saved:new Date().toISOString(),layout:i,roms:e.map(({id:t,name:n,bytes:s})=>({id:t,name:n,data:HP(s)}))});async function rb(i){let e;try{e=JSON.parse(i)}catch{throw new Error("not a shelf")}if(e?.switchbox!==1||!Array.isArray(e.layout?.shelves))throw new Error("not a shelf");let t=[],n=new Map;for(let a of Array.isArray(e.roms)?e.roms:[])try{let o=VP(a.data);if(!e_(o.length))continue;let c=await t_(o);typeof a.id=="string"&&n.set(a.id,c),t.push({id:c,name:Ao(a.name,"My cartridge"),bytes:o})}catch{}let s=a=>Array.isArray(a)?a.map(o=>n.get(o)??o):[];return{layout:{shelves:e.layout.shelves.map(a=>({...a,items:s(a?.items)})),drawers:Object.fromEntries(Object.entries(e.layout.drawers??{}).map(([a,o])=>[a,{...o,items:s(o?.items)}])),hidden:s(e.layout.hidden)},roms:t}}function ab(i){let e=i.replace(/\.[^.]*$/,"").replace(/_+/g," ").replace(/\s*[([].*$/,"");return/\s/.test(e.trim())||(e=e.replace(/-+/g," ")),e=e.replace(/^(.*), (The|A|An)$/i,"$2 $1").replace(/\s+/g," ").trim(),e.slice(0,40).trim()||"My cartridge"}var lb=null,cb=!1,ob=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)}),WP=()=>new Promise((i,e)=>{let t=indexedDB.open("switchbox",1);t.onupgradeneeded=()=>{t.result.createObjectStore("roms",{keyPath:"id"}),t.result.createObjectStore("things")},t.onsuccess=()=>i(t.result),t.onerror=t.onblocked=()=>e(t.error)}),i_=(i,e)=>new Promise((t,n)=>{if(!cb)return n(new Error("nothing is kept"));let s=lb.transaction(i,"readwrite");e(s.objectStore(i)),s.oncomplete=()=>t(),s.onerror=s.onabort=()=>n(s.error)});async function hb(){let i=new Promise((e,t)=>setTimeout(()=>t(new Error("too slow")),4e3));try{return await Promise.race([i,(async()=>{let e=await WP(),t=e.transaction(["roms","things"]),[n,s]=await Promise.all([ob(t.objectStore("roms").getAll()),ob(t.objectStore("things").get("layout"))]);return lb=e,{roms:n,layout:s}})()]).then(e=>(cb=!0,e))}catch(e){return console.warn("keep",e),{roms:[],layout:null}}}var ub=i=>i_("things",e=>e.put(i,"layout")),md=({id:i,name:e,bytes:t})=>i_("roms",n=>n.put({id:i,name:e,bytes:t})),db=i=>i_("roms",e=>e.delete(i)),n_=()=>navigator.storage?.persist?.().catch(()=>{});var Be=i=>document.getElementById(i),ie=(i,e="",t={},...n)=>{let s=Object.assign(document.createElement(i),{textContent:e},t);return n.length&&s.append(...n),s},Ss=i=>/^https:\/\//.test(i??"")?i:null,ji=(i,e)=>ie("a",i,{href:e,target:"_blank",rel:"noopener"}),wt=(i,e,t)=>ie("button",i,{type:"button",onclick:e,className:t?"main":""}),s_=i=>new Date(i).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),[XP,xi]=si(640,480),[YP,jP]=si(512,192),kn=Be("stage"),we;try{we=yg(kn,XP,YP,us)}catch(i){console.warn(i),document.body.classList.add("plain"),Be("flat").hidden=!1}we&&$P();function $P(){let i="tv",e=!1,t=.7,n=null,s=null,r=[],a=null,o=null,c=!1,l="",u=0,h=!1,f=!0,d=null,g="couch",y={color:!0,left:!1,right:!1};function m(){if(!n){n=new AudioContext,s={tv:n.createGain(),radio:n.createGain()};let _=n.createBiquadFilter();_.frequency.value=5e3,s.tv.connect(_).connect(n.destination),s.radio.connect(n.destination),C()}n.resume()}let p=()=>d==="trailer"||d==="tune"?0:t;function C(){we.state.volume=t,s&&(s.tv.gain.value=e?p()*.6:0,s.radio.gain.value=p()),Ym(p()*.7)}let M=null;function b(_){if(_&&!M){m();let L=n.createOscillator(),O=n.createGain();L.type="square",L.frequency.value=3579545/114/32,O.gain.value=.08,L.connect(O).connect(s.radio),L.start(),M=L}else!_&&M&&(M.stop(),M=null)}setInterval(()=>{M&&!(i==="tv"&&ra()&&f)&&(b(!1),F()),i==="tv"&&e&&f&&!ra()?Wg(n,s?.tv):ia(),Fg(i==="tv"&&f,e?p()*.6:0)},200);function D(_,L,O){Be("title").textContent!==_&&(Be("title").textContent=_),Be("about").textContent!==L&&(Be("about").textContent=L);let v=O.map(H=>H.textContent+(H.href??"")).join("|");if(Be("do").dataset.key===v)return;let A=[...Be("do").children].indexOf(document.activeElement);Be("do").dataset.key=v,Be("do").replaceChildren(...O),A>=0&&Be("do").children[Math.min(A,O.length-1)]?.focus()}let P=()=>["tv","radio","console"].includes(we.view)?wt("Sit back",()=>te("couch")):wt("Move closer",()=>te(i==="radio"?"radio":"tv")),U=_=>{let L=O=>(O??"").replace(/[?#].*$/,"").replace(/\/$/,"");return/^https:\/\/two-voices\./.test(_?.link??"")?r.find(O=>O.set==="two-voices"&&O.tags.includes(_.title))??r.find(O=>O.set==="two-voices"):r.find(O=>O.name===_?.game)??r.find(O=>O.page&&L(O.page)===L(_?.link))};function F(){d==="info"&&li()!==yt&&Nt(),document.body.dataset.on=i,document.body.dataset.view=we.view,Be("finder").hidden=!h||!!a,Be("now").hidden=Be("do").hidden=h&&!a,Be("switches").hidden=!(i==="games"&&o&&!h),Be("volume").hidden=h,Be("channels").hidden=i!=="tv"||h||!!a;for(let _ of Be("channels").children)_.setAttribute("aria-pressed",+_.dataset.n===we.state.channel);if(Be("pad").hidden=!(i==="games"&&o&&!h&&f&&!d&&matchMedia("(pointer: coarse)").matches),a)return D(a.name,a.line,[wt("Plug it in",()=>ft(a),!0),wt(a.manual?"Read the manual":"Controls",()=>Pt(a.manual?"manual":"controls")),...a.page?[ji("The game\u2019s page",a.page)]:[],wt(a.own?"Rename or move":"Move or hide",()=>{let _=a.id;fe(),$i(_)}),wt("Put it back",fe)]);if(!h){if(i==="radio"){let _=on?.now,L=U(_),O=Os()||au();return D(_?.title??"Switchbox Radio",_?[`${on.show}.`,_.about].filter(Boolean).join(" "):"The station is not answering just now.",[wt(O?"Radio off":"Radio on",()=>{O?ru():(m(),su(n,s.radio)),F()},!O),..._?[wt("About this song",()=>Pt("info"))]:[],wt("What\u2019s on",()=>Pt("radio")),wt("Full screen",Pe),...L?[wt(`Play ${L.name}`,()=>_e(L.id))]:[],P()])}if(i==="tv"&&f&&ra())return D("Test card",`Channel ${nt().n}. Colour bars, greys and a circle, drawn by an Atari 2600.`,[wt(M?"Tone off":"Tone on",()=>{b(!M),F()}),wt("About this card",()=>Pt("info")),wt("TV guide",()=>Pt("tv")),wt("Picture",()=>Pt("picture")),wt("Full screen",Pe),P()]);if(i==="tv"){let _=f&&_r();if(!_)return D(f?"Switchbox TV":"The television is off",l||(f?"Warming up\u2026":""),f?[]:[wt("Turn it on",()=>oe(!0),!0)]);let L=Math.ceil(_.left);return D(nu(_.film),`Channel ${nt().n}, ${nt().name}. ${_.show}. Next: ${_.next.title}, in ${Math.floor(L/60)}:${String(L%60).padStart(2,"0")}`,[wt(e?"Sound off":"Sound on",()=>{m(),e=!e,C(),F()},!e),..._.film.guide?[]:[wt("About this film",()=>Pt("info"))],wt("TV guide",()=>Pt("tv")),wt("Picture",()=>Pt("picture")),wt("Full screen",Pe),...Ss(_.film.page)?[ji("Watch the original",_.film.page)]:[],P()])}if(!o)return D("No cartridge",l||"Take one off the shelf.",[wt("Find a cartridge",()=>ye(),!0)]);D(o.name,l||(f?c?"Loading\u2026":matchMedia("(pointer: coarse)").matches?o.line:"Arrow keys move, Space fires. "+o.line:"The console is off."),[wt("Another cartridge",()=>ye(),!!l),...o.manual?[wt("Manual",()=>Pt("manual"))]:[],wt("Controls",()=>Pt("controls")),wt("Picture",()=>Pt("picture")),wt("Full screen",Pe),...we.view==="console"?[]:[wt("See the console",()=>te("console"))],P(),wt("Take it out",Te),...o.page?[ji("The game\u2019s page",o.page)]:[]])}}let E=!1;function w(_){E=_,document.body.classList.toggle("bare",_),Be("fold").textContent=_?"Show the bar":"Hide the bar",Be("fold").setAttribute("aria-expanded",!_),st()}Be("fold").onclick=_=>{w(!E),_.detail&&kn.focus({preventScroll:!0})};let I=!1,G=!1,q=0;function Q(_){_!=="shelf"&&$e(),I&&_!=="full"&&(I=!1,document.body.classList.remove("full","lit"),we.state.rest&&(we.state.rest=!1,j?.stop()),document.fullscreenElement&&document.exitFullscreen(),G=!1),we.look(_)}let j=null,Z=0,ue="",ee=()=>te(i==="radio"?"radio":"tv");function Me(){if(!I||i!=="radio")return;let _=on?.now;Be("song").textContent=_?.title??"Switchbox Radio",Be("song-from").textContent=[_?.game,ue].filter(Boolean).join("  \xB7  "),Be("sleeve").classList.add("up"),clearTimeout(Z),Z=setTimeout(()=>Be("sleeve").classList.remove("up"),6e3)}function Ue(){!Os()&&!au()&&(m(),su(n,s.radio));try{j??=Yg(Be("lights"),Kg)}catch(_){console.warn("patterns",_)}return j?(we.state.rest=!0,document.body.classList.add("lit"),j.start(_=>{ue=_,Me()}),!0):!1}Be("lights").addEventListener("click",()=>j?.next(1)),Be("next").onclick=()=>j?.next(1);async function Pe(){if(_t(),I=!0,i!=="radio")Q("full");else if(!Ue()){I=!1;return}document.body.classList.add("full"),st(),F(),kn.focus({preventScroll:!0});try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),G=!0,I||document.exitFullscreen()}catch{G=!1}}document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&G&&I&&ee()});function st(){document.body.classList.remove("idle"),clearTimeout(q),(I||E)&&(q=setTimeout(()=>(I||E)&&document.body.classList.add("idle"),2500))}addEventListener("pointermove",st),addEventListener("pointerdown",st),Be("leave").onclick=ee;let gt={ntsc:["NTSC","America and Japan. Our games are made for it."],pal:["PAL","Australia and most of Europe. The same game in other colours."],secam:["SECAM","France. The console could show only eight colours."]},De="ntsc";try{let _=JSON.parse(localStorage.getItem("picture")??"{}");we.state.bar=!!_.bar,we.state.noise=!!_.noise,we.state.grey=!!_.grey,gt[_.standard]&&(De=_.standard)}catch{}function We(){try{localStorage.setItem("picture",JSON.stringify({bar:we.state.bar,noise:we.state.noise,grey:we.state.grey,standard:De}))}catch{}}function X(){let _=(O,v,A)=>{let H=ie("input","",{type:"checkbox",checked:!!we.state[O],onchange:()=>{we.state[O]=H.checked,We()}});return ie("label","",{className:"pick"},H,ie("span","",{},ie("b",v),ie("small",A)))},L=([O,[v,A]])=>{let H=ie("input","",{type:"radio",name:"standard",checked:De===O,onchange:()=>{De=O,We(),i==="games"&&o&&f&&(we.state.snow=1.2,T(o))}});return ie("label","",{className:"pick"},H,ie("span","",{},ie("b",v),ie("small",A)))};return[_("grey","Black and white","As on a set from before colour, for the films and the games."),_("bar","Rolling bar","The dark band you see when a camera films an old television."),_("noise","Noisy picture","Snow, ghosts and wobble, as from a poor aerial."),ie("h3","The kind of television, for games"),...Object.entries(gt).map(L),ie("p","Changing this starts the game again. If a ROM of your own has odd colours, try PAL.",{className:"note"}),ie("p","",{className:"links"},wt("Full screen",Pe))]}function te(_){Q(_),_!=="shelf"&&(g=_),F()}function ye(_=!0){h=!0,Be("note").textContent="",_t(),Q("shelf"),F(),Hn(),_&&matchMedia("(pointer: fine)").matches&&Be("find").focus({preventScroll:!0})}function Ie(){h=!1,a&&(we.send(a.id,"shelf"),a=null),we.point(null),te(i==="radio"?"couch":g)}function Ne(_){if(_===3){i!=="games"&&J("games",!0);return}let L=us.find(O=>O.n===_);if(Jf(L.look),we.state.channel=_,i!=="tv")return J("tv",!0);m(),f||oe(!0),we.state.snow=1.2,u=performance.now(),At(),d==="tv"&&Nt(),F()}let nt=()=>us.find(_=>_.look===Ug()),At=()=>history.replaceState(null,"",i==="tv"&&nt().n!==4?"#tv/"+nt().look:"#"+i),R=_=>{let L=us.findIndex(v=>v.n===(i==="games"?3:nt().n)),O=us.length;Ne(i==="radio"?nt().n:us[(L+_+O)%O].n)};Be("channels").append(...us.map(_=>{let L=wt("",()=>Ne(_.n));return L.dataset.n=_.n,L.append(ie("b",_.label??String(_.n))," "+_.name),L}));function J(_,L){L&&(m(),_==="tv"&&(e=!0)),(a||h)&&(a&&we.send(a.id,"shelf"),a=null,h=!1,we.point(null)),i=_,f=!0,l="",we.state.on=_,document.querySelector(`input[value=${_}]`).checked=!0,we.state.wanted=_==="radio"?0:1,we.state.snow=1.5,u=performance.now(),d!=="help"&&_t(),_==="radio"?(ae("radio"),L&&su(n,s.radio)):ru(),_==="games"?(we.power(!!o),o&&ql()):(To(),we.power(!1)),_==="tv"&&ae("tv"),C(),_==="games"&&!o?ye(!1):te(_==="radio"?L?"radio":"couch":_==="games"||we.view==="tv"?"tv":"couch"),_!=="radio"&&(we.state.channel=_==="games"?3:nt().n),At(),F()}async function ae(_){if(_==="radio"){let L=on?.now?.title;await Zg(),on?.now?.title!==L&&Me()}else try{await kg(),l=""}catch{!_r()&&i==="tv"&&(l="No signal. The picture house is not answering just now.")}F()}function oe(_){f=_,we.state.wanted=_?1:0,i==="games"&&(we.power(_&&!!o),_&&o?T(o):Wl()),F()}let se={id:"blank",name:"Load your own ROM",own:!0,blank:!0};function _e(_){if(_===se.id){if(!h)return ye();Be("own").querySelector("input").click();return}if(Ai(_))return Ze(_);let L=r.find(O=>O.id===_);if(L){if(L===o){h=!1,i!=="games"?J("games",!0):te("tv");return}a&&a!==L&&we.send(a.id,"shelf"),a=L,h=!0,_t(),we.point(null),we.made(L),Q("shelf"),Le(_),we.send(_,"held"),F(),Be("do").querySelector("button")?.focus({preventScroll:!0})}}function fe(){we.send(a.id,"shelf"),a=null,F(),Hn()}function Te(){let{id:_}=o;Wl(),we.power(!1),we.send(_,"shelf"),we.booklet(null),o=null,l="",ye(!1),Le(_)}async function ft(_){m(),a&&a!==_&&we.send(a.id,"shelf"),a=null,h=!1,o&&o!==_&&we.send(o.id,"shelf"),i==="tv"&&ia(),ru(),Wl(),_t(),we.booklet(null),i="games",we.state.on="games",we.state.channel=3,document.querySelector("input[value=games]").checked=!0,we.state.wanted=0,we.power(!1),o=_,f=!0,c=!0,l="",we.send(_.id,"slot"),te("console"),_.own||history.replaceState(null,"","#play/"+_.id),kn.focus({preventScroll:!0}),await Promise.all([tt(_).catch(()=>{}),new Promise(L=>setTimeout(L,1650))]),!(o!==_||i!=="games")&&(we.power(!0),we.booklet(_),we.state.wanted=1,we.state.snow=1.3,await T(_),o===_&&i==="games"&&!h&&(await new Promise(L=>setTimeout(L,500)),o===_&&i==="games"&&!h&&te("tv")))}async function tt(_){if(_.bytes)return _.bytes;let L=await fetch(_.rom);if(!L.ok)throw new Error(`${_.rom} ${L.status}`);return _.bytes=new Uint8Array(await L.arrayBuffer())}async function T(_){c=!0,l="",F();try{let L=await tt(_);if(o!==_)return;await Xm(L,_.type,t*.7,y,De,!_.own),i!=="games"&&To()}catch(L){console.warn(_.id,L),o===_&&(l=_.own?"The console could not run this file. Is it an Atari 2600 ROM?":"This cartridge would not start here. Try the game\u2019s page.")}o===_&&(c=!1),F()}let x=null,V=[],z={shelf:Dr,drawer:null},ce=!1,ne=()=>{},qe=new Promise(_=>ne=_),Se="They are kept in this browser, on this device, and go if you clear its data. To be safe, save your shelves to a file: Tidy, then Save shelves.",ke=_=>_===se.id?se:Ai(_)?{id:_,drawer:!0,name:x.drawers[_].name,count:x.drawers[_].items.length}:r.find(L=>L.id===_);function Ye(){if(!x)return;Yi(x,z.shelf)||(z={shelf:x.shelves[0].id,drawer:null}),z.drawer&&Bn(x,z.drawer)?.shelf!==z.shelf&&(z={...z,drawer:null});let _=Yi(x,z.shelf);we.arrange({name:_.name,items:[se,..._.items.map(ke)],drawer:z.drawer?{...ke(z.drawer),items:x.drawers[z.drawer].items.map(ke)}:null,many:x.shelves.length}),Hn(),d==="tidy"&&Nt()}function de(_){z=_,we.point(null),Be("note").textContent="",Ye(),Be("names").scrollLeft=0}function Le(_){let L=x&&Bn(x,_);L&&(L.shelf!==z.shelf||L.drawer!==z.drawer)&&de(L)}function Ze(_){let L=x&&Bn(x,_);L&&(a&&(we.send(a.id,"shelf"),a=null),h||ye(!1),de(z.drawer===_?L:{shelf:L.shelf,drawer:_}),F())}function $e(){z.drawer&&de({shelf:z.shelf,drawer:null})}function Oe(_){if(!x)return;a&&fe();let L=x.shelves.findIndex(v=>v.id===z.shelf),O=x.shelves.length;h||ye(!1),de({shelf:x.shelves[(L+_+O)%O].id,drawer:null})}let pt="This browser would not keep that, so it will be gone when you close the page. Save your shelves to a file: Tidy, then Save shelves.",N=_=>Be("note").textContent=_;async function ge(){if(!ce)try{await ub(x)}catch(_){console.warn("keep",_),N(pt)}}let xe=({id:_,name:L,bytes:O})=>({id:_,name:L,bytes:O,line:"Your own cartridge. It is kept in this browser, and sent nowhere.",own:!0,genre:[],players:"12",tags:""}),He=()=>r.filter(_=>_.own),me=_=>_.then(()=>!0,()=>!1);async function he(_){if(_=[..._],!_.length)return;await qe;let L=_.find(le=>/\.json$/i.test(le.name));if(L)return Je(L);let O=$v(x,z),v=[],A=[],H=0,Ae=0;for(let le of _){if(!e_(le.size)){H++;continue}let Ge=new Uint8Array(await le.arrayBuffer()),je=await t_(Ge),Ee=r.find(It=>It.id===je);Ee||(Ee=xe({id:je,name:ab(le.name),bytes:Ge}),r.push(Ee),A.push(me(md(Ee))),Ae++),Bn(x,je)||Jv(x,je,O),v.includes(Ee)||v.push(Ee)}let ve="An Atari 2600 ROM is 1K to 1024K.";if(!v.length)return ye(!1),N(`${H===1?"That is not a cartridge.":"Those are not cartridges."} ${ve}`);Ae&&n_();let K=(await Promise.all(A)).every(Boolean);if(Ye(),ge(),v.length===1&&!H)return Le(v[0].id),_t(),ft(v[0]);a&&fe(),ye(!1),Le(v[0].id),N(`${v.length===1?"1 cartridge is":v.length+" cartridges are"} on ${Yi(x,Bn(x,v[0].id).shelf).name}${new Set(v.map(le=>Bn(x,le.id).shelf)).size>1?" and the shelves after it":""}${H?`, and ${H} could not be used. ${ve}`:"."} ${K?Se:pt}`)}async function Je(_){let L;try{L=await rb(await _.text())}catch{return ye(!1),N("That file does not hold saved shelves.")}let O=[];for(let A of L.roms){let H=r.find(Ae=>Ae.id===A.id);H?H.name=A.name:r.push(xe(A)),O.push(me(md(A)))}O.length&&n_(),x=pd(L.layout,V,He().map(A=>A.id));let v=(await Promise.all(O)).every(Boolean);a&&fe(),ye(!1),de({shelf:x.shelves[0].id,drawer:null}),ge(),N(v?`Your shelves are back: ${x.shelves.length} of them${L.roms.length?`, with ${L.roms.length} of your own ROMs`:""}.`:pt)}function Ke(){let _=ie("a","",{href:URL.createObjectURL(new Blob([sb(x,He())],{type:"application/json"})),download:`switchbox-shelves-${new Date().toLocaleDateString("sv")}.json`});_.click(),setTimeout(()=>URL.revokeObjectURL(_.href),6e4)}let mt=new Set,lt="",Ci="";function $i(_){h||ye(!1),a&&fe(),mt.clear(),Ci="",_&&(Le(_),mt.add(_),Yl(_)&&(Ci=_)),d!=="tidy"?Pt("tidy"):Nt()}let Ri=_=>{_(),lt="",Ye(),ge()},di=(_,L)=>(_.dataset.f=L,_),fi=(_,L,O)=>di(wt(L,O),_),es=(_,L,O,v)=>fi(_,lt===_?O:L,()=>{lt===_?v():(lt=_,Nt())}),ts=(_,L,O,v)=>{let A=di(ie("input","",{type:"text",value:O,maxLength:40}),_);return A.onchange=()=>v(A.value),A.onkeydown=H=>{H.key==="Enter"&&A.blur()},ie("label","",{className:"field"},ie("span",L),A)},zn=(_,L,O,v)=>{let A=di(ie("select","",{},...O.map(([H,Ae])=>ie("option",Ae,{value:H,selected:H===v}))),_);return[ie("label","",{className:"field"},ie("span",L),A),A]};function ws(){let _=x,L=jl(_,z),O=!!z.drawer,v=z.drawer??z.shelf,A=O?"drawer":"shelf",H=_.shelves.flatMap(dt=>[[dt.id,dt.name],...dt.items.filter(Ai).map(ni=>[ni,`${dt.name}: ${_.drawers[ni].name} drawer`])]);for(let dt of mt)L.items.includes(dt)||mt.delete(dt);let[Ae,ve]=zn("look","Looking at",H,v);ve.onchange=()=>de(Ai(ve.value)?{shelf:Bn(_,ve.value).shelf,drawer:ve.value}:{shelf:ve.value,drawer:null});let K=dt=>{let ni=ke(dt),l_=di(ie("input","",{type:"checkbox",checked:mt.has(dt),onchange:()=>{l_.checked?mt.add(dt):mt.delete(dt),lt="",Nt()}}),"tick "+dt);return Ci===dt?ie("li","",{},ts("name "+dt,"New name",ni.name,fb=>{Ci="";let gd=fb.trim().slice(0,40);gd&&gd!==ni.name&&(ni.name=gd,md(ni).catch(()=>N(pt))),Ye(),Nt()})):ie("li","",{},ie("label","",{},l_,ie("span",ni.name+(ni.drawer?` (drawer, ${ni.count})`:""))),...ni.own?[fi("rename "+dt,"Rename",()=>{Ci=dt,Nt(),Be("panel").querySelector(`[data-f="name ${dt}"]`)?.select()})]:[])},le=[...mt],Ge=le.filter(Yl),je=le.length>0,Ee=di(ie("input","",{type:"checkbox",checked:je&&le.length===L.items.length,onchange:()=>{Ee.checked?L.items.forEach(dt=>mt.add(dt)):mt.clear(),Nt()}}),"all"),[It,Wt]=zn("dest",`Move ${je?le.length:"the ticked ones"} to`,[...H.filter(([dt])=>dt!==v&&!mt.has(dt)).sort(([dt],[ni])=>Ai(dt)-Ai(ni)),["+shelf","A new shelf"],["+drawer","A new drawer on this shelf"]]),ss=fi("move","Move",()=>{let dt=0;Ri(()=>{let ni=Wt.value==="+shelf"?Co(_).id:Wt.value==="+drawer"?Km(_,Yi(_,z.shelf)):Wt.value;dt=Zv(_,le,ni),mt.clear(),Wt.value[0]==="+"&&(z=Ai(ni)?{shelf:Bn(_,ni).shelf,drawer:ni}:{shelf:ni,drawer:null})}),dt&&N(`The drawer is full, so ${dt} stayed where they were.`)}),ma=o&&Ge.includes(o.id),Zl=Ge.filter(dt=>dt!==o?.id),Kl=es("delete",`Delete ${Ge.length===1?"your ROM":Ge.length+" of your ROMs"}`,"Delete for good? Press again",()=>{Ri(()=>{for(let dt of Zl)tb(_,dt),r=r.filter(ni=>ni.id!==dt),mt.delete(dt),db(dt).catch(()=>{})});for(let dt of Zl)we.forget(dt);ma&&N(`${o.name} is in the console. Take it out first.`)}),r_=fi("hide","Hide",()=>Ri(()=>{eb(_,le),mt.clear()})),a_=fi("front","Put first",()=>Ri(()=>Kv(_,le,z)));for(let dt of[ss,r_,a_,Wt])dt.disabled=!je;let o_=di(ie("input","",{type:"file",accept:".json,application/json",onchange:()=>he(o_.files)}),"load");return[Ae,ts("box name",`Name of this ${A}`,L.name,dt=>Ri(()=>ib(_,v,dt))),ie("p","",{className:"links"},fi("new shelf","Add a shelf",()=>Ri(()=>{z={shelf:Co(_).id,drawer:null}})),fi("new drawer","Add a drawer",()=>Ri(()=>{Km(_,Yi(_,z.shelf))})),fi("sort","Sort by name",()=>Ri(()=>Qv(_,z,dt=>ke(dt).name))),...O||_.shelves.length>1?[es("away",`Remove this ${A}`,L.items.length?O?"Put its cartridges on the shelf? Press again":"Its cartridges go to the other shelves. Press again":"Remove it? Press again",()=>Ri(()=>nb(_,v,V)))]:[]),...L.items.length?[ie("ul","",{className:"ticks"},ie("li","",{},ie("label","",{},Ee,ie("b","All of them"))),...L.items.map(K)),It,ie("p","",{className:"links"},ss,a_,r_,...Ge.length?[Kl]:[])]:[ie("p",`This ${A} is empty.`)],..._.hidden.length?[ie("h3","Hidden"),ie("ul","",{className:"ticks"},..._.hidden.map(dt=>ie("li","",{},ie("span",ke(dt).name),fi("show "+dt,"Bring back",()=>Ri(()=>Qm(_,[dt],V)))))),..._.hidden.length>1?[ie("p","",{className:"links"},fi("show all","Bring them all back",()=>Ri(()=>Qm(_,[..._.hidden],V))))]:[]]:[],ie("h3","Keep a copy"),ie("p","Your shelves and your own ROMs are kept in this browser, on this device. They are sent nowhere. If you clear the browser\u2019s data they go, and some browsers clear away pages you have not visited for a while. Save shelves puts it all in one file, ROMs included, that you can load here or on another device."),ie("p","",{className:"links"},fi("save","Save shelves",Ke),ie("label","Load shelves",{className:"button file"},o_),es("reset","Start again","Put it all back as it came? Press again",()=>Ri(()=>{x=Zm(V,He().map(dt=>dt.id)),z={shelf:Dr,drawer:null},mt.clear()}))),ie("p","Start again brings back every RetroVerse cartridge and removes the shelves and drawers you made. It keeps your ROMs, on Your cartridges.",{className:"note"})]}let Ui=(_,...L)=>L.some(O=>_.genre.includes(O)),Sn=[["Something quick",_=>Ui(_,"arcade")],["Somewhere to go",_=>Ui(_,"adventure","open-world")],["Something to build",_=>Ui(_,"building","management","strategy")],["Something to work out",_=>Ui(_,"puzzle","lab","life")],["Two players",_=>/2/.test(_.players)],["Sing along",_=>Ui(_,"music")]],Qt=new Set;function Ms(){let _=Be("find").value.toLowerCase().split(/\s+/).filter(Boolean),L=O=>_.length>0&&_.every(v=>O.name.toLowerCase().includes(v));return jv(x).map(ke).filter(O=>{let v=`${O.name} ${O.line} ${O.tags} ${O.genre.join(" ")}`.toLowerCase(),A=[...Qt].filter(H=>H!==4);return _.every(H=>v.includes(H))&&(!A.length||A.some(H=>Sn[H][1](O)))&&(!Qt.has(4)||Sn[4][1](O))}).sort((O,v)=>L(v)-L(O))}let Fr=()=>!!Be("find").value.trim()||Qt.size>0,is=()=>jl(x,z).items.map(ke),ns=()=>Fr()?Ms():is().filter(_=>!_.drawer),Ur=_=>{let L=Bn(x,_);return L?.drawer&&L.drawer!==z.drawer?L.drawer:_};function Hn(){if(!x)return;let _=Fr()?Ms():null;we.show(_&&h?new Set([se.id,..._.flatMap(O=>[O.id,Ur(O.id)])]):null),Be("lucky").disabled=!ns().length,Be("tabs").replaceChildren(...x.shelves.map(O=>{let v=_?.filter(H=>Bn(x,H.id).shelf===O.id).length,A=wt(O.name+(_?` (${v})`:""),()=>de({shelf:O.id,drawer:null}));return A.setAttribute("aria-pressed",O.id===z.shelf),A}));let L=O=>{let v=wt(O.drawer?`${O.name} drawer (${O.count})`:z.drawer&&!_?O.short??O.name:O.name,()=>_e(O.id));v.onpointerenter=v.onfocus=()=>we.point(Ur(O.id)),v.onpointerleave=v.onblur=()=>we.point(null);let A=ie("li","",{},v);return A.dataset.id=O.id,A};Be("names").replaceChildren(..._?_.map(L):[...z.drawer?[ie("li","",{},wt("Close the drawer",$e))]:[L(se)],...is().map(L)]),Be("names").dataset.none=_&&!_.length?"Nothing on your shelves matches that.":""}Be("moods").append(...Sn.map(([_],L)=>{let O=wt(_,()=>{Qt.has(L)?Qt.delete(L):Qt.add(L),O.setAttribute("aria-pressed",Qt.has(L)),Hn()});return O.setAttribute("aria-pressed","false"),O})),Be("lucky").disabled=!0;let S=null;Be("lucky").onclick=async()=>{let _=ns().filter(v=>v!==S&&v!==o),L=_.length?_:ns(),O=L[Math.floor(Math.random()*L.length)];if(O){if(S=O,Be("lucky").disabled=!0,!matchMedia("(prefers-reduced-motion: reduce)").matches)for(let v=0;v<9&&(we.point(Ur(L[Math.floor(Math.random()*L.length)].id)),await new Promise(A=>setTimeout(A,60+v*14)),!(!h||a));v++);Be("lucky").disabled=!1,h&&!a&&_e(O.id)}},Be("find").oninput=Hn,Be("finder").onsubmit=_=>{_.preventDefault();let L=x&&Fr()?Ms():[];L.length&&_e(L[0].id)};let k=Be("own").querySelector("input");k.onchange=()=>{he(k.files),k.value=""},Be("tidy").onclick=()=>d==="tidy"?_t():$i(),addEventListener("dragover",_=>{_.preventDefault(),document.body.classList.add("drop")}),addEventListener("dragleave",_=>{_.relatedTarget||document.body.classList.remove("drop")}),addEventListener("drop",_=>{_.preventDefault(),document.body.classList.remove("drop"),he(_.dataTransfer.files)});let Y={};function $(_,L){if(_==="power"){if(L){if(i!=="games")return J("games",!0);if(!o)return ye();oe(!f)}}else if(_==="select"||_==="reset"){we.flip(_,L),Xl(_,L);return}else L&&(y[_]=!y[_],Xl(_,y[_]));W()}function W(){we.flip("power",i==="games"&&f&&!!o);for(let _ of["color","left","right"])we.flip(_,y[_]);Y.power&&(Y.power.textContent=f?"Power on":"Power off",Y.color.textContent=y.color?"Colour":"Black and white",Y.left.textContent="Left "+(y.left?"A":"B"),Y.right.textContent="Right "+(y.right?"A":"B"))}for(let _ of["power","color","left","right","select","reset"]){let L=Y[_]=ie("button",{select:"Select",reset:"Reset"}[_]??"",{type:"button"});(_==="left"||_==="right")&&(L.title="Difficulty: A is harder"),_==="select"||_==="reset"?(L.onpointerdown=()=>$(_,!0),L.onpointerup=L.onpointerleave=L.onpointercancel=()=>$(_,!1),L.onclick=O=>{O.detail?kn.focus({preventScroll:!0}):($(_,!0),setTimeout(()=>$(_,!1),120))}):L.onclick=O=>{$(_,!0),O.detail&&kn.focus({preventScroll:!0})},Be("switches").append(L)}W();let pe={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",Space:"fire",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",KeyJ:"left2",KeyL:"right2",KeyI:"up2",KeyK:"down2",KeyB:"fire2"},Fe=we.state.joy,Ve={};function Xe(_,L){for(let O of document.querySelectorAll(`#panel [data-k="${_}"]`))O.classList.toggle("down",L)}function it(_,L){Ve[_]=L,Xe(_,L),Fe.x=(Ve.right?1:0)-(Ve.left?1:0),Fe.y=(Ve.up?1:0)-(Ve.down?1:0),Fe.fire=!!Ve.fire,qm(_,L)}let ut=()=>i==="games"&&o&&!h&&(!d||Pi(d))&&[kn,document.body].includes(document.activeElement);addEventListener("keydown",_=>{if(_.key==="Escape"){d?_t():a?fe():h&&z.drawer?$e():h?Ie():I?ee():te("couch");return}if(I&&i==="radio"&&["ArrowRight","ArrowLeft","Space"].includes(_.code)&&_.target.tagName!=="BUTTON"){_.preventDefault(),_.repeat||j?.next(_.code==="ArrowLeft"?-1:1);return}if(_.code==="KeyF"&&!h&&!_.metaKey&&!_.ctrlKey&&!_.altKey&&[kn,document.body].includes(document.activeElement))return I?ee():Pe();if(_.code==="KeyH"&&!I&&!_.repeat&&!_.metaKey&&!_.ctrlKey&&!_.altKey&&[kn,document.body].includes(document.activeElement))return w(!E);if(i!=="radio"&&/^Digit[2-9]$/.test(_.code)&&[kn,document.body].includes(document.activeElement)&&!h&&!_.metaKey&&!_.ctrlKey&&!_.altKey)return Ne(Math.max(3,+_.code[5]));if(!ut()||_.metaKey||_.ctrlKey||_.altKey)return;let L={F1:"select",F2:"reset"}[_.code];(L||pe[_.code])&&_.preventDefault(),!_.repeat&&(L?($(L,!0),Xe(L,!0)):pe[_.code]&&it(pe[_.code],!0))}),addEventListener("keyup",_=>{let L={F1:"select",F2:"reset"}[_.code];L?(Xe(L,!1),$(L,!1)):Ve[pe[_.code]]&&it(pe[_.code],!1)}),addEventListener("blur",()=>{for(let _ in Ve)Ve[_]&&it(_,!1)});let Qe=Be("pad"),xt=new Map,Dt=_=>document.elementFromPoint(_.clientX,_.clientY)?.closest("[data-key]")?.dataset.key,Ut=(_,L)=>{let O=xt.get(_.pointerId);O!==L&&(O&&it(O,!1),L?(xt.set(_.pointerId,L),it(L,!0)):xt.delete(_.pointerId))};Qe.addEventListener("pointerdown",_=>{_.preventDefault(),_.target.releasePointerCapture?.(_.pointerId),Ut(_,Dt(_))}),Qe.addEventListener("pointermove",_=>{if(xt.has(_.pointerId)){let L=Dt(_);L&&Ut(_,L)}});for(let _ of["pointerup","pointercancel"])addEventListener(_,L=>xt.has(L.pointerId)&&Ut(L,null));Qe.addEventListener("contextmenu",_=>_.preventDefault());function _t(){d&&(zt&&ql(),zt=!1,(d==="trailer"||d==="tune")&&(Be("panel-body").querySelector("video, audio")?.pause(),Be("panel-body").replaceChildren()),d=null,C(),we.side(0),Be("panel").className="",Be("panel").hidden=!0,F())}let Et=()=>Math.ceil(V.length/6),et=null,zt=!1,yt="",pi=_=>_==="paper"||_==="magazine",hn=_=>pi(_)||_==="trailer",qt=new Map,Pi=_=>innerWidth>1e3&&!hn(_),Ft=()=>a??o,li=()=>i==="radio"?"song:"+on?.now?.title:ra()?"card":"film:"+_r()?.film.id;function Pt(_){if(d===_)return _t();d&&_t(),_==="info"&&i==="games"&&(_=Ft()?.manual?"manual":"controls"),d=_,_==="tv"&&!_r()&&ae("tv").then(()=>d==="tv"&&Nt()),Be("panel").className=hn(_)?"read "+_:_,we.side(Pi(_)?_==="manual"?560:430:0),!Pi(_)&&i==="games"&&o&&f&&(zt=!0,To()),Be("panel").hidden=!1,Nt(),Pi(_)&&i==="games"&&o&&!h&&_==="controls"?kn.focus({preventScroll:!0}):Be("panel-name").focus({preventScroll:!0}),Be("panel").scrollTop=0,F()}let ei=(_,L,O,v=[],A="")=>ie("li","",{className:A},ie("time",_),ie("div","",{},ie("b",L),...O?[ie("p",O)]:[],...v.length?[ie("p","",{className:"links"},...v)]:[]));function Nt(){let _=Be("panel-body"),L=O=>Be("panel-name").textContent=O;if(pi(d)&&$l(d,_,L),d==="picture"&&(L("Picture"),_.replaceChildren(...X())),d==="info"&&Ro(_,L),d==="manual"){let O=Ft();if(!O?.manual)return _t();L(O.name);let v=ie("iframe","",{src:O.manual,title:`${O.name}: the manual`,sandbox:"allow-popups"+(O.manual.startsWith("https:")?" allow-scripts allow-same-origin":"")});_.replaceChildren(v)}if(d==="controls"){let O=Ft();L("Controls"),_.replaceChildren(...Ii(O))}if(d==="tidy"){L("Tidy the shelves");let O=document.activeElement?.dataset?.f;_.replaceChildren(...ws()),O&&[..._.querySelectorAll("[data-f]")].find(v=>v.dataset.f===O)?.focus({preventScroll:!0})}if(d==="trailer"&&(L("The trailer"),Po(_),C()),d==="tune"&&(L("One at a Time"),_d(_),C()),d==="help"&&(L("About Switchbox"),_.replaceChildren(Be("help-text").content.cloneNode(!0))),d==="tv"){L("TV guide");let O="",v=ie("ul","",{className:"chans"},...us.map(ve=>{let K=wt("",()=>Ne(ve.n));return K.append(ie("b",ve.label??String(ve.n)),ie("span",ve.name)),K.setAttribute("aria-pressed",ve.n===we.state.channel&&i!=="radio"),ie("li","",{},K,ie("p",ve.look?Ng(ve.look):"The console. Put a cartridge in and play."))})),A=Vg().flatMap((ve,K)=>{let le=ve.show!==O?[ie("li",ve.show,{className:"show"})]:[];return O=ve.show,[...le,ei(K?s_(ve.starts):"Now",nu(ve.film),ve.film.by??"",Ss(ve.film.page)?[ji("Watch the original",ve.film.page)]:[],K?"":"live")]}),H=!A.length&&[ie("p",l||"Fetching the programme\u2026")],Ae=[ie("h3","Channels"),ie("p","Channels 4 to 7 show the same film at the same moment, on four different screens. An ordinary cartridge can show the first two, and the others need special hardware. Channel 8 is a test card. Channel 9 is the original film, at that same moment."),v];_.replaceChildren(ie("h3","What\u2019s on"),ie("p","Switchbox TV, showing The All-Day Picture House. Times are yours."),...H||[ie("ol","",{className:"list"},...A)],...Ae,ie("p","",{},ji("The whole programme, and four ways to see it",no)))}if(d==="radio"){L("Switchbox Radio");let O=on,v=(A,H)=>{let Ae=U(A);return ei(H?"Now":s_(A.started*1e3),A.title,[A.game,A.about].filter(Boolean).join(". "),[...Ae?[wt("Play the game",()=>_e(Ae.id))]:[],...Ss(A.link)?[ji(Ae?"Its page":"More about it",A.link)]:[],...Ss(A.lyrics)?[ji("Lyrics",A.lyrics)]:[]],H?"live":"")};_.replaceChildren(ie("ol","",{className:"list"},...O?[v(O.now,!0)]:[],ie("li","Coming up",{className:"show"}),...Qg().map(A=>ei(s_(A.starts),A.name,"")),ie("li","Just played",{className:"show"}),...(O?.played??[]).map(A=>v(A))),ie("p","",{},ji("The station\u2019s page",Jg)))}}let mi=(_,L,O="")=>{let v=ie("kbd",L,{className:"cap "+O});return v.dataset.k=_,v};function Ii(_){let L=O=>ie("div","",{className:"keys"},ie("div","",{className:"dirs"},mi("up"+O,O?"I":"\u25B2\uFE0E","u"),mi("left"+O,O?"J":"\u25C0\uFE0E","l"),mi("down"+O,O?"K":"\u25BC\uFE0E","d"),mi("right"+O,O?"L":"\u25B6\uFE0E","r")),ie("div","",{className:"fires"},mi("fire"+O,O?"B":"Space",O?"":"wide"),ie("span","Fire")));return[ie("p","The joystick",{className:"kind"}),L(""),..._&&/2/.test(_.players)?[ie("p","Second player",{className:"kind"}),L("2")]:[],ie("div","",{className:"keys sw"},mi("select","F1"),ie("span","Select"),mi("reset","F2"),ie("span","Reset"),ie("kbd","Esc",{className:"cap"}),ie("span","Sit back")),ie("p","W A S D and a gamepad work too. On a Mac laptop, hold Fn for F1 and F2.",{className:"note"}),..._?.keys?.length?[ie("h3",_.name),ie("dl","",{className:"does"},..._.keys.flatMap(([O,v])=>[ie("dt",O),ie("dd",v)]))]:[],..._?.id==="spell-caster"?[ie("p","You can also speak your spells, on the game\u2019s own page.")]:[],ie("p","",{className:"links"},..._?.manual?[wt("Read the manual",()=>Pt("manual"))]:[],..._?.page?[ji("The game\u2019s page",_.page)]:[])]}async function Ro(_,L){yt=li();let O=yt,v=()=>d==="info"&&yt===O;if(i==="tv"&&ra()){L("Test card");let le=(Ge,je)=>[ie("h3",Ge),ie("p",je)];return _.replaceChildren(ie("p","Television stations showed a card like this when there was nothing on, so that people could set up their televisions. This one is a real Atari 2600 cartridge. The console has no memory for a picture, so it draws every line as the beam goes past."),...le("The colour bars and the greys","The background, changed as the beam crosses. From the left: white, yellow, cyan, green, magenta, red, blue and black. Below them are all eight of the console\u2019s greys, black included."),...le("The grid and the edge blocks","The playfield, 40 blocks across. The grid shows whether the picture is straight, and the edges whether any of it is lost."),...le("The circle","The two missiles, one for each side, moved a little on every line. If it looks like an egg, the picture is stretched."),...le("The centre line","The ball."),...le("The name and the stripes","The two players, each shown three times and changed in the middle of the line. A poor television runs the finest stripes together."),...le("The tone","About 1,000 beats a second. On the cartridge, the fire button turns it on and off."),ie("p","",{className:"links"},ie("a","Download the cartridge",{href:"testcard.bin",download:"switchbox-test-card.bin"}),ji("How it is made","https://github.com/retroverse-studios/switchbox/tree/main/testcard")))}if(i==="tv"){let le=_r()?.film;if(!le)return L("Nothing is on");if(L(nu(le)),le.guide)return _.replaceChildren(ie("p","This is the picture house telling you what is coming up."));let Ge={};try{Ge=await Hg()}catch{}if(!v())return;let je=Ge[le.id]??{story:le.about};_.replaceChildren(ie("p",le.by?"By "+le.by:"",{className:"by"}),...[["",je.story],["The story behind it",je.back],["What we show",je.here]].flatMap(([Ee,It])=>It?[...Ee?[ie("h3",Ee)]:[],ie("p",It)]:[]),...le.sound?[ie("p",`The sound: ${le.sound}.`,{className:"note"})]:[],ie("p","",{className:"links"},...Ss(le.page)?[ji("Watch the original",le.page)]:[],...(je.more??[]).filter(Ee=>Ss(Ee[1])).map(Ee=>ji(Ee[0],Ee[1]))));return}let A=on?.now;if(!A)return L("Nothing is on"),_.replaceChildren();let H=U(A);L(A.title);let Ae=[...Ss(A.image)?[ie("img","",{src:A.image,alt:A.game?`A picture from ${A.game}`:"",className:"art"})]:[],ie("p",[A.game,A.about].filter(Boolean).join(". ")),ie("p","",{className:"links"},...H?[wt(`Play ${H.name}`,()=>_e(H.id))]:[],...Ss(A.link)?[ji(H?"The game\u2019s page":"More about it",A.link)]:[])];if(_.replaceChildren(...Ae),!Ss(A.lyrics))return;if(!qt.has(A.lyrics))try{let le=new DOMParser().parseFromString(await(await fetch(A.lyrics)).text(),"text/html");for(let Ge of le.querySelectorAll("br"))Ge.replaceWith(`
`);qt.set(A.lyrics,[...le.querySelectorAll(".doc p")].map(Ge=>({head:!!Ge.querySelector("strong")&&Ge.textContent===Ge.querySelector("strong").textContent,text:Ge.textContent.replace(/ *\n+ */g,`
`).trim()})).filter(Ge=>Ge.text&&!/^Listen, or download/.test(Ge.text)))}catch{qt.set(A.lyrics,[])}if(!v())return;let ve=qt.get(A.lyrics),K=ve.findIndex(le=>le.head);_.replaceChildren(...Ae,...K>0?ve.slice(0,K).map(le=>ie("p",le.text)):[],...K>=0?[ie("h3","The words"),...ve.slice(K).map(le=>ie("p",le.text,{className:le.head?"kind":"verse"}))]:[],ie("p","",{className:"links"},ji("The song\u2019s page",A.lyrics)))}async function $l(_,L,O){try{et??=await(await fetch("papers.json")).json()}catch{O("It has not been delivered"),L.replaceChildren();return}if(d!==_)return;let v=et[_],A=le=>r.find(Ge=>Ge.id===le);O(v.name);let H=le=>{let Ge=A(le.cart);return ie("p","",{className:"links"},...Ge?[wt(`Play ${Ge.name}`,()=>_e(Ge.id))]:[],...Ss(le.link)?[ji(le.go,le.link)]:Ge?.page?[ji("The game\u2019s page",Ge.page)]:[])},Ae=(le,Ge)=>{let je=A(le.cart),Ee=je&&ie("div","",{className:"pic"});return Ee&&(Ee.style.backgroundPosition=`${je.at%6*20}% ${Math.floor(je.at/6)*100/Math.max(1,Et()-1)}%`),Ee&&(Ee.style.backgroundSize=`600% ${Et()*100}%`),ie("article","",{className:Ge?"":"lead"},ie("p",le.kind,{className:"kind"}),ie("h3",le.title),...le.by?[ie("p",le.by,{className:"by"})]:[],...Ee?[Ee]:[],...le.text.map(It=>ie("p",It)),H(le))},ve=le=>ie("aside","",{className:"ad"},ie("h3",le.title),ie("p",le.text),H(le)),K=v.stories.map(Ae);(v.ads??[]).forEach((le,Ge)=>K.splice(2+Ge*2+Ge,0,ve(le))),L.replaceChildren(ie("p",[v.line,v.issue,v.price].filter(Boolean).join("  \xB7  "),{className:"mast"}),ie("div","",{className:"pages"},...K),ie("p",v.small,{className:"small"}))}function Po(_){let L=ie("video","",{controls:!0,playsInline:!0,poster:"trailer/switchbox.jpg",src:"trailer/switchbox.mp4",volume:t,onended:_t});L.append(ie("track","",{kind:"captions",src:"trailer/switchbox.vtt",srclang:"en",label:"English"}));let O=ie("a","All the trailers",{href:"https://2600.retroverse.studio/trailers.html",target:"_blank",rel:"noopener"});_.replaceChildren(L,ie("p","The room was recorded in this page. The song is Pole Ten, by Third Voice. The song, the music and the voice were made with generative AI models. ",{className:"small"},O)),L.play().catch(()=>{})}function _d(_){let L=ie("audio","",{controls:!0,src:"song/one-at-a-time.mp3",volume:t,onended:_t}),O=(v,A)=>ie("a",v,{href:A,target:"_blank",rel:"noopener"});_.replaceChildren(ie("p","The room\u2019s own song: the radio, the television and the console, one at a time."),L,ie("p","",{className:"links"},ie("a","Download the MP3",{href:"song/one-at-a-time.mp3",download:""}),O("The words","https://third-voice.retroverse.studio/lyrics-switchbox.html"),O("More songs","https://third-voice.retroverse.studio/workshop.html")),ie("p","The words, the music and the singing were made with generative AI models. It is free to share, under CC BY-NC-SA 4.0.",{className:"note"})),L.play().catch(()=>{})}for(let _ of["paper","magazine","trailer","tune"])Be(_).onclick=()=>Pt(_);Be("help").onclick=()=>Pt("help"),Be("panel").querySelector(".shut").onclick=_t,we.act((_,L)=>{let[O,v]=_.split(":");if(O==="switch")return $(v,L);if(O==="joy")return it(v,L);if(O==="read")return Pt(v);if(O==="manual")return Pt(o?.manual?"manual":"controls");if(O==="curtains"){we.state.shut=!we.state.shut;return}if(O==="info")return v==="radio"&&i!=="radio"?J("radio",!0):v==="tv"&&i==="radio"&&J("tv",!0),Pt("info");if(O==="cart")return a?.id===v?ft(a):_e(v);if(O==="shelf")return Oe(+v);if(O==="closed")return $e();if(h)return Ie();if(O==="turn")return J(v,!0);if(O==="channel")return R(1);if(O==="tune")return Ne(+v);if(O==="guide")return Pt("tv");if(O==="lamp"){we.state.night=!we.state.night;return}if(O==="louder"){m(),Ji(t>.95?0:Math.min(1,t+.2));return}if(O==="radio")return i==="radio"?te(we.view==="radio"?"couch":"radio"):J("radio",!0);if(O==="screen")return i==="radio"?J("tv",!0):I?void 0:we.view==="tv"?i==="games"&&o?void 0:te("couch"):te("tv");if(O==="console")return i==="games"&&o?te(we.view==="console"?"tv":"console"):J("games",!0)}),we.over((_,L,O)=>{let v=Be("tip"),A=_?.act.split(":")[0],H=_?A==="screen"?i==="radio"?"Turn the television on":we.view==="tv"?"Sit back":"Move closer":A==="curtains"?we.state.shut?"Open the curtains":"Close the curtains":_.name:"";v.textContent=H,v.classList.toggle("up",!!H&&!(A==="screen"&&["tv","full"].includes(we.view))),H&&(v.style.transform=`translate(${Math.min(L+14,innerWidth-v.offsetWidth-10)}px, ${O+18}px)`)}),kn.addEventListener("pointerdown",()=>Be("tip").classList.remove("up"));function Ji(_){t=_,Be("volume").querySelector("input").value=Math.round(_*100),C()}Be("volume").querySelector("input").oninput=_=>{m(),Ji(_.target.value/100)};for(let _ of document.querySelectorAll("input[name=on]"))_.addEventListener("change",()=>J(_.value,!0));for(let _ of["playing","pause","error","waiting"])yn.addEventListener(_,F);let bt=(_,L)=>{xi.fillStyle="#11235e",xi.fillRect(0,0,640,480),xi.textAlign="center",xi.fillStyle="#f3e6c8",xi.font='800 46px "Avenir Next Condensed", Arial, sans-serif',xi.fillText(_,320,230,560),xi.font='600 27px "Avenir Next Condensed", Arial, sans-serif',xi.fillText(L,320,282,560)},Io=0;we.every(_=>{if(we.state.play=Os(),we.state.sound=Qf(),ex(jP,512,192,_,i==="radio"),i==="tv"){Gg(xi,640,480)||bt("SWITCHBOX TV",l?"NO SIGNAL":"WARMING UP");let L=performance.now()-u;if(L<4200){xi.globalAlpha=Math.min(1,(4200-L)/500),xi.textAlign="left",xi.font="800 34px Menlo, monospace",xi.fillStyle="#000";let O=`${nt().n}  ${nt().name.toUpperCase()}`;xi.fillText(O,43,65),xi.fillStyle="#6dff7c",xi.fillText(O,40,62),xi.globalAlpha=1}}else i==="games"&&(o&&Wm()&&!c?(xi.imageSmoothingEnabled=!0,xi.drawImage(Gm,0,0,640,480)):o?bt(o.name.toUpperCase(),l?"WILL NOT START":"LOADING"):bt("NO CARTRIDGE","TAKE ONE OFF THE SHELF"));(Io+=_)>.5&&(Io=0,F())}),setInterval(()=>{i==="radio"&&ae("radio"),d==="tv"&&Nt()},1e4),setInterval(()=>{i==="tv"&&ae("tv")},6e4),document.addEventListener("visibilitychange",()=>{i==="games"&&o&&f&&(document.hidden?To():ql())}),new ResizeObserver(()=>{we.foot(Be("bar").offsetHeight),document.body.style.setProperty("--foot",Be("bar").offsetHeight+"px")}).observe(Be("bar")),window.switchbox={room:we,play:jm,get lights(){return j},state:()=>({at:z,layout:x,on:i,view:we.view,inserted:o?.id,held:a?.id,starting:c,trouble:l,loud:e,full:I,bare:E,lights:j?.state(),standard:De,powered:f,volume:t,shelf:h,sound:Qf(),radio:Os()})};let Jl=location.hash.slice(1).replace("tv/moviecart","tv/fine-cells"),[Zi,Js]=Jl.split("/");Zi==="tv"&&Js&&us.some(_=>_.look===Js)&&Jf(Js),C(),J(["radio","games"].includes(Zi)?Zi:"tv",!1),we.arrange({name:"RetroVerse",items:[se],many:1}),Promise.all([fetch("games.json").then(_=>_.json()).catch(_=>(console.warn(_),ce=!0,[])),hb()]).then(([_,L])=>{V=_.map((A,H)=>({...A,at:H})),r=[...V,...L.roms.map(xe)];let O=He().map(A=>A.id);if(x=L.layout&&!ce?pd(L.layout,V,O):Zm(V,O),ne(),Ye(),ce){N("The shelf would not load. Your own cartridges are here.");return}let v=new Image;v.onload=()=>we.dress(v),v.src="labels.jpg?"+[..._.map(A=>A.id).join()].reduce((A,H)=>A*31+H.charCodeAt(0)>>>0,7).toString(36),Zi==="play"&&V.some(A=>A.id===Js)&&_e(Js)})}})();
/*! For license information please see app.js.LEGAL.txt */
