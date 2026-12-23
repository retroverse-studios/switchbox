(()=>{var Iy=Object.create;var xl=Object.defineProperty;var Dy=Object.getOwnPropertyDescriptor;var Ly=Object.getOwnPropertyNames;var Fy=Object.getPrototypeOf,Uy=Object.prototype.hasOwnProperty;var um=(i,e)=>()=>(i&&(e=i(i=0)),e);var _e=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),Au=(i,e)=>{for(var t in e)xl(i,t,{get:e[t],enumerable:!0})},dm=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ly(e))!Uy.call(i,s)&&s!==t&&xl(i,s,{get:()=>e[s],enumerable:!(n=Dy(e,s))||n.enumerable});return i};var Ny=(i,e,t)=>(t=i!=null?Iy(Fy(i)):{},dm(e||!i||!i.__esModule?xl(t,"default",{value:i,enumerable:!0}):t,i)),Qe=i=>dm(xl({},"__esModule",{value:!0}),i);var et={};Au(et,{__addDisposableResource:()=>cg,__assign:()=>bh,__asyncDelegator:()=>tg,__asyncGenerator:()=>eg,__asyncValues:()=>ig,__await:()=>Na,__awaiter:()=>j0,__classPrivateFieldGet:()=>ag,__classPrivateFieldIn:()=>lg,__classPrivateFieldSet:()=>og,__createBinding:()=>Mh,__decorate:()=>H0,__disposeResources:()=>hg,__esDecorate:()=>G0,__exportStar:()=>J0,__extends:()=>k0,__generator:()=>$0,__importDefault:()=>rg,__importStar:()=>sg,__makeTemplateObject:()=>ng,__metadata:()=>Y0,__param:()=>V0,__propKey:()=>q0,__read:()=>_f,__rest:()=>z0,__rewriteRelativeImportExtension:()=>ug,__runInitializers:()=>W0,__setFunctionName:()=>X0,__spread:()=>Z0,__spreadArray:()=>Q0,__spreadArrays:()=>K0,__values:()=>Sh,default:()=>ww});function k0(i,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");pf(i,e);function t(){this.constructor=i}i.prototype=e===null?Object.create(e):(t.prototype=e.prototype,new t)}function z0(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t}function H0(i,e,t,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,n);else for(var o=i.length-1;o>=0;o--)(a=i[o])&&(r=(s<3?a(r):s>3?a(e,t,r):a(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r}function V0(i,e){return function(t,n){e(t,n,i)}}function G0(i,e,t,n,s,r){function a(p){if(p!==void 0&&typeof p!="function")throw new TypeError("Function expected");return p}for(var o=n.kind,c=o==="getter"?"get":o==="setter"?"set":"value",l=!e&&i?n.static?i:i.prototype:null,h=e||(l?Object.getOwnPropertyDescriptor(l,n.name):{}),u,f=!1,d=t.length-1;d>=0;d--){var _={};for(var x in n)_[x]=x==="access"?{}:n[x];for(var x in n.access)_.access[x]=n.access[x];_.addInitializer=function(p){if(f)throw new TypeError("Cannot add initializers after decoration has completed");r.push(a(p||null))};var m=(0,t[d])(o==="accessor"?{get:h.get,set:h.set}:h[c],_);if(o==="accessor"){if(m===void 0)continue;if(m===null||typeof m!="object")throw new TypeError("Object expected");(u=a(m.get))&&(h.get=u),(u=a(m.set))&&(h.set=u),(u=a(m.init))&&s.unshift(u)}else(u=a(m))&&(o==="field"?s.unshift(u):h[c]=u)}l&&Object.defineProperty(l,n.name,h),f=!0}function W0(i,e,t){for(var n=arguments.length>2,s=0;s<e.length;s++)t=n?e[s].call(i,t):e[s].call(i);return n?t:void 0}function q0(i){return typeof i=="symbol"?i:"".concat(i)}function X0(i,e,t){return typeof e=="symbol"&&(e=e.description?"[".concat(e.description,"]"):""),Object.defineProperty(i,"name",{configurable:!0,value:t?"".concat(t," ",e):e})}function Y0(i,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,e)}function j0(i,e,t,n){function s(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(h){try{l(n.next(h))}catch(u){a(u)}}function c(h){try{l(n.throw(h))}catch(u){a(u)}}function l(h){h.done?r(h.value):s(h.value).then(o,c)}l((n=n.apply(i,e||[])).next())})}function $0(i,e){var t={label:0,sent:function(){if(r[0]&1)throw r[1];return r[1]},trys:[],ops:[]},n,s,r,a=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return a.next=o(0),a.throw=o(1),a.return=o(2),typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function o(l){return function(h){return c([l,h])}}function c(l){if(n)throw new TypeError("Generator is already executing.");for(;a&&(a=0,l[0]&&(t=0)),t;)try{if(n=1,s&&(r=l[0]&2?s.return:l[0]?s.throw||((r=s.return)&&r.call(s),0):s.next)&&!(r=r.call(s,l[1])).done)return r;switch(s=0,r&&(l=[l[0]&2,r.value]),l[0]){case 0:case 1:r=l;break;case 4:return t.label++,{value:l[1],done:!1};case 5:t.label++,s=l[1],l=[0];continue;case 7:l=t.ops.pop(),t.trys.pop();continue;default:if(r=t.trys,!(r=r.length>0&&r[r.length-1])&&(l[0]===6||l[0]===2)){t=0;continue}if(l[0]===3&&(!r||l[1]>r[0]&&l[1]<r[3])){t.label=l[1];break}if(l[0]===6&&t.label<r[1]){t.label=r[1],r=l;break}if(r&&t.label<r[2]){t.label=r[2],t.ops.push(l);break}r[2]&&t.ops.pop(),t.trys.pop();continue}l=e.call(i,t)}catch(h){l=[6,h],s=0}finally{n=r=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}}function J0(i,e){for(var t in i)t!=="default"&&!Object.prototype.hasOwnProperty.call(e,t)&&Mh(e,i,t)}function Sh(i){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&i[e],n=0;if(t)return t.call(i);if(i&&typeof i.length=="number")return{next:function(){return i&&n>=i.length&&(i=void 0),{value:i&&i[n++],done:!i}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function _f(i,e){var t=typeof Symbol=="function"&&i[Symbol.iterator];if(!t)return i;var n=t.call(i),s,r=[],a;try{for(;(e===void 0||e-- >0)&&!(s=n.next()).done;)r.push(s.value)}catch(o){a={error:o}}finally{try{s&&!s.done&&(t=n.return)&&t.call(n)}finally{if(a)throw a.error}}return r}function Z0(){for(var i=[],e=0;e<arguments.length;e++)i=i.concat(_f(arguments[e]));return i}function K0(){for(var i=0,e=0,t=arguments.length;e<t;e++)i+=arguments[e].length;for(var n=Array(i),s=0,e=0;e<t;e++)for(var r=arguments[e],a=0,o=r.length;a<o;a++,s++)n[s]=r[a];return n}function Q0(i,e,t){if(t||arguments.length===2)for(var n=0,s=e.length,r;n<s;n++)(r||!(n in e))&&(r||(r=Array.prototype.slice.call(e,0,n)),r[n]=e[n]);return i.concat(r||Array.prototype.slice.call(e))}function Na(i){return this instanceof Na?(this.v=i,this):new Na(i)}function eg(i,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t.apply(i,e||[]),s,r=[];return s=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),o("next"),o("throw"),o("return",a),s[Symbol.asyncIterator]=function(){return this},s;function a(d){return function(_){return Promise.resolve(_).then(d,u)}}function o(d,_){n[d]&&(s[d]=function(x){return new Promise(function(m,p){r.push([d,x,m,p])>1||c(d,x)})},_&&(s[d]=_(s[d])))}function c(d,_){try{l(n[d](_))}catch(x){f(r[0][3],x)}}function l(d){d.value instanceof Na?Promise.resolve(d.value.v).then(h,u):f(r[0][2],d)}function h(d){c("next",d)}function u(d){c("throw",d)}function f(d,_){d(_),r.shift(),r.length&&c(r[0][0],r[0][1])}}function tg(i){var e,t;return e={},n("next"),n("throw",function(s){throw s}),n("return"),e[Symbol.iterator]=function(){return this},e;function n(s,r){e[s]=i[s]?function(a){return(t=!t)?{value:Na(i[s](a)),done:!1}:r?r(a):a}:r}}function ig(i){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=i[Symbol.asyncIterator],t;return e?e.call(i):(i=typeof Sh=="function"?Sh(i):i[Symbol.iterator](),t={},n("next"),n("throw"),n("return"),t[Symbol.asyncIterator]=function(){return this},t);function n(r){t[r]=i[r]&&function(a){return new Promise(function(o,c){a=i[r](a),s(o,c,a.done,a.value)})}}function s(r,a,o,c){Promise.resolve(c).then(function(l){r({value:l,done:o})},a)}}function ng(i,e){return Object.defineProperty?Object.defineProperty(i,"raw",{value:e}):i.raw=e,i}function sg(i){if(i&&i.__esModule)return i;var e={};if(i!=null)for(var t=mf(i),n=0;n<t.length;n++)t[n]!=="default"&&Mh(e,i,t[n]);return Sw(e,i),e}function rg(i){return i&&i.__esModule?i:{default:i}}function ag(i,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?i!==e||!n:!e.has(i))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(i):n?n.value:e.get(i)}function og(i,e,t,n,s){if(n==="m")throw new TypeError("Private method is not writable");if(n==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?i!==e||!s:!e.has(i))throw new TypeError("Cannot write private member to an object whose class did not declare it");return n==="a"?s.call(i,t):s?s.value=t:e.set(i,t),t}function lg(i,e){if(e===null||typeof e!="object"&&typeof e!="function")throw new TypeError("Cannot use 'in' operator on non-object");return typeof i=="function"?e===i:i.has(e)}function cg(i,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var n,s;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");n=e[Symbol.asyncDispose]}if(n===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");n=e[Symbol.dispose],t&&(s=n)}if(typeof n!="function")throw new TypeError("Object not disposable.");s&&(n=function(){try{s.call(this)}catch(r){return Promise.reject(r)}}),i.stack.push({value:e,dispose:n,async:t})}else t&&i.stack.push({async:!0});return e}function hg(i){function e(r){i.error=i.hasError?new Mw(r,i.error,"An error was suppressed during disposal."):r,i.hasError=!0}var t,n=0;function s(){for(;t=i.stack.pop();)try{if(!t.async&&n===1)return n=0,i.stack.push(t),Promise.resolve().then(s);if(t.dispose){var r=t.dispose.call(t.value);if(t.async)return n|=2,Promise.resolve(r).then(s,function(a){return e(a),s()})}else n|=1}catch(a){e(a)}if(n===1)return i.hasError?Promise.reject(i.error):Promise.resolve();if(i.hasError)throw i.error}return s()}function ug(i,e,t,n){if(typeof i=="string"&&/^\.\.?\//.test(i)){if(t)for(var s in t){var r=i.slice(-s.length);if(r===s||n&&r.toLowerCase()===s.toLowerCase()){var a=t[s];return a===s?i:i.slice(0,-s.length)+a}}return i.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i,function(o,c,l,h,u){return c?e?".jsx":".js":l&&(!h||!u)?o:l+h+"."+u.toLowerCase()+"js"})}return i}var pf,bh,Mh,Sw,mf,Mw,ww,tt=um(()=>{pf=function(i,e){return pf=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(t,n){t.__proto__=n}||function(t,n){for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(t[s]=n[s])},pf(i,e)};bh=function(){return bh=Object.assign||function(e){for(var t,n=1,s=arguments.length;n<s;n++){t=arguments[n];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},bh.apply(this,arguments)};Mh=Object.create?function(i,e,t,n){n===void 0&&(n=t);var s=Object.getOwnPropertyDescriptor(e,t);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[t]}}),Object.defineProperty(i,n,s)}:function(i,e,t,n){n===void 0&&(n=t),i[n]=e[t]};Sw=Object.create?function(i,e){Object.defineProperty(i,"default",{enumerable:!0,value:e})}:function(i,e){i.default=e},mf=function(i){return mf=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},mf(i)};Mw=typeof SuppressedError=="function"?SuppressedError:function(i,e,t){var n=new Error(t);return n.name="SuppressedError",n.error=i,n.suppressed=e,n};ww={__extends:k0,__assign:bh,__rest:z0,__decorate:H0,__param:V0,__esDecorate:G0,__runInitializers:W0,__propKey:q0,__setFunctionName:X0,__metadata:Y0,__awaiter:j0,__generator:$0,__createBinding:Mh,__exportStar:J0,__values:Sh,__read:_f,__spread:Z0,__spreadArrays:K0,__spreadArray:Q0,__await:Na,__asyncGenerator:eg,__asyncDelegator:tg,__asyncValues:ig,__makeTemplateObject:ng,__importStar:sg,__importDefault:rg,__classPrivateFieldGet:ag,__classPrivateFieldSet:og,__classPrivateFieldIn:lg,__addDisposableResource:cg,__disposeResources:hg,__rewriteRelativeImportExtension:ug}});var il=_e(Js=>{"use strict";Object.defineProperty(Js,"__esModule",{value:!0});Js.E_CANCELED=Js.E_ALREADY_LOCKED=Js.E_TIMEOUT=void 0;Js.E_TIMEOUT=new Error("timeout while waiting for mutex to become available");Js.E_ALREADY_LOCKED=new Error("mutex already locked");Js.E_CANCELED=new Error("request for lock canceled")});var xf=_e(gf=>{"use strict";Object.defineProperty(gf,"__esModule",{value:!0});var dg=(tt(),Qe(et)),Ew=il(),Tw=function(){function i(e,t){t===void 0&&(t=Ew.E_CANCELED),this._value=e,this._cancelError=t,this._weightedQueues=[],this._weightedWaiters=[]}return i.prototype.acquire=function(e){var t=this;if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));return new Promise(function(n,s){t._weightedQueues[e-1]||(t._weightedQueues[e-1]=[]),t._weightedQueues[e-1].push({resolve:n,reject:s}),t._dispatch()})},i.prototype.runExclusive=function(e,t){return t===void 0&&(t=1),dg.__awaiter(this,void 0,void 0,function(){var n,s,r;return dg.__generator(this,function(a){switch(a.label){case 0:return[4,this.acquire(t)];case 1:n=a.sent(),s=n[0],r=n[1],a.label=2;case 2:return a.trys.push([2,,4,5]),[4,e(s)];case 3:return[2,a.sent()];case 4:return r(),[7];case 5:return[2]}})})},i.prototype.waitForUnlock=function(e){var t=this;if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));return new Promise(function(n){t._weightedWaiters[e-1]||(t._weightedWaiters[e-1]=[]),t._weightedWaiters[e-1].push(n),t._dispatch()})},i.prototype.isLocked=function(){return this._value<=0},i.prototype.getValue=function(){return this._value},i.prototype.setValue=function(e){this._value=e,this._dispatch()},i.prototype.release=function(e){if(e===void 0&&(e=1),e<=0)throw new Error("invalid weight ".concat(e,": must be positive"));this._value+=e,this._dispatch()},i.prototype.cancel=function(){var e=this;this._weightedQueues.forEach(function(t){return t.forEach(function(n){return n.reject(e._cancelError)})}),this._weightedQueues=[]},i.prototype._dispatch=function(){for(var e,t=this._value;t>0;t--){var n=(e=this._weightedQueues[t-1])===null||e===void 0?void 0:e.shift();if(n){var s=this._value,r=t;this._value-=t,t=this._value+1,n.resolve([s,this._newReleaser(r)])}}this._drainUnlockWaiters()},i.prototype._newReleaser=function(e){var t=this,n=!1;return function(){n||(n=!0,t.release(e))}},i.prototype._drainUnlockWaiters=function(){for(var e=this._value;e>0;e--)this._weightedWaiters[e-1]&&(this._weightedWaiters[e-1].forEach(function(t){return t()}),this._weightedWaiters[e-1]=[])},i}();gf.default=Tw});var pg=_e(yf=>{"use strict";Object.defineProperty(yf,"__esModule",{value:!0});var fg=(tt(),Qe(et)),Aw=xf(),Cw=function(){function i(e){this._semaphore=new Aw.default(1,e)}return i.prototype.acquire=function(){return fg.__awaiter(this,void 0,void 0,function(){var e,t;return fg.__generator(this,function(n){switch(n.label){case 0:return[4,this._semaphore.acquire()];case 1:return e=n.sent(),t=e[1],[2,t]}})})},i.prototype.runExclusive=function(e){return this._semaphore.runExclusive(function(){return e()})},i.prototype.isLocked=function(){return this._semaphore.isLocked()},i.prototype.waitForUnlock=function(){return this._semaphore.waitForUnlock()},i.prototype.release=function(){this._semaphore.isLocked()&&this._semaphore.release()},i.prototype.cancel=function(){return this._semaphore.cancel()},i}();yf.default=Cw});var vf=_e(Eh=>{"use strict";Object.defineProperty(Eh,"__esModule",{value:!0});Eh.withTimeout=void 0;var wh=(tt(),Qe(et)),Rw=il();function Pw(i,e,t){var n=this;return t===void 0&&(t=Rw.E_TIMEOUT),{acquire:function(s){if(s!==void 0&&s<=0)throw new Error("invalid weight ".concat(s,": must be positive"));return new Promise(function(r,a){return wh.__awaiter(n,void 0,void 0,function(){var o,c,l,h,u;return wh.__generator(this,function(f){switch(f.label){case 0:o=!1,c=setTimeout(function(){o=!0,a(t)},e),f.label=1;case 1:return f.trys.push([1,3,,4]),[4,i.acquire(s)];case 2:return l=f.sent(),o?(h=Array.isArray(l)?l[1]:l,h()):(clearTimeout(c),r(l)),[3,4];case 3:return u=f.sent(),o||(clearTimeout(c),a(u)),[3,4];case 4:return[2]}})})})},runExclusive:function(s,r){return wh.__awaiter(this,void 0,void 0,function(){var a,o;return wh.__generator(this,function(c){switch(c.label){case 0:a=function(){},c.label=1;case 1:return c.trys.push([1,,7,8]),[4,this.acquire(r)];case 2:return o=c.sent(),Array.isArray(o)?(a=o[1],[4,s(o[0])]):[3,4];case 3:return[2,c.sent()];case 4:return a=o,[4,s()];case 5:return[2,c.sent()];case 6:return[3,8];case 7:return a(),[7];case 8:return[2]}})})},release:function(s){i.release(s)},cancel:function(){return i.cancel()},waitForUnlock:function(s){if(s!==void 0&&s<=0)throw new Error("invalid weight ".concat(s,": must be positive"));return new Promise(function(r,a){var o=setTimeout(function(){return a(t)},e);i.waitForUnlock(s).then(function(){clearTimeout(o),r()})})},isLocked:function(){return i.isLocked()},getValue:function(){return i.getValue()},setValue:function(s){return i.setValue(s)}}}Eh.withTimeout=Pw});var mg=_e(Th=>{"use strict";Object.defineProperty(Th,"__esModule",{value:!0});Th.tryAcquire=void 0;var Iw=il(),Dw=vf();function Lw(i,e){return e===void 0&&(e=Iw.E_ALREADY_LOCKED),(0,Dw.withTimeout)(i,0,e)}Th.tryAcquire=Lw});var Ah=_e(Rn=>{"use strict";Object.defineProperty(Rn,"__esModule",{value:!0});Rn.tryAcquire=Rn.withTimeout=Rn.Semaphore=Rn.Mutex=void 0;var Fw=(tt(),Qe(et)),Uw=pg();Object.defineProperty(Rn,"Mutex",{enumerable:!0,get:function(){return Uw.default}});var Nw=xf();Object.defineProperty(Rn,"Semaphore",{enumerable:!0,get:function(){return Nw.default}});var Ow=vf();Object.defineProperty(Rn,"withTimeout",{enumerable:!0,get:function(){return Ow.withTimeout}});var Bw=mg();Object.defineProperty(Rn,"tryAcquire",{enumerable:!0,get:function(){return Bw.tryAcquire}});Fw.__exportStar(il(),Rn)});var _g=_e(bf=>{"use strict";Object.defineProperty(bf,"__esModule",{value:!0});var nl=[];nl[0]=function(){return function(){}};nl[1]=function(i,e){return typeof e>"u"?i:function(n){i(n,e)}};function kw(i){return nl[i]||(nl[i]=zw(i)),nl[i]}function zw(i){for(var e="return function dispatcher"+i+`(payload) {
`,t=[],n=[],s=0;s<i;s++)t.push("cb"+s),n.push("ctx"+s),e+="    cb"+s+"(payload, ctx"+s+`);
`;return e+="};",new(Function.bind.apply(Function,[void 0].concat(t.concat(n),[e])))}var Hw=function(){function i(){this.hasHandlers=!1,this._handlers=[],this._contexts=[],this._createDispatcher()}return i.prototype.addHandler=function(e,t){return this.isHandlerAttached(e,t)||(this._handlers.push(e),this._contexts.push(t),this._createDispatcher(),this._updateHasHandlers()),this},i.prototype.removeHandler=function(e,t){var n=this._getHandlerIndex(e,t);return typeof n<"u"&&(this._handlers.splice(n,1),this._contexts.splice(n,1),this._createDispatcher(),this._updateHasHandlers()),this},i.prototype.isHandlerAttached=function(e,t){return typeof this._getHandlerIndex(e,t)<"u"},i.prototype._updateHasHandlers=function(){this.hasHandlers=!!this._handlers.length},i.prototype._getHandlerIndex=function(e,t){var n=this._handlers.length,s;for(s=0;s<n&&!(this._handlers[s]===e&&this._contexts[s]===t);s++);return s<n?s:void 0},i.prototype._createDispatcher=function(){this.dispatch=kw(this._handlers.length).apply(this,this._handlers.concat(this._contexts))},i}();bf.default=Hw});var pi=_e(Sf=>{"use strict";Object.defineProperty(Sf,"__esModule",{value:!0});var Vw=_g();Sf.Event=Vw.default});var Rh=_e(Ch=>{"use strict";Object.defineProperty(Ch,"__esModule",{value:!0});Ch.default=void 0;var Mf;(function(i){let e;(function(t){t.stopped="stopped",t.running="running",t.paused="paused",t.error="error"})(e=i.State||(i.State={}))})(Mf||(Mf={}));Ch.default=Mf});var vg=_e(Ef=>{"use strict";Object.defineProperty(Ef,"__esModule",{value:!0});var Gw=pi(),gg="resolve_transaction",xg="reject_transaction",yg="error",wf=function(){function i(e,t){t===void 0&&(t=0),this._dispatch=e,this._rpcTimeout=t,this.error=new Gw.Event,this._rpcHandlers={},this._signalHandlers={},this._pendingTransactions={},this._nextTransactionId=0}return i.prototype.dispatch=function(e){var t=e;switch(t.type){case i.MessageType.signal:return this._handleSignal(t);case i.MessageType.rpc:return this._handeRpc(t);case i.MessageType.internal:return this._handleInternal(t);default:this._raiseError("invalid message type "+t.type)}},i.prototype.rpc=function(e,t,n){var s=this,r=this._nextTransactionId++;return this._dispatch({type:i.MessageType.rpc,transactionId:r,id:e,payload:t},n||void 0),new Promise(function(a,o){var c=s._pendingTransactions[r]={id:r,resolve:a,reject:o};s._rpcTimeout>0&&(s._pendingTransactions[r].timeoutHandle=setTimeout(function(){return s._transactionTimeout(c)},s._rpcTimeout))})},i.prototype.signal=function(e,t,n){return this._dispatch({type:i.MessageType.signal,id:e,payload:t},n||void 0),this},i.prototype.registerRpcHandler=function(e,t){if(this._rpcHandlers[e])throw new Error("rpc handler for "+e+" already registered");return this._rpcHandlers[e]=t,this},i.prototype.registerSignalHandler=function(e,t){return this._signalHandlers[e]||(this._signalHandlers[e]=[]),this._signalHandlers[e].push(t),this},i.prototype.deregisterRpcHandler=function(e,t){return this._rpcHandlers[e]&&delete this._rpcHandlers[e],this},i.prototype.deregisterSignalHandler=function(e,t){return this._signalHandlers[e]&&(this._signalHandlers[e]=this._signalHandlers[e].filter(function(n){return t!==n})),this},i.prototype._raiseError=function(e){this.error.dispatch(new Error(e)),this._dispatch({type:i.MessageType.internal,id:yg,payload:e})},i.prototype._handleSignal=function(e){if(!this._signalHandlers[e.id])return this._raiseError("invalid signal "+e.id);this._signalHandlers[e.id].forEach(function(t){return t(e.payload)})},i.prototype._handeRpc=function(e){var t=this;if(!this._rpcHandlers[e.id])return this._raiseError("invalid rpc "+e.id);Promise.resolve(this._rpcHandlers[e.id](e.payload)).then(function(n){return t._dispatch({type:i.MessageType.internal,id:gg,transactionId:e.transactionId,payload:n})},function(n){return t._dispatch({type:i.MessageType.internal,id:xg,transactionId:e.transactionId,payload:n})})},i.prototype._handleInternal=function(e){var t=typeof e.transactionId<"u"?this._pendingTransactions[e.transactionId]:void 0;switch(e.id){case gg:if(!t||typeof e.transactionId>"u")return this._raiseError("no pending transaction with id "+e.transactionId);t.resolve(e.payload),this._clearTransaction(this._pendingTransactions[e.transactionId]);break;case xg:if(!t||typeof e.transactionId>"u")return this._raiseError("no pending transaction with id "+e.transactionId);this._pendingTransactions[e.transactionId].reject(e.payload),this._clearTransaction(this._pendingTransactions[e.transactionId]);break;case yg:this.error.dispatch(new Error("remote error: "+e.payload));break;default:this._raiseError("unhandled internal message "+e.id);break}},i.prototype._transactionTimeout=function(e){e.reject("transaction timed out"),this._raiseError("transaction "+e.id+" timed out"),delete this._pendingTransactions[e.id]},i.prototype._clearTransaction=function(e){typeof e.timeoutHandle<"u"&&clearTimeout(e.timeoutHandle),delete this._pendingTransactions[e.id]},i}();(function(i){var e;(function(t){t[t.signal=0]="signal",t[t.rpc=1]="rpc",t[t.internal=2]="internal"})(e=i.MessageType||(i.MessageType={}))})(wf||(wf={}));Ef.default=wf});var bg=_e(Tf=>{"use strict";Object.defineProperty(Tf,"__esModule",{value:!0});var Ww=vg();Tf.RpcProvider=Ww.default});var Sg=_e(Ph=>{"use strict";Object.defineProperty(Ph,"__esModule",{value:!0});Ph.default=void 0;var Af=class{constructor(e,t,n,s,r){if(this._videoProxy=e,this._controlProxy=t,this._waveformChannels=n,this._pcmChannel=s,this._asyncIOProxy=r,this._config=null,this._waveformChannels.length!==2)throw new Error(`invalid channel count ${this._waveformChannels.length}`)}setConfig(e){this._config=e}getConfig(){return this._config}getVideo(){return this._videoProxy}getJoystick(e){return this._controlProxy.getJoystick(e)}getControlPanel(){return this._controlProxy.getControlPanel()}getPaddle(e){return this._controlProxy.getPaddle(e)}getWaveformChannels(){return this._waveformChannels}getPCMChannel(){return this._pcmChannel}getVideoProxy(){return this._videoProxy}getAsyncIO(){return this._asyncIOProxy}};Ph.default=Af});var Mg=_e(Ih=>{"use strict";Object.defineProperty(Ih,"__esModule",{value:!0});Ih.default=void 0;var Cf=class{constructor(e,t,n){this._value=e,this._releaseCB=t,this._disposeCB=n,this._isAvailable=!1,this._isDisposed=!1}adopt(e){this._value=e}get(){return this._value}release(){this._releaseCB(this)}dispose(){this._disposeCB(this)}};Ih.default=Cf});var Pf=_e(Dh=>{"use strict";Object.defineProperty(Dh,"__esModule",{value:!0});Dh.default=void 0;var qw=(tt(),Qe(et)),wg=pi(),Xw=qw.__importDefault(Mg()),Rf=class{constructor(e){this._factory=e,this.event={release:new wg.Event,dispose:new wg.Event},this._pool=[],this._poolSize=0}get(){let e;if(this._poolSize===0){let t=this._factory();e=new Xw.default(t,n=>this._releaseMember(n),n=>this._disposeMember(n))}else e=this._pool[--this._poolSize],e._isAvailable=!1;return e}_releaseMember(e){if(e._isAvailable)throw new Error("Trying to release an already released pool member");if(e._isDisposed)throw new Error("Trying to release an already disposed pool member");let t=this._poolSize++;this._pool[t]=e,e._isAvailable=!0,e._poolPosition=t,this.event.release.dispatch(e.get())}_disposeMember(e){if(e._isDisposed)throw new Error("Trying to dispose of an already disposed pool member");e._isAvailable&&(this._poolSize>1&&(this._pool[e._poolPosition]=this._pool[this._poolSize-1]),this._poolSize--),e._isDisposed=!0,this.event.dispose.dispatch(e.get())}};Dh.default=Rf});var Fr=_e(Zs=>{"use strict";Object.defineProperty(Zs,"__esModule",{value:!0});Zs.SIGNAL_TYPE=Zs.RPC_TYPE=void 0;Zs.RPC_TYPE={emulationPause:"emulation/pause",emulationReset:"emulation/reset",emulationResume:"emulation/resume",emulationSetRateLimit:"emulation/setRateLimit",emulationStart:"emulation/start",emulationStop:"emulation/stop",emulationFetchLastError:"emulation/fetchLastError",getVideoParameters:"video/getParameters",getWaveformAudioParameters:i=>`audio/waveform/getParameters/${i}`,getPCMAudioParameters:i=>`audio/pcm/getParameters/${i}`,setup:"/setup"};Object.freeze(Zs.RPC_TYPE);Zs.SIGNAL_TYPE={emulationError:"emulation/error",emulationFrequencyUpdate:"emulation/frequencyUpdate",videoNewFrame:"video/newFrame",videoReturnSurface:"video/returnSurface",controlStateUpdate:"control/stateUpdate",waveformAudioVolumeChange:"audio/waveform/volumeChange",waveformAudioBufferChange:"audio/waveform/bufferChange",pcmAudioNewFrame:i=>`audio/pcm/newFrame/${i}`,pcmAudioTogglePause:i=>`audio/pcm/togglePause/${i}`,pcmAudioReturnFrame:i=>`audio/pcm/returnFrame/${i}`,audioStop:"audio/stop",messageFromAsyncIO:"asyncIO/messageFrom",messageToAsyncIO:"asyncIO/messageTo"};Object.freeze(Zs.SIGNAL_TYPE)});var Tg=_e(Lh=>{"use strict";Object.defineProperty(Lh,"__esModule",{value:!0});Lh.default=void 0;var Eg=(tt(),Qe(et)),Yw=pi(),jw=Eg.__importDefault(Pf()),If=Fr(),Df=class i{constructor(e){this._rpc=e,this.newFrame=new Yw.Event,this._framePool=new jw.default(()=>null),this._frameMap=null,this._active=!1,this._width=0,this._height=0,this._framePool.event.release.addHandler(i._onDisposeFrame,this)}init(){this._rpc.registerSignalHandler(If.SIGNAL_TYPE.videoNewFrame,this._onNewFrame.bind(this))}start(){return Eg.__awaiter(this,void 0,void 0,function*(){this._active&&this.stop();let e=yield this._rpc.rpc(If.RPC_TYPE.getVideoParameters);this._active=!0,this._width=e.width,this._height=e.height,this._frameMap=new WeakMap})}stop(){this._active=!1}getWidth(){return this._width}getHeight(){return this._height}static _onDisposeFrame(e,t){if(!t._active)return;if(!t._frameMap.has(e)){console.warn("unknown imageData returned to proxy");return}let n=t._frameMap.get(e);t._frameMap.delete(e),t._rpc.signal(If.SIGNAL_TYPE.videoReturnSurface,{id:n,buffer:e.data.buffer},[e.data.buffer])}_onNewFrame(e){if(!this._active){console.warn("video proxy deactivated: ignoring frame");return}if(this._width!==e.width||this._height!==e.height){console.warn("surface dimensions do not match; ignoring frame");return}let t=this._framePool.get(),n=new ImageData(new Uint8ClampedArray(e.buffer),e.width,e.height);t.adopt(n),this._frameMap.set(n,e.id),this.newFrame.dispatch(t)}};Lh.default=Df});var Fh=_e(Ff=>{"use strict";Object.defineProperty(Ff,"__esModule",{value:!0});var Ag=pi(),Lf=class{constructor(e=!1){this._state=e,this.stateChanged=new Ag.Event,this.beforeRead=new Ag.Event}read(){return this.beforeRead.dispatch(this),this._state}peek(){return this._state}toggle(e){this._state!==e&&(this._state=e,this.stateChanged.dispatch(e))}};Ff.default=Lf});var Cg=_e(Nf=>{"use strict";Object.defineProperty(Nf,"__esModule",{value:!0});var $w=(tt(),Qe(et)),sl=$w.__importDefault(Fh()),Uf=class{constructor(){this._left=new sl.default,this._right=new sl.default,this._up=new sl.default,this._down=new sl.default,this._fire=new sl.default}getLeft(){return this._left}getRight(){return this._right}getUp(){return this._up}getDown(){return this._down}getFire(){return this._fire}};Nf.default=Uf});var Rg=_e(Uh=>{"use strict";Object.defineProperty(Uh,"__esModule",{value:!0});Uh.default=void 0;var Jw=(tt(),Qe(et)),rl=Jw.__importDefault(Fh()),Of=class{constructor(){this._selectSwitch=new rl.default,this._resetButton=new rl.default,this._colorSwitch=new rl.default,this._difficutlyP0=new rl.default,this._difficutlyP1=new rl.default}getSelectSwitch(){return this._selectSwitch}getResetButton(){return this._resetButton}getColorSwitch(){return this._colorSwitch}getDifficultySwitchP0(){return this._difficutlyP0}getDifficultySwitchP1(){return this._difficutlyP1}};Uh.default=Of});var Pg=_e(kf=>{"use strict";Object.defineProperty(kf,"__esModule",{value:!0});var Zw=(tt(),Qe(et)),Kw=pi(),Qw=Zw.__importDefault(Fh()),Bf=class{constructor(){this.valueChanged=new Kw.Event,this._fireSwitch=new Qw.default,this._value=.5}setValue(e){this._value=e,this.valueChanged.dispatch(e)}getValue(){return this._value}getFire(){return this._fireSwitch}};kf.default=Bf});var Ig=_e(Nh=>{"use strict";Object.defineProperty(Nh,"__esModule",{value:!0});Nh.default=void 0;var Hf=(tt(),Qe(et)),eE=Hf.__importDefault(Cg()),tE=Hf.__importDefault(Rg()),iE=Hf.__importDefault(Pg()),nE=Fr(),zf=class i{constructor(e){this._rpc=e,this._joysticks=new Array(2),this._paddles=new Array(4),this._controlPanel=new tE.default;for(let t=0;t<2;t++)this._joysticks[t]=new eE.default;for(let t=0;t<4;t++)this._paddles[t]=new iE.default}sendUpdate(){this._rpc.signal(nE.SIGNAL_TYPE.controlStateUpdate,{joystickState:this._joysticks.map(i._joystickState),paddleState:this._paddles.map(i._paddleState),controlPanelState:i._controlPanelState(this._controlPanel)})}getJoystick(e){if(e<0||e>1)throw new Error(`invalid joystick index ${e}`);return this._joysticks[e]}getControlPanel(){return this._controlPanel}getPaddle(e){if(e<0||e>3)throw new Error(`invalid paddle index ${e}`);return this._paddles[e]}static _joystickState(e){return{up:e.getUp().read(),down:e.getDown().read(),left:e.getLeft().read(),right:e.getRight().read(),fire:e.getFire().read()}}static _paddleState(e){return{value:e.getValue(),fire:e.getFire().read()}}static _controlPanelState(e){return{difficulty0:e.getDifficultySwitchP0().read(),difficulty1:e.getDifficultySwitchP1().read(),select:e.getSelectSwitch().read(),reset:e.getResetButton().read(),color:e.getColorSwitch().read()}}};Nh.default=zf});var Zt=_e(Oh=>{"use strict";Object.defineProperty(Oh,"__esModule",{value:!0});Oh.default=void 0;var Vf;(function(i){class e{constructor(){this.a=0,this.x=0,this.y=0,this.s=0,this.p=0,this.flags=0,this.irq=!1,this.nmi=!1}}i.State=e})(Vf||(Vf={}));Oh.default=Vf});var ei=_e(Wf=>{"use strict";Object.defineProperty(Wf,"__esModule",{value:!0});var Gf=class{constructor(){this.cycleType=0,this.address=0,this.value=0,this.pollInterrupts=!1,this.nextStep=null}read(e,t){return this.cycleType=0,this.address=t,this.nextStep=e,this}write(e,t,n){return this.cycleType=1,this.address=t,this.value=n,this.nextStep=e,this}poll(e){return this.pollInterrupts=e,this}};Wf.default=Gf});var ti=_e(Oa=>{"use strict";Object.defineProperty(Oa,"__esModule",{value:!0});Oa.Immutable=Oa.freezeImmutables=void 0;var Bh=Symbol("immutable properties");function sE(i){let e=i[Bh];if(e)for(let t of e)Object.defineProperty(i,t,{writable:!1,configurable:!1})}Oa.freezeImmutables=sE;function rE(i,e){i[Bh]||Object.defineProperty(i,Bh,{value:[],writable:!1,enumerable:!1}),i[Bh].push(e)}Oa.Immutable=rE});var Dg=_e(kh=>{"use strict";Object.defineProperty(kh,"__esModule",{value:!0});kh.boot=void 0;var Kt=(tt(),Qe(et)),aE=Kt.__importDefault(Zt()),oE=Kt.__importDefault(ei()),Pn=ti(),sn=class{constructor(e){this.reset=()=>this._result.read(this._pre1Step,255),this._pre1Step=()=>this._result.read(this._pre2Step,255),this._pre2Step=()=>this._result.read(this._stack1Step,256),this._stack1Step=()=>this._result.read(this._stack2Step,511),this._stack2Step=()=>(this._state.s=253,this._result.read(this._stack3Step,510)),this._stack3Step=()=>this._result.read(this._readTargetLoStep,65532),this._readTargetLoStep=t=>(this._targetAddress=t,this._result.read(this._readTargetHiStep,65533)),this._readTargetHiStep=t=>(this._targetAddress|=t<<8,this._state.p=this._targetAddress,null),this._targetAddress=0,this._result=new oE.default,this._state=e,(0,Pn.freezeImmutables)(this)}};Kt.__decorate([Pn.Immutable,Kt.__metadata("design:type",Object)],sn.prototype,"reset",void 0);Kt.__decorate([Pn.Immutable,Kt.__metadata("design:type",Object)],sn.prototype,"_pre1Step",void 0);Kt.__decorate([Pn.Immutable,Kt.__metadata("design:type",Object)],sn.prototype,"_pre2Step",void 0);Kt.__decorate([Pn.Immutable,Kt.__metadata("design:type",Object)],sn.prototype,"_stack1Step",void 0);Kt.__decorate([Pn.Immutable,Kt.__metadata("design:type",Object)],sn.prototype,"_stack2Step",void 0);Kt.__decorate([Pn.Immutable,Kt.__metadata("design:type",Object)],sn.prototype,"_stack3Step",void 0);Kt.__decorate([Pn.Immutable,Kt.__metadata("design:type",Object)],sn.prototype,"_readTargetLoStep",void 0);Kt.__decorate([Pn.Immutable,Kt.__metadata("design:type",Object)],sn.prototype,"_readTargetHiStep",void 0);Kt.__decorate([Pn.Immutable,Kt.__metadata("design:type",Object)],sn.prototype,"_result",void 0);Kt.__decorate([Pn.Immutable,Kt.__metadata("design:type",aE.default.State)],sn.prototype,"_state",void 0);var lE=i=>new sn(i);kh.boot=lE});var Lg=_e(Ks=>{"use strict";Object.defineProperty(Ks,"__esModule",{value:!0});Ks.nmi=Ks.irq=Ks.brk=void 0;var Yt=(tt(),Qe(et)),cE=Yt.__importDefault(Zt()),hE=Yt.__importDefault(ei()),dn=ti(),Ii=class{constructor(e,t,n){this.reset=()=>this._result.read(this._dummyRead,this._state.p),this._dummyRead=()=>(this._isBrk&&(this._state.p=this._state.p+1&65535),this._result.write(this._pushPch,256+this._state.s,this._state.p>>>8)),this._pushPch=()=>(this._state.s=this._state.s-1&255,this._result.write(this._pushPcl,256+this._state.s,this._state.p&255).poll(!0)),this._pushPcl=()=>(this._state.s=this._state.s-1&255,this._vector=this._state.nmi?65530:this._defaultVector,this._result.write(this._pushFlags,256+this._state.s,this._isBrk?this._state.flags|16:this._state.flags&-17)),this._pushFlags=()=>(this._state.s=this._state.s-1&255,this._result.read(this._fetchPcl,this._vector)),this._fetchPcl=s=>(this._state.flags|=4,this._state.p=s,this._result.read(this._fetchPch,++this._vector)),this._fetchPch=s=>(this._state.p=this._state.p|s<<8,this._state.nmi=this._state.irq=!1,null),this._vector=0,this._result=new hE.default,this._state=e,this._defaultVector=t,this._isBrk=n,(0,dn.freezeImmutables)(this)}};Yt.__decorate([dn.Immutable,Yt.__metadata("design:type",Object)],Ii.prototype,"reset",void 0);Yt.__decorate([dn.Immutable,Yt.__metadata("design:type",Object)],Ii.prototype,"_dummyRead",void 0);Yt.__decorate([dn.Immutable,Yt.__metadata("design:type",Object)],Ii.prototype,"_pushPch",void 0);Yt.__decorate([dn.Immutable,Yt.__metadata("design:type",Object)],Ii.prototype,"_pushPcl",void 0);Yt.__decorate([dn.Immutable,Yt.__metadata("design:type",Object)],Ii.prototype,"_pushFlags",void 0);Yt.__decorate([dn.Immutable,Yt.__metadata("design:type",Object)],Ii.prototype,"_fetchPcl",void 0);Yt.__decorate([dn.Immutable,Yt.__metadata("design:type",Object)],Ii.prototype,"_fetchPch",void 0);Yt.__decorate([dn.Immutable,Yt.__metadata("design:type",Object)],Ii.prototype,"_result",void 0);Yt.__decorate([dn.Immutable,Yt.__metadata("design:type",cE.default.State)],Ii.prototype,"_state",void 0);Yt.__decorate([dn.Immutable,Yt.__metadata("design:type",Number)],Ii.prototype,"_defaultVector",void 0);Yt.__decorate([dn.Immutable,Yt.__metadata("design:type",Boolean)],Ii.prototype,"_isBrk",void 0);var uE=i=>new Ii(i,65534,!0);Ks.brk=uE;var dE=i=>new Ii(i,65534,!1);Ks.irq=dE;var fE=i=>new Ii(i,65530,!1);Ks.nmi=fE});var Xf=_e(Yn=>{"use strict";Object.defineProperty(Yn,"__esModule",{value:!0});Yn.irq=Yn.nmi=Yn.brk=Yn.boot=void 0;var pE=Dg();Object.defineProperty(Yn,"boot",{enumerable:!0,get:function(){return pE.boot}});var qf=Lg();Object.defineProperty(Yn,"brk",{enumerable:!0,get:function(){return qf.brk}});Object.defineProperty(Yn,"nmi",{enumerable:!0,get:function(){return qf.nmi}});Object.defineProperty(Yn,"irq",{enumerable:!0,get:function(){return qf.irq}})});var Yf=_e(Ba=>{"use strict";Object.defineProperty(Ba,"__esModule",{value:!0});Ba.default=void 0;var ys=class{constructor(e,t,n=t){this.operation=e,this.addressingMode=t,this.effectiveAddressingMode=n}getSize(){switch(this.effectiveAddressingMode){case 1:case 2:case 6:case 9:case 8:case 11:case 5:return 2;case 3:case 7:case 10:case 4:return 3;default:return 1}}};Ba.default=ys;(function(i){let e;(function(t){t[t.adc=0]="adc",t[t.and=1]="and",t[t.asl=2]="asl",t[t.bcc=3]="bcc",t[t.bcs=4]="bcs",t[t.beq=5]="beq",t[t.bit=6]="bit",t[t.bmi=7]="bmi",t[t.bne=8]="bne",t[t.bpl=9]="bpl",t[t.brk=10]="brk",t[t.bvc=11]="bvc",t[t.bvs=12]="bvs",t[t.clc=13]="clc",t[t.cld=14]="cld",t[t.cli=15]="cli",t[t.clv=16]="clv",t[t.cmp=17]="cmp",t[t.cpx=18]="cpx",t[t.cpy=19]="cpy",t[t.dec=20]="dec",t[t.dex=21]="dex",t[t.dey=22]="dey",t[t.eor=23]="eor",t[t.inc=24]="inc",t[t.inx=25]="inx",t[t.iny=26]="iny",t[t.jmp=27]="jmp",t[t.jsr=28]="jsr",t[t.lda=29]="lda",t[t.ldx=30]="ldx",t[t.ldy=31]="ldy",t[t.lsr=32]="lsr",t[t.nop=33]="nop",t[t.ora=34]="ora",t[t.pha=35]="pha",t[t.php=36]="php",t[t.pla=37]="pla",t[t.plp=38]="plp",t[t.rol=39]="rol",t[t.ror=40]="ror",t[t.rti=41]="rti",t[t.rts=42]="rts",t[t.sbc=43]="sbc",t[t.sec=44]="sec",t[t.sed=45]="sed",t[t.sei=46]="sei",t[t.sta=47]="sta",t[t.stx=48]="stx",t[t.sty=49]="sty",t[t.tax=50]="tax",t[t.tay=51]="tay",t[t.tsx=52]="tsx",t[t.txa=53]="txa",t[t.txs=54]="txs",t[t.tya=55]="tya",t[t.dop=56]="dop",t[t.top=57]="top",t[t.alr=58]="alr",t[t.axs=59]="axs",t[t.dcp=60]="dcp",t[t.lax=61]="lax",t[t.arr=62]="arr",t[t.slo=63]="slo",t[t.aax=64]="aax",t[t.lar=65]="lar",t[t.isc=66]="isc",t[t.aac=67]="aac",t[t.atx=68]="atx",t[t.rra=69]="rra",t[t.rla=70]="rla",t[t.invalid=71]="invalid"})(e=i.OperationMap||(i.OperationMap={})),i.opcodes=new Array(256)})(ys||(ys={}));Ba.default=ys;(function(i){let e;(function(t){for(let o=0;o<256;o++)i.opcodes[o]=new i(71,12);let n,s,r;for(let o=0;o<8;o++){switch(o){case 0:n=34;break;case 1:n=1;break;case 2:n=23;break;case 3:n=0;break;case 4:n=47;break;case 5:n=29;break;case 6:n=17;break;case 7:n=43;break}for(let c=0;c<8;c++){switch(c){case 0:s=8;break;case 1:s=2;break;case 2:s=1;break;case 3:s=3;break;case 4:s=11;break;case 5:s=6;break;case 6:s=10;break;case 7:s=7;break}n===47&&s===1&&(s=12),n!==71&&s!==12&&(r=o<<5|c<<2|1,i.opcodes[r]=new i(n,s))}}function a(o,c,l,h){if(i.opcodes[o].operation!==71)throw new Error("entry for opcode "+o+" already exists");i.opcodes[o]=new i(c,l,h)}a(6,2,2),a(10,2,0),a(14,2,3),a(22,2,6),a(30,2,7),a(38,39,2),a(42,39,0),a(46,39,3),a(54,39,6),a(62,39,7),a(70,32,2),a(74,32,0),a(78,32,3),a(86,32,6),a(94,32,7),a(102,40,2),a(106,40,0),a(110,40,3),a(118,40,6),a(126,40,7),a(134,48,2),a(142,48,3),a(150,48,9),a(162,30,1),a(166,30,2),a(174,30,3),a(182,30,9),a(190,30,10),a(198,20,2),a(206,20,3),a(214,20,6),a(222,20,7),a(230,24,2),a(238,24,3),a(246,24,6),a(254,24,7),a(36,6,2),a(44,6,3),a(76,27,3),a(108,27,4),a(132,49,2),a(140,49,3),a(148,49,6),a(160,31,1),a(164,31,2),a(172,31,3),a(180,31,6),a(188,31,7),a(192,19,1),a(196,19,2),a(204,19,3),a(224,18,1),a(228,18,2),a(236,18,3),a(16,9,5),a(48,7,5),a(80,11,5),a(112,12,5),a(144,3,5),a(176,4,5),a(208,8,5),a(240,5,5),a(0,10,0),a(32,28,0,3),a(64,41,0),a(96,42,0),a(8,36,0),a(40,38,0),a(72,35,0),a(104,37,0),a(136,22,0),a(168,51,0),a(200,26,0),a(232,25,0),a(24,13,0),a(56,44,0),a(88,15,0),a(120,46,0),a(152,55,0),a(184,16,0),a(216,14,0),a(248,45,0),a(138,53,0),a(154,54,0),a(170,50,0),a(186,52,0),a(202,21,0),a(234,33,0),a(26,33,0),a(58,33,0),a(90,33,0),a(122,33,0),a(218,33,0),a(250,33,0),a(4,56,2),a(20,56,6),a(52,56,6),a(68,56,2),a(84,56,6),a(100,56,2),a(116,56,6),a(128,56,1),a(130,56,1),a(137,56,1),a(194,56,1),a(212,56,6),a(226,56,1),a(244,56,6),a(12,57,3),a(28,57,7),a(60,57,7),a(92,57,7),a(124,57,7),a(220,57,7),a(252,57,7),a(235,43,1),a(75,58,1),a(203,59,1),a(199,60,2),a(215,60,6),a(207,60,3),a(223,60,7),a(219,60,10),a(195,60,8),a(211,60,11),a(167,61,2),a(183,61,9),a(175,61,3),a(191,61,10),a(163,61,8),a(179,61,11),a(107,62,1),a(7,63,2),a(23,63,6),a(15,63,3),a(31,63,7),a(27,63,10),a(3,63,8),a(19,63,11),a(135,64,2),a(151,64,9),a(131,64,8),a(143,64,3),a(187,65,10),a(231,66,2),a(247,66,6),a(239,66,3),a(255,66,7),a(251,66,10),a(227,66,8),a(243,66,11),a(11,67,1),a(43,67,1),a(171,68,1),a(103,69,2),a(119,69,6),a(111,69,3),a(127,69,7),a(123,69,10),a(99,69,8),a(115,69,11),a(39,70,2),a(55,70,6),a(47,70,3),a(63,70,7),a(59,70,10),a(35,70,8),a(51,70,11)})(e=i.__init||(i.__init={}))})(ys||(ys={}));Ba.default=ys});var Fg=_e(zh=>{"use strict";Object.defineProperty(zh,"__esModule",{value:!0});zh.absolute=void 0;var Xi=(tt(),Qe(et)),mE=Xi.__importDefault(Zt()),_E=Xi.__importDefault(ei()),Ur=ti(),vs=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchLo,this._state.p),this._fetchLo=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._result.read(this._fetchHi,this._state.p)),this._fetchHi=n=>(this._operand|=n<<8,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new _E.default,this._state=e,this._next=t,(0,Ur.freezeImmutables)(this)}};Xi.__decorate([Ur.Immutable,Xi.__metadata("design:type",Object)],vs.prototype,"reset",void 0);Xi.__decorate([Ur.Immutable,Xi.__metadata("design:type",Object)],vs.prototype,"_fetchLo",void 0);Xi.__decorate([Ur.Immutable,Xi.__metadata("design:type",Object)],vs.prototype,"_fetchHi",void 0);Xi.__decorate([Ur.Immutable,Xi.__metadata("design:type",Object)],vs.prototype,"_result",void 0);Xi.__decorate([Ur.Immutable,Xi.__metadata("design:type",mE.default.State)],vs.prototype,"_state",void 0);Xi.__decorate([Ur.Immutable,Xi.__metadata("design:type",Function)],vs.prototype,"_next",void 0);var gE=(i,e)=>new vs(i,e);zh.absolute=gE});var Ug=_e(ka=>{"use strict";Object.defineProperty(ka,"__esModule",{value:!0});ka.absoluteY=ka.absoluteX=void 0;var Bt=(tt(),Qe(et)),jf=Bt.__importDefault(Zt()),xE=Bt.__importDefault(ei()),fn=ti(),Mi=class i{constructor(e,t,n=()=>null,s=!1){this.reset=()=>this._result.read(this._fetchLo,this._state.p),this._fetchLo=r=>(this._operand=r,this._state.p=this._state.p+1&65535,this._result.read(this._fetchHi,this._state.p)),this._fetchHi=r=>{this._operand|=r<<8,this._state.p=this._state.p+1&65535;let a=this._indexExtractor(this._state);return this._carry=(this._operand&255)+a>255,this._operand=this._operand&65280|this._operand+a&255,this._carry||this._writeOp?this._result.read(this._dereferenceAndCarry,this._operand):this._next(this._operand,this._state)},this._dereferenceAndCarry=r=>(this._carry&&(this._operand=this._operand+256&65535),this._next(this._operand,this._state)),this._operand=0,this._carry=!1,this._result=new xE.default,this._state=e,this._indexExtractor=t,this._next=n,this._writeOp=s,(0,fn.freezeImmutables)(this)}static absoluteX(e,t,n){return new i(e,s=>s.x,t,n)}static absoluteY(e,t,n){return new i(e,s=>s.y,t,n)}};Bt.__decorate([fn.Immutable,Bt.__metadata("design:type",Object)],Mi.prototype,"reset",void 0);Bt.__decorate([fn.Immutable,Bt.__metadata("design:type",Object)],Mi.prototype,"_fetchLo",void 0);Bt.__decorate([fn.Immutable,Bt.__metadata("design:type",Object)],Mi.prototype,"_fetchHi",void 0);Bt.__decorate([fn.Immutable,Bt.__metadata("design:type",Object)],Mi.prototype,"_dereferenceAndCarry",void 0);Bt.__decorate([fn.Immutable,Bt.__metadata("design:type",Object)],Mi.prototype,"_result",void 0);Bt.__decorate([fn.Immutable,Bt.__metadata("design:type",jf.default.State)],Mi.prototype,"_state",void 0);Bt.__decorate([fn.Immutable,Bt.__metadata("design:type",Function)],Mi.prototype,"_indexExtractor",void 0);Bt.__decorate([fn.Immutable,Bt.__metadata("design:type",Function)],Mi.prototype,"_next",void 0);Bt.__decorate([fn.Immutable,Bt.__metadata("design:type",Boolean)],Mi.prototype,"_writeOp",void 0);Bt.__decorate([fn.Immutable,Bt.__metadata("design:type",Function),Bt.__metadata("design:paramtypes",[jf.default.State,Function,Boolean]),Bt.__metadata("design:returntype",Mi)],Mi,"absoluteX",null);Bt.__decorate([fn.Immutable,Bt.__metadata("design:type",Function),Bt.__metadata("design:paramtypes",[jf.default.State,Function,Boolean]),Bt.__metadata("design:returntype",Mi)],Mi,"absoluteY",null);var yE=(i,e,t)=>Mi.absoluteX(i,e,t);ka.absoluteX=yE;var vE=(i,e,t)=>Mi.absoluteY(i,e,t);ka.absoluteY=vE});var Ng=_e(Hh=>{"use strict";Object.defineProperty(Hh,"__esModule",{value:!0});Hh.dereference=void 0;var pn=(tt(),Qe(et)),bE=pn.__importDefault(ei()),za=ti(),SE=pn.__importDefault(Zt()),Qs=class{constructor(e,t=()=>null){this.reset=n=>this._result.read(this._dereference,n),this._dereference=n=>this._next(n,this._state),this._result=new bE.default,this._next=t,this._state=e,(0,za.freezeImmutables)(this)}};pn.__decorate([za.Immutable,pn.__metadata("design:type",Object)],Qs.prototype,"reset",void 0);pn.__decorate([za.Immutable,pn.__metadata("design:type",Object)],Qs.prototype,"_dereference",void 0);pn.__decorate([za.Immutable,pn.__metadata("design:type",Object)],Qs.prototype,"_result",void 0);pn.__decorate([za.Immutable,pn.__metadata("design:type",SE.default.State)],Qs.prototype,"_state",void 0);pn.__decorate([za.Immutable,pn.__metadata("design:type",Function)],Qs.prototype,"_next",void 0);var ME=(i,e)=>new Qs(i,e);Hh.dereference=ME});var Og=_e(Vh=>{"use strict";Object.defineProperty(Vh,"__esModule",{value:!0});Vh.immediate=void 0;var mn=(tt(),Qe(et)),wE=mn.__importDefault(Zt()),EE=mn.__importDefault(ei()),Ha=ti(),er=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchOperand,this._state.p),this._fetchOperand=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new EE.default,this._state=e,this._next=t,(0,Ha.freezeImmutables)(this)}};mn.__decorate([Ha.Immutable,mn.__metadata("design:type",Object)],er.prototype,"reset",void 0);mn.__decorate([Ha.Immutable,mn.__metadata("design:type",Object)],er.prototype,"_fetchOperand",void 0);mn.__decorate([Ha.Immutable,mn.__metadata("design:type",Object)],er.prototype,"_result",void 0);mn.__decorate([Ha.Immutable,mn.__metadata("design:type",wE.default.State)],er.prototype,"_state",void 0);mn.__decorate([Ha.Immutable,mn.__metadata("design:type",Function)],er.prototype,"_next",void 0);var TE=(i,e)=>new er(i,e);Vh.immediate=TE});var Bg=_e(Gh=>{"use strict";Object.defineProperty(Gh,"__esModule",{value:!0});Gh.indexedIndirectX=void 0;var mi=(tt(),Qe(et)),AE=mi.__importDefault(Zt()),CE=mi.__importDefault(ei()),bs=ti(),In=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=n=>(this._address=n,this._state.p=this._state.p+1&65535,this._result.read(this._addIndex,this._address)),this._addIndex=n=>(this._address=this._address+this._state.x&255,this._result.read(this._fetchLo,this._address)),this._fetchLo=n=>(this._operand=n,this._address=this._address+1&255,this._result.read(this._fetchHi,this._address)),this._fetchHi=n=>(this._operand|=n<<8,this._next(this._operand,this._state)),this._operand=0,this._address=0,this._result=new CE.default,this._state=e,this._next=t,(0,bs.freezeImmutables)(this)}};mi.__decorate([bs.Immutable,mi.__metadata("design:type",Object)],In.prototype,"reset",void 0);mi.__decorate([bs.Immutable,mi.__metadata("design:type",Object)],In.prototype,"_fetchAddress",void 0);mi.__decorate([bs.Immutable,mi.__metadata("design:type",Object)],In.prototype,"_addIndex",void 0);mi.__decorate([bs.Immutable,mi.__metadata("design:type",Object)],In.prototype,"_fetchLo",void 0);mi.__decorate([bs.Immutable,mi.__metadata("design:type",Object)],In.prototype,"_fetchHi",void 0);mi.__decorate([bs.Immutable,mi.__metadata("design:type",Object)],In.prototype,"_result",void 0);mi.__decorate([bs.Immutable,mi.__metadata("design:type",AE.default.State)],In.prototype,"_state",void 0);mi.__decorate([bs.Immutable,mi.__metadata("design:type",Function)],In.prototype,"_next",void 0);var RE=(i,e)=>new In(i,e);Gh.indexedIndirectX=RE});var kg=_e(Wh=>{"use strict";Object.defineProperty(Wh,"__esModule",{value:!0});Wh.indirectIndexedY=void 0;var ri=(tt(),Qe(et)),PE=ri.__importDefault(Zt()),IE=ri.__importDefault(ei()),jn=ti(),_n=class{constructor(e,t=()=>null,n){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=s=>(this._address=s,this._state.p=this._state.p+1&65535,this._result.read(this._fetchLo,this._address)),this._fetchLo=s=>(this._operand=s,this._address=this._address+1&255,this._result.read(this._fetchHi,this._address)),this._fetchHi=s=>(this._operand|=s<<8,this._carry=(this._operand&255)+this._state.y>255,this._operand=this._operand&65280|this._operand+this._state.y&255,this._carry||this._writeOp?this._result.read(this._dereferenceAndCarry,this._operand):this._next(this._operand,this._state)),this._dereferenceAndCarry=s=>(this._carry&&(this._operand=this._operand+256&65535),this._next(this._operand,this._state)),this._operand=0,this._address=0,this._carry=!1,this._result=new IE.default,this._state=e,this._next=t,this._writeOp=n,(0,jn.freezeImmutables)(this)}};ri.__decorate([jn.Immutable,ri.__metadata("design:type",Object)],_n.prototype,"reset",void 0);ri.__decorate([jn.Immutable,ri.__metadata("design:type",Object)],_n.prototype,"_fetchAddress",void 0);ri.__decorate([jn.Immutable,ri.__metadata("design:type",Object)],_n.prototype,"_fetchLo",void 0);ri.__decorate([jn.Immutable,ri.__metadata("design:type",Object)],_n.prototype,"_fetchHi",void 0);ri.__decorate([jn.Immutable,ri.__metadata("design:type",Object)],_n.prototype,"_dereferenceAndCarry",void 0);ri.__decorate([jn.Immutable,ri.__metadata("design:type",Object)],_n.prototype,"_result",void 0);ri.__decorate([jn.Immutable,ri.__metadata("design:type",PE.default.State)],_n.prototype,"_state",void 0);ri.__decorate([jn.Immutable,ri.__metadata("design:type",Function)],_n.prototype,"_next",void 0);ri.__decorate([jn.Immutable,ri.__metadata("design:type",Boolean)],_n.prototype,"_writeOp",void 0);var DE=(i,e,t)=>new _n(i,e,t);Wh.indirectIndexedY=DE});var zg=_e(qh=>{"use strict";Object.defineProperty(qh,"__esModule",{value:!0});qh.zeroPage=void 0;var gn=(tt(),Qe(et)),LE=gn.__importDefault(Zt()),FE=gn.__importDefault(ei()),Va=ti(),tr=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._next(this._operand,this._state)),this._operand=0,this._result=new FE.default,this._state=e,this._next=t,(0,Va.freezeImmutables)(this)}};gn.__decorate([Va.Immutable,gn.__metadata("design:type",Object)],tr.prototype,"reset",void 0);gn.__decorate([Va.Immutable,gn.__metadata("design:type",Object)],tr.prototype,"_fetchAddress",void 0);gn.__decorate([Va.Immutable,gn.__metadata("design:type",Object)],tr.prototype,"_result",void 0);gn.__decorate([Va.Immutable,gn.__metadata("design:type",LE.default.State)],tr.prototype,"_state",void 0);gn.__decorate([Va.Immutable,gn.__metadata("design:type",Function)],tr.prototype,"_next",void 0);var UE=(i,e)=>new tr(i,e);qh.zeroPage=UE});var Hg=_e(Ga=>{"use strict";Object.defineProperty(Ga,"__esModule",{value:!0});Ga.zeroPageY=Ga.zeroPageX=void 0;var Di=(tt(),Qe(et)),NE=Di.__importDefault(Zt()),OE=Di.__importDefault(ei()),ir=ti(),Dn=class i{constructor(e,t,n){this.reset=()=>this._result.read(this._fetchAddress,this._state.p),this._fetchAddress=s=>(this._operand=s,this._state.p=this._state.p+1&65535,this._result.read(this._addIndex,this._operand)),this._addIndex=s=>(this._operand=this._operand+this._indexExtractor(this._state)&255,this._next(this._operand,this._state)),this._operand=0,this._result=new OE.default,this._state=e,this._indexExtractor=t,this._next=n,(0,ir.freezeImmutables)(this)}static zeroPageX(e,t=()=>null){return new i(e,n=>n.x,t)}static zeroPageY(e,t=()=>null){return new i(e,n=>n.y,t)}};Di.__decorate([ir.Immutable,Di.__metadata("design:type",Object)],Dn.prototype,"reset",void 0);Di.__decorate([ir.Immutable,Di.__metadata("design:type",Object)],Dn.prototype,"_fetchAddress",void 0);Di.__decorate([ir.Immutable,Di.__metadata("design:type",Object)],Dn.prototype,"_addIndex",void 0);Di.__decorate([ir.Immutable,Di.__metadata("design:type",Object)],Dn.prototype,"_result",void 0);Di.__decorate([ir.Immutable,Di.__metadata("design:type",NE.default.State)],Dn.prototype,"_state",void 0);Di.__decorate([ir.Immutable,Di.__metadata("design:type",Function)],Dn.prototype,"_next",void 0);Di.__decorate([ir.Immutable,Di.__metadata("design:type",Function)],Dn.prototype,"_indexExtractor",void 0);var BE=(i,e)=>Dn.zeroPageX(i,e);Ga.zeroPageX=BE;var kE=(i,e)=>Dn.zeroPageY(i,e);Ga.zeroPageY=kE});var Wg=_e(Qt=>{"use strict";Object.defineProperty(Qt,"__esModule",{value:!0});Qt.zeroPageY=Qt.zeroPageX=Qt.zeroPage=Qt.indirectIndexedY=Qt.indexedIndirectX=Qt.immediate=Qt.dereference=Qt.absoluteY=Qt.absoluteX=Qt.absolute=void 0;var zE=Fg();Object.defineProperty(Qt,"absolute",{enumerable:!0,get:function(){return zE.absolute}});var Vg=Ug();Object.defineProperty(Qt,"absoluteX",{enumerable:!0,get:function(){return Vg.absoluteX}});Object.defineProperty(Qt,"absoluteY",{enumerable:!0,get:function(){return Vg.absoluteY}});var HE=Ng();Object.defineProperty(Qt,"dereference",{enumerable:!0,get:function(){return HE.dereference}});var VE=Og();Object.defineProperty(Qt,"immediate",{enumerable:!0,get:function(){return VE.immediate}});var GE=Bg();Object.defineProperty(Qt,"indexedIndirectX",{enumerable:!0,get:function(){return GE.indexedIndirectX}});var WE=kg();Object.defineProperty(Qt,"indirectIndexedY",{enumerable:!0,get:function(){return WE.indirectIndexedY}});var qE=zg();Object.defineProperty(Qt,"zeroPage",{enumerable:!0,get:function(){return qE.zeroPage}});var Gg=Hg();Object.defineProperty(Qt,"zeroPageX",{enumerable:!0,get:function(){return Gg.zeroPageX}});Object.defineProperty(Qt,"zeroPageY",{enumerable:!0,get:function(){return Gg.zeroPageY}})});var qg=_e(Xh=>{"use strict";Object.defineProperty(Xh,"__esModule",{value:!0});Xh.branch=void 0;var Li=(tt(),Qe(et)),XE=Li.__importDefault(Zt()),YE=Li.__importDefault(ei()),nr=ti(),$n=class{constructor(e,t){this.reset=()=>this._result.read(this._fetchTarget,this._state.p).poll(!0),this._fetchTarget=n=>(this._operand=n,this._state.p=this._state.p+1&65535,this._predicate(this._state.flags)?this._result.read(this._firstDummyRead,this._state.p):null),this._firstDummyRead=n=>(this._target=this._state.p+(this._operand&128?this._operand-256:this._operand)&65535,(this._target&65280)===(this._state.p&65280)?(this._state.p=this._target,null):this._result.read(this._secondDummyRead,this._state.p&65280|this._target&255).poll(!0)),this._secondDummyRead=n=>(this._state.p=this._target,null),this._target=0,this._operand=0,this._result=new YE.default,this._state=e,this._predicate=t,(0,nr.freezeImmutables)(this)}};Li.__decorate([nr.Immutable,Li.__metadata("design:type",Object)],$n.prototype,"reset",void 0);Li.__decorate([nr.Immutable,Li.__metadata("design:type",Object)],$n.prototype,"_fetchTarget",void 0);Li.__decorate([nr.Immutable,Li.__metadata("design:type",Object)],$n.prototype,"_firstDummyRead",void 0);Li.__decorate([nr.Immutable,Li.__metadata("design:type",Object)],$n.prototype,"_secondDummyRead",void 0);Li.__decorate([nr.Immutable,Li.__metadata("design:type",Object)],$n.prototype,"_result",void 0);Li.__decorate([nr.Immutable,Li.__metadata("design:type",XE.default.State)],$n.prototype,"_state",void 0);Li.__decorate([nr.Immutable,Li.__metadata("design:type",Function)],$n.prototype,"_predicate",void 0);var jE=(i,e)=>new $n(i,e);Xh.branch=jE});var Xg=_e(Yh=>{"use strict";Object.defineProperty(Yh,"__esModule",{value:!0});Yh.jsr=void 0;var Fi=(tt(),Qe(et)),$E=Fi.__importDefault(Zt()),JE=Fi.__importDefault(ei()),sr=ti(),Jn=class{constructor(e){this.reset=()=>this._result.read(this._fetchPcl,this._state.p),this._fetchPcl=t=>(this._addressLo=t,this._state.p=this._state.p+1&65535,this._result.read(this._dummyStackRead,256+this._state.s)),this._dummyStackRead=()=>this._result.write(this._pushPch,256+this._state.s,this._state.p>>>8),this._pushPch=()=>(this._state.s=this._state.s-1&255,this._result.write(this._pushPcl,256+this._state.s,this._state.p&255)),this._pushPcl=()=>(this._state.s=this._state.s-1&255,this._result.read(this._fetchPch,this._state.p)),this._fetchPch=t=>(this._state.p=this._addressLo|t<<8,null),this._addressLo=0,this._result=new JE.default,this._state=e,(0,sr.freezeImmutables)(this)}};Fi.__decorate([sr.Immutable,Fi.__metadata("design:type",Object)],Jn.prototype,"_fetchPcl",void 0);Fi.__decorate([sr.Immutable,Fi.__metadata("design:type",Object)],Jn.prototype,"_dummyStackRead",void 0);Fi.__decorate([sr.Immutable,Fi.__metadata("design:type",Object)],Jn.prototype,"_pushPch",void 0);Fi.__decorate([sr.Immutable,Fi.__metadata("design:type",Object)],Jn.prototype,"_pushPcl",void 0);Fi.__decorate([sr.Immutable,Fi.__metadata("design:type",Object)],Jn.prototype,"_fetchPch",void 0);Fi.__decorate([sr.Immutable,Fi.__metadata("design:type",Object)],Jn.prototype,"_result",void 0);Fi.__decorate([sr.Immutable,Fi.__metadata("design:type",$E.default.State)],Jn.prototype,"_state",void 0);var ZE=i=>new Jn(i);Yh.jsr=ZE});var Yg=_e(jh=>{"use strict";Object.defineProperty(jh,"__esModule",{value:!0});jh.readModifyWrite=void 0;var Ui=(tt(),Qe(et)),KE=Ui.__importDefault(Zt()),QE=Ui.__importDefault(ei()),rr=ti(),Zn=class{constructor(e,t){this.reset=n=>(this._address=n,this._result.read(this._read,n)),this._read=n=>(this._operand=n,this._result.write(this._dummyWrite,this._address,this._operand)),this._dummyWrite=n=>this._result.write(this._write,this._address,this._operation(this._operand,this._state)),this._write=()=>null,this._result=new QE.default,this._state=e,this._operation=t,(0,rr.freezeImmutables)(this)}};Ui.__decorate([rr.Immutable,Ui.__metadata("design:type",Object)],Zn.prototype,"reset",void 0);Ui.__decorate([rr.Immutable,Ui.__metadata("design:type",Object)],Zn.prototype,"_read",void 0);Ui.__decorate([rr.Immutable,Ui.__metadata("design:type",Object)],Zn.prototype,"_dummyWrite",void 0);Ui.__decorate([rr.Immutable,Ui.__metadata("design:type",Object)],Zn.prototype,"_write",void 0);Ui.__decorate([rr.Immutable,Ui.__metadata("design:type",Object)],Zn.prototype,"_result",void 0);Ui.__decorate([rr.Immutable,Ui.__metadata("design:type",KE.default.State)],Zn.prototype,"_state",void 0);Ui.__decorate([rr.Immutable,Ui.__metadata("design:type",Function)],Zn.prototype,"_operation",void 0);var eT=(i,e)=>new Zn(i,e);jh.readModifyWrite=eT});var jg=_e($h=>{"use strict";Object.defineProperty($h,"__esModule",{value:!0});$h.rts=void 0;var _i=(tt(),Qe(et)),tT=_i.__importDefault(Zt()),iT=_i.__importDefault(ei()),Ss=ti(),Ln=class{constructor(e){this.reset=()=>this._result.read(this._dummyOperandRead,this._state.p),this._dummyOperandRead=()=>this._result.read(this._dummyStackRead,256+this._state.s),this._dummyStackRead=()=>(this._state.s=this._state.s+1&255,this._result.read(this._popPcl,256+this._state.s)),this._popPcl=t=>(this._state.p=this._state.p&65280|t,this._state.s=this._state.s+1&255,this._result.read(this._popPch,256+this._state.s)),this._popPch=t=>(this._state.p=this._state.p&255|t<<8,this._result.read(this._incrementP,this._state.p)),this._incrementP=()=>(this._state.p=this._state.p+1&65535,null),this._result=new iT.default,this._state=e,(0,Ss.freezeImmutables)(this)}};_i.__decorate([Ss.Immutable,_i.__metadata("design:type",Object)],Ln.prototype,"reset",void 0);_i.__decorate([Ss.Immutable,_i.__metadata("design:type",Object)],Ln.prototype,"_dummyOperandRead",void 0);_i.__decorate([Ss.Immutable,_i.__metadata("design:type",Object)],Ln.prototype,"_dummyStackRead",void 0);_i.__decorate([Ss.Immutable,_i.__metadata("design:type",Object)],Ln.prototype,"_popPcl",void 0);_i.__decorate([Ss.Immutable,_i.__metadata("design:type",Object)],Ln.prototype,"_popPch",void 0);_i.__decorate([Ss.Immutable,_i.__metadata("design:type",Object)],Ln.prototype,"_incrementP",void 0);_i.__decorate([Ss.Immutable,_i.__metadata("design:type",Object)],Ln.prototype,"_result",void 0);_i.__decorate([Ss.Immutable,_i.__metadata("design:type",tT.default.State)],Ln.prototype,"_state",void 0);var nT=i=>new Ln(i);$h.rts=nT});var $g=_e(Jh=>{"use strict";Object.defineProperty(Jh,"__esModule",{value:!0});Jh.nullaryOneCycle=void 0;var xn=(tt(),Qe(et)),sT=xn.__importDefault(Zt()),rT=xn.__importDefault(ei()),Wa=ti(),ar=class{constructor(e,t){this.reset=()=>this._result.read(this._executeOperation,this._state.p).poll(!0),this._executeOperation=()=>(this._operation(this._state),null),this._result=new rT.default,this._state=e,this._operation=t,(0,Wa.freezeImmutables)(this)}};xn.__decorate([Wa.Immutable,xn.__metadata("design:type",Object)],ar.prototype,"reset",void 0);xn.__decorate([Wa.Immutable,xn.__metadata("design:type",Object)],ar.prototype,"_executeOperation",void 0);xn.__decorate([Wa.Immutable,xn.__metadata("design:type",Object)],ar.prototype,"_result",void 0);xn.__decorate([Wa.Immutable,xn.__metadata("design:type",sT.default.State)],ar.prototype,"_state",void 0);xn.__decorate([Wa.Immutable,xn.__metadata("design:type",Function)],ar.prototype,"_operation",void 0);var aT=(i,e)=>new ar(i,e);Jh.nullaryOneCycle=aT});var Jg=_e(Zh=>{"use strict";Object.defineProperty(Zh,"__esModule",{value:!0});Zh.pull=void 0;var Ni=(tt(),Qe(et)),or=ti(),oT=Ni.__importDefault(ei()),lT=Ni.__importDefault(Zt()),Kn=class{constructor(e,t){this.reset=()=>this._result.read(this._dummyRead,this._state.p).poll(!0),this._dummyRead=()=>this._result.read(this._incrementS,256+this._state.s),this._incrementS=()=>(this._state.s=this._state.s+1&255,this._result.read(this._pull,256+this._state.s)),this._pull=n=>(this._operation(this._state,n),null),this._result=new oT.default,this._state=e,this._operation=t,(0,or.freezeImmutables)(this)}};Ni.__decorate([or.Immutable,Ni.__metadata("design:type",Object)],Kn.prototype,"reset",void 0);Ni.__decorate([or.Immutable,Ni.__metadata("design:type",Object)],Kn.prototype,"_dummyRead",void 0);Ni.__decorate([or.Immutable,Ni.__metadata("design:type",Object)],Kn.prototype,"_incrementS",void 0);Ni.__decorate([or.Immutable,Ni.__metadata("design:type",Object)],Kn.prototype,"_pull",void 0);Ni.__decorate([or.Immutable,Ni.__metadata("design:type",Object)],Kn.prototype,"_result",void 0);Ni.__decorate([or.Immutable,Ni.__metadata("design:type",lT.default.State)],Kn.prototype,"_state",void 0);Ni.__decorate([or.Immutable,Ni.__metadata("design:type",Function)],Kn.prototype,"_operation",void 0);var cT=(i,e)=>new Kn(i,e);Zh.pull=cT});var Zg=_e(Kh=>{"use strict";Object.defineProperty(Kh,"__esModule",{value:!0});Kh.push=void 0;var Yi=(tt(),Qe(et)),Nr=ti(),hT=Yi.__importDefault(Zt()),uT=Yi.__importDefault(ei()),Ms=class{constructor(e,t){this.reset=()=>this._result.read(this._dummyRead,this._state.p),this._dummyRead=()=>this._result.write(this._push,256+this._state.s,this._operation(this._state)),this._push=()=>(this._state.s=this._state.s-1&255,null),this._result=new uT.default,this._state=e,this._operation=t,(0,Nr.freezeImmutables)(this)}};Yi.__decorate([Nr.Immutable,Yi.__metadata("design:type",Object)],Ms.prototype,"reset",void 0);Yi.__decorate([Nr.Immutable,Yi.__metadata("design:type",Object)],Ms.prototype,"_dummyRead",void 0);Yi.__decorate([Nr.Immutable,Yi.__metadata("design:type",Object)],Ms.prototype,"_push",void 0);Yi.__decorate([Nr.Immutable,Yi.__metadata("design:type",Object)],Ms.prototype,"_result",void 0);Yi.__decorate([Nr.Immutable,Yi.__metadata("design:type",hT.default.State)],Ms.prototype,"_state",void 0);Yi.__decorate([Nr.Immutable,Yi.__metadata("design:type",Function)],Ms.prototype,"_operation",void 0);var dT=(i,e)=>new Ms(i,e);Kh.push=dT});var Kg=_e(Qh=>{"use strict";Object.defineProperty(Qh,"__esModule",{value:!0});Qh.rti=void 0;var gi=(tt(),Qe(et)),fT=gi.__importDefault(Zt()),pT=gi.__importDefault(ei()),ws=ti(),Fn=class{constructor(e){this.reset=()=>this._result.read(this._dummyOperandRead,this._state.p),this._dummyOperandRead=()=>this._result.read(this._dummyStackRead,256+this._state.s),this._dummyStackRead=()=>(this._state.s=this._state.s+1&255,this._result.read(this._popP,256+this._state.s)),this._popP=t=>(this._state.flags=(t|32)&-17,this._state.s=this._state.s+1&255,this._result.read(this._popPcl,256+this._state.s)),this._popPcl=t=>(this._state.p=this._state.p&65280|t,this._state.s=this._state.s+1&255,this._result.read(this._popPch,256+this._state.s)),this._popPch=t=>(this._state.p=this._state.p&255|t<<8,null),this._result=new pT.default,this._state=e,(0,ws.freezeImmutables)(this)}};gi.__decorate([ws.Immutable,gi.__metadata("design:type",Object)],Fn.prototype,"reset",void 0);gi.__decorate([ws.Immutable,gi.__metadata("design:type",Object)],Fn.prototype,"_dummyOperandRead",void 0);gi.__decorate([ws.Immutable,gi.__metadata("design:type",Object)],Fn.prototype,"_dummyStackRead",void 0);gi.__decorate([ws.Immutable,gi.__metadata("design:type",Object)],Fn.prototype,"_popP",void 0);gi.__decorate([ws.Immutable,gi.__metadata("design:type",Object)],Fn.prototype,"_popPcl",void 0);gi.__decorate([ws.Immutable,gi.__metadata("design:type",Object)],Fn.prototype,"_popPch",void 0);gi.__decorate([ws.Immutable,gi.__metadata("design:type",Object)],Fn.prototype,"_result",void 0);gi.__decorate([ws.Immutable,gi.__metadata("design:type",fT.default.State)],Fn.prototype,"_state",void 0);var mT=i=>new Fn(i);Qh.rti=mT});var Qg=_e(eu=>{"use strict";Object.defineProperty(eu,"__esModule",{value:!0});eu.write=void 0;var Qn=(tt(),Qe(et)),_T=Qn.__importDefault(Zt()),gT=Qn.__importDefault(ei()),al=ti(),Or=class{constructor(e,t){this.reset=n=>this._result.write(()=>null,n,this._operation(this._state)),this._result=new gT.default,this._state=e,this._operation=t,(0,al.freezeImmutables)(this)}};Qn.__decorate([al.Immutable,Qn.__metadata("design:type",Object)],Or.prototype,"reset",void 0);Qn.__decorate([al.Immutable,Qn.__metadata("design:type",Object)],Or.prototype,"_result",void 0);Qn.__decorate([al.Immutable,Qn.__metadata("design:type",_T.default.State)],Or.prototype,"_state",void 0);Qn.__decorate([al.Immutable,Qn.__metadata("design:type",Function)],Or.prototype,"_operation",void 0);var xT=(i,e)=>new Or(i,e);eu.write=xT});var ex=_e(ai=>{"use strict";Object.defineProperty(ai,"__esModule",{value:!0});ai.write=ai.rti=ai.push=ai.pull=ai.nullaryOneCycle=ai.rts=ai.readModifyWrite=ai.jsr=ai.branch=void 0;var yT=qg();Object.defineProperty(ai,"branch",{enumerable:!0,get:function(){return yT.branch}});var vT=Xg();Object.defineProperty(ai,"jsr",{enumerable:!0,get:function(){return vT.jsr}});var bT=Yg();Object.defineProperty(ai,"readModifyWrite",{enumerable:!0,get:function(){return bT.readModifyWrite}});var ST=jg();Object.defineProperty(ai,"rts",{enumerable:!0,get:function(){return ST.rts}});var MT=$g();Object.defineProperty(ai,"nullaryOneCycle",{enumerable:!0,get:function(){return MT.nullaryOneCycle}});var wT=Jg();Object.defineProperty(ai,"pull",{enumerable:!0,get:function(){return wT.pull}});var ET=Zg();Object.defineProperty(ai,"push",{enumerable:!0,get:function(){return ET.push}});var TT=Kg();Object.defineProperty(ai,"rti",{enumerable:!0,get:function(){return TT.rti}});var AT=Qg();Object.defineProperty(ai,"write",{enumerable:!0,get:function(){return AT.write}})});var nx=_e(at=>{"use strict";Object.defineProperty(at,"__esModule",{value:!0});at.aac=at.isc=at.aax=at.slo=at.rla=at.rra=at.axs=at.dcp=at.alr=at.arr=at.rorRmw=at.rorImmediate=at.rolRmw=at.rolImmediate=at.lsrRmw=at.lsrImmediate=at.sbc=at.cmp=at.bit=at.aslRmw=at.aslImmediate=at.adc=at.genUnary=at.genNullary=at.genRmw=void 0;function Br(i,e){e.flags=e.flags&-131|i&128|(i?0:2)}function CT(i,e,t){let n=t(i);return Br(n,e),n}at.genRmw=CT;function RT(i,e){Br(e(i),i)}at.genNullary=RT;function PT(i,e,t){return Br(t(i,e),e),null}at.genUnary=PT;function tx(i,e){if(e.flags&8){let t=(i&15)+(e.a&15)+(e.flags&1),n=(i>>>4)+(e.a>>>4)+(t>9?1:0);e.a=t%10|n%10<<4,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|(n>9?1:0)}else{let t=e.a+i+(e.flags&1),n=t&255;e.flags=e.flags&-196|n&128|(n?0:2)|t>>>8|(~(i^e.a)&(n^i)&128)>>>1,e.a=n}return null}at.adc=tx;function IT(i){let e=i.a;i.a=i.a<<1&255,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}at.aslImmediate=IT;function DT(i,e){let t=i<<1&255;return e.flags=e.flags&-132|t&128|(t?0:2)|i>>>7,t}at.aslRmw=DT;function LT(i,e){return e.flags=e.flags&-195|i&192|(i&e.a?0:2),null}at.bit=LT;function FT(i,e,t){let n=t(e)+(~i&255)+1;e.flags=e.flags&-132|n&128|(n&255?0:2)|n>>>8}at.cmp=FT;function ix(i,e){if(e.flags&8){let t=(e.a&15)-(i&15)-(~e.flags&1),n=(e.a>>>4)-(i>>>4)-(t<0?1:0);e.a=(t<0?10+t:t)|(n<0?10+n:n)<<4,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|(n<0?0:1)}else{i=~i&255;let t=e.a+i+(e.flags&1),n=t&255;e.flags=e.flags&-196|n&128|(n?0:2)|t>>>8|(~(i^e.a)&(n^i)&128)>>>1,e.a=n}return null}at.sbc=ix;function UT(i){let e=i.a;i.a=i.a>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}at.lsrImmediate=UT;function NT(i,e){let t=i>>>1;return e.flags=e.flags&-132|t&128|(t?0:2)|i&1,t}at.lsrRmw=NT;function OT(i){let e=i.a;i.a=i.a<<1&255|i.flags&1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}at.rolImmediate=OT;function BT(i,e){let t=i<<1&255|e.flags&1;return e.flags=e.flags&-132|t&128|(t?0:2)|i>>>7,t}at.rolRmw=BT;function kT(i){let e=i.a;i.a=i.a>>>1|(i.flags&1)<<7,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}at.rorImmediate=kT;function zT(i,e){let t=i>>>1|(e.flags&1)<<7;return e.flags=e.flags&-132|t&128|(t?0:2)|i&1,t}at.rorRmw=zT;function HT(i,e){e.a=(e.a&i)>>>1|(e.flags&1?128:0),e.flags=e.flags&-196|(e.a&64)>>>6|(e.a?0:2)|e.a&128|e.a&64^(e.a&32)<<1}at.arr=HT;function VT(i,e){let t=e.a&i;return e.a=t>>>1,e.flags=e.flags&-132|e.a&128|(e.a?0:2)|t&1,null}at.alr=VT;function GT(i,e){let t=i+255&255,n=e.a+(~t&255)+1;return e.flags=e.flags&-132|n&128|(n&255?0:2)|n>>>8,t}at.dcp=GT;function WT(i,e){let t=(e.a&e.x)+(~i&255)+1;return e.x=t&255,e.flags=e.flags&-132|e.x&128|(e.x&255?0:2)|t>>>8,null}at.axs=WT;function qT(i,e){let t=i>>>1|(e.flags&1)<<7;return e.flags=e.flags&-2|i&1,tx(t,e),t}at.rra=qT;function XT(i,e){let t=i<<1&255|e.flags&1;return e.flags=e.flags&-2|i>>>7,Br(e.a&=t,e),t}at.rla=XT;function YT(i,e){e.flags=e.flags&-2|i>>>7;let t=i<<1&255;return e.a=e.a|t,Br(e.a,e),t}at.slo=YT;function jT(i){let e=i.a&i.x;return Br(e,i),e}at.aax=jT;function $T(i,e){let t=i+1&255;return ix(t,e),t}at.isc=$T;function JT(i,e){return e.a&=i,Br(e.a,e),e.flags=e.flags&-2|(e.a&128)>>>7,null}at.aac=JT});var sx=_e(tu=>{"use strict";Object.defineProperty(tu,"__esModule",{value:!0});tu.indirect=void 0;var xi=(tt(),Qe(et)),ZT=xi.__importDefault(Zt()),KT=xi.__importDefault(ei()),Es=ti(),Un=class{constructor(e,t=()=>null){this.reset=()=>this._result.read(this._fetchAddressLo,this._state.p),this._fetchAddressLo=n=>(this._address=n,this._state.p=this._state.p+1&65535,this._result.read(this._fetchAddressHi,this._state.p)),this._fetchAddressHi=n=>(this._address|=n<<8,this._state.p=this._state.p+1&65535,this._result.read(this._fetchLo,this._address)),this._fetchLo=n=>(this._operand=n,(this._address&255)===255?this._address&=65280:this._address=this._address+1&65535,this._result.read(this._fetchHi,this._address)),this._fetchHi=n=>(this._operand|=n<<8,this._next(this._operand,this._state)),this._operand=0,this._address=0,this._result=new KT.default,this._state=e,this._next=t,(0,Es.freezeImmutables)(this)}};xi.__decorate([Es.Immutable,xi.__metadata("design:type",Object)],Un.prototype,"reset",void 0);xi.__decorate([Es.Immutable,xi.__metadata("design:type",Object)],Un.prototype,"_fetchAddressLo",void 0);xi.__decorate([Es.Immutable,xi.__metadata("design:type",Object)],Un.prototype,"_fetchAddressHi",void 0);xi.__decorate([Es.Immutable,xi.__metadata("design:type",Object)],Un.prototype,"_fetchLo",void 0);xi.__decorate([Es.Immutable,xi.__metadata("design:type",Object)],Un.prototype,"_fetchHi",void 0);xi.__decorate([Es.Immutable,xi.__metadata("design:type",Object)],Un.prototype,"_result",void 0);xi.__decorate([Es.Immutable,xi.__metadata("design:type",ZT.default.State)],Un.prototype,"_state",void 0);xi.__decorate([Es.Immutable,xi.__metadata("design:type",Function)],Un.prototype,"_next",void 0);var QT=(i,e)=>new Un(i,e);tu.indirect=QT});var ax=_e(Jf=>{"use strict";Object.defineProperty(Jf,"__esModule",{value:!0});var rx=(tt(),Qe(et)),eA=rx.__importDefault(Yf()),es=Wg(),ot=ex(),pt=rx.__importStar(nx()),tA=sx(),iA=Xf(),$f=class{constructor(e){this._state=e}compile(e){let t=eA.default.opcodes[e];switch(t.operation){case 0:return this._createAddressing(t.addressingMode,pt.adc,{deref:!0});case 1:return this._createAddressing(t.addressingMode,(n,s)=>pt.genUnary(n,s,(r,a)=>a.a=a.a&r),{deref:!0});case 2:return t.addressingMode===0?(0,ot.nullaryOneCycle)(this._state,pt.aslImmediate):this._createAddressing(t.addressingMode,(0,ot.readModifyWrite)(this._state,pt.aslRmw).reset,{writeOp:!0});case 6:return this._createAddressing(t.addressingMode,pt.bit,{deref:!0});case 10:return(0,iA.brk)(this._state);case 17:return this._createAddressing(t.addressingMode,(n,s)=>(pt.cmp(n,s,r=>r.a),null),{deref:!0});case 18:return this._createAddressing(t.addressingMode,(n,s)=>(pt.cmp(n,s,r=>r.x),null),{deref:!0});case 19:return this._createAddressing(t.addressingMode,(n,s)=>(pt.cmp(n,s,r=>r.y),null),{deref:!0});case 20:return this._createAddressing(t.addressingMode,(0,ot.readModifyWrite)(this._state,(n,s)=>pt.genRmw(n,s,r=>r-1&255)).reset,{writeOp:!0});case 21:return(0,ot.nullaryOneCycle)(this._state,n=>pt.genNullary(n,s=>s.x=s.x-1&255));case 22:return(0,ot.nullaryOneCycle)(this._state,n=>pt.genNullary(n,s=>s.y=s.y-1&255));case 24:return this._createAddressing(t.addressingMode,(0,ot.readModifyWrite)(this._state,(n,s)=>pt.genRmw(n,s,r=>r+1&255)).reset,{writeOp:!0});case 25:return(0,ot.nullaryOneCycle)(this._state,n=>pt.genNullary(n,s=>s.x=s.x+1&255));case 26:return(0,ot.nullaryOneCycle)(this._state,n=>pt.genNullary(n,s=>s.y=s.y+1&255));case 23:return this._createAddressing(t.addressingMode,(n,s)=>pt.genUnary(n,s,(r,a)=>a.a=a.a^r),{deref:!0});case 27:return this._createAddressing(t.addressingMode,(n,s)=>(s.p=n,null));case 28:return(0,ot.jsr)(this._state);case 29:return this._createAddressing(t.addressingMode,(n,s)=>pt.genUnary(n,s,(r,a)=>a.a=r),{deref:!0});case 30:return this._createAddressing(t.addressingMode,(n,s)=>pt.genUnary(n,s,(r,a)=>a.x=r),{deref:!0});case 31:return this._createAddressing(t.addressingMode,(n,s)=>pt.genUnary(n,s,(r,a)=>a.y=r),{deref:!0});case 32:return t.addressingMode===0?(0,ot.nullaryOneCycle)(this._state,pt.lsrImmediate):this._createAddressing(t.addressingMode,(0,ot.readModifyWrite)(this._state,pt.lsrRmw).reset,{writeOp:!0});case 33:return(0,ot.nullaryOneCycle)(this._state,()=>{});case 34:return this._createAddressing(t.addressingMode,(n,s)=>pt.genUnary(n,s,(r,a)=>a.a|=r),{deref:!0});case 35:return(0,ot.push)(this._state,n=>n.a);case 36:return(0,ot.push)(this._state,n=>n.flags|16);case 37:return(0,ot.pull)(this._state,(n,s)=>pt.genNullary(n,r=>r.a=s));case 38:return(0,ot.pull)(this._state,(n,s)=>n.flags=(s|32)&-17);case 39:return t.addressingMode===0?(0,ot.nullaryOneCycle)(this._state,pt.rolImmediate):this._createAddressing(t.addressingMode,(0,ot.readModifyWrite)(this._state,pt.rolRmw).reset,{writeOp:!0});case 40:return t.addressingMode===0?(0,ot.nullaryOneCycle)(this._state,pt.rorImmediate):this._createAddressing(t.addressingMode,(0,ot.readModifyWrite)(this._state,pt.rorRmw).reset,{writeOp:!0});case 41:return(0,ot.rti)(this._state);case 42:return(0,ot.rts)(this._state);case 43:return this._createAddressing(t.addressingMode,pt.sbc,{deref:!0});case 48:return this._createAddressing(t.addressingMode,(0,ot.write)(this._state,n=>n.x).reset,{writeOp:!0});case 49:return this._createAddressing(t.addressingMode,(0,ot.write)(this._state,n=>n.y).reset,{writeOp:!0});case 50:return(0,ot.nullaryOneCycle)(this._state,n=>pt.genNullary(n,s=>s.x=s.a));case 51:return(0,ot.nullaryOneCycle)(this._state,n=>pt.genNullary(n,s=>s.y=s.a));case 52:return(0,ot.nullaryOneCycle)(this._state,n=>pt.genNullary(n,s=>s.x=s.s));case 53:return(0,ot.nullaryOneCycle)(this._state,n=>pt.genNullary(n,s=>s.a=s.x));case 54:return(0,ot.nullaryOneCycle)(this._state,n=>n.s=n.x);case 55:return(0,ot.nullaryOneCycle)(this._state,n=>pt.genNullary(n,s=>s.a=s.y));case 3:return(0,ot.branch)(this._state,n=>(n&1)===0);case 4:return(0,ot.branch)(this._state,n=>(n&1)>0);case 8:return(0,ot.branch)(this._state,n=>(n&2)===0);case 5:return(0,ot.branch)(this._state,n=>(n&2)>0);case 9:return(0,ot.branch)(this._state,n=>(n&128)===0);case 7:return(0,ot.branch)(this._state,n=>(n&128)>0);case 11:return(0,ot.branch)(this._state,n=>(n&64)===0);case 12:return(0,ot.branch)(this._state,n=>(n&64)>0);case 44:return(0,ot.nullaryOneCycle)(this._state,n=>n.flags|=1);case 45:return(0,ot.nullaryOneCycle)(this._state,n=>n.flags|=8);case 46:return(0,ot.nullaryOneCycle)(this._state,n=>n.flags|=4);case 47:return this._createAddressing(t.addressingMode,(0,ot.write)(this._state,n=>n.a).reset,{writeOp:!0});case 13:return(0,ot.nullaryOneCycle)(this._state,n=>n.flags&=-2);case 14:return(0,ot.nullaryOneCycle)(this._state,n=>n.flags&=-9);case 15:return(0,ot.nullaryOneCycle)(this._state,n=>n.flags&=-5);case 16:return(0,ot.nullaryOneCycle)(this._state,n=>n.flags&=-65);case 56:case 57:return this._createAddressing(t.addressingMode,()=>null,{deref:!0});case 67:return this._createAddressing(t.addressingMode,pt.aac);case 64:return this._createAddressing(t.addressingMode,(0,ot.write)(this._state,pt.aax).reset,{writeOp:!0});case 58:return this._createAddressing(t.addressingMode,pt.alr,{deref:!0});case 62:return this._createAddressing(t.addressingMode,(n,s)=>(pt.arr(n,s),null),{deref:!0});case 59:return this._createAddressing(t.addressingMode,pt.axs,{deref:!0});case 68:return this._createAddressing(t.addressingMode,(n,s)=>pt.genUnary(n,s,(r,a)=>a.x=a.a=a.a&r),{deref:!0});case 60:return this._createAddressing(t.addressingMode,(0,ot.readModifyWrite)(this._state,pt.dcp).reset,{writeOp:!0});case 66:return this._createAddressing(t.addressingMode,(0,ot.readModifyWrite)(this._state,pt.isc).reset,{writeOp:!0});case 61:return this._createAddressing(t.addressingMode,(n,s)=>pt.genUnary(n,s,(r,a)=>a.a=a.x=r),{deref:!0});case 65:return this._createAddressing(t.addressingMode,(n,s)=>pt.genUnary(n,s,(r,a)=>a.s=a.x=a.a=a.s&r),{deref:!0});case 70:return this._createAddressing(t.addressingMode,(0,ot.readModifyWrite)(this._state,pt.rla).reset,{writeOp:!0});case 69:return this._createAddressing(t.addressingMode,(0,ot.readModifyWrite)(this._state,pt.rra).reset,{writeOp:!0});case 63:return this._createAddressing(t.addressingMode,(0,ot.readModifyWrite)(this._state,pt.slo).reset,{writeOp:!0});default:return null}}_createAddressing(e,t,{deref:n=!1,writeOp:s=!1}={}){switch(n&&e!==1&&(t=(0,es.dereference)(this._state,t).reset),e){case 1:return(0,es.immediate)(this._state,t);case 2:return(0,es.zeroPage)(this._state,t);case 3:return(0,es.absolute)(this._state,t);case 6:return(0,es.zeroPageX)(this._state,t);case 9:return(0,es.zeroPageY)(this._state,t);case 7:return(0,es.absoluteX)(this._state,t,s);case 10:return(0,es.absoluteY)(this._state,t,s);case 8:return(0,es.indexedIndirectX)(this._state,t);case 11:return(0,es.indirectIndexedY)(this._state,t,s);case 4:return(0,tA.indirect)(this._state,t);default:throw new Error(`invalid addressing mode ${e}`)}}};Jf.default=$f});var lx=_e(Qf=>{"use strict";Object.defineProperty(Qf,"__esModule",{value:!0});var ox=(tt(),Qe(et)),nA=ox.__importDefault(Zt()),Zf=Xf(),sA=ox.__importDefault(ax()),Kf=class{constructor(e,t){this._bus=e,this._rng=t,this.executionState=0,this.state=new nA.default.State,this._invalidInstructionCallback=null,this._interruptPending=!1,this._nmiPending=!1,this._halt=!1,this._pollInterruptsAfterLastInstruction=!1,this._lastInstructionPointer=0,this._operations=new Array(255),this._opBoot=(0,Zf.boot)(this.state),this._opIrq=(0,Zf.irq)(this.state),this._opNmi=(0,Zf.nmi)(this.state);let n=new sA.default(this.state);for(let s=0;s<256;s++)this._operations[s]=n.compile(s);this.reset()}reset(){return this.state.a=this._rng?this._rng.int(255):0,this.state.x=this._rng?this._rng.int(255):0,this.state.y=this._rng?this._rng.int(255):0,this.state.s=253,this.state.p=this._rng?this._rng.int(65535):0,this.state.flags=(this._rng?this._rng.int(255):0)|4|32|16,this.state.irq=!1,this.state.nmi=!1,this.executionState=0,this._interruptPending=!1,this._nmiPending=!1,this._halt=!1,this._lastResult=this._opBoot.reset(void 0),this._lastInstructionPointer=0,this}setInterrupt(e){return this._interruptPending=e,this}isInterrupt(){return this._interruptPending}nmi(){return this._nmiPending=!0,this}halt(){return this._halt=!0,this}resume(){return this._halt=!1,this}isHalt(){return this._halt}setInvalidInstructionCallback(e){return this._invalidInstructionCallback=e,this}getInvalidInstructionCallback(){return this._invalidInstructionCallback}getLastInstructionPointer(){return this._lastInstructionPointer}cycle(){if(this._halt&&(!this._lastResult||this._lastResult.cycleType===0))return this;if(this.executionState===1)return this._fetch(),this;let e;switch(this._lastResult.cycleType){case 0:e=this._bus.read(this._lastResult.address);break;case 1:e=this._lastResult.value,this._bus.write(this._lastResult.address,e);break;default:throw new Error("invalid cycle type")}return this._lastResult.pollInterrupts&&(this._pollInterrupts(),this._lastResult.pollInterrupts=!1,this._pollInterruptsAfterLastInstruction=!1),this._lastResult=this._lastResult.nextStep(e),this._lastResult===null&&(this.executionState=1),this}_fetch(){this._pollInterruptsAfterLastInstruction&&this._pollInterrupts(),this._lastInstructionPointer=this.state.p;let e,t=this._bus.read(this.state.p);if(this.state.nmi?(e=this._opNmi,this._pollInterruptsAfterLastInstruction=!1):this.state.irq?(e=this._opIrq,this._pollInterruptsAfterLastInstruction=!1):(e=this._operations[t],this.state.p=this.state.p+1&65535,this._pollInterruptsAfterLastInstruction=!0),!e){this._invalidInstructionCallback&&this._invalidInstructionCallback(this);return}this.executionState=2,this._lastResult=e.reset(void 0)}_pollInterrupts(){if(this.state.irq=!1,this._nmiPending){this.state.nmi=!0,this._nmiPending=!1;return}this._interruptPending&&!this.state.nmi&&!(this.state.flags&4)&&(this.state.irq=!0)}};Qf.default=Kf});var fx=_e(Q=>{"use strict";Object.defineProperty(Q,"__esModule",{value:!0});Q.opTxa=Q.opTsx=Q.opTay=Q.opTax=Q.opSty=Q.opStx=Q.opSta=Q.opSei=Q.opSed=Q.opSec=Q.opSbc=Q.opRts=Q.opRti=Q.opRorMem=Q.opRorAcc=Q.opRolMem=Q.opRolAcc=Q.opPla=Q.opPha=Q.opPlp=Q.opPhp=Q.opOra=Q.opNop=Q.opLsrMem=Q.opLsrAcc=Q.opLdy=Q.opLdx=Q.opLda=Q.opJsr=Q.opJmp=Q.opIny=Q.opInx=Q.opInc=Q.opDey=Q.opEor=Q.opDex=Q.opDec=Q.opCpy=Q.opCpx=Q.opCmp=Q.opClv=Q.opCli=Q.opCld=Q.opClc=Q.opBrk=Q.opBit=Q.opAslMem=Q.opAslAcc=Q.opAnd=Q.opAdc=void 0;Q.opRla=Q.opRra=Q.opAtx=Q.opAac=Q.opIsc=Q.opLar=Q.opAax=Q.opSlo=Q.opArr=Q.opLax=Q.opDcp=Q.opAxs=Q.opAlr=Q.opTya=Q.opTxs=void 0;function cx(i,e){i.s=i.s+1&255,i.flags=(e.read(256+i.s)|32)&-17}function jt(i,e){i.flags=i.flags&-131|e&128|(e?0:2)}function hx(i,e,t){if(i.flags&8){let n=(t&15)+(i.a&15)+(i.flags&1),s=(t>>>4)+(i.a>>>4)+(n>9?1:0);i.a=n%10|s%10<<4,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|(s>9?1:0)}else{let n=i.a+t+(i.flags&1),s=n&255;i.flags=i.flags&-196|s&128|(s?0:2)|n>>>8|(~(t^i.a)&(s^t)&128)>>>1,i.a=s}}Q.opAdc=hx;function ux(i,e,t){i.a&=t,jt(i,i.a)}Q.opAnd=ux;function rA(i){let e=i.a;i.a=i.a<<1&255,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}Q.opAslAcc=rA;function aA(i,e,t){let n=e.read(t),s=n<<1&255;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n>>>7}Q.opAslMem=aA;function oA(i,e,t){i.flags=i.flags&-195|t&192|(t&i.a?0:2)}Q.opBit=oA;function lA(i,e){let t=i.p+1&65535,n=65534;i.nmi&&(n=65530,i.nmi=!1),i.nmi=i.irq=!1,e.write(i.s+256,t>>>8&255),i.s=i.s+255&255,e.write(i.s+256,t&255),i.s=i.s+255&255,e.write(i.s+256,i.flags|16),i.s=i.s+255&255,i.flags|=4,i.p=e.readWord(n)}Q.opBrk=lA;function cA(i){i.flags&=-2}Q.opClc=cA;function hA(i){i.flags&=-9}Q.opCld=hA;function uA(i){i.flags&=-5}Q.opCli=uA;function dA(i){i.flags&=-65}Q.opClv=dA;function fA(i,e,t){let n=i.a+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}Q.opCmp=fA;function pA(i,e,t){let n=i.x+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}Q.opCpx=pA;function mA(i,e,t){let n=i.y+(~t&255)+1;i.flags=i.flags&-132|n&128|(n&255?0:2)|n>>>8}Q.opCpy=mA;function _A(i,e,t){let n=e.read(t)+255&255;e.write(t,n),jt(i,n)}Q.opDec=_A;function gA(i){i.x=i.x+255&255,jt(i,i.x)}Q.opDex=gA;function xA(i,e,t){i.a=i.a^t,jt(i,i.a)}Q.opEor=xA;function yA(i){i.y=i.y+255&255,jt(i,i.y)}Q.opDey=yA;function vA(i,e,t){let n=e.read(t)+1&255;e.write(t,n),jt(i,n)}Q.opInc=vA;function bA(i){i.x=i.x+1&255,jt(i,i.x)}Q.opInx=bA;function SA(i){i.y=i.y+1&255,jt(i,i.y)}Q.opIny=SA;function MA(i,e,t){i.p=t}Q.opJmp=MA;function wA(i,e,t){let n=i.p+1&65535,s=e.read(i.p);e.read(256+i.s),e.write(256+i.s,n>>>8),i.s=i.s+255&255,e.write(256+i.s,n&255),i.s=i.s+255&255,i.p=s|e.read(i.p+1&65535)<<8}Q.opJsr=wA;function EA(i,e,t,n){i.a=n===1?t:e.read(t),jt(i,i.a)}Q.opLda=EA;function TA(i,e,t,n){i.x=n===1?t:e.read(t),jt(i,i.x)}Q.opLdx=TA;function AA(i,e,t,n){i.y=n===1?t:e.read(t),jt(i,i.y)}Q.opLdy=AA;function CA(i){let e=i.a;i.a=i.a>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}Q.opLsrAcc=CA;function RA(i,e,t){let n=e.read(t),s=n>>>1;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n&1}Q.opLsrMem=RA;function PA(){}Q.opNop=PA;function IA(i,e,t){i.a|=t,jt(i,i.a)}Q.opOra=IA;function DA(i,e){e.write(256+i.s,i.flags|16),i.s=i.s+255&255}Q.opPhp=DA;function LA(i,e){cx(i,e)}Q.opPlp=LA;function FA(i,e){e.write(256+i.s,i.a),i.s=i.s+255&255}Q.opPha=FA;function UA(i,e){i.s=i.s+1&255,i.a=e.read(256+i.s),jt(i,i.a)}Q.opPla=UA;function NA(i){let e=i.a;i.a=i.a<<1&255|i.flags&1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e>>>7}Q.opRolAcc=NA;function OA(i,e,t){let n=e.read(t),s=n<<1&255|i.flags&1;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n>>>7}Q.opRolMem=OA;function BA(i){let e=i.a;i.a=i.a>>>1|(i.flags&1)<<7,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|e&1}Q.opRorAcc=BA;function kA(i,e,t){let n=e.read(t),s=n>>>1|(i.flags&1)<<7;e.write(t,s),i.flags=i.flags&-132|s&128|(s?0:2)|n&1}Q.opRorMem=kA;function zA(i,e){let t;cx(i,e),i.s=i.s+1&255,t=e.read(256+i.s),i.s=i.s+1&255,t|=e.read(256+i.s)<<8,i.p=t}Q.opRti=zA;function HA(i,e){let t;e.read(256+i.s),i.s=i.s+1&255,t=e.read(256+i.s),i.s=i.s+1&255,t+=e.read(256+i.s)<<8,i.p=t+1&65535}Q.opRts=HA;function dx(i,e,t){if(i.flags&8){let n=(i.a&15)-(t&15)-(~i.flags&1),s=(i.a>>>4)-(t>>>4)-(n<0?1:0);i.a=(n<0?10+n:n)|(s<0?10+s:s)<<4,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|(s<0?0:1)}else{t=~t&255;let n=i.a+t+(i.flags&1),s=n&255;i.flags=i.flags&-196|s&128|(s?0:2)|n>>>8|(~(t^i.a)&(s^t)&128)>>>1,i.a=s}}Q.opSbc=dx;function VA(i){i.flags|=1}Q.opSec=VA;function GA(i){i.flags|=8}Q.opSed=GA;function WA(i){i.flags|=4}Q.opSei=WA;function qA(i,e,t){e.write(t,i.a)}Q.opSta=qA;function XA(i,e,t){e.write(t,i.x)}Q.opStx=XA;function YA(i,e,t){e.write(t,i.y)}Q.opSty=YA;function jA(i){i.x=i.a,jt(i,i.a)}Q.opTax=jA;function $A(i){i.y=i.a,jt(i,i.a)}Q.opTay=$A;function JA(i){i.x=i.s,jt(i,i.x)}Q.opTsx=JA;function ZA(i){i.a=i.x,jt(i,i.a)}Q.opTxa=ZA;function KA(i){i.s=i.x}Q.opTxs=KA;function QA(i){i.a=i.y,jt(i,i.a)}Q.opTya=QA;function eC(i,e,t){let n=i.a&t;i.a=n>>>1,i.flags=i.flags&-132|i.a&128|(i.a?0:2)|n&1}Q.opAlr=eC;function tC(i,e,t){let n=(i.a&i.x)+(~t&255)+1;i.x=n&255,i.flags=i.flags&-132|i.x&128|(i.x&255?0:2)|n>>>8}Q.opAxs=tC;function iC(i,e,t){let n=e.read(t)+255&255;e.write(t,n);let s=i.a+(~n&255)+1;i.flags=i.flags&-132|s&128|(s&255?0:2)|s>>>8}Q.opDcp=iC;function nC(i,e,t){i.a=t,i.x=t,jt(i,t)}Q.opLax=nC;function sC(i,e,t){i.a=(i.a&t)>>>1|(i.flags&1?128:0),i.flags=i.flags&-196|(i.a&64)>>>6|(i.a?0:2)|i.a&128|i.a&64^(i.a&32)<<1}Q.opArr=sC;function rC(i,e,t){let n=e.read(t);i.flags=i.flags&-2|n>>>7,n=n<<1&255,e.write(t,n),i.a=i.a|n,jt(i,i.a)}Q.opSlo=rC;function aC(i,e,t){let n=i.x&i.a;e.write(t,n),jt(i,n)}Q.opAax=aC;function oC(i,e,t){i.s=i.a=i.x=i.s&t,jt(i,i.a)}Q.opLar=oC;function lC(i,e,t){let n=e.read(t)+1&255;e.write(t,n),dx(i,e,n)}Q.opIsc=lC;function cC(i,e,t){i.a&=t,jt(i,i.a),i.flags=i.flags&-2|(i.a&128)>>>7}Q.opAac=cC;function hC(i,e,t){i.a&=t,i.x=i.a,jt(i,i.a)}Q.opAtx=hC;function uC(i,e,t){let n=e.read(t),s=n>>>1|(i.flags&1)<<7;e.write(t,s),i.flags=i.flags&-2|n&1,hx(i,e,s)}Q.opRra=uC;function dC(i,e,t){let n=e.read(t),s=n<<1&255|i.flags&1;e.write(t,s),i.flags=i.flags&-2|n>>>7,ux(i,e,s)}Q.opRla=dC});var xx=_e(ts=>{"use strict";Object.defineProperty(ts,"__esModule",{value:!0});ts.default=ts.opNmi=ts.opIrq=ts.opBoot=void 0;var tp=(tt(),Qe(et)),fC=tp.__importDefault(Yf()),pC=tp.__importDefault(Zt()),we=tp.__importStar(fx());function px(i,e){i.p=e.readWord(65532)}ts.opBoot=px;function mx(i,e,t){let n=i.p;i.nmi&&(t=65530),i.nmi=i.irq=!1,e.write(i.s+256,n>>>8&255),i.s=i.s+255&255,e.write(i.s+256,n&255),i.s=i.s+255&255,e.write(i.s+256,i.flags&-17),i.s=i.s+255&255,i.flags|=4,i.p=e.readWord(t)}function _x(i,e){mx(i,e,65534)}ts.opIrq=_x;function gx(i,e){mx(i,e,65530)}ts.opNmi=gx;var ep=class{constructor(e,t){this._bus=e,this._rng=t,this.executionState=0,this.state=new pC.default.State,this._opCycles=0,this._instructionCallback=null,this._invalidInstructionCallback=null,this._interruptPending=!1,this._nmiPending=!1,this._interuptCheck=0,this._halted=!1,this._operand=0,this._lastInstructionPointer=0,this._currentAddressingMode=12,this._dereference=!1,this.reset()}setInterrupt(e){return this._interruptPending=e,this}isInterrupt(){return this._interruptPending}nmi(){return this._nmiPending=!0,this}halt(){return this._halted=!0,this}resume(){return this._halted=!1,this}isHalt(){return this._halted}setInvalidInstructionCallback(e){return this._invalidInstructionCallback=e,this}getInvalidInstructionCallback(){return this._invalidInstructionCallback}getLastInstructionPointer(){return this._lastInstructionPointer}reset(){return this.state.a=this._rng?this._rng.int(255):0,this.state.x=this._rng?this._rng.int(255):0,this.state.y=this._rng?this._rng.int(255):0,this.state.s=253,this.state.p=this._rng?this._rng.int(65535):0,this.state.flags=(this._rng?this._rng.int(255):0)|4|32|16,this.state.irq=!1,this.state.nmi=!1,this.executionState=0,this._opCycles=7,this._interruptPending=!1,this._nmiPending=!1,this._instructionCallback=px,this}cycle(){if(this._halted)return this;switch(this.executionState){case 0:case 2:--this._opCycles===0&&(this._dereference&&(this._operand=this._bus.read(this._operand)),this._interuptCheck===1&&this._checkForInterrupts(),this._instructionCallback(this.state,this._bus,this._operand,this._currentAddressingMode),this.executionState=1,this._interuptCheck===0&&this._checkForInterrupts());break;case 1:if(this.state.nmi)return this._instructionCallback=gx,this._opCycles=6,this.state.nmi=this.state.irq=!1,this._interuptCheck=1,this.executionState=2,this;if(this.state.irq)return this._instructionCallback=_x,this._opCycles=6,this.state.nmi=this.state.irq=!1,this._interuptCheck=1,this.executionState=2,this;this._fetch();break}return this}_fetch(){let e=fC.default.opcodes[this._bus.read(this.state.p)],t=e.addressingMode,n=!1,s=!1;switch(this._lastInstructionPointer=this.state.p,this._currentAddressingMode=t,this._interuptCheck=0,e.operation){case 0:this._opCycles=0,this._instructionCallback=we.opAdc,n=!0;break;case 1:this._opCycles=0,this._instructionCallback=we.opAnd,n=!0;break;case 2:t===0?(this._opCycles=1,this._instructionCallback=we.opAslAcc):(this._opCycles=3,this._instructionCallback=we.opAslMem,s=!0);break;case 3:this.state.flags&1?(t=0,this._instructionCallback=we.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=we.opJmp,this._opCycles=0);break;case 4:this.state.flags&1?(this._instructionCallback=we.opJmp,this._opCycles=0):(t=0,this._instructionCallback=we.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 5:this.state.flags&2?(this._instructionCallback=we.opJmp,this._opCycles=0):(t=0,this._instructionCallback=we.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 6:this._opCycles=0,this._instructionCallback=we.opBit,n=!0;break;case 7:this.state.flags&128?(this._instructionCallback=we.opJmp,this._opCycles=0):(t=0,this._instructionCallback=we.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 8:this.state.flags&2?(t=0,this._instructionCallback=we.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=we.opJmp,this._opCycles=0);break;case 9:this.state.flags&128?(t=0,this._instructionCallback=we.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=we.opJmp,this._opCycles=0);break;case 11:this.state.flags&64?(t=0,this._instructionCallback=we.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1):(this._instructionCallback=we.opJmp,this._opCycles=0);break;case 12:this.state.flags&64?(this._instructionCallback=we.opJmp,this._opCycles=0):(t=0,this._instructionCallback=we.opNop,this.state.p=this.state.p+1&65535,this._opCycles=1);break;case 10:this._opCycles=6,this._instructionCallback=we.opBrk,this._interuptCheck=1;break;case 13:this._opCycles=1,this._instructionCallback=we.opClc;break;case 14:this._opCycles=1,this._instructionCallback=we.opCld;break;case 15:this._opCycles=1,this._instructionCallback=we.opCli,this._interuptCheck=1;break;case 16:this._opCycles=1,this._instructionCallback=we.opClv;break;case 17:this._opCycles=0,this._instructionCallback=we.opCmp,n=!0;break;case 18:this._opCycles=0,this._instructionCallback=we.opCpx,n=!0;break;case 19:this._opCycles=0,this._instructionCallback=we.opCpy,n=!0;break;case 20:this._opCycles=3,this._instructionCallback=we.opDec,s=!0;break;case 21:this._opCycles=1,this._instructionCallback=we.opDex;break;case 22:this._opCycles=1,this._instructionCallback=we.opDey;break;case 23:this._opCycles=0,this._instructionCallback=we.opEor,n=!0;break;case 24:this._opCycles=3,this._instructionCallback=we.opInc,s=!0;break;case 25:this._opCycles=1,this._instructionCallback=we.opInx;break;case 26:this._opCycles=1,this._instructionCallback=we.opIny;break;case 27:this._opCycles=0,this._instructionCallback=we.opJmp;break;case 28:this._opCycles=5,this._instructionCallback=we.opJsr;break;case 29:this._opCycles=t===1?0:1,this._instructionCallback=we.opLda;break;case 30:this._opCycles=t===1?0:1,this._instructionCallback=we.opLdx;break;case 31:this._opCycles=t===1?0:1,this._instructionCallback=we.opLdy;break;case 32:t===0?(this._opCycles=1,this._instructionCallback=we.opLsrAcc):(this._opCycles=3,this._instructionCallback=we.opLsrMem,s=!0);break;case 33:this._opCycles=1,this._instructionCallback=we.opNop;break;case 56:case 57:this._opCycles=0,n=!0,this._instructionCallback=we.opNop;break;case 34:this._opCycles=0,this._instructionCallback=we.opOra,n=!0;break;case 36:this._opCycles=2,this._instructionCallback=we.opPhp;break;case 35:this._opCycles=2,this._instructionCallback=we.opPha;break;case 37:this._opCycles=3,this._instructionCallback=we.opPla;break;case 38:this._opCycles=3,this._instructionCallback=we.opPlp,this._interuptCheck=1;break;case 39:t===0?(this._opCycles=1,this._instructionCallback=we.opRolAcc):(this._opCycles=3,this._instructionCallback=we.opRolMem,s=!0);break;case 40:t===0?(this._opCycles=1,this._instructionCallback=we.opRorAcc):(this._opCycles=3,this._instructionCallback=we.opRorMem,s=!0);break;case 41:this._opCycles=5,this._instructionCallback=we.opRti;break;case 42:this._opCycles=5,this._instructionCallback=we.opRts;break;case 43:this._opCycles=0,this._instructionCallback=we.opSbc,n=!0;break;case 44:this._opCycles=1,this._instructionCallback=we.opSec;break;case 45:this._opCycles=1,this._instructionCallback=we.opSed;break;case 46:this._opCycles=1,this._instructionCallback=we.opSei,this._interuptCheck=1;break;case 47:this._opCycles=1,this._instructionCallback=we.opSta,s=!0;break;case 48:this._opCycles=1,this._instructionCallback=we.opStx,s=!0;break;case 49:this._opCycles=1,this._instructionCallback=we.opSty,s=!0;break;case 50:this._opCycles=1,this._instructionCallback=we.opTax;break;case 51:this._opCycles=1,this._instructionCallback=we.opTay;break;case 52:this._opCycles=1,this._instructionCallback=we.opTsx;break;case 53:this._opCycles=1,this._instructionCallback=we.opTxa;break;case 54:this._opCycles=1,this._instructionCallback=we.opTxs;break;case 55:this._opCycles=1,this._instructionCallback=we.opTya;break;case 62:this._opCycles=0,this._instructionCallback=we.opArr;break;case 58:this._opCycles=0,this._instructionCallback=we.opAlr;break;case 59:this._opCycles=0,this._instructionCallback=we.opAxs;break;case 60:this._opCycles=3,this._instructionCallback=we.opDcp,s=!0;break;case 61:this._opCycles=0,this._instructionCallback=we.opLax,n=!0;break;case 63:this._opCycles=3,this._instructionCallback=we.opSlo,s=!0,n=!1;break;case 64:this._opCycles=1,this._instructionCallback=we.opAax;break;case 65:this._opCycles=0,this._instructionCallback=we.opLar,n=!0;break;case 66:this._opCycles=3,this._instructionCallback=we.opIsc,s=!0;break;case 67:this._opCycles=0,this._instructionCallback=we.opAac;break;case 68:this._opCycles=0,this._instructionCallback=we.opAtx;break;case 69:this._opCycles=3,n=!1,s=!0,this._instructionCallback=we.opRra;break;case 70:this._opCycles=3,n=!1,s=!0,this._instructionCallback=we.opRla;break;default:this._invalidInstructionCallback&&this._invalidInstructionCallback(this);return}this.state.p=this.state.p+1&65535;let r,a;switch(t){case 1:this._operand=this._bus.read(this.state.p),n=!1,this.state.p=this.state.p+1&65535,this._opCycles++;break;case 2:this._operand=this._bus.read(this.state.p),this.state.p=this.state.p+1&65535,this._opCycles++;break;case 3:this._operand=this._bus.readWord(this.state.p),this.state.p=this.state.p+2&65535,this._opCycles+=2;break;case 4:r=this._bus.readWord(this.state.p),(r&255)===255?this._operand=this._bus.read(r)+(this._bus.read(r&65280)<<8):this._operand=this._bus.readWord(r),this.state.p=this.state.p+2&65535,this._opCycles+=4;break;case 5:r=this._bus.read(this.state.p),r=r&128?-(~(r-1)&255):r,this._operand=this.state.p+r+65537&65535,this.state.p=this.state.p+1&65535,this._opCycles+=(this._operand&65280)!==(this.state.p&65280)?3:2;break;case 6:a=this._bus.read(this.state.p),this._bus.read(a),this._operand=a+this.state.x&255,this.state.p=this.state.p+1&65535,this._opCycles+=2;break;case 7:r=this._bus.readWord(this.state.p),this._operand=r+this.state.x&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(this._operand&65280)!==(r&65280)?3:2,this.state.p=this.state.p+2&65535;break;case 9:a=this._bus.read(this.state.p),this._bus.read(a),this._operand=a+this.state.y&255,this.state.p=this.state.p+1&65535,this._opCycles+=2;break;case 10:r=this._bus.readWord(this.state.p),this._operand=r+this.state.y&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(this._operand&65280)!==(r&65280)?3:2,this.state.p=this.state.p+2&65535;break;case 8:a=this._bus.read(this.state.p),this._bus.read(a),r=a+this.state.x&255,r===255?this._operand=this._bus.read(255)+(this._bus.read(0)<<8):this._operand=this._bus.readWord(r),this._opCycles+=4,this.state.p=this.state.p+1&65535;break;case 11:r=this._bus.read(this.state.p),r===255?r=this._bus.read(255)+(this._bus.read(0)<<8):r=this._bus.readWord(r),this._operand=r+this.state.y&65535,(this._operand&65280)!==(r&65280)&&this._bus.read(r&65280|this._operand&255),this._opCycles+=s||(r&65280)!==(this._operand&65280)?4:3,this.state.p=this.state.p+1&65535;break}this._dereference=n,n&&this._opCycles++,this.executionState=2}_checkForInterrupts(){this._nmiPending&&(this.state.irq=!1,this.state.nmi=!0,this._nmiPending=!1),this._interruptPending&&!this.state.nmi&&!(this.state.flags&4)&&(this.state.irq=!0)}};ts.default=ep});var np=_e(ip=>{"use strict";Object.defineProperty(ip,"__esModule",{value:!0});var yx=(tt(),Qe(et)),mC=yx.__importDefault(lx()),_C=yx.__importDefault(xx()),ol=class i{constructor(e){this._type=e}create(e,t){switch(this._type){case i.Type.stateMachine:return new mC.default(e,t);case i.Type.batchedAccess:return new _C.default(e,t);default:throw new Error("invalid CPU type")}}};(function(i){let e;(function(t){t[t.stateMachine=0]="stateMachine",t[t.batchedAccess=1]="batchedAccess"})(e=i.Type||(i.Type={}))})(ol||(ol={}));ip.default=ol});var rp=_e(iu=>{"use strict";Object.defineProperty(iu,"__esModule",{value:!0});iu.default=void 0;var gC=(tt(),Qe(et)),xC=gC.__importDefault(np()),sp;(function(i){function e(n={}){return Object.assign({tvMode:0,enableAudio:!0,randomSeed:-1,emulatePaddles:!0,frameStart:-1,pcmAudio:!1,cpuType:xC.default.Type.stateMachine},n)}i.create=e;function t(n){switch(n.tvMode){case 0:return 262*228*60;case 1:case 2:return 312*228*50}}i.getClockHz=t})(sp||(sp={}));iu.default=sp});var vx=_e(nu=>{"use strict";Object.defineProperty(nu,"__esModule",{value:!0});nu.default=void 0;var ap=class{constructor(e,t){this._content=e,this._sampleRate=t}getLength(){return this._content.length}getContent(){return this._content}getSampleRate(){return this._sampleRate}replaceUnderlyingBuffer(e){this._content=e}};nu.default=ap});var op=_e(kr=>{"use strict";Object.defineProperty(kr,"__esModule",{value:!0});kr.decode=kr.__init=void 0;var yC="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",ru=new Uint8Array(256),vC;(function(i){let e;for(e=0;e<256;e++)ru[e]=255;for(e=0;e<64;e++)ru[yC.charCodeAt(e)]=e;ru[61]=0})(vC=kr.__init||(kr.__init={}));function su(i,e){let t=ru[i.charCodeAt(e)];if(t>63)throw new Error('invalid base64 character "'+i[e]+'" at index '+e);return t}function bC(i,e){return(su(i,e)<<18)+(su(i,e+1)<<12)+(su(i,e+2)<<6)+su(i,e+3)}function SC(i){let e=0,t=i.length-1;for(;t>=0&&i[t--]==="=";)e++;return e}function MC(i){if(i.length%4!==0)throw new Error("invalid base64 data --- char count mismatch");let e=i.length/4,t=e*3-SC(i),n=new Uint8Array(t),s=0;for(let r=0;r<e;r++){let a=bC(i,r*4);for(let o=0;o<3&&s<t;o++)n[s++]=a>>>8*(2-o)&255}return n}kr.decode=MC});var Tx=_e(au=>{"use strict";Object.defineProperty(au,"__esModule",{value:!0});au.default=void 0;var Ex=(tt(),Qe(et)),wC=Ex.__importDefault(rp()),EC=Ex.__importDefault(vx()),qa=op(),lp=(0,qa.decode)("AQEPAQEBAQEBAQEBAwMDAQ=="),bx=new Int8Array([1]),ll=new Int8Array([1,1]),cp=new Int8Array([16,15]),Sx=(0,qa.decode)("AQICAQEBBAM="),Mx=(0,qa.decode)("AQIBAQICBQQCAQMBAQEBBA=="),TC=(0,qa.decode)("AQQBAwIEAQIDAgEBAQEBAQIEAgEEAQECAgEDAgEDAQEBBAEBAQECAQECBgECAgECAQIBAQIBBgIBAgIBAQEBAgICAgcCAwICAQEBAwIBAQIBAQcBAQMBAQIDAwEBAQICAQECAgQDBQEDAQEFAgEBAQIBAgEDAQIFAQECAQEBBQEBAQEBAQEBBgEBAQIBAQEBBAIBAQMBAwYDAgMBAQIBAgQBAQEDAQEBAQMBAgEEAgIDBAEBBAECAQICAgEBBAMBBAQJBQQBBQMBAQMCAgIBBQECAQEBAgMBAgEBAwQCBQICAQIDAQEBAQECAQMDAwIBAgEBAQEBAwMBAgIDAQMBCA=="),AC=(0,qa.decode)("BQYEBQoFAwcECgYDBgQJBg=="),CC=(0,qa.decode)("AgMCAQQBBgoCBAIBAQQFCQMDBAEBAQgFBQUEAQEBCAQCCAMDAQEHBAIHBQEDAQcEAQQIAgEDBAcBAwcDAgEGBgICBAUDAgYGAQMDAgUDBwMEAwICAgUJAwEFAwECAgsFAQUDAQECDAUBAgUCAQEMBgECBQECAQoGAwICBAECBgo="),wx=[bx,Sx,Sx,CC,ll,ll,cp,Mx,TC,Mx,cp,bx,ll,ll,cp,AC],hp=class{constructor(e){this._config=e}setConfig(e){this._config=e}getKey(e,t){return wx[e]===ll&&lp[e]*(t+1)===1?0:e<<5|t}getBuffer(e){let t=e>>>5&15,n=e&31,s=wx[t],r=0;for(let f=0;f<s.length;f++)r+=s[f];r=r*lp[t]*(n+1);let a=new Float32Array(r),o=wC.default.getClockHz(this._config)/114,c=0,l=0,h=0,u=!0;for(let f=0;f<r;f++)c++,c===lp[t]*(n+1)&&(c=0,l++,l===s[h]&&(h++,l=0,s.length===h&&(h=0)),u=!(h&1)),a[f]=u?1:-1;return new EC.default(a,o)}};au.default=hp});var Cx=_e(lu=>{"use strict";Object.defineProperty(lu,"__esModule",{value:!0});lu.default=void 0;var Ax=(tt(),Qe(et)),up=pi(),RC=Ax.__importDefault(Tx()),ou=Fr(),dp=class{constructor(e,t){this._index=e,this._rpc=t,this.bufferChanged=new up.Event,this.volumeChanged=new up.Event,this.stop=new up.Event,this._toneGenerator=new RC.default,this._volume=0}init(){return this._rpc.registerSignalHandler(ou.SIGNAL_TYPE.waveformAudioBufferChange,this._onBufferChangeSignal.bind(this)).registerSignalHandler(ou.SIGNAL_TYPE.waveformAudioVolumeChange,this._onVolumeChangeSignal.bind(this)).registerSignalHandler(ou.SIGNAL_TYPE.audioStop,this._onStopSignal.bind(this)),this}start(e){return Ax.__awaiter(this,void 0,void 0,function*(){let t=yield this._rpc.rpc(ou.RPC_TYPE.getWaveformAudioParameters(this._index));this._toneGenerator.setConfig(e),this.setVolume(t.volume)})}setVolume(e){return this._volume=e,this}getVolume(){return this._volume}getBuffer(e){return this._toneGenerator.getBuffer(e)}_onVolumeChangeSignal(e){e.index===this._index&&(this._volume=e.value,this.volumeChanged.dispatch(this._volume))}_onBufferChangeSignal(e){e.index===this._index&&this.bufferChanged.dispatch(e.key)}_onStopSignal(e){e===this._index&&this.stop.dispatch(void 0)}};lu.default=dp});var Ix=_e(hu=>{"use strict";Object.defineProperty(hu,"__esModule",{value:!0});hu.default=void 0;var Px=(tt(),Qe(et)),Rx=pi(),PC=Px.__importDefault(Pf()),cu=Fr(),fp=class i{constructor(e,t){this._index=e,this._rpc=t,this.newFrame=new Rx.Event,this.togglePause=new Rx.Event,this._sampleRate=0,this._frameSize=0,this._paused=!1,this._framePool=new PC.default(()=>null),this._frameMap=new WeakMap,this._enabled=!1,this._signalReturnFrame="",this._framePool.event.release.addHandler(i._onReleaseFragment,this),this._signalReturnFrame=cu.SIGNAL_TYPE.pcmAudioReturnFrame(this._index)}init(){return this._rpc.registerSignalHandler(cu.SIGNAL_TYPE.pcmAudioNewFrame(this._index),this._onNewFrame.bind(this)).registerSignalHandler(cu.SIGNAL_TYPE.pcmAudioTogglePause(this._index),this._onTogglePause.bind(this)),this}start(){return Px.__awaiter(this,void 0,void 0,function*(){if(this._enabled)return;let e=yield this._rpc.rpc(cu.RPC_TYPE.getPCMAudioParameters(this._index));this._sampleRate=e.sampleRate,this._frameSize=e.frameSize,this._paused=e.paused,this._enabled=!0})}stop(){this._enabled=!1}isPaused(){return this._paused}getSampleRate(){return this._sampleRate}getFrameSize(){return this._frameSize}static _onReleaseFragment(e,t){t._frameMap.has(e)&&t._rpc.signal(t._signalReturnFrame,{id:t._frameMap.get(e),buffer:e.buffer},[e.buffer])}_onNewFrame(e){if(!this._enabled)return;let t=this._framePool.get(),n=new Float32Array(e.buffer);t.adopt(n),this._frameMap.set(n,e.id),this.newFrame.dispatch(t)}_onTogglePause(e){e.paused!==this._paused&&(this._paused=e.paused,this.togglePause.dispatch(this._paused))}};hu.default=fp});var Lx=_e(mp=>{"use strict";Object.defineProperty(mp,"__esModule",{value:!0});var Dx=Fr(),IC=pi(),pp=class{constructor(e){this._rpc=e,this.message=new IC.Event}init(){this._rpc.registerSignalHandler(Dx.SIGNAL_TYPE.messageFromAsyncIO,e=>this.message.dispatch(e))}send(e){this._rpc.signal(Dx.SIGNAL_TYPE.messageToAsyncIO,Array.from(e))}};mp.default=pp});var Ux=_e(uu=>{"use strict";Object.defineProperty(uu,"__esModule",{value:!0});uu.default=void 0;var yn=(tt(),Qe(et)),Fx=pi(),DC=bg(),Ts=yn.__importDefault(Rh()),LC=yn.__importDefault(Sg()),FC=yn.__importDefault(Tg()),UC=yn.__importDefault(Ig()),NC=yn.__importDefault(Cx()),OC=yn.__importDefault(Ix()),BC=Ah(),As=Fr(),kC=yn.__importDefault(Lx()),zC=25,_p=class{constructor(e){this._stellaWorkerUri=e,this.stateChanged=new Fx.Event,this.frequencyUpdate=new Fx.Event,this._rateLimitEnforced=!0,this._mutex=new BC.Mutex,this._worker=null,this._rpc=null,this._state=Ts.default.State.stopped,this._lastError=null,this._emulationContext=null,this._frequency=0,this._waveformChannels=new Array(2),this._pcmChannel=null,this._controlProxy=null,this._controlProxyUpdateHandle=null,this._proxyState=0,this._savedConfig=null}init(){return yn.__awaiter(this,void 0,void 0,function*(){this._worker=new Worker(this._stellaWorkerUri),this._rpc=new DC.RpcProvider((s,r)=>this._worker.postMessage(s,r)),this._pcmChannel=new OC.default(0,this._rpc).init();for(let s=0;s<2;s++)this._waveformChannels[s]=new NC.default(s,this._rpc).init();let e=new FC.default(this._rpc),t=new UC.default(this._rpc),n=new kC.default(this._rpc);n.init(),e.init(),this._emulationContext=new LC.default(e,t,this._waveformChannels,this._pcmChannel,n),this._worker.onmessage=s=>this._rpc.dispatch(s.data),this._rpc.registerSignalHandler(As.SIGNAL_TYPE.emulationFrequencyUpdate,this._onFrequencyUpdate.bind(this)).registerSignalHandler(As.SIGNAL_TYPE.emulationError,this._onEmulationError.bind(this)),this._controlProxy=t})}start(e,t,n){return yn.__awaiter(this,void 0,void 0,function*(){return yield this.stop(),this._mutex.runExclusive(()=>yn.__awaiter(this,void 0,void 0,function*(){let s=yield this._rpc.rpc(As.RPC_TYPE.emulationStart,{buffer:e,config:t,cartridgeType:n});return s===Ts.default.State.paused?(this._savedConfig=t,this._emulationContext.setConfig(t),yield this._startProxies(t)):this._savedConfig=null,this._applyState(s)}))})}pause(){return this._mutex.runExclusive(()=>this._rpc.rpc(As.RPC_TYPE.emulationPause).then(e=>(this._pauseProxies(),this._applyState(e))))}stop(){return this._mutex.runExclusive(()=>this._rpc.rpc(As.RPC_TYPE.emulationStop).then(e=>(this._stopProxies(),this._applyState(e))))}reset(){return this._mutex.runExclusive(()=>yn.__awaiter(this,void 0,void 0,function*(){let e=yield this._rpc.rpc(As.RPC_TYPE.emulationReset);return this._state===Ts.default.State.error&&(e===Ts.default.State.running||e===Ts.default.State.paused)&&this._savedConfig&&(yield this._startProxies(this._savedConfig)),this._applyState(e)}))}resume(){return this._mutex.runExclusive(()=>this._rpc.rpc(As.RPC_TYPE.emulationResume).then(e=>(this._resumeProxies(),this._applyState(e))))}setRateLimit(e){return this._rateLimitEnforced=e,this._rpc.rpc(As.RPC_TYPE.emulationSetRateLimit,e)}getFrequency(){return this._frequency}getRateLimit(){return this._rateLimitEnforced}getState(){return this._state}getLastError(){return this._lastError}getEmulationContext(){switch(this._state){case Ts.default.State.running:case Ts.default.State.paused:return this._emulationContext;default:return null}}_fetchLastError(){return this._rpc.rpc(As.RPC_TYPE.emulationFetchLastError).then(e=>e?new Error(e):null)}_applyState(e){return e===Ts.default.State.error?this._fetchLastError().then(t=>(this._state=e,this._lastError=t,this._stopProxies(),this.stateChanged.dispatch(e),e)):(this._state=e,this.stateChanged.dispatch(e),e)}_onFrequencyUpdate(e){this._frequency=e,this.frequencyUpdate.dispatch(this._frequency)}_onEmulationError(e){this._lastError=new Error(e||""),this._stopProxies(),this._state=Ts.default.State.error,this.stateChanged.dispatch(this._state)}_startProxies(e){return yn.__awaiter(this,void 0,void 0,function*(){yield this._emulationContext.getVideoProxy().start();for(let t=0;t<this._waveformChannels.length;t++)yield this._waveformChannels[t].start(e);yield this._pcmChannel.start(),this._startControlUpdates(),this._proxyState=1})}_stopProxies(){this._proxyState!==0&&(this._emulationContext.getVideoProxy().stop(),this._pcmChannel.stop(),this._stopControlUpdates(),this._proxyState=0)}_pauseProxies(){this._proxyState===1&&(this._stopControlUpdates(),this._proxyState=2)}_resumeProxies(){this._proxyState===2&&(this._startControlUpdates(),this._proxyState=1)}_startControlUpdates(){this._controlProxyUpdateHandle===null&&(this._controlProxyUpdateHandle=setInterval(()=>this._controlProxy.sendUpdate(),zC))}_stopControlUpdates(){this._controlProxyUpdateHandle!==null&&(clearInterval(this._controlProxyUpdateHandle),this._controlProxyUpdateHandle=null)}};uu.default=_p});var Ox=_e(cl=>{"use strict";Object.defineProperty(cl,"__esModule",{value:!0});cl.default=void 0;var HC=(tt(),Qe(et)),Nx=HC.__importDefault(Rh()),Xa=class i{constructor(){this._drivers=new Map,this._driversBound=!1}bind(e){return this._driversBound?this:(this._emulationService=e,this._shouldBindDrivers()&&this._bindDrivers(),this._emulationService.stateChanged.addHandler(i._onEmuStateChange,this),this)}unbind(){return this._emulationService?(this._unbindDrivers(),this._emulationService.stateChanged.removeHandler(i._onEmuStateChange,this),this._emulationService=null,this):this}addDriver(e,t){return this._drivers.set(e,new i.DriverContext(e,t)),this._driversBound&&t(this._emulationService.getEmulationContext(),e),this}removeDriver(e){return this._drivers.get(e)?(e.unbind(),this._drivers.delete(e),this):this}static _onEmuStateChange(e,t){t._shouldBindDrivers(e)?t._bindDrivers():t._unbindDrivers()}_shouldBindDrivers(e=this._emulationService?this._emulationService.getState():void 0){return this._emulationService&&(e===Nx.default.State.running||e===Nx.default.State.paused)}_bindDrivers(){this._driversBound||(this._drivers.forEach(e=>e.binder(this._emulationService.getEmulationContext(),e.driver)),this._driversBound=!0)}_unbindDrivers(){this._driversBound&&(this._drivers.forEach(e=>e.driver.unbind()),this._driversBound=!1)}};cl.default=Xa;(function(i){class e{constructor(n,s){this.driver=n,this.binder=s}}i.DriverContext=e})(Xa||(Xa={}));cl.default=Xa});var ja=_e(lr=>{"use strict";Object.defineProperty(lr,"__esModule",{value:!0});lr.fsh=lr.vsh=void 0;function Ya(i){return`precision ${i.highpInVsh?"highp":"mediump"} float;`}function VC(i){return`precision ${i.highpInVsh?"highp":"mediump"} float;`}var GC;(function(i){let e;(function(t){t.source=n=>`
            ${VC(n)}

            attribute vec2 a_VertexPosition;
            attribute vec2 a_TextureCoordinate;

            varying vec2 v_TextureCoordinate;

            void main() {
                v_TextureCoordinate = a_TextureCoordinate;
                gl_Position = vec4(a_VertexPosition, 0, 1);
            }
        `})(e=i.plain||(i.plain={}))})(GC=lr.vsh||(lr.vsh={}));var WC;(function(i){let e;(function(o){o.source=c=>`
            ${Ya(c)}

            varying vec2 v_TextureCoordinate;

            uniform sampler2D u_Sampler0;

            void main() {
                gl_FragColor = vec4(texture2D(u_Sampler0, v_TextureCoordinate).rgb, 1.0);
            }
        `})(e=i.blit||(i.blit={}));let t;(function(o){o.source=c=>`
            ${Ya(c)}

            varying vec2 v_TextureCoordinate;

            uniform sampler2D u_Sampler0;
            uniform float u_Gamma;

            void main() {
                vec4 texel = texture2D(u_Sampler0, v_TextureCoordinate);

                gl_FragColor = vec4(pow(texel.rgb, vec3(u_Gamma)), 1.);
            }
        `})(t=i.blitWithGamma||(i.blitWithGamma={}));let n;(function(o){o.source=c=>`
            ${Ya(c)}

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
            ${Ya(c)}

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
            ${Ya(u)}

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
            ${Ya(c)}

            uniform sampler2D u_Sampler0;
            uniform float u_Level;
            uniform float u_Height;

            varying vec2 v_TextureCoordinate;

            void main() {
                vec3 texel = texture2D(u_Sampler0, v_TextureCoordinate).rgb;

                gl_FragColor = vec4(
                    (step(1.0, mod(v_TextureCoordinate.y * u_Height, 2.0)) * (1.0 - u_Level) + u_Level) * texel, 1.0);
            }
        `})(a=i.scanlines||(i.scanlines={}))})(WC=lr.fsh||(lr.fsh={}))});var $a=_e(xp=>{"use strict";Object.defineProperty(xp,"__esModule",{value:!0});function Bx(i,e,t){let n=i.createShader(e);if(i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw new Error(`failed to compile shader:

${i.getShaderInfoLog(n)}

${t}`);return n}var gp=class i{constructor(e,t,n,s){this._gl=e,this._program=t,this._vsh=n,this._fsh=s,this._attributeLocations=new Map,this._uniformLocations=new Map}static compile(e,t,n,s={a_VertexPosition:0}){let r=Bx(e,e.VERTEX_SHADER,t),a=Bx(e,e.FRAGMENT_SHADER,n),o=e.createProgram();for(let c of Object.keys(s))e.bindAttribLocation(o,s[c],c);if(e.attachShader(o,r),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(`failed to link program:

${e.getProgramInfoLog(o)}`);return new i(e,o,r,a)}delete(){let e=this._gl;e.deleteProgram(this._program),e.deleteShader(this._vsh),e.deleteShader(this._fsh)}use(){this._gl.useProgram(this._program)}getAttribLocation(e){if(!this._attributeLocations.has(e)){let t=this._gl.getAttribLocation(this._program,e);if(t<0)throw new Error(`invalid attribute ${e}`);this._attributeLocations.set(e,t)}return this._attributeLocations.get(e)}getUniformLocation(e){if(!this._uniformLocations.has(e)){let t=this._gl.getUniformLocation(this._program,e);if(t===null)throw new Error(`invalid uniform ${e}`);this._uniformLocations.set(e,t)}return this._uniformLocations.get(e)}bindVertexAttribArray(e,t,n,s,r,a,o){let c=this._gl;c.bindBuffer(c.ARRAY_BUFFER,t),c.vertexAttribPointer(this.getAttribLocation(e),n,s,r,a,o),c.enableVertexAttribArray(this.getAttribLocation(e))}uniform1i(e,t){this._gl.uniform1i(this.getUniformLocation(e),t)}uniform1f(e,t){this._gl.uniform1f(this.getUniformLocation(e),t)}};xp.default=gp});var zx=_e(vp=>{"use strict";Object.defineProperty(vp,"__esModule",{value:!0});var qC=(tt(),Qe(et)),XC=qC.__importDefault($a()),kx=ja(),yp=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._texture0=null,this._texture1=null,this._framebuffer=null,this._program=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=XC.default.compile(e,kx.vsh.plain.source(this._capabilities),kx.fsh.phosphor.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler_NewImage",0),this._program.uniform1i("u_Sampler_PreviousImage",1),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture0&&e.deleteTexture(this._texture0),this._texture1&&e.deleteTexture(this._texture1),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this._texture0),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture1,0),t.viewport(0,0,this._width,this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4);let n=this._texture1;this._texture1=this._texture0,this._texture0=n}getWidth(){return this._width}getHeight(){return this._height}getTexture(){return this._texture0}resize(e,t){if(!this._initialized)return;this._width=e,this._height=t;let n=this._gl;this._texture0&&n.deleteTexture(this._texture0),this._texture1&&n.deleteTexture(this._texture1),this._texture0=n.createTexture(),this._texture1=n.createTexture(),n.bindFramebuffer(n.FRAMEBUFFER,this._framebuffer),n.viewport(0,0,e,t),n.clearColor(0,0,0,1),n.activeTexture(n.TEXTURE0);for(let s of[this._texture0,this._texture1])n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,s,0),n.clear(n.COLOR_BUFFER_BIT)}configure(e){this._initialized&&(this._program.use(),this._program.uniform1f("u_PhosphorLevel",e))}};vp.default=yp});var Vx=_e(Sp=>{"use strict";Object.defineProperty(Sp,"__esModule",{value:!0});var YC=(tt(),Qe(et)),Hx=YC.__importDefault($a()),du=ja(),bp=class{constructor(e,t){this._gl=e,this._capabilities=t,this._height=0,this._programPass1=null,this._programPass2=null,this._targetPass1=null,this._targetPass2=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;e.getExtension("WEBGL_color_buffer_float"),e.getExtension("OES_texture_float"),this._programPass1=Hx.default.compile(e,du.vsh.plain.source(this._capabilities),du.fsh.ntscPass1.source(this._capabilities)),this._programPass2=Hx.default.compile(e,du.vsh.plain.source(this._capabilities),du.fsh.ntscPass2.source(this._capabilities)),this._programPass1.use(),this._programPass1.uniform1i("u_Sampler0",0),this._programPass2.use(),this._programPass2.uniform1i("u_Sampler0",0),this._framebuffer=e.createFramebuffer(),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._programPass1.delete(),this._programPass2.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteTexture(this._targetPass1),e.deleteTexture(this._targetPass2),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._initialized=!1}render(e){this._pass(e,this._targetPass1,this._programPass1,960),this._pass(this._targetPass1,this._targetPass2,this._programPass2,480)}getWidth(){return 480}getHeight(){return this._height}getTexture(){return this._targetPass2}resize(e,t){if(!this._initialized)return;if(e!==160)throw new Error("NTSC postprocessor supports only for width = 160");this._height=t;let n=this._gl;this._targetPass1&&n.deleteTexture(this._targetPass1),this._targetPass2&&n.deleteTexture(this._targetPass2),this._targetPass1=n.createTexture(),this._targetPass2=n.createTexture(),n.activeTexture(n.TEXTURE0);for(let s of[this._targetPass1,this._targetPass2])n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,s===this._targetPass2?480:960,t,0,n.RGBA,s===this._targetPass1?this._textureType():n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR)}configure(e){this._initialized&&(this._programPass1.use(),e==="composite"?(this._programPass1.uniform1f("u_Artifacting",1),this._programPass1.uniform1f("u_Fringing",1)):(this._programPass1.uniform1f("u_Artifacting",0),this._programPass1.uniform1f("u_Fringing",0)))}_pass(e,t,n,s){let r=this._gl;n.use(),n.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,r.FLOAT,!1,0,0),n.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,r.FLOAT,!1,0,0),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.bindFramebuffer(r.FRAMEBUFFER,this._framebuffer),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0),r.viewport(0,0,s,this._height),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_STRIP,0,4)}_textureType(){let e=this._gl;return this._capabilities.floatTextures?e.FLOAT:this._capabilities.halfFloatTextures?e.getExtension("OES_texture_half_float").HALF_FLOAT_OES:e.UNSIGNED_BYTE}};Sp.default=bp});var Wx=_e(wp=>{"use strict";Object.defineProperty(wp,"__esModule",{value:!0});var jC=(tt(),Qe(et)),$C=jC.__importDefault($a()),Gx=ja(),Mp=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._texture=null,this._program=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=$C.default.compile(e,Gx.vsh.plain.source(this._capabilities),Gx.fsh.scanlines.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler0",0),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture&&e.deleteTexture(this._texture),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture,0),t.viewport(0,0,this._width,2*this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4)}getWidth(){return this._width}getHeight(){return 2*this._height}getTexture(){return this._texture}resize(e,t){if(!this._initialized)return;this._width=e,this._height=t;let n=this._gl;this._texture&&n.deleteTexture(this._texture),this._texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this._texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,2*t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),this._program.use(),this._program.uniform1f("u_Height",2*this._height)}configure(e){this._initialized&&(this._program.use(),this._program.uniform1f("u_Level",1-e))}};wp.default=Mp});var Xx=_e(Tp=>{"use strict";Object.defineProperty(Tp,"__esModule",{value:!0});var JC=(tt(),Qe(et)),ZC=JC.__importDefault($a()),qx=ja(),Ep=class{constructor(e,t){this._gl=e,this._capabilities=t,this._width=0,this._height=0,this._widthFrom=0,this._heightFrom=0,this._widthTo=0,this._heightTo=0,this._texture=null,this._program=null,this._framebuffer=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._initialized=!1}init(){if(this._initialized)return;let e=this._gl;this._framebuffer=e.createFramebuffer(),this._program=ZC.default.compile(e,qx.vsh.plain.source(this._capabilities),qx.fsh.blit.source(this._capabilities)),this._program.use(),this._program.uniform1i("u_Sampler0",0),this._vertexCoordinateBuffer=e.createBuffer(),this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),this._initialized=!0}destroy(){if(!this._initialized)return;let e=this._gl;this._program.delete(),e.deleteFramebuffer(this._framebuffer),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),this._texture&&e.deleteTexture(this._texture),this._initialized=!1}render(e){let t=this._gl;this._program.use(),this._program.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,t.FLOAT,!1,0,0),this._program.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,this._framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this._texture,0),t.viewport(0,0,this._width,this._height),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4)}getWidth(){return this._width}getHeight(){return this._height}getTexture(){return this._texture}resize(e,t){this._widthFrom=e,this._heightFrom=t,this._reconfigure()}configure(e,t){this._widthTo=e,this._heightTo=t,this._reconfigure()}_reconfigure(){if(this._widthFrom<=0||this._heightFrom<=0||this._widthTo<=0||this._heightTo<=0||!this._initialized)return;this._width=this._widthTo>this._widthFrom?Math.floor(this._widthTo/this._widthFrom)*this._widthFrom:this._widthFrom,this._height=this._heightTo>this._heightFrom?Math.floor(this._heightTo/this._heightFrom)*this._heightFrom:this._heightFrom;let e=this._gl;this._texture&&e.deleteTexture(this._texture),this._texture=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,this._width,this._height,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}};Tp.default=Ep});var Cp=_e(fu=>{"use strict";Object.defineProperty(fu,"__esModule",{value:!0});fu.default=void 0;var KC=pi(),Ap=class{constructor(e){this._capacity=e,this.evict=new KC.Event,this._size=0,this._index=0,this._buffer=new Array(this._capacity);for(let t=0;t<this._capacity;t++)this._buffer[t]=null}size(){return this._size}pop(){if(this._size===0)return;let e=this._buffer[this._index];return this._buffer[this._index]=null,this._index=(this._index+1)%this._capacity,this._size--,e}push(e){return this._size===this._capacity&&this.evict.dispatch(this.pop()),this._buffer[(this._index+this._size++)%this._capacity]=e,this}forEach(e){for(let t=0;t<this._size;t++)e(this._buffer[(this._index+t)%this._capacity]);return this}clear(){for(let e=0;e<this._capacity;e++)this._buffer[e]=null;return this._size=0,this._index=0,this}capacity(){return this._capacity}};fu.default=Ap});var $x=_e(pu=>{"use strict";Object.defineProperty(pu,"__esModule",{value:!0});pu.detect=void 0;function jx(i,e){let t=i.createTexture(),n=i.createFramebuffer();i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,t),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,64,64,0,i.RGBA,e,null),i.bindFramebuffer(i.FRAMEBUFFER,n),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,t,0);let s=i.checkFramebufferStatus(i.FRAMEBUFFER);return i.deleteFramebuffer(n),i.deleteTexture(t),s===i.FRAMEBUFFER_COMPLETE}function QC(i){return i.getExtension("WEBGL_color_buffer_float"),i.getExtension("OES_texture_float")?jx(i,i.FLOAT):!1}function eR(i){i.getExtension("EXT_color_buffer_half_float");let e=i.getExtension("OES_texture_half_float");return e?jx(i,e.HALF_FLOAT_OES):!1}function Yx(i,e,t){let n=i.getShaderPrecisionFormat(e,t);return!!n&&n.precision>0}function tR(i=null){if(!i){let e=document.createElement("canvas");e.width=64,e.height=64,i=e.getContext("webgl")||e.getContext("experimental-webgl")}return i?{floatTextures:QC(i),halfFloatTextures:eR(i),highpInFsh:Yx(i,i.FRAGMENT_SHADER,i.HIGH_FLOAT),highpInVsh:Yx(i,i.VERTEX_SHADER,i.HIGH_FLOAT)}:null}pu.detect=tR});var Zx=_e(Pp=>{"use strict";Object.defineProperty(Pp,"__esModule",{value:!0});var Ja=(tt(),Qe(et)),Jx=ja(),iR=Ja.__importDefault($a()),nR=Ja.__importDefault(zx()),sR=Ja.__importDefault(Vx()),rR=Ja.__importDefault(Wx()),aR=Ja.__importDefault(Xx()),oR=Ja.__importDefault(Cp()),lR=$x(),cR=5,Rp=class i{constructor(e,t={}){this._canvas=e,this._onContextLost=s=>{s.preventDefault(),this._gl=null,this._mainProgram=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._sourceTexture=null,this._phosphorProcessor=null,this._ntscProcessor=null,this._integerScalingProcessor=null,this._scanlineProcessor=null,this._processors=[]},this._onContextRestored=()=>{this._getRenderingContext(),this.init()},this._config=null,this._gl=null,this._video=null,this._capabilities=null,this._mainProgram=null,this._vertexCoordinateBuffer=null,this._textureCoordinateBuffer=null,this._sourceTexture=null,this._anmiationFrameHandle=0,this._phosphorProcessor=null,this._ntscProcessor=null,this._scanlineProcessor=null,this._integerScalingProcessor=null,this._processors=[],this._pendingFrames=new oR.default(3),this._consecutiveUnderflows=0,this._hasFrame=!1;let n={gamma:1,scalingMode:"qis",phosphorLevel:.5,scanlineLevel:.2,tvEmulation:"composite"};this._config=Object.assign(Object.assign({},n),t),this._getRenderingContext(),this._canvas.addEventListener("webglcontextlost",this._onContextLost),this._canvas.addEventListener("webglcontextrestored",this._onContextRestored),this._pendingFrames.evict.addHandler(s=>s.release())}init(){return this._gl?(this._phosphorProcessor=new nR.default(this._gl,this._capabilities),this._ntscProcessor=new sR.default(this._gl,this._capabilities),this._scanlineProcessor=new rR.default(this._gl,this._capabilities),this._integerScalingProcessor=new aR.default(this._gl,this._capabilities),this._updateCanvasSize(),this._mainProgram=iR.default.compile(this._gl,Jx.vsh.plain.source(this._capabilities),Jx.fsh.blitWithGamma.source(this._capabilities)),this._mainProgram.use(),this._mainProgram.uniform1i("u_Sampler0",0),this._createVertexCoordinateBuffer(),this._createTextureCoordinateBuffer(),this._configureSourceTexture(),this._applyConfiguration(),this):this}close(){let e=this._gl;if(this._cancelDraw(),this.unbind(),e)return this._mainProgram.delete(),e.deleteBuffer(this._vertexCoordinateBuffer),e.deleteBuffer(this._textureCoordinateBuffer),e.deleteTexture(this._sourceTexture),this._ntscProcessor.destroy(),this._phosphorProcessor.destroy(),this._scanlineProcessor.destroy(),this._integerScalingProcessor.destroy(),this;this._canvas.removeEventListener("webglcontextlost",this._onContextLost),this._canvas.removeEventListener("webglcontextrestored",this._onContextRestored),this._pendingFrames.forEach(t=>t.release())}resize(e,t){return this._updateCanvasSize(e,t),this._updateVertexBuffer(),this._video&&(this._configureProcessors(),this._scheduleDraw()),this._hasFrame&&this._draw(),this}getCanvas(){return this._canvas}bind(e){return this._video?this:(this._video=e,this._video.newFrame.addHandler(i._frameHandler,this),this._configureProcessors(),this._scheduleDraw(),this)}unbind(){return this._video?(this._cancelDraw(),this._video.newFrame.removeHandler(i._frameHandler,this),this._video=null,this._pendingFrames.forEach(e=>e.release()),this._pendingFrames.clear(),this):this}getConfig(){return this._config}updateConfig(e){return this}static _frameHandler(e,t){t._pendingFrames.size()===t._pendingFrames.capacity()&&(t._pendingFrames.forEach(n=>n.release()),t._pendingFrames.clear()),t._pendingFrames.push(e),t._scheduleDraw()}_getRenderingContext(){let e={alpha:!1,depth:!1,antialias:!1};if(this._gl=this._canvas.getContext("webgl",e)||this._canvas.getContext("experimental-webgl",e),!this._gl)throw new Error("unable to acquire webgl context");this._capabilities=(0,lR.detect)(this._gl)}_scheduleDraw(){this._anmiationFrameHandle===0&&(this._anmiationFrameHandle=requestAnimationFrame(()=>this._onAnimationFrame()))}_cancelDraw(){this._anmiationFrameHandle!==0&&cancelAnimationFrame(this._anmiationFrameHandle),this._anmiationFrameHandle=0}_onAnimationFrame(){let e=this._gl;if(this._anmiationFrameHandle=0,this._pendingFrames.size()===0){this._consecutiveUnderflows++<=cR&&this._scheduleDraw();return}this._consecutiveUnderflows=0,this._scheduleDraw();let t=this._pendingFrames.pop();e&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._sourceTexture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t.get()),t.release(),this._hasFrame=!0,this._draw())}_draw(){if(!this._gl)return;let e=this._gl,t=this._sourceTexture;for(let n of this._processors)n.render(t),t=n.getTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,this._config.scalingMode==="none"?e.NEAREST:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,this._config.scalingMode==="none"?e.NEAREST:e.LINEAR),this._mainProgram.use(),this._mainProgram.bindVertexAttribArray("a_VertexPosition",this._vertexCoordinateBuffer,2,e.FLOAT,!1,0,0),this._mainProgram.bindVertexAttribArray("a_TextureCoordinate",this._textureCoordinateBuffer,2,e.FLOAT,!1,0,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_STRIP,0,4)}_createVertexCoordinateBuffer(){if(!this._gl)return;let e=this._gl,t=e.drawingBufferWidth,n=e.drawingBufferHeight,s=t>0?2/t:1,r=n>0?2/n:1,a,o,c,l;4/3*n<=t?(o=2,a=4/3*n*s,l=1,c=Math.floor(-4/3*n)/2*s):(o=t/(4/3)*r,a=2,l=Math.floor(t/(4/3))/2*r,c=-1);let h=[c+a,l,c,l,c+a,l-o,c,l-o];this._vertexCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._vertexCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(h),e.STATIC_DRAW)}_updateVertexBuffer(){this._gl&&(this._gl.deleteBuffer(this._vertexCoordinateBuffer),this._createVertexCoordinateBuffer())}_createTextureCoordinateBuffer(){if(!this._gl)return;let e=this._gl,t=[1,1,0,1,1,0,0,0];this._textureCoordinateBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._textureCoordinateBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t),e.STATIC_DRAW)}_updateCanvasSize(e,t){(typeof e>"u"||typeof t>"u")&&(e=this.getCanvas().clientWidth,t=this.getCanvas().clientHeight);let n=window.devicePixelRatio||1;this.getCanvas().width=e*n,this.getCanvas().height=t*n}_configureSourceTexture(){if(!this._gl)return;let e=this._gl;this._sourceTexture||(this._sourceTexture=e.createTexture()),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._sourceTexture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,1)}_configureProcessors(){if(!this._video||!this._gl)return;switch(this._phosphorProcessor.configure(this._config.phosphorLevel),this._scanlineProcessor.configure(this._config.scanlineLevel),this._integerScalingProcessor.configure(this._gl.drawingBufferWidth,this._gl.drawingBufferHeight),this._config.tvEmulation){case"composite":this._ntscProcessor.configure("composite");break;case"svideo":this._ntscProcessor.configure("svideo");break}let e=this._video.getWidth(),t=this._video.getHeight();for(let n of this._processors)n.resize(e,t),e=n.getWidth(),t=n.getHeight()}_applyConfiguration(){this._gl&&(this._mainProgram.use(),this._mainProgram.uniform1f("u_Gamma",this._config.gamma),this._processors=[],this._config.tvEmulation!=="none"&&(this._ntscProcessor.init(),this._processors.push(this._ntscProcessor)),this._config.phosphorLevel>0&&(this._phosphorProcessor.init(),this._processors.push(this._phosphorProcessor)),this._config.scanlineLevel>0&&(this._scanlineProcessor.init(),this._processors.push(this._scanlineProcessor)),this._config.scalingMode==="qis"&&(this._integerScalingProcessor.init(),this._processors.push(this._integerScalingProcessor)),this._configureProcessors())}};Pp.default=Rp});var Kx=_e(mu=>{"use strict";Object.defineProperty(mu,"__esModule",{value:!0});mu.default=void 0;var Ip=class i{constructor(e){this._cache=e,this._context=null,this._source=null,this._gain=null,this._audio=null,this._volume=0,this._masterVolume=1}init(e,t){this._context=e,this._gain=this._context.createGain(),this._gain.connect(t)}bind(e){this._audio||(this._audio=e,this._volume=this._audio.getVolume(),this._updateGain(),this._audio.volumeChanged.addHandler(i._onVolumeChanged,this),this._audio.bufferChanged.addHandler(i._onBufferChanged,this),this._audio.stop.addHandler(i._onStop,this))}unbind(){this._audio&&(this._audio.volumeChanged.removeHandler(i._onVolumeChanged,this),this._audio.bufferChanged.removeHandler(i._onBufferChanged,this),this._audio.stop.removeHandler(i._onStop,this),this._source&&(this._source.stop(),this._source=null),this._audio=null)}setMasterVolume(e){this._masterVolume=e,this._updateGain()}static _onVolumeChanged(e,t){t._volume=e,t._updateGain()}static _onBufferChanged(e,t){if(!t._cache.has(e)){let r=t._audio.getBuffer(e),a=t._context.createBuffer(1,r.getLength(),r.getSampleRate());a.getChannelData(0).set(r.getContent()),t._cache.set(e,a)}let n=t._cache.get(e),s=t._context.createBufferSource();t._source&&t._source.stop(),s.loop=!0,s.buffer=n,s.connect(t._gain),s.start(),t._source=s}static _onStop(e,t){t._source&&(t._source.stop(),t._source=null)}_updateGain(){this._gain.gain.value=this._volume*this._masterVolume}};mu.default=Ip});var Qx=_e(_u=>{"use strict";Object.defineProperty(_u,"__esModule",{value:!0});_u.default=void 0;var Dp=class{constructor(){this._buffer=new Float32Array(2),this._fractionalIndex=0,this._needsData=!1,this._ratio=0,this.reset(1,1)}reset(e,t){this._ratio=e/t,this._needsData=!1,this._fractionalIndex=0;for(let n=0;n<2;n++)this._buffer[n]=0}get(){let e=(1-this._fractionalIndex)*this._buffer[0]+this._fractionalIndex*this._buffer[1];return this._fractionalIndex+=this._ratio,this._fractionalIndex>1&&(this._fractionalIndex-=1,this._needsData=!0),e}push(e){this._buffer[0]=this._buffer[1],this._buffer[1]=e,this._needsData=!1}needsData(){return this._needsData}};_u.default=Dp});var ty=_e(gu=>{"use strict";Object.defineProperty(gu,"__esModule",{value:!0});gu.default=void 0;var ey=(tt(),Qe(et)),hR=ey.__importDefault(Cp()),uR=ey.__importDefault(Qx()),Lp=class i{constructor(e=1024){this._hostFragmentSize=e,this._outputSampleRate=0,this._bufferSize=0,this._volume=1,this._gain=null,this._processor=null,this._bufferUnderrun=!1,this._fragmentRing=null,this._fragmentSize=0,this._inputSampleRate=0,this._fragmentIndex=0,this._currentFragment=null,this._lastFragment=null,this._resampler=new uR.default}init(e,t){this._outputSampleRate=e.sampleRate,this._gain=e.createGain(),this._gain.gain.value=this._volume,this._gain.connect(t),this._processor=e.createScriptProcessor(this._hostFragmentSize,1,1),this._bufferSize=this._processor.bufferSize,this._processor.connect(this._gain),this._processor.onaudioprocess=s=>this._processAudio(s),e.createBuffer(1,1,e.sampleRate).getChannelData(0).set([0])}bind(e){this.unbind(),this._audio=e,this._fragmentSize=e.getFrameSize(),this._inputSampleRate=e.getSampleRate(),this._fragmentIndex=0,this._lastFragment=null,this._bufferUnderrun=!0,this._fragmentRing=new hR.default(Math.ceil(4*this._bufferSize/this._outputSampleRate/this._fragmentSize*this._inputSampleRate)),this._fragmentRing.evict.addHandler(t=>t.release()),this._audio.newFrame.addHandler(i._onNewFragment,this),this._resampler.reset(this._inputSampleRate,this._outputSampleRate)}unbind(){this._audio&&(this._audio.newFrame.removeHandler(i._onNewFragment,this),this._lastFragment&&(this._lastFragment.release(),this._lastFragment=null),this._currentFragment&&(this._currentFragment.release(),this._currentFragment=null),this._fragmentRing&&(this._fragmentRing.forEach(e=>e.release()),this._fragmentRing.clear(),this._fragmentRing=null))}setMasterVolume(e){this._volume=e}static _onNewFragment(e,t){t._fragmentRing.push(e),t._currentFragment||(t._currentFragment=t._fragmentRing.pop(),t._fragmentIndex=0)}_processAudio(e){if(!this._audio)return;let t=e.outputBuffer.getChannelData(0),n=0,s=a=>{let o=this._lastFragment&&this._lastFragment.get();for(;n<a;)this._resampler.needsData()&&(this._resampler.push(this._audio&&this._audio.isPaused()||!o?0:o[this._fragmentIndex++]*this._volume),this._fragmentIndex>=this._fragmentSize&&(this._fragmentIndex=0)),t[n++]=this._resampler.get()};this._currentFragment&&this._bufferUnderrun&&(s(this._bufferSize>>>1),this._bufferUnderrun=!1);let r=this._currentFragment&&this._currentFragment.get();for(;n<this._bufferSize&&this._currentFragment;)this._resampler.needsData()&&(this._resampler.push(r[this._fragmentIndex++]*this._volume),this._fragmentIndex>=this._fragmentSize&&(this._fragmentIndex=0,this._lastFragment&&this._lastFragment.release(),this._lastFragment=this._currentFragment,this._currentFragment=this._fragmentRing.pop(),r=this._currentFragment&&this._currentFragment.get())),t[n++]=this._resampler.get();n<this._bufferSize&&(this._bufferUnderrun=!0),s(this._bufferSize)}};gu.default=Lp});var ry=_e(vu=>{"use strict";Object.defineProperty(vu,"__esModule",{value:!0});vu.default=void 0;var Za=(tt(),Qe(et)),sy=Ah(),dR=Za.__importDefault(Kx()),fR=Za.__importDefault(ty()),hl=["touchstart","click","keydown"],iy=window.AudioContext||window.webkitAudioContext;function xu(i,e=500){return new Promise(t=>{i.then(()=>t()),setTimeout(t,e)})}var yu=class{constructor(){if(this._interactionListener=()=>{let e=this.context;this.interactionRequired=!1,hl.forEach(t=>document.removeEventListener(t,this._interactionListener)),this.mutex.runExclusive(()=>Za.__awaiter(this,void 0,void 0,function*(){return yield xu(e.resume()),new Promise(t=>setTimeout(()=>Za.__awaiter(this,void 0,void 0,function*(){yield xu(e.suspend()),t()}),100))}))},this.mutex=new sy.Mutex,this.context=null,this.interactionRequired=!0,!!iy){this.context=new iy;try{this.context.destination.channelCount=1}catch{console.warn("audio driver: failed to set channel count")}hl.forEach(e=>document.addEventListener(e,this._interactionListener))}}stopListening(){hl.forEach(e=>document.removeEventListener(e,this._interactionListener))}},ny=new yu,Fp=class{constructor(e=0,t=0,n){this._touchListener=()=>{hl.forEach(s=>document.removeEventListener(s,this._touchListener,!0)),this._context&&(this._context.resume(),setTimeout(()=>{this._mutex.runExclusive(()=>this._suspended?this._context.suspend():this._context.resume())},10))},this._context=null,this._merger=null,this._waveformChannels=null,this._pcmChannels=null,this._channels=null,this._cache=new Map,this._mutex=new sy.Mutex,this._suspended=!0,this._isBound=!1,this._waveformChannels=new Array(e),this._pcmChannels=new Array(t);for(let s=0;s<e;s++)this._waveformChannels[s]=new dR.default(this._cache);for(let s=0;s<t;s++)this._pcmChannels[s]=new fR.default(n);this._channels=[...this._waveformChannels,...this._pcmChannels]}init(){let e=ny;ny=new yu,this._context=e.context,e.stopListening(),this._mutex=e.mutex,e.interactionRequired&&hl.forEach(t=>document.addEventListener(t,this._touchListener,!0)),this._merger=this._context.createChannelMerger(this._channels.length),this._merger.connect(this._context.destination),this._channels.forEach(t=>t.init(this._context,this._merger))}bind(e=[],t=[]){if(!this._isBound){if(e.length!==this._waveformChannels.length)throw new Error(`invalid number of waveform sources: expected ${this._waveformChannels.length}, got ${e.length}`);if(t.length!==this._pcmChannels.length)throw new Error(`invalid number of waveform sources: expected ${this._pcmChannels.length}, got ${t.length}`);this._waveformChannels.forEach((n,s)=>n.bind(e[s])),this._pcmChannels.forEach((n,s)=>n.bind(t[s])),this._isBound=!0,this.resume()}}unbind(){this._isBound&&(this._channels.forEach(e=>e.unbind()),this._isBound=!1,this.pause())}setMasterVolume(e,t){this._channels[e].setMasterVolume(t)}pause(){return this._mutex.runExclusive(()=>Za.__awaiter(this,void 0,void 0,function*(){this._suspended||(this._suspended=!0,yield xu(this._context.suspend()))}))}resume(){return this._mutex.runExclusive(()=>Za.__awaiter(this,void 0,void 0,function*(){this._suspended&&(this._suspended=!1,yield xu(this._context.resume()))}))}close(){this._mutex.runExclusive(()=>this._context.close())}};vu.default=Fp});var oy=_e(bu=>{"use strict";Object.defineProperty(bu,"__esModule",{value:!0});bu.default=void 0;var Up=(tt(),Qe(et)),ay=Up.__importDefault(ry()),Np=class{constructor(e){this._fragmentSize=e,this._pcmAudio=!1,this._volume=1}init(){}bind(e,t){if(!this._channels){this._channels=[...t],(!this._driver||this._pcmAudio!==e)&&(this._driver&&this._driver.close(),this._driver=e?new ay.default(0,this._channels.length,this._fragmentSize):new ay.default(this._channels.length,0,this._fragmentSize),this._driver.init()),e?this._driver.bind([],this._channels):this._driver.bind(this._channels,[]);for(let n=0;n<this._channels.length;n++)this._driver.setMasterVolume(n,this._volume);this._pcmAudio=e}}unbind(){this._channels&&(this._driver.unbind(),this._channels=null)}setMasterVolume(e){if(this._volume=e,this._channels)for(let t=0;t<this._channels.length;t++)this._driver.setMasterVolume(t,this._volume)}getMasterVolume(){return this._volume}pause(){return Up.__awaiter(this,void 0,void 0,function*(){this._driver&&(yield this._driver.pause())})}resume(){return Up.__awaiter(this,void 0,void 0,function*(){this._driver&&(yield this._driver.resume())})}};bu.default=Np});var ly=_e(ul=>{"use strict";Object.defineProperty(ul,"__esModule",{value:!0});ul.default=void 0;var Op=pi();function vn(i){return{type:0,swtch:i}}function Bp(i){return{type:1,trigger:i}}var Ka=class i{constructor(e,t=i.defaultMappings){this._target=e,this.toggleFullscreen=new Op.Event,this.hardReset=new Op.Event,this.togglePause=new Op.Event,this._keydownListener=null,this._keyupListener=null,this._joystick0=null,this._joystick1=null,this._controlPanel=null,this._dispatchTable={},this._compiledMappings=new Map,this._compileMappings(t)}bind(e,t,n){this._joystick0||(this._joystick0=e,this._joystick1=t,this._controlPanel=n,this._updateActionTable(),this._keydownListener=s=>{if(!this._compiledMappings.has(s.keyCode))return;let r=(s.shiftKey?4:0)|(s.ctrlKey?1:0)|(s.altKey?2:0);if(!this._compiledMappings.get(s.keyCode).has(r))return;let a=this._compiledMappings.get(s.keyCode).get(r);if(typeof a<"u"){s.preventDefault();let o=this._dispatchTable[a];switch(o.type){case 0:o.swtch.toggle(!0);break;case 1:o.trigger.dispatch(void 0);break;default:}}},this._keyupListener=s=>{if(this._compiledMappings.has(s.keyCode))for(let r of this._compiledMappings.get(s.keyCode).values()){s.preventDefault();let a=this._dispatchTable[r];switch(a.type){case 0:a.swtch.toggle(!1);break;default:}}},this._target.addEventListener("keydown",this._keydownListener),this._target.addEventListener("keyup",this._keyupListener))}unbind(){this._joystick0&&(this._target.removeEventListener("keydown",this._keydownListener),this._target.removeEventListener("keyup",this._keyupListener),this._joystick0=this._joystick1=this._controlPanel=null,this._keydownListener=this._keyupListener=null)}_updateActionTable(){this._dispatchTable[12]=Bp(this.toggleFullscreen),this._dispatchTable[13]=Bp(this.hardReset),this._dispatchTable[14]=Bp(this.togglePause),this._dispatchTable[0]=vn(this._controlPanel.getSelectSwitch()),this._dispatchTable[1]=vn(this._controlPanel.getResetButton()),this._dispatchTable[2]=vn(this._joystick0.getLeft()),this._dispatchTable[3]=vn(this._joystick0.getRight()),this._dispatchTable[4]=vn(this._joystick0.getUp()),this._dispatchTable[5]=vn(this._joystick0.getDown()),this._dispatchTable[10]=vn(this._joystick0.getFire()),this._dispatchTable[6]=vn(this._joystick1.getLeft()),this._dispatchTable[7]=vn(this._joystick1.getRight()),this._dispatchTable[8]=vn(this._joystick1.getUp()),this._dispatchTable[9]=vn(this._joystick1.getDown()),this._dispatchTable[11]=vn(this._joystick1.getFire())}_compileMappings(e){let t=(n,s,r)=>{if(r&-8)throw new Error(`invalid modifier set ${r}`);this._compiledMappings.has(s)||this._compiledMappings.set(s,new Map),this._compiledMappings.get(s).set(r,n)};e.forEach(n=>{let s=n.action;(Array.isArray(n.spec)?n.spec:[n.spec]).forEach(a=>t(s,typeof a=="object"?a.keycode:a,typeof a=="object"?a.modifiers:0))})}};ul.default=Ka;(function(i){i.defaultMappings=[{action:0,spec:{keycode:32,modifiers:4}},{action:1,spec:{keycode:13,modifiers:4}},{action:2,spec:[65,37]},{action:3,spec:[68,39]},{action:4,spec:[87,38]},{action:5,spec:[83,40]},{action:10,spec:[32,86]},{action:6,spec:74},{action:7,spec:76},{action:8,spec:73},{action:9,spec:75},{action:11,spec:66},{action:12,spec:13},{action:13,spec:{keycode:82,modifiers:4}},{action:14,spec:80}]})(Ka||(Ka={}));ul.default=Ka});var cy=_e(zp=>{"use strict";Object.defineProperty(zp,"__esModule",{value:!0});var pR=pi(),kp=class{constructor(e=500,t=200){this._maxTapLength=e,this._timeout=t,this.trigger=new pR.Event,this._dispatch=!1,this._touching=!1,this._lastTouchEligible=!1,this._lastTouchStart=0,this._lastTouchEnd=0}startTouch(){this._lastTouchStart=Date.now(),!this._touching&&(this._touching=!0,this._dispatch=this._lastTouchEligible&&this._lastTouchStart-this._lastTouchEnd<this._timeout)}endTouch(){this._lastTouchEnd=Date.now(),this._dispatch&&(this._dispatch=!1,this.trigger.dispatch(void 0)),this._touching&&(this._touching=!1,this._lastTouchEligible=this._lastTouchStart-this._lastTouchEnd<this._maxTapLength)}cancelTouch(){this.endTouch(),this._lastTouchEligible=!1}isDispatching(){return this._dispatch}};zp.default=kp});var hy=_e(Gp=>{"use strict";Object.defineProperty(Gp,"__esModule",{value:!0});var mR=(tt(),Qe(et)),_R=pi(),gR=mR.__importDefault(cy()),Hp=class{constructor(e,t=15,n=!1){this._canvas=e,this._joystickSensitivity=t,this._leftHanded=n,this._onTouchStart=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=new Vp(s.changedTouches.item(r),this._canvas),o=a.touch.identifier;if((this._leftHanded?a.x>.5:a.x<=.5)?a.y<=.5?a.type="alt":a.type=this._isAlt?"pause":"fire":a.y<=.5?a.type=this._isAlt?"select":"joystick":a.type=this._isAlt?"reset":"joystick",!(this._pendingTouches.has(o)||this._pendingTouches.has(a.type)))switch(this._pendingTouches.set(o,a),this._pendingTouches.set(a.type,a),a.type){case"alt":this._isAlt=!0,this._fullscreenDoubleTapDetector.startTouch();break;case"fire":this._joystick.getFire().toggle(!0);break;case"pause":this.togglePause.dispatch(void 0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"select":this._select.toggle(!0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"reset":this._reset.toggle(!0),this._fullscreenDoubleTapDetector.cancelTouch();break;case"joystick":break;default:throw new Error("invalid touch type")}}s.preventDefault()},this._onTouchEnd=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=this._pendingTouches.get(s.changedTouches.item(r).identifier);if(a){switch(a.type){case"alt":this._isAlt=!1,this._fullscreenDoubleTapDetector.endTouch();break;case"fire":this._joystick.getFire().toggle(!1);break;case"select":this._select.toggle(!1);break;case"reset":this._reset.toggle(!1);break;case"joystick":this._joystick.getDown().toggle(!1),this._joystick.getUp().toggle(!1),this._joystick.getLeft().toggle(!1),this._joystick.getRight().toggle(!1);break;case"pause":break;default:throw new Error("invalid touch type")}this._pendingTouches.delete(a.type),this._pendingTouches.delete(a.touch.identifier)}}s.preventDefault()},this._onTouchMove=s=>{for(let r=0;r<s.changedTouches.length;r++){let a=s.changedTouches.item(r),o=this._pendingTouches.get(a.identifier);if(!o||o.type!=="joystick")continue;let c=a.clientX-o.x0,l=a.clientY-o.y0,h=Math.sqrt(c*c+l*l),u=Math.abs(l/h),f=Math.abs(c/h),d=h>this._joystickSensitivity;this._joystick.getLeft().toggle(d&&c<0&&f>.5),this._joystick.getRight().toggle(d&&c>0&&f>.5),this._joystick.getUp().toggle(d&&l<0&&u>.5),this._joystick.getDown().toggle(d&&l>0&&u>.5),h>3*this._joystickSensitivity&&(o.x0+=c/h*(h-3*this._joystickSensitivity),o.y0+=l/h*(h-3*this._joystickSensitivity))}s.preventDefault()},this.togglePause=new _R.Event,this._fullscreenDoubleTapDetector=new gR.default,this._bound=!1,this._joystick=null,this._select=null,this._reset=null,this._isAlt=!1,this._pendingTouches=new Map,this.toggleFullscreen=this._fullscreenDoubleTapDetector.trigger}static isSupported(){return"ontouchstart"in window}bind(e,t){this._bound||(this._bound=!0,this._joystick=e,this._select=t.getSelectSwitch(),this._reset=t.getResetButton(),this._bindListeners())}unbind(){this._bound&&(this._unbindListeners(),this._bound=!1,this._joystick=this._reset=this._select=null)}_bindListeners(){this._canvas.addEventListener("touchstart",this._onTouchStart),this._canvas.addEventListener("touchend",this._onTouchEnd),this._canvas.addEventListener("touchmove",this._onTouchMove)}_unbindListeners(){this._canvas.removeEventListener("touchstart",this._onTouchStart),this._canvas.removeEventListener("touchend",this._onTouchEnd),this._canvas.removeEventListener("touchmove",this._onTouchMove)}},Vp=class{constructor(e,t){this.touch=e,this.type="unknown";let n=t.getBoundingClientRect();this.x=(e.clientX-n.left)/n.width,this.y=(e.clientY-n.top)/n.height,this.x0=e.clientX,this.y0=e.clientY}};Gp.default=Hp});var uy=_e(qp=>{"use strict";Object.defineProperty(qp,"__esModule",{value:!0});var Wp=class{constructor(){this._x=-1,this._listener=this._onDocumentMouseMove.bind(this)}bind(e){this._paddle||(this._paddle=e,this._x=-1,document.addEventListener("mousemove",this._listener))}unbind(){this._paddle&&(document.removeEventListener("mousemove",this._listener),this._paddle=null)}_onDocumentMouseMove(e){if(this._x>=0){let t=e.screenX-this._x,n=this._paddle.getValue();n+=-t/window.innerWidth/.9,n<0&&(n=0),n>1&&(n=1),this._paddle.setValue(n)}this._x=e.screenX}};qp.default=Wp});var dy=_e(Yp=>{"use strict";Object.defineProperty(Yp,"__esModule",{value:!0});var Xp=class{constructor(){this._state=!1,this._dirty=!1}toggle(e){e!==this._state&&(this._state=e,this._dirty=!0)}setState(e){this._state=e,this._dirty=!1}sync(e){this._dirty&&(e.toggle(this._state),this._dirty=!1)}};Yp.default=Xp});var fy=_e(Qa=>{"use strict";Object.defineProperty(Qa,"__esModule",{value:!0});Qa.axis=Qa.button=void 0;function xR(i,e){return{type:"button",index:i,target:e}}Qa.button=xR;function yR(i,e,t){return{type:"axis",index:i,sign:e,target:t}}Qa.axis=yR});var py=_e(eo=>{"use strict";Object.defineProperty(eo,"__esModule",{value:!0});eo.defaultMapping=void 0;var Oi=fy();eo.defaultMapping=[(0,Oi.button)(12,"up"),(0,Oi.button)(13,"down"),(0,Oi.button)(14,"left"),(0,Oi.button)(15,"right"),(0,Oi.button)(8,"select"),(0,Oi.button)(9,"start"),...[0,1,2,3,10,11].map(i=>(0,Oi.button)(i,"fire")),...[4,5,6,7].map(i=>(0,Oi.button)(i,"pause")),(0,Oi.axis)(0,"negative","left"),(0,Oi.axis)(0,"positive","right"),(0,Oi.axis)(1,"negative","up"),(0,Oi.axis)(1,"positive","down"),(0,Oi.axis)(2,"negative","left"),(0,Oi.axis)(2,"positive","right"),(0,Oi.axis)(3,"negative","up"),(0,Oi.axis)(3,"positive","down")];eo.default=eo.defaultMapping});var _y=_e(zr=>{"use strict";Object.defineProperty(zr,"__esModule",{value:!0});zr.auxTargets=zr.joystickTargets=void 0;var vR=(tt(),Qe(et)),bR=pi(),SR=vR.__importDefault(dy()),my=py(),MR=50;zr.joystickTargets=["left","right","up","down","fire","start","select","pause"];zr.auxTargets=["start","select","pause"];function wR(i){return typeof i=="object"?i.pressed:i>.5}var jp=class i{constructor(){this._onGamepadConnect=()=>this.probeGamepads(),this._onGamepadDisconnect=()=>this.probeGamepads(),this.gamepadCountChanged=new bR.Event,this._shadows=null,this._mappings=new Map,this._mappingStates=new WeakMap,this._mappingTargets=new WeakMap,this._bound=!1,this._joysticks=[],this._auxSwitches={},this._gamepadCount=0,this._lastPoll=0,this.setMapping(my.defaultMapping)}static probeGamepadCount(){let e=0,t=navigator.getGamepads();for(let n=0;n<t.length;n++)t[n]&&e++;return e}init(){if(!navigator.getGamepads)throw new Error("gamepad API not available");this.probeGamepads(),window.addEventListener("gamepadconnected",this._onGamepadConnect),window.addEventListener("gamepaddisconnected",this._onGamepadDisconnect)}deinit(){this.unbind(),window.removeEventListener("gamepadconnected",this._onGamepadConnect),window.removeEventListener("gamepaddisconnected",this._onGamepadDisconnect)}bind(e=[],t={}){this._bound||(this._bound=!0,this._joysticks=e,this._auxSwitches=t,this._bound=!0,this._shadows=new WeakMap,this._controlledSwitches().forEach(n=>{let s=new SR.default;this._shadows.set(n,s),s.setState(n.read()),n.beforeRead.addHandler(i._onBeforeSwitchRead,this)}))}unbind(){this._bound&&(this._controlledSwitches().forEach(e=>e.beforeRead.removeHandler(i._onBeforeSwitchRead,this)),this._shadows=null,this._auxSwitches={},this._joysticks=[],this._bound=!1)}getGamepadCount(){return this._gamepadCount}setMapping(e,t){typeof t<"u"&&this._mappings.set(t,e);let n=new Map,s=[];for(let r of e)s.indexOf(r.target)&&(s.push(r.target),n.set(r.target,!1));this._mappingStates.set(e,n),this._mappingTargets.set(e,s)}clearMapping(e){this._mappings.delete(e)}poll(){this._readGamepads()}static _onBeforeSwitchRead(e,t){t.poll()}probeGamepads(){let e=i.probeGamepadCount();e!==this._gamepadCount&&(this._gamepadCount=e,this.gamepadCountChanged.dispatch(this._gamepadCount))}_getSwitchForTarget(e,t=null){if(this._auxSwitches[e])return this._auxSwitches[e];if(!t)return null;switch(e){case"up":return t.getUp();case"down":return t.getDown();case"left":return t.getLeft();case"right":return t.getRight();case"fire":return t.getFire();default:return null}}_controlledSwitches(){let e=[...Object.keys(this._auxSwitches).map(t=>this._auxSwitches[t])];for(let t of this._joysticks)e.push(t.getLeft(),t.getRight(),t.getUp(),t.getDown(),t.getFire());return e}_readGamepads(){let e=Date.now();if(this._gamepadCount===0||e-this._lastPoll<MR)return;this._lastPoll=e;let t=navigator.getGamepads(),n=0;for(let s=0;s<t.length;s++){let r=t[s];if(!r)continue;let a=this._mappings.get(r.id)||my.defaultMapping,o=this._mappingStates.get(a),c=this._mappingTargets.get(a);for(let l of c)o.set(l,!1);for(let l of a)switch(l.type){case"button":let h=r.buttons[l.index];typeof h<"u"&&wR(h)&&o.set(l.target,!0);break;case"axis":let u=r.axes[l.index];typeof u<"u"&&(l.sign==="positive"?u>.5:u<-.5)&&o.set(l.target,!0);break}for(let l of c){let h=this._getSwitchForTarget(l,this._joysticks[n]);if(!h)continue;let u=this._shadows.get(h);u.toggle(o.get(l)),u.sync(h)}n++}}};zr.default=jp});var yy={};Au(yy,{default:()=>ER});var gy,Cs,xy,rn,ER,vy=um(()=>{gy=[["requestFullscreen","exitFullscreen","fullscreenElement","fullscreenEnabled","fullscreenchange","fullscreenerror"],["webkitRequestFullscreen","webkitExitFullscreen","webkitFullscreenElement","webkitFullscreenEnabled","webkitfullscreenchange","webkitfullscreenerror"],["webkitRequestFullScreen","webkitCancelFullScreen","webkitCurrentFullScreenElement","webkitCancelFullScreen","webkitfullscreenchange","webkitfullscreenerror"],["mozRequestFullScreen","mozCancelFullScreen","mozFullScreenElement","mozFullScreenEnabled","mozfullscreenchange","mozfullscreenerror"],["msRequestFullscreen","msExitFullscreen","msFullscreenElement","msFullscreenEnabled","MSFullscreenChange","MSFullscreenError"]],Cs=(()=>{if(typeof document>"u")return!1;let i=gy[0],e={};for(let t of gy)if(t?.[1]in document){for(let[s,r]of t.entries())e[i[s]]=r;return e}return!1})(),xy={change:Cs.fullscreenchange,error:Cs.fullscreenerror},rn={request(i=document.documentElement,e){return new Promise((t,n)=>{let s=()=>{rn.off("change",s),t()};rn.on("change",s);let r=i[Cs.requestFullscreen](e);r instanceof Promise&&r.then(s).catch(n)})},exit(){return new Promise((i,e)=>{if(!rn.isFullscreen){i();return}let t=()=>{rn.off("change",t),i()};rn.on("change",t);let n=document[Cs.exitFullscreen]();n instanceof Promise&&n.then(t).catch(e)})},toggle(i,e){return rn.isFullscreen?rn.exit():rn.request(i,e)},onchange(i){rn.on("change",i)},onerror(i){rn.on("error",i)},on(i,e){let t=xy[i];t&&document.addEventListener(t,e,!1)},off(i,e){let t=xy[i];t&&document.removeEventListener(t,e,!1)},raw:Cs};Object.defineProperties(rn,{isFullscreen:{get:()=>!!document[Cs.fullscreenElement]},element:{enumerable:!0,get:()=>document[Cs.fullscreenElement]??void 0},isEnabled:{enumerable:!0,get:()=>!!document[Cs.fullscreenEnabled]}});Cs||(rn={isEnabled:!1});ER=rn});var by=_e(to=>{"use strict";Object.defineProperty(to,"__esModule",{value:!0});to.isIOS=to.isSafari=void 0;to.isSafari="safari"in window;to.isIOS=!!navigator.platform.match(/iPhone|iPad|iPod/)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1});var Sy=_e(Jp=>{"use strict";Object.defineProperty(Jp,"__esModule",{value:!0});var TR=(tt(),Qe(et)),cr=TR.__importDefault((vy(),Qe(yy))),AR=by(),Su=AR.isIOS,$p=class{constructor(e,t=1e5,n="stellerator-fullscreen"){this._videoDriver=e,this._zIndex=t,this._fullscreenClass=n,this._resizeListener=()=>{this._resizeHandle||(this._resizeHandle=setTimeout(()=>{this._resizeHandle=null,this._adjustSizeForFullscreen()},100))},this._resizeHandle=null,this._changeListener=this._onChange.bind(this),this._engaged=!1}engage(){this._engaged||(this._engaged=!0,Su||!cr.default?(this._adjustSizeForFullscreen(),window.addEventListener("resize",this._resizeListener),this._engaged=!0):(cr.default.on("change",this._changeListener),cr.default.request(this._videoDriver.getCanvas())))}disengage(){this._engaged&&(Su||!cr.default?(this._resetSize(),window.removeEventListener("resize",this._resizeListener),this._engaged=!1):cr.default.exit())}toggle(){this._engaged?this.disengage():this.engage()}isEngaged(){return this._engaged}_onChange(){cr.default&&(cr.default.isFullscreen?(window.addEventListener("resize",this._resizeListener),this._adjustSizeForFullscreen()):(this._resetSize(),window.removeEventListener("resize",this._resizeListener),cr.default.off("change",this._changeListener),this._engaged=!1))}_resetSize(){let e=this._videoDriver.getCanvas();this._resizeHandle&&(clearTimeout(this._resizeHandle),this._resizeHandle=null),e.style.width="",e.style.height="",e.style.maxWidth="",e.style.maxHeight="",Su&&(e.style.position="",e.style.top="",e.style.left="",e.style.zIndex=""),document.body.classList.remove(this._fullscreenClass),setTimeout(()=>this._videoDriver.resize(),0)}_adjustSizeForFullscreen(){let e=this._videoDriver.getCanvas();this._videoDriver.resize(window.innerWidth,window.innerHeight),e.style.width=window.innerWidth+"px",e.style.height=window.innerHeight+"px",e.style.maxWidth=window.innerWidth+"px",e.style.maxHeight=window.innerHeight+"px",Su&&(e.style.position="fixed",e.style.top="0",e.style.left="0",e.style.zIndex=""+this._zIndex),document.body.classList.add(this._fullscreenClass)}};Jp.default=$p});var My=_e(Mu=>{"use strict";Object.defineProperty(Mu,"__esModule",{value:!0});Mu.default=void 0;var Zp;(function(i){let e;(function(s){s.vanilla_2k="vanilla_2k",s.vanilla_4k="vanilla_4k",s.bankswitch_2k_cv="bankswitch_2k_cv",s.bankswitch_8k_F8="bankswitch_8k_F8",s.bankswitch_8k_E0="bankswitch_8k_E0",s.bankswitch_8k_3F="bankswitch_8k_3F",s.bankswitch_8k_FE="bankswitch_8k_FE",s.bankswitch_8k_UA="bankswitch_8k_UA",s.bankswitch_8k_DPC="bankswitch_8k_DPC",s.bankswitch_8k_econobanking="bankswitch_8k_econobanking",s.bankswitch_8k_pp="bankswitch_8k_pp",s.bankswitch_12k_FA="bankswitch_12k_FA",s.bankswitch_16k_F6="bankswitch_16k_F6",s.bankswitch_16k_E7="bankswitch_16k_E7",s.bankswitch_FA2="bankswitch_FA2",s.bankswitch_32k_F4="bankswitch_32k_F4",s.bankswitch_64k_F0="bankswitch_64k_F0",s.bankswitch_64k_EF="bankswitch_64k_EF",s.bankswitch_3E="bankswitch_3E",s.bankswitch_supercharger="bankswitch_supercharger",s.bankswitch_dpc_plus="bankswitch_dpc_plus",s.bankswitch_cdf="bankswitch_cdf",s.unknown="unknown"})(e=i.CartridgeType||(i.CartridgeType={}));function t(){return[e.vanilla_2k,e.vanilla_4k,e.bankswitch_2k_cv,e.bankswitch_8k_F8,e.bankswitch_8k_E0,e.bankswitch_8k_3F,e.bankswitch_8k_FE,e.bankswitch_8k_UA,e.bankswitch_8k_econobanking,e.bankswitch_8k_pp,e.bankswitch_12k_FA,e.bankswitch_8k_DPC,e.bankswitch_16k_F6,e.bankswitch_16k_E7,e.bankswitch_FA2,e.bankswitch_32k_F4,e.bankswitch_3E,e.bankswitch_64k_F0,e.bankswitch_64k_EF,e.bankswitch_supercharger,e.bankswitch_dpc_plus,e.bankswitch_cdf,e.unknown]}i.getAllTypes=t;function n(s){switch(s){case e.vanilla_2k:return"plain 2k";case e.vanilla_4k:return"plain 4k";case e.bankswitch_2k_cv:return"2k CommaVideo scheme";case e.bankswitch_8k_F8:return"bankswitched 8k, F8 (Atari) scheme";case e.bankswitch_8k_E0:return"bankswitched 8k, E0 (Parker Bros.) scheme";case e.bankswitch_8k_3F:return"bankswitched 8k, 3F (Tigervision) scheme";case e.bankswitch_8k_FE:return"bankswitched 8k, FE (Activision) scheme";case e.bankswitch_8k_UA:return"bankswitched 8k, UA (Pleiades) scheme";case e.bankswitch_8k_pp:return"bankswitched 8k, Pink Panther scheme";case e.bankswitch_12k_FA:return"bankswitched 12k, FA (CBS) scheme";case e.bankswitch_8k_DPC:return"bankswitched 8k + DPC";case e.bankswitch_8k_econobanking:return"bankswitched 8k, econobanking scheme";case e.bankswitch_16k_F6:return"bankswitched 16k, F6 (Atari) scheme";case e.bankswitch_16k_E7:return"bankswitched 16k, E7 (M-Network) scheme";case e.bankswitch_FA2:return"bankswitched 28k/29k, FA2 (modified CBS) scheme";case e.bankswitch_32k_F4:return"bankswitched 32k, F4 (Atari) scheme";case e.bankswitch_3E:return"bankswitched 3E (Tigervision + RAM) scheme";case e.bankswitch_64k_F0:return"bankswitched 64k, F0 (Megaboy) scheme";case e.bankswitch_64k_EF:return"bankswitched 64k, EFSC (Homestar Runner) scheme";case e.bankswitch_supercharger:return"bankswitched supercharger";case e.bankswitch_dpc_plus:return"bankswitched DPC+";case e.bankswitch_cdf:return"bankswitched CDF";case e.unknown:return"unknown"}}i.describeCartridgeType=n})(Zp||(Zp={}));Mu.default=Zp});var wy=_e(wu=>{"use strict";Object.defineProperty(wu,"__esModule",{value:!0});wu.default=void 0;var CR=pi(),Kp=class i{constructor(){this.stateChange=new CR.Event,this._state=!1,this._boundSwitch=null}bind(e){this.unbind(),this._boundSwitch=e,this._boundSwitch.toggle(this._state),this._boundSwitch.stateChanged.addHandler(i._onBoundStateChange,this),this._setState(this._boundSwitch.read())}unbind(){this._boundSwitch&&(this._boundSwitch.stateChanged.removeHandler(i._onBoundStateChange,this),this._boundSwitch=null)}toggle(e){return this._boundSwitch?this._boundSwitch.toggle(e):this._setState(e),this}read(){return this._state}static _onBoundStateChange(e,t){t._setState(e)}_setState(e){e!==this._state&&(this._state=e,this.stateChange.dispatch(this._state))}};wu.default=Kp});var Ey=_e(Eu=>{"use strict";Object.defineProperty(Eu,"__esModule",{value:!0});Eu.default=void 0;var RR=(tt(),Qe(et)),dl=RR.__importDefault(wy()),Qp=class{constructor(){this._reset=new dl.default,this._select=new dl.default,this._difficultyPlayer1=new dl.default,this._difficultyPlayer2=new dl.default,this._color=new dl.default,this._boundControlPanel=null}bind(e){this.unbind(),this._boundControlPanel=e,this._reset.bind(this._boundControlPanel.getResetButton()),this._select.bind(this._boundControlPanel.getSelectSwitch()),this._difficultyPlayer1.bind(this._boundControlPanel.getDifficultySwitchP0()),this._difficultyPlayer2.bind(this._boundControlPanel.getDifficultySwitchP1()),this._color.bind(this._boundControlPanel.getColorSwitch()),this._difficultyPlayer1.toggle(!0),this._difficultyPlayer2.toggle(!0)}unbind(){this._boundControlPanel&&(this._reset.unbind(),this._select.unbind(),this._difficultyPlayer1.unbind(),this._difficultyPlayer2.unbind(),this._color.unbind(),this._boundControlPanel=null)}reset(){return this._reset}select(){return this._select}difficultyPlayer1(){return this._difficultyPlayer1}difficultyPlayer2(){return this._difficultyPlayer2}color(){return this._color}};Eu.default=Qp});var Ty=_e(tm=>{"use strict";Object.defineProperty(tm,"__esModule",{value:!0});var PR=pi(),em=class i{constructor(){this.message=new PR.Event,this._io=null}bind(e){this._io||(e&&e.message.addHandler(i._onAsyncIOMessage,this),this._io=e)}unbind(){this._io&&(this._io.message.removeHandler(i._onAsyncIOMessage,this),this._io=null)}send(e){this._io&&this._io.send(e)}static _onAsyncIOMessage(e,t){t.message.dispatch(e)}};tm.default=em});var Cy=_e(Ps=>{"use strict";Object.defineProperty(Ps,"__esModule",{value:!0});Ps.default=Ps.Stellerator=void 0;var Wt=(tt(),Qe(et)),IR=Ah(),DR=pi(),Hr=Wt.__importDefault(Rh()),LR=Wt.__importDefault(Ux()),FR=Wt.__importDefault(Ox()),UR=Wt.__importDefault(Zx()),NR=Wt.__importDefault(oy()),OR=Wt.__importDefault(ly()),BR=Wt.__importDefault(hy()),kR=Wt.__importDefault(uy()),zR=Wt.__importDefault(_y()),HR=Wt.__importDefault(Sy()),im=Wt.__importDefault(My()),VR=Wt.__importDefault(rp()),GR=op(),WR=Wt.__importDefault(Ey()),Ay=Wt.__importDefault(np()),qR=Wt.__importDefault(Ty());function XR(i=Rs.CpuAccuracy.cycle){switch(i){case Rs.CpuAccuracy.cycle:return Ay.default.Type.stateMachine;case Rs.CpuAccuracy.instruction:return Ay.default.Type.batchedAccess;default:throw new Error(`invalid CPU Accuracy: ${i}`)}}var Rs=class i{constructor(e=null,t,n={}){this._pauseHandler=()=>{switch(this._emulationService.getState()){case Hr.default.State.paused:this.resume();break;case Hr.default.State.running:this.pause();break}},this._canvasElt=null,this._config=null,this._emulationService=null,this._serviceInitialized=null,this._videoDriver=null,this._fullscreenVideo=null,this._audioDriver=null,this._keyboardIO=null,this._asyncIO=null,this._touchIO=null,this._paddle=null,this._gamepad=null,this._controlPanel=new WR.default,this._state=i.State.stopped,this._driverManager=new FR.default,this._mutex=new IR.Mutex,this._canvasElt=e,this._config=Object.assign({gamma:1,scalingMode:i.ScalingMode.qis,tvEmulation:i.TvEmulation.svideo,phosphorLevel:.5,scanlineLevel:.2,audio:!0,volume:.5,enableKeyboard:!0,enableTouch:!0,touchLeftHanded:!1,touchJoystickSensitivity:15,keyboardTarget:document,fullscreenViaKeyboard:!0,paddleViaMouse:!0,pauseViaKeyboard:!0,pauseViaTouch:!0,fullscreenViaTouch:!0,enableGamepad:!0,resetViaKeyboard:!0},n),this._emulationService=new LR.default(t),this.frequencyUpdate=this._emulationService.frequencyUpdate;let s=new DR.Event;this._emulationService.stateChanged.addHandler(r=>s.dispatch(this._mapState(r))),this.stateChange=s,this._createDrivers(),this._driverManager.addDriver(this._controlPanel,r=>this._controlPanel.bind(r.getControlPanel())),this._driverManager.bind(this._emulationService),this._serviceInitialized=this._emulationService.init().then(void 0,r=>{throw console.log(r),r})}setGamma(e){return this._config.gamma=e,this._createVideoDriver(),this}getGamma(){return this._config.gamma}setScalingMode(e){return this._config.scalingMode=e,this._createVideoDriver(),this}getScalingMode(){return this._config.scalingMode}setTvEmulation(e){return this._config.tvEmulation=e,this._createVideoDriver(),this}getTvEmulation(){return this._config.tvEmulation}setPhosphorLevel(e){return this._config.phosphorLevel=e,this._createVideoDriver(),this}getPhosphorLevel(){return this._config.phosphorLevel}setScanlineLevel(e){return this._config.scanlineLevel=e,this._createVideoDriver(),this}getScanlineLevel(){return this._config.scanlineLevel}toggleFullscreen(e){return this._fullscreenVideo?(typeof e>"u"?this._fullscreenVideo.toggle():e?this._fullscreenVideo.engage():this._fullscreenVideo.disengage(),this):this}isFullscreen(){return this._fullscreenVideo?this._fullscreenVideo.isEngaged():!1}setVolume(e){return this._audioDriver&&this._audioDriver.setMasterVolume(Math.max(Math.min(e,1),0)),this}audioEnabled(){return!!this._audioDriver}getVolume(){return this._audioDriver?this._audioDriver.getMasterVolume():0}resize(){return this._videoDriver&&this._videoDriver.resize(),this}getState(){return this._state}getControlPanel(){return this._controlPanel}setCanvas(e){return this._canvasElt=e,this._createVideoDriver(),this._createTouchDriver(),this}releaseCanvas(){return this._removeVideoDriver(),this._removeTouchDriver(),this._canvasElt=null,this}start(e,t,n={}){return this._mutex.runExclusive(()=>Wt.__awaiter(this,void 0,void 0,function*(){typeof e=="string"&&(e=(0,GR.decode)(e));let s=VR.default.create({tvMode:this._convertTvMode(t),pcmAudio:!0});return typeof n.randomSeed<"u"&&n.randomSeed>0&&(s.randomSeed=n.randomSeed),typeof n.emulatePaddles<"u"&&(s.emulatePaddles=n.emulatePaddles),typeof n.frameStart<"u"&&(s.frameStart=n.frameStart),s.cpuType=XR(n.cpuAccuracy),yield this._serviceInitialized,this._state=this._mapState(yield this._emulationService.start(e,Object.assign(Object.assign({},s),{asyncIO:n.asyncIO}),n.cartridgeType))}))}run(e,t,n={}){return Wt.__awaiter(this,void 0,void 0,function*(){if((yield this.start(e,t,n))===i.State.paused)return this.resume()})}pause(){return Wt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Wt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.pause())}))})}resume(){return Wt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Wt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.resume())}))})}stop(){return Wt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Wt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.stop())}))})}reset(){return Wt.__awaiter(this,void 0,void 0,function*(){return yield this._serviceInitialized,this._mutex.runExclusive(()=>Wt.__awaiter(this,void 0,void 0,function*(){return this._state=this._mapState(yield this._emulationService.reset())}))})}lastError(){return this._emulationService.getLastError()}asyncIOSend(e){return this._asyncIO.send(e),this}_convertTvMode(e){switch(e){case i.TvMode.ntsc:return 0;case i.TvMode.pal:return 1;case i.TvMode.secam:return 2;default:throw new Error(`invalid TV mode '${e}'`)}}_createDrivers(){if(this._createVideoDriver(),this._config.audio)try{this._audioDriver=new NR.default,this._audioDriver.init(),this._audioDriver.setMasterVolume(this._config.volume),this._driverManager.addDriver(this._audioDriver,e=>this._audioDriver.bind(!0,[e.getPCMChannel()])),this._emulationService.stateChanged.addHandler(e=>{switch(e){case Hr.default.State.running:this._audioDriver.resume();break;default:this._audioDriver.pause();break}})}catch(e){console.error(`failed to initialize audio: ${e&&e.message}`)}this._createTouchDriver(),this._config.enableKeyboard&&(this._keyboardIO=new OR.default(this._config.keyboardTarget),this._driverManager.addDriver(this._keyboardIO,e=>this._keyboardIO.bind(e.getJoystick(0),e.getJoystick(1),e.getControlPanel())),this._config.fullscreenViaKeyboard&&this._keyboardIO.toggleFullscreen.addHandler(()=>this._fullscreenVideo&&this._fullscreenVideo.toggle()),this._config.pauseViaKeyboard&&this._keyboardIO.togglePause.addHandler(this._pauseHandler),this._config.resetViaKeyboard&&this._keyboardIO.hardReset.addHandler(()=>this.reset())),this._config.enableGamepad&&(this._gamepad=new zR.default,this._gamepad.init(),this._driverManager.addDriver(this._gamepad,e=>this._gamepad.bind([e.getJoystick(0),e.getJoystick(1)],{start:e.getControlPanel().getResetButton(),select:e.getControlPanel().getSelectSwitch()}))),this._config.paddleViaMouse&&(this._paddle=new kR.default,this._driverManager.addDriver(this._paddle,e=>this._paddle.bind(e.getPaddle(0)))),this._asyncIO=new qR.default,this.asyncIOMessage=this._asyncIO.message,this._driverManager.addDriver(this._asyncIO,(e,t)=>t.bind(e.getAsyncIO()))}_removeVideoDriver(){this._videoDriver&&(this._videoDriver.unbind(),this._driverManager.removeDriver(this._videoDriver),this._fullscreenVideo.disengage(),this._fullscreenVideo=null,this._videoDriver=null)}_createVideoDriver(){this._videoDriver&&this._removeVideoDriver(),this._canvasElt&&(this._videoDriver=new UR.default(this._canvasElt,{gamma:this._config.gamma,scalingMode:this._config.scalingMode,tvEmulation:this._config.tvEmulation,phosphorLevel:this._config.phosphorLevel,scanlineLevel:this._config.scanlineLevel}).init(),this._driverManager.addDriver(this._videoDriver,e=>this._videoDriver.bind(e.getVideo())),this._fullscreenVideo=new HR.default(this._videoDriver))}_removeTouchDriver(){this._touchIO&&(this._touchIO.unbind(),this._driverManager.removeDriver(this._touchIO),this._touchIO=null)}_createTouchDriver(){this._touchIO&&this._removeTouchDriver(),this._config.enableTouch&&(this._touchIO=new BR.default(this._canvasElt,this._config.touchJoystickSensitivity,this._config.touchLeftHanded),this._driverManager.addDriver(this._touchIO,e=>this._touchIO.bind(e.getJoystick(0),e.getControlPanel())),this._config.pauseViaTouch&&this._touchIO.togglePause.addHandler(this._pauseHandler),this._config.fullscreenViaTouch&&this._touchIO.toggleFullscreen.addHandler(()=>this._fullscreenVideo&&this._fullscreenVideo.toggle()))}_mapState(e){switch(e){case Hr.default.State.stopped:return i.State.stopped;case Hr.default.State.running:return i.State.running;case Hr.default.State.paused:return i.State.paused;case Hr.default.State.error:return i.State.error;default:throw new Error("cannot happen")}}};Ps.Stellerator=Rs;Ps.default=Rs;(function(i){let e;(function(a){a.ntsc="ntsc",a.pal="pal",a.secam="secam"})(e=i.TvMode||(i.TvMode={}));let t;(function(a){a.composite="composite",a.svideo="svideo",a.none="none"})(t=i.TvEmulation||(i.TvEmulation={}));let n;(function(a){a.qis="qis",a.bilinear="bilinear",a.none="none"})(n=i.ScalingMode||(i.ScalingMode={})),i.CartridgeType=im.default.CartridgeType,i.describeCartridgeType=im.default.describeCartridgeType,i.allCartridgeTypes=im.default.getAllTypes;let s;(function(a){a.running="running",a.paused="paused",a.stopped="stopped",a.error="error"})(s=i.State||(i.State={}));let r;(function(a){a.cycle="cycle",a.instruction="instruction"})(r=i.CpuAccuracy||(i.CpuAccuracy={}))})(Rs=Ps.Stellerator||(Ps.Stellerator={}));Ps.default=Rs});var mc="180";var km=0,pd=1,zm=2;var md=1,_c=2,Vn=3,fs=0,Hi=1,qi=2,_s=0,gr=1,_d=2,gd=3,xd=4,Hm=5,zs=100,Vm=101,Gm=102,Wm=103,qm=104,Xm=200,Ym=201,jm=202,$m=203,Hl=204,Vl=205,Jm=206,Zm=207,Km=208,Qm=209,e_=210,t_=211,i_=212,n_=213,s_=214,gc=0,xc=1,yc=2,xr=3,vc=4,bc=5,Sc=6,Mc=7,yd=0,r_=1,a_=2,gs=0,o_=1,l_=2,c_=3,wc=4,h_=5,u_=6,d_=7;var vd=300,Mr=301,wr=302,Ec=303,Tc=304,Vo=306,ia=1e3,ks=1001,Gl=1002,on=1003,f_=1004;var Go=1005;var Gi=1006,Ac=1007;var Xs=1008;var An=1009,bd=1010,Sd=1011,va=1012,Cc=1013,Ys=1014,Gn=1015,ba=1016,Rc=1017,Pc=1018,Sa=1020,Md=35902,wd=35899,Ed=1021,Td=1022,hn=1023,na=1026,Ma=1027,Ad=1028,Ic=1029,Cd=1030,Dc=1031;var Lc=1033,Wo=33776,qo=33777,Xo=33778,Yo=33779,Fc=35840,Uc=35841,Nc=35842,Oc=35843,Bc=36196,kc=37492,zc=37496,Hc=37808,Vc=37809,Gc=37810,Wc=37811,qc=37812,Xc=37813,Yc=37814,jc=37815,$c=37816,Jc=37817,Zc=37818,Kc=37819,Qc=37820,eh=37821,th=36492,ih=36494,nh=36495,sh=36283,rh=36284,ah=36285,oh=36286;var fo=2300,Wl=2301,zl=2302,id=2400,nd=2401,sd=2402;var p_=3200,m_=3201;var Rd=0,__=1,xs="",vi="srgb",yr="srgb-linear",po="linear",Ut="srgb";var _r=7680;var rd=519,g_=512,x_=513,y_=514,Pd=515,v_=516,b_=517,S_=518,M_=519,ad=35044;var Id="300 es",Tn=2e3,mo=2001;var ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cu=Math.PI/180,_o=180/Math.PI;function wa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ti[i&255]+Ti[i>>8&255]+Ti[i>>16&255]+Ti[i>>24&255]+"-"+Ti[e&255]+Ti[e>>8&255]+"-"+Ti[e>>16&15|64]+Ti[e>>24&255]+"-"+Ti[t&63|128]+Ti[t>>8&255]+"-"+Ti[t>>16&255]+Ti[t>>24&255]+Ti[n&255]+Ti[n>>8&255]+Ti[n>>16&255]+Ti[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function Oy(i,e){return(i%e+e)%e}function Ru(i,e,t){return(1-t)*i+t*e}function no(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==_){let m=1-o,p=c*f+l*d+h*_+u*x,T=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let R=Math.sqrt(w),C=Math.atan2(R,p*T);m=Math.sin(m*C)/R,o=Math.sin(o*C)/R}let y=o*T;if(c=c*m+f*y,l=l*m+d*y,h=h*m+_*y,u=u*m+x*y,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+h*u+c*d-l*f,e[t+1]=c*_+h*f+l*u-o*d,e[t+2]=l*_+h*d+o*f-c*u,e[t+3]=h*_-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u+f*d*_;break;case"YZX":this._x=f*h*u+l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u-f*d*_;break;case"XZY":this._x=f*h*u-l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pu=new U,fm=new ln,xt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],x=s[0],m=s[3],p=s[6],T=s[1],w=s[4],y=s[7],R=s[2],C=s[5],P=s[8];return r[0]=a*x+o*T+c*R,r[3]=a*m+o*w+c*C,r[6]=a*p+o*y+c*P,r[1]=l*x+h*T+u*R,r[4]=l*m+h*w+u*C,r[7]=l*p+h*y+u*P,r[2]=f*x+d*T+_*R,r[5]=f*m+d*w+_*C,r[8]=f*p+d*y+_*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,_=t*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Iu.makeScale(e,t)),this}rotate(e){return this.premultiply(Iu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Iu=new xt;function Dd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function w_(){let i=go("canvas");return i.style.display="block",i}var pm={};function sa(i){i in pm||(pm[i]=!0,console.warn(i))}function E_(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mm=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_m=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function By(){let i={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=ta(s.r),s.g=ta(s.g),s.b=ta(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return sa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return sa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yr]:{primaries:e,whitePoint:n,transfer:po,toXYZ:mm,fromXYZ:_m,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:mm,fromXYZ:_m,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),i}var Pt=By();function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=go("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ds(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ds(t[n]/255)*255):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ky=0,ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=wa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Du(s[a].image)):r.push(Du(s[a]))}else r=Du(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zy=0,Lu=new U,Wi=class i extends ps{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ks,s=ks,r=Gi,a=Xs,o=hn,c=An,l=i.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=wa(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lu).x}get height(){return this.source.getSize(Lu).y}get depth(){return this.source.getSize(Lu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ia:e.x=e.x-Math.floor(e.x);break;case ks:e.x=e.x<0?0:1;break;case Gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ia:e.y=e.y-Math.floor(e.y);break;case ks:e.y=e.y<0?0:1;break;case Gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wi.DEFAULT_IMAGE=null;Wi.DEFAULT_MAPPING=vd;Wi.DEFAULT_ANISOTROPY=1;var Ft=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],_=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(d+1)/2,R=(p+1)/2,C=(h+f)/4,P=(u+x)/4,N=(_+m)/4;return w>y&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=C/n,r=P/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=N/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=P/r,s=N/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-_)*(m-_)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(u-x)/T,this.z=(f-h)/T,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends ps{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Wi(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Gi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ra(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Xl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends Wi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends Wi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yl.copy(n.boundingBox)),yl.applyMatrix4(e.matrixWorld),this.union(yl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),vl.subVectors(this.max,so),Wr.subVectors(e.a,so),qr.subVectors(e.b,so),Xr.subVectors(e.c,so),Ds.subVectors(qr,Wr),Ls.subVectors(Xr,qr),dr.subVectors(Wr,Xr);let t=[0,-Ds.z,Ds.y,0,-Ls.z,Ls.y,0,-dr.z,dr.y,Ds.z,0,-Ds.x,Ls.z,0,-Ls.x,dr.z,0,-dr.x,-Ds.y,Ds.x,0,-Ls.y,Ls.x,0,-dr.y,dr.x,0];return!Fu(t,Wr,qr,Xr,vl)||(t=[1,0,0,0,1,0,0,0,1],!Fu(t,Wr,qr,Xr,vl))?!1:(bl.crossVectors(Ds,Ls),t=[bl.x,bl.y,bl.z],Fu(t,Wr,qr,Xr,vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new U,new U,new U,new U,new U,new U,new U,new U],Mn=new U,yl=new Hs,Wr=new U,qr=new U,Xr=new U,Ds=new U,Ls=new U,dr=new U,so=new U,vl=new U,bl=new U,fr=new U;function Fu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fr.fromArray(i,r);let o=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),c=e.dot(fr),l=t.dot(fr),h=n.dot(fr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Hy=new Hs,ro=new U,Uu=new U,aa=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hy.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ro,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(Uu)),this.expandByPoint(ro.copy(e.center).sub(Uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ls=new U,Nu=new U,Sl=new U,Fs=new U,Ou=new U,Ml=new U,Bu=new U,yo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nu.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),Fs.copy(this.origin).sub(Nu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sl),o=Fs.dot(this.direction),c=-Fs.dot(Sl),l=Fs.lengthSq(),h=Math.abs(1-a*a),u,f,d,_;if(h>0)if(u=a*c-o,f=a*o-c,_=r*h,u>=0)if(f>=-_)if(f<=_){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=_?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nu).addScaledVector(Sl,f),d}intersectSphere(e,t){ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,s,r){Ou.subVectors(t,e),Ml.subVectors(n,e),Bu.crossVectors(Ou,Ml);let a=this.direction.dot(Bu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fs.subVectors(this.origin,e);let c=o*this.direction.dot(Ml.crossVectors(Fs,Ml));if(c<0)return null;let l=o*this.direction.dot(Ou.cross(Fs));if(l<0||c+l>a)return null;let h=-o*Fs.dot(Bu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,_,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,_,x,m)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,_,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=_,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,_=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+_*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=_+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,_=l*h,x=l*u;t[0]=f+x*o,t[4]=_*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-_,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,_=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,_=o*h,x=o*u;t[0]=c*h,t[4]=_*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=_*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+_,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-_,t[2]=_*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vy,e,Gy)}lookAt(e,t,n){let s=this.elements;return $i.subVectors(e,t),$i.lengthSq()===0&&($i.z=1),$i.normalize(),Us.crossVectors(n,$i),Us.lengthSq()===0&&(Math.abs(n.z)===1?$i.x+=1e-4:$i.z+=1e-4,$i.normalize(),Us.crossVectors(n,$i)),Us.normalize(),wl.crossVectors($i,Us),s[0]=Us.x,s[4]=wl.x,s[8]=$i.x,s[1]=Us.y,s[5]=wl.y,s[9]=$i.y,s[2]=Us.z,s[6]=wl.z,s[10]=$i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],x=n[6],m=n[10],p=n[14],T=n[3],w=n[7],y=n[11],R=n[15],C=s[0],P=s[4],N=s[8],M=s[12],S=s[1],I=s[5],V=s[9],Y=s[13],K=s[2],X=s[6],$=s[10],ue=s[14],W=s[3],ge=s[7],Re=s[11],Fe=s[15];return r[0]=a*C+o*S+c*K+l*W,r[4]=a*P+o*I+c*X+l*ge,r[8]=a*N+o*V+c*$+l*Re,r[12]=a*M+o*Y+c*ue+l*Fe,r[1]=h*C+u*S+f*K+d*W,r[5]=h*P+u*I+f*X+d*ge,r[9]=h*N+u*V+f*$+d*Re,r[13]=h*M+u*Y+f*ue+d*Fe,r[2]=_*C+x*S+m*K+p*W,r[6]=_*P+x*I+m*X+p*ge,r[10]=_*N+x*V+m*$+p*Re,r[14]=_*M+x*Y+m*ue+p*Fe,r[3]=T*C+w*S+y*K+R*W,r[7]=T*P+w*I+y*X+R*ge,r[11]=T*N+w*V+y*$+R*Re,r[15]=T*M+w*Y+y*ue+R*Fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],_=e[3],x=e[7],m=e[11],p=e[15];return _*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+x*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+m*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],_=e[12],x=e[13],m=e[14],p=e[15],T=u*m*l-x*f*l+x*c*d-o*m*d-u*c*p+o*f*p,w=_*f*l-h*m*l-_*c*d+a*m*d+h*c*p-a*f*p,y=h*x*l-_*u*l+_*o*d-a*x*d-h*o*p+a*u*p,R=_*u*c-h*x*c-_*o*f+a*x*f+h*o*m-a*u*m,C=t*T+n*w+s*y+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=T*P,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*P,e[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*p+n*c*p)*P,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*P,e[4]=w*P,e[5]=(h*m*r-_*f*r+_*s*d-t*m*d-h*s*p+t*f*p)*P,e[6]=(_*c*r-a*m*r-_*s*l+t*m*l+a*s*p-t*c*p)*P,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*d+t*c*d)*P,e[8]=y*P,e[9]=(_*u*r-h*x*r-_*n*d+t*x*d+h*n*p-t*u*p)*P,e[10]=(a*x*r-_*o*r+_*n*l-t*x*l-a*n*p+t*o*p)*P,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*P,e[12]=R*P,e[13]=(h*x*s-_*u*s+_*n*f-t*x*f-h*n*m+t*u*m)*P,e[14]=(_*o*s-a*x*s-_*n*c+t*x*c+a*n*m-t*o*m)*P,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,_=r*u,x=a*h,m=a*u,p=o*u,T=c*l,w=c*h,y=c*u,R=n.x,C=n.y,P=n.z;return s[0]=(1-(x+p))*R,s[1]=(d+y)*R,s[2]=(_-w)*R,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(f+p))*C,s[6]=(m+T)*C,s[7]=0,s[8]=(_+w)*P,s[9]=(m-T)*P,s[10]=(1-(f+x))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Yr.set(s[0],s[1],s[2]).length(),a=Yr.set(s[4],s[5],s[6]).length(),o=Yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wn.copy(this);let l=1/r,h=1/a,u=1/o;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Tn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),_,x;if(c)_=r/(a-r),x=a*r/(a-r);else if(o===Tn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===mo)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Tn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),_,x;if(c)_=1/(a-r),x=a/(a-r);else if(o===Tn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===mo)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yr=new U,wn=new Xt,Vy=new U(0,0,0),Gy=new U(1,1,1),Us=new U,wl=new U,$i=new U,gm=new Xt,xm=new ln,Ki=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xm.setFromEuler(this),this.setFromQuaternion(xm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wy=0,ym=new U,jr=new ln,cs=new Xt,El=new U,ao=new U,qy=new U,Xy=new ln,vm=new U(1,0,0),bm=new U(0,1,0),Sm=new U(0,0,1),Mm={type:"added"},Yy={type:"removed"},$r={type:"childadded",child:null},ku={type:"childremoved",child:null},Ci=class i extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Ki,n=new ln,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new xt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(vm,e)}rotateY(e){return this.rotateOnAxis(bm,e)}rotateZ(e){return this.rotateOnAxis(Sm,e)}translateOnAxis(e,t){return ym.copy(e).applyQuaternion(this.quaternion),this.position.add(ym.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vm,e)}translateY(e){return this.translateOnAxis(bm,e)}translateZ(e){return this.translateOnAxis(Sm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?El.copy(e):El.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(ao,El,this.up):cs.lookAt(El,ao,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(cs),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mm),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yy),ku.child=e,this.dispatchEvent(ku),ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mm),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,qy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,Xy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ci.DEFAULT_UP=new U(0,1,0);Ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new U,hs=new U,zu=new U,us=new U,Jr=new U,Zr=new U,wm=new U,Hu=new U,Vu=new U,Gu=new U,Wu=new Ft,qu=new Ft,Xu=new Ft,Bs=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){En.subVectors(s,t),hs.subVectors(n,t),zu.subVectors(e,t);let a=En.dot(En),o=En.dot(hs),c=En.dot(zu),l=hs.dot(hs),h=hs.dot(zu),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,_=(a*h-o*c)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,us)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,us.x),c.addScaledVector(a,us.y),c.addScaledVector(o,us.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wu.setScalar(0),qu.setScalar(0),Xu.setScalar(0),Wu.fromBufferAttribute(e,t),qu.fromBufferAttribute(e,n),Xu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wu,r.x),a.addScaledVector(qu,r.y),a.addScaledVector(Xu,r.z),a}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),hs.subVectors(e,t),En.cross(hs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),En.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Jr.subVectors(s,n),Zr.subVectors(r,n),Hu.subVectors(e,n);let c=Jr.dot(Hu),l=Zr.dot(Hu);if(c<=0&&l<=0)return t.copy(n);Vu.subVectors(e,s);let h=Jr.dot(Vu),u=Zr.dot(Vu);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Jr,a);Gu.subVectors(e,r);let d=Jr.dot(Gu),_=Zr.dot(Gu);if(_>=0&&d<=_)return t.copy(r);let x=d*l-c*_;if(x<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(Zr,o);let m=h*_-d*u;if(m<=0&&u-h>=0&&d-_>=0)return wm.subVectors(r,s),o=(u-h)/(u-h+(d-_)),t.copy(s).addScaledVector(wm,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Jr,a).addScaledVector(Zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},T_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Tl={h:0,s:0,l:0};function Yu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var St=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Pt.workingColorSpace){if(e=Oy(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Yu(a,r,e+1/3),this.g=Yu(a,r,e),this.b=Yu(a,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=vi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let n=T_[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Pt.workingToColorSpace(Ai.copy(this),e),Math.round(wt(Ai.r*255,0,255))*65536+Math.round(wt(Ai.g*255,0,255))*256+Math.round(wt(Ai.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Ai.copy(this),t);let n=Ai.r,s=Ai.g,r=Ai.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Ai.copy(this),t),e.r=Ai.r,e.g=Ai.g,e.b=Ai.b,e}getStyle(e=vi){Pt.workingToColorSpace(Ai.copy(this),e);let t=Ai.r,n=Ai.g,s=Ai.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(Tl);let n=Ru(Ns.h,Tl.h,t),s=Ru(Ns.s,Tl.s,t),r=Ru(Ns.l,Tl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ai=new St;St.NAMES=T_;var jy=0,Vs=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=wa(),this.name="",this.type="Material",this.blending=gr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Vl,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(n.blending=this.blending),this.side!==fs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hl&&(n.blendSrc=this.blendSrc),this.blendDst!==Vl&&(n.blendDst=this.blendDst),this.blendEquation!==zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ki=class extends Vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ni=new U,Al=new Me,$y=0,Zi=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$y++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ad,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Al.fromBufferAttribute(this,t),Al.applyMatrix3(e),this.setXY(t,Al.x,Al.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix3(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=no(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=no(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=no(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=no(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=no(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vi(t,this.array),n=Vi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vi(t,this.array),n=Vi(n,this.array),s=Vi(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vi(t,this.array),n=Vi(n,this.array),s=Vi(s,this.array),r=Vi(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ad&&(e.usage=this.usage),e}};var vo=class extends Zi{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bo=class extends Zi{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Lt=class extends Zi{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jy=0,an=new Xt,ju=new Ci,Kr=new U,Ji=new Hs,oo=new Hs,ui=new U,zi=class i extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dd(e)?bo:vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return ju.lookAt(e),ju.updateMatrix(),this.applyMatrix4(ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ji.setFromBufferAttribute(r),this.morphTargetsRelative?(ui.addVectors(this.boundingBox.min,Ji.min),this.boundingBox.expandByPoint(ui),ui.addVectors(this.boundingBox.max,Ji.max),this.boundingBox.expandByPoint(ui)):(this.boundingBox.expandByPoint(Ji.min),this.boundingBox.expandByPoint(Ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Ji.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];oo.setFromBufferAttribute(o),this.morphTargetsRelative?(ui.addVectors(Ji.min,oo.min),Ji.expandByPoint(ui),ui.addVectors(Ji.max,oo.max),Ji.expandByPoint(ui)):(Ji.expandByPoint(oo.min),Ji.expandByPoint(oo.max))}Ji.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ui.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ui));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ui.fromBufferAttribute(o,l),c&&(Kr.fromBufferAttribute(e,l),ui.add(Kr)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zi(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let N=0;N<n.count;N++)o[N]=new U,c[N]=new U;let l=new U,h=new U,u=new U,f=new Me,d=new Me,_=new Me,x=new U,m=new U;function p(N,M,S){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,N),d.fromBufferAttribute(r,M),_.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),_.sub(f);let I=1/(d.x*_.y-_.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(I),o[N].add(x),o[M].add(x),o[S].add(x),c[N].add(m),c[M].add(m),c[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,M=T.length;N<M;++N){let S=T[N],I=S.start,V=S.count;for(let Y=I,K=I+V;Y<K;Y+=3)p(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let w=new U,y=new U,R=new U,C=new U;function P(N){R.fromBufferAttribute(s,N),C.copy(R);let M=o[N];w.copy(M),w.sub(R.multiplyScalar(R.dot(M))).normalize(),y.crossVectors(C,M);let I=y.dot(c[N])<0?-1:1;a.setXYZW(N,w.x,w.y,w.z,I)}for(let N=0,M=T.length;N<M;++N){let S=T[N],I=S.start,V=S.count;for(let Y=I,K=I+V;Y<K;Y+=3)P(e.getX(Y+0)),P(e.getX(Y+1)),P(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,_=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[_++]=l[d++]}return new Zi(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Em=new Xt,pr=new yo,Cl=new aa,Tm=new U,Rl=new U,Pl=new U,Il=new U,$u=new U,Dl=new U,Am=new U,Ll=new U,bi=class extends Ci{constructor(e=new zi,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Dl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&($u.fromBufferAttribute(u,e),a?Dl.addScaledVector($u,h):Dl.addScaledVector($u.sub(t),h))}t.add(Dl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(Cl.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Cl,Tm)===null||pr.origin.distanceToSquared(Tm)>(e.far-e.near)**2))&&(Em.copy(r).invert(),pr.copy(e.ray).applyMatrix4(Em),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let m=f[_],p=a[m.materialIndex],T=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=T,R=w;y<R;y+=3){let C=o.getX(y),P=o.getX(y+1),N=o.getX(y+2);s=Fl(this,p,e,n,l,h,u,C,P,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=_,p=x;m<p;m+=3){let T=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);s=Fl(this,a,e,n,l,h,u,T,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let m=f[_],p=a[m.materialIndex],T=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=T,R=w;y<R;y+=3){let C=y,P=y+1,N=y+2;s=Fl(this,p,e,n,l,h,u,C,P,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=_,p=x;m<p;m+=3){let T=m,w=m+1,y=m+2;s=Fl(this,a,e,n,l,h,u,T,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Zy(i,e,t,n,s,r,a,o){let c;if(e.side===Hi?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===fs,o),c===null)return null;Ll.copy(o),Ll.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ll);return l<t.near||l>t.far?null:{distance:l,point:Ll.clone(),object:i}}function Fl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Rl),i.getVertexPosition(c,Pl),i.getVertexPosition(l,Il);let h=Zy(i,e,t,n,Rl,Pl,Il,Am);if(h){let u=new U;Bs.getBarycoord(Am,Rl,Pl,Il,u),s&&(h.uv=Bs.getInterpolatedAttribute(s,o,c,l,u,new Me)),r&&(h.uv1=Bs.getInterpolatedAttribute(r,o,c,l,u,new Me)),a&&(h.normal=Bs.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Bs.getNormal(Rl,Pl,Il,f.normal),h.face=f,h.barycoord=u}return h}var cn=class i extends zi{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2));function _(x,m,p,T,w,y,R,C,P,N,M){let S=y/P,I=R/N,V=y/2,Y=R/2,K=C/2,X=P+1,$=N+1,ue=0,W=0,ge=new U;for(let Re=0;Re<$;Re++){let Fe=Re*I-Y;for(let $e=0;$e<X;$e++){let _t=$e*S-V;ge[x]=_t*T,ge[m]=Fe*w,ge[p]=K,l.push(ge.x,ge.y,ge.z),ge[x]=0,ge[m]=0,ge[p]=C>0?1:-1,h.push(ge.x,ge.y,ge.z),u.push($e/P),u.push(1-Re/N),ue+=1}}for(let Re=0;Re<N;Re++)for(let Fe=0;Fe<P;Fe++){let $e=f+Fe+X*Re,_t=f+Fe+X*(Re+1),yt=f+(Fe+1)+X*(Re+1),nt=f+(Fe+1)+X*Re;c.push($e,_t,nt),c.push(_t,yt,nt),W+=6}o.addGroup(d,W,M),d+=W,f+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ri(i){let e={};for(let t=0;t<i.length;t++){let n=Er(i[t]);for(let s in n)e[s]=n[s]}return e}function Ky(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var A_={clone:Er,merge:Ri},Qy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qi=class extends Vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qy,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=Ky(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},So=class extends Ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Os=new U,Cm=new Me,Rm=new Me,di=class extends So{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(Cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,Rm),t.subVectors(Rm,Cm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qr=-90,ea=1,jl=class extends Ci{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new di(Qr,ea,e,t);s.layers=this.layers,this.add(s);let r=new di(Qr,ea,e,t);r.layers=this.layers,this.add(r);let a=new di(Qr,ea,e,t);a.layers=this.layers,this.add(a);let o=new di(Qr,ea,e,t);o.layers=this.layers,this.add(o);let c=new di(Qr,ea,e,t);c.layers=this.layers,this.add(c);let l=new di(Qr,ea,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Mo=class extends Wi{constructor(e=[],t=Mr,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$l=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Qi({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hi,blending:_s});r.uniforms.tEquirect.value=t;let a=new bi(s,r),o=t.minFilter;return t.minFilter===Xs&&(t.minFilter=Gi),new jl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Vt=class extends Ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},tv={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var wo=class extends Ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ju=new U,iv=new U,nv=new xt,kn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ju.subVectors(n,t).cross(iv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ju),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nv.getNormalMatrix(e),s=this.coplanarPoint(Ju).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mr=new aa,sv=new Me(.5,.5),Ul=new U,ca=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],x=r[9],m=r[10],p=r[11],T=r[12],w=r[13],y=r[14],R=r[15];if(s[0].setComponents(l-a,d-h,p-_,R-T).normalize(),s[1].setComponents(l+a,d+h,p+_,R+T).normalize(),s[2].setComponents(l+o,d+u,p+x,R+w).normalize(),s[3].setComponents(l-o,d-u,p-x,R-w).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,R-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,R-y).normalize(),t===Tn)s[5].setComponents(l+c,d+f,p+m,R+y).normalize();else if(t===mo)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=sv.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Eo=class extends Wi{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},To=class extends Wi{constructor(e,t,n=Ys,s,r,a,o=on,c=on,l,h=na,u=1){if(h!==na&&h!==Ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ao=class extends Wi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ha=class i extends zi{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new U,h=new Me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(o,3)),this.setAttribute("uv",new Lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ua=class i extends zi{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],_=0,x=[],m=n/2,p=0;T(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(d,2));function T(){let y=new U,R=new U,C=0,P=(t-e)/n;for(let N=0;N<=r;N++){let M=[],S=N/r,I=S*(t-e)+e;for(let V=0;V<=s;V++){let Y=V/s,K=Y*c+o,X=Math.sin(K),$=Math.cos(K);R.x=I*X,R.y=-S*n+m,R.z=I*$,u.push(R.x,R.y,R.z),y.set(X,P,$).normalize(),f.push(y.x,y.y,y.z),d.push(Y,1-S),M.push(_++)}x.push(M)}for(let N=0;N<s;N++)for(let M=0;M<r;M++){let S=x[M][N],I=x[M+1][N],V=x[M+1][N+1],Y=x[M][N+1];(e>0||M!==0)&&(h.push(S,I,Y),C+=3),(t>0||M!==r-1)&&(h.push(I,V,Y),C+=3)}l.addGroup(p,C,0),p+=C}function w(y){let R=_,C=new Me,P=new U,N=0,M=y===!0?e:t,S=y===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),_++;let I=_;for(let V=0;V<=s;V++){let K=V/s*c+o,X=Math.cos(K),$=Math.sin(K);P.x=M*$,P.y=m*S,P.z=M*X,u.push(P.x,P.y,P.z),f.push(0,S,0),C.x=X*.5+.5,C.y=$*.5*S+.5,d.push(C.x,C.y),_++}for(let V=0;V<s;V++){let Y=R+V,K=I+V;y===!0?h.push(K,K+1,Y):h.push(K+1,K,Y),N+=3}l.addGroup(p,N,y===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Me:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new Xt;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(wt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(wt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},da=class extends en{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends da{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fd(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Nl=new U,Zu=new Fd,Ku=new Fd,Qu=new Fd,fa=class extends en{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Nl.subVectors(s[0],s[1]).add(s[0]),l=Nl);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),Zu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,_,x,m),Ku.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,_,x,m),Qu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,_,x,m)}else this.curveType==="catmullrom"&&(Zu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ku.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Qu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Zu.calc(c),Ku.calc(c),Qu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function rv(i,e){let t=1-i;return t*t*e}function av(i,e){return 2*(1-i)*i*e}function ov(i,e){return i*i*e}function ho(i,e,t,n){return rv(i,e)+av(i,t)+ov(i,n)}function lv(i,e){let t=1-i;return t*t*t*e}function cv(i,e){let t=1-i;return 3*t*t*i*e}function hv(i,e){return 3*(1-i)*i*i*e}function uv(i,e){return i*i*i*e}function uo(i,e,t,n,s){return lv(i,e)+cv(i,t)+hv(i,n)+uv(i,s)}var Co=class extends en{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(uo(e,s.x,r.x,a.x,o.x),uo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends en{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(uo(e,s.x,r.x,a.x,o.x),uo(e,s.y,r.y,a.y,o.y),uo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends en{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kl=class extends en{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends en{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ho(e,s.x,r.x,a.x),ho(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends en{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ho(e,s.x,r.x,a.x),ho(e,s.y,r.y,a.y),ho(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends en{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Pm(o,c.x,l.x,h.x,u.x),Pm(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Ql=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:fa,CubicBezierCurve:Co,CubicBezierCurve3:Zl,EllipseCurve:da,LineCurve:Ro,LineCurve3:Kl,QuadraticBezierCurve:Po,QuadraticBezierCurve3:Io,SplineCurve:Do}),ec=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ql[s.type]().fromJSON(s))}return this}},Lo=class extends ec{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ro(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Po(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Co(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Do(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new da(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ms=class extends Lo{constructor(e){super(e),this.uuid=wa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Lo().fromJSON(s))}return this}};function dv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=C_(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=gv(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],_=i[f+1];d<o&&(o=d),_<c&&(c=_),d>h&&(h=d),_>u&&(u=_)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Fo(r,a,t,o,c,l,0),a}function C_(i,e,t,n,s){let r;if(s===Cv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Im(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Im(a/n|0,i[a],i[a+1],r);return r&&pa(r,r.next)&&(No(r),r=r.next),r}function vr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(pa(t,t.next)||$t(t.prev,t,t.next)===0)){if(No(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Sv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?pv(i,n,s,r):fv(i)){e.push(c.i,i.i,l.i),No(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=mv(vr(i),e),Fo(i,e,t,n,s,r,2)):a===2&&_v(i,e,t,n,s,r):Fo(vr(i),e,t,n,s,r,1);break}}}function fv(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=d&&co(s,o,r,c,a,l,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function pv(i,e,t,n){let s=i.prev,r=i,a=i.next;if($t(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),_=Math.min(h,u,f),x=Math.max(o,c,l),m=Math.max(h,u,f),p=od(d,_,e,t,n),T=od(x,m,e,t,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=p&&y&&y.z<=T;){if(w.x>=d&&w.x<=x&&w.y>=_&&w.y<=m&&w!==s&&w!==a&&co(o,h,c,u,l,f,w.x,w.y)&&$t(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=x&&y.y>=_&&y.y<=m&&y!==s&&y!==a&&co(o,h,c,u,l,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=x&&w.y>=_&&w.y<=m&&w!==s&&w!==a&&co(o,h,c,u,l,f,w.x,w.y)&&$t(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=T;){if(y.x>=d&&y.x<=x&&y.y>=_&&y.y<=m&&y!==s&&y!==a&&co(o,h,c,u,l,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function mv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!pa(n,s)&&P_(n,t,t.next,s)&&Uo(n,s)&&Uo(s,n)&&(e.push(n.i,t.i,s.i),No(t),No(t.next),t=i=s),t=t.next}while(t!==i);return vr(t)}function _v(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ev(a,o)){let c=I_(a,o);a=vr(a,a.next),c=vr(c,c.next),Fo(a,e,t,n,s,r,0),Fo(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function gv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=C_(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(wv(l))}s.sort(xv);for(let r=0;r<s.length;r++)t=yv(s[r],t);return t}function xv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function yv(i,e){let t=vv(i,e);if(!t)return e;let n=I_(t,i);return vr(n,n.next),vr(t,t.next)}function vv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(pa(i,t))return t;do{if(pa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&R_(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Uo(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&bv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function bv(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function Sv(i,e,t,n){let s=i;do s.z===0&&(s.z=od(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mv(s)}function Mv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function od(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function wv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function R_(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function co(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&R_(i,e,t,n,s,r,a,o)}function Ev(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Tv(i,e)&&(Uo(i,e)&&Uo(e,i)&&Av(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||pa(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function pa(i,e){return i.x===e.x&&i.y===e.y}function P_(i,e,t,n){let s=Bl($t(i,e,t)),r=Bl($t(i,e,n)),a=Bl($t(t,n,i)),o=Bl($t(t,n,e));return!!(s!==r&&a!==o||s===0&&Ol(i,t,e)||r===0&&Ol(i,n,e)||a===0&&Ol(t,i,n)||o===0&&Ol(t,e,n))}function Ol(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bl(i){return i>0?1:i<0?-1:0}function Tv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&P_(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Uo(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function Av(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function I_(i,e){let t=ld(i.i,i.x,i.y),n=ld(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Im(i,e,t,n){let s=ld(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ld(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var cd=class{static triangulate(e,t,n=2){return dv(e,t,n)}},zn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Dm(e),Lm(n,e);let a=e.length;t.forEach(Dm);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Lm(n,t[c]);let o=cd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Dm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ma=class i extends zi{constructor(e=new ms([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Lt(s,3)),this.setAttribute("uv",new Lt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Rv,w,y=!1,R,C,P,N;p&&(w=p.getSpacedPoints(h),y=!0,f=!1,R=p.computeFrenetFrames(h,!1),C=new U,P=new U,N=new U),f||(m=0,d=0,_=0,x=0);let M=o.extractPoints(l),S=M.shape,I=M.holes;if(!zn.isClockWise(S)){S=S.reverse();for(let re=0,se=I.length;re<se;re++){let ee=I[re];zn.isClockWise(ee)&&(I[re]=ee.reverse())}}function Y(re){let ee=10000000000000001e-36,te=re[0];for(let be=1;be<=re.length;be++){let fe=be%re.length,ve=re[fe],ht=ve.x-te.x,Ye=ve.y-te.y,E=ht*ht+Ye*Ye,g=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(te.x),Math.abs(te.y)),k=ee*g*g;if(E<=k){re.splice(fe,1),be--;continue}te=ve}}Y(S),I.forEach(Y);let K=I.length,X=S;for(let re=0;re<K;re++){let se=I[re];S=S.concat(se)}function $(re,se,ee){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(se,ee)}let ue=S.length;function W(re,se,ee){let te,be,fe,ve=re.x-se.x,ht=re.y-se.y,Ye=ee.x-re.x,E=ee.y-re.y,g=ve*ve+ht*ht,k=ve*E-ht*Ye;if(Math.abs(k)>Number.EPSILON){let q=Math.sqrt(g),ie=Math.sqrt(Ye*Ye+E*E),J=se.x-ht/q,Te=se.y+ve/q,xe=ee.x-E/ie,Le=ee.y+Ye/ie,Be=((xe-J)*E-(Le-Te)*Ye)/(ve*E-ht*Ye);te=J+ve*Be-re.x,be=Te+ht*Be-re.y;let he=te*te+be*be;if(he<=2)return new Me(te,be);fe=Math.sqrt(he/2)}else{let q=!1;ve>Number.EPSILON?Ye>Number.EPSILON&&(q=!0):ve<-Number.EPSILON?Ye<-Number.EPSILON&&(q=!0):Math.sign(ht)===Math.sign(E)&&(q=!0),q?(te=-ht,be=ve,fe=Math.sqrt(g)):(te=ve,be=ht,fe=Math.sqrt(g/2))}return new Me(te/fe,be/fe)}let ge=[];for(let re=0,se=X.length,ee=se-1,te=re+1;re<se;re++,ee++,te++)ee===se&&(ee=0),te===se&&(te=0),ge[re]=W(X[re],X[ee],X[te]);let Re=[],Fe,$e=ge.concat();for(let re=0,se=K;re<se;re++){let ee=I[re];Fe=[];for(let te=0,be=ee.length,fe=be-1,ve=te+1;te<be;te++,fe++,ve++)fe===be&&(fe=0),ve===be&&(ve=0),Fe[te]=W(ee[te],ee[fe],ee[ve]);Re.push(Fe),$e=$e.concat(Fe)}let _t;if(m===0)_t=zn.triangulateShape(X,I);else{let re=[],se=[];for(let ee=0;ee<m;ee++){let te=ee/m,be=d*Math.cos(te*Math.PI/2),fe=_*Math.sin(te*Math.PI/2)+x;for(let ve=0,ht=X.length;ve<ht;ve++){let Ye=$(X[ve],ge[ve],fe);Ge(Ye.x,Ye.y,-be),te===0&&re.push(Ye)}for(let ve=0,ht=K;ve<ht;ve++){let Ye=I[ve];Fe=Re[ve];let E=[];for(let g=0,k=Ye.length;g<k;g++){let q=$(Ye[g],Fe[g],fe);Ge(q.x,q.y,-be),te===0&&E.push(q)}te===0&&se.push(E)}}_t=zn.triangulateShape(re,se)}let yt=_t.length,nt=_+x;for(let re=0;re<ue;re++){let se=f?$(S[re],$e[re],nt):S[re];y?(P.copy(R.normals[0]).multiplyScalar(se.x),C.copy(R.binormals[0]).multiplyScalar(se.y),N.copy(w[0]).add(P).add(C),Ge(N.x,N.y,N.z)):Ge(se.x,se.y,0)}for(let re=1;re<=h;re++)for(let se=0;se<ue;se++){let ee=f?$(S[se],$e[se],nt):S[se];y?(P.copy(R.normals[re]).multiplyScalar(ee.x),C.copy(R.binormals[re]).multiplyScalar(ee.y),N.copy(w[re]).add(P).add(C),Ge(N.x,N.y,N.z)):Ge(ee.x,ee.y,u/h*re)}for(let re=m-1;re>=0;re--){let se=re/m,ee=d*Math.cos(se*Math.PI/2),te=_*Math.sin(se*Math.PI/2)+x;for(let be=0,fe=X.length;be<fe;be++){let ve=$(X[be],ge[be],te);Ge(ve.x,ve.y,u+ee)}for(let be=0,fe=I.length;be<fe;be++){let ve=I[be];Fe=Re[be];for(let ht=0,Ye=ve.length;ht<Ye;ht++){let E=$(ve[ht],Fe[ht],te);y?Ge(E.x,E.y+w[h-1].y,w[h-1].x+ee):Ge(E.x,E.y,u+ee)}}}Z(),oe();function Z(){let re=s.length/3;if(f){let se=0,ee=ue*se;for(let te=0;te<yt;te++){let be=_t[te];We(be[2]+ee,be[1]+ee,be[0]+ee)}se=h+m*2,ee=ue*se;for(let te=0;te<yt;te++){let be=_t[te];We(be[0]+ee,be[1]+ee,be[2]+ee)}}else{for(let se=0;se<yt;se++){let ee=_t[se];We(ee[2],ee[1],ee[0])}for(let se=0;se<yt;se++){let ee=_t[se];We(ee[0]+ue*h,ee[1]+ue*h,ee[2]+ue*h)}}n.addGroup(re,s.length/3-re,0)}function oe(){let re=s.length/3,se=0;Pe(X,se),se+=X.length;for(let ee=0,te=I.length;ee<te;ee++){let be=I[ee];Pe(be,se),se+=be.length}n.addGroup(re,s.length/3-re,1)}function Pe(re,se){let ee=re.length;for(;--ee>=0;){let te=ee,be=ee-1;be<0&&(be=re.length-1);for(let fe=0,ve=h+m*2;fe<ve;fe++){let ht=ue*fe,Ye=ue*(fe+1),E=se+te+ht,g=se+be+ht,k=se+be+Ye,q=se+te+Ye;gt(E,g,k,q)}}}function Ge(re,se,ee){c.push(re),c.push(se),c.push(ee)}function We(re,se,ee){Ct(re),Ct(se),Ct(ee);let te=s.length/3,be=T.generateTopUV(n,s,te-3,te-2,te-1);A(be[0]),A(be[1]),A(be[2])}function gt(re,se,ee,te){Ct(re),Ct(se),Ct(te),Ct(se),Ct(ee),Ct(te);let be=s.length/3,fe=T.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);A(fe[0]),A(fe[1]),A(fe[3]),A(fe[1]),A(fe[2]),A(fe[3])}function Ct(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function A(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Pv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ql[s.type]().fromJSON(s)),new i(n,e.options)}},Rv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Me(r,a),new Me(o,c),new Me(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],_=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Me(a,1-c),new Me(l,1-u),new Me(f,1-_),new Me(x,1-p)]:[new Me(o,1-c),new Me(h,1-u),new Me(d,1-_),new Me(m,1-p)]}};function Pv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Si=class i extends zi{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],_=[],x=[],m=[];for(let p=0;p<h;p++){let T=p*f-a;for(let w=0;w<l;w++){let y=w*u-r;_.push(y,-T,0),x.push(0,0,1),m.push(w/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<o;T++){let w=T+l*p,y=T+l*(p+1),R=T+1+l*(p+1),C=T+1+l*p;d.push(w,y,C),d.push(y,R,C)}this.setIndex(d),this.setAttribute("position",new Lt(_,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Oo=class i extends zi{constructor(e=new ms([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Lt(s,3)),this.setAttribute("normal",new Lt(r,3)),this.setAttribute("uv",new Lt(a,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,_=f.holes;zn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=_.length;m<p;m++){let T=_[m];zn.isClockWise(T)===!0&&(_[m]=T.reverse())}let x=zn.triangulateShape(d,_);for(let m=0,p=_.length;m<p;m++){let T=_[m];d=d.concat(T)}for(let m=0,p=d.length;m<p;m++){let T=d[m];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let m=0,p=x.length;m<p;m++){let T=x[m],w=T[0]+u,y=T[1]+u,R=T[2]+u;n.push(w,y,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Iv(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Iv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var br=class i extends zi{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,f=new U,d=[],_=[],x=[],m=[];for(let p=0;p<=n;p++){let T=[],w=p/n,y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let C=R/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+w*o),u.y=e*Math.cos(a+w*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+w*o),_.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(C+y,1-w),T.push(l++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){let w=h[p][T+1],y=h[p][T],R=h[p+1][T],C=h[p+1][T+1];(p!==0||a>0)&&d.push(w,y,C),(p!==n-1||c<Math.PI)&&d.push(y,R,C)}this.setIndex(d),this.setAttribute("position",new Lt(_,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _a=class i extends zi{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let _=0;_<=s;_++){let x=_/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(_/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=s;_++){let x=(s+1)*d+_-1,m=(s+1)*(d-1)+_-1,p=(s+1)*(d-1)+_,T=(s+1)*d+_;a.push(x,m,T),a.push(m,p,T)}this.setIndex(a),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Bo=class i extends zi{constructor(e=new Io(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,l=new Me,h=new U,u=[],f=[],d=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(d,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),T(),p()}function m(w){h=e.getPointAt(w/t,h);let y=a.normals[w],R=a.binormals[w];for(let C=0;C<=s;C++){let P=C/s*Math.PI*2,N=Math.sin(P),M=-Math.cos(P);c.x=M*y.x+N*R.x,c.y=M*y.y+N*R.y,c.z=M*y.z+N*R.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=t;w++)for(let y=1;y<=s;y++){let R=(s+1)*(w-1)+(y-1),C=(s+1)*w+(y-1),P=(s+1)*w+y,N=(s+1)*(w-1)+y;_.push(R,C,N),_.push(C,P,N)}}function T(){for(let w=0;w<=t;w++)for(let y=0;y<=s;y++)l.x=w/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ql[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ga=class extends Vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rd,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var tc=class extends Vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=p_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends Vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Sr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break i}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends Sr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nd:r=e,o=2*t-n;break;case sd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nd:a=e,c=2*n-t;break;case sd:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),x=_*_,m=x*_,p=-f*m+2*f*x-f*_,T=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*_+1,w=(-1-d)*m+(1.5+d)*x+.5*_,y=d*m-d*x;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+T*a[l+R]+w*a[c+R]+y*a[u+R];return r}},sc=class extends Sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},rc=class extends Sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kl(t,this.TimeBufferType),this.values=kl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:kl(e.times,Array),values:kl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case Wl:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Dv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let _=0;_!==n;++_){let x=t[u+_];if(x!==t[f+_]||x!==t[d+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Wl;var Gs=class extends tn{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=fo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends tn{constructor(e,t,n,s){super(e,t,n,s)}};ac.prototype.ValueTypeName="color";var oc=class extends tn{constructor(e,t,n,s){super(e,t,n,s)}};oc.prototype.ValueTypeName="number";var lc=class extends Sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)ln.slerpFlat(r,0,a,l-o,a,l,c);return r}},ko=class extends tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends tn{constructor(e,t,n){super(e,t,n)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=fo;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends tn{constructor(e,t,n,s){super(e,t,n,s)}};cc.prototype.ValueTypeName="vector";var hc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],_=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},D_=new hc,uc=class{constructor(e){this.manager=e!==void 0?e:D_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var xa=class extends Ci{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zo=class extends xa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ed=new Xt,Fm=new U,Um=new U,dc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Fm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fm),Um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Um),t.updateMatrixWorld(),ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ed,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hd=class extends dc{constructor(){super(new di(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_o*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ya=class extends xa{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.target=new Ci,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Nm=new Xt,lo=new U,td=new U,ud=class extends dc{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(lo),td.copy(n.position),td.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(td),n.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),Nm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nm,n.coordinateSystem,n.reversedDepth)}},qs=class extends xa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ud}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fc=class extends So{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var pc=class extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ud="\\[\\]\\.:\\/",Lv=new RegExp("["+Ud+"]","g"),Nd="[^"+Ud+"]",Fv="[^"+Ud.replace("\\.","")+"]",Uv=/((?:WC+[\/:])*)/.source.replace("WC",Nd),Nv=/(WCOD+)?/.source.replace("WCOD",Fv),Ov=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nd),Bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nd),kv=new RegExp("^"+Uv+Nv+Ov+Bv+"$"),zv=["material","materials","bones","map"],dd=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lv,"")}static parseTrackName(e){let t=kv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=dd;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n2=new Float32Array(1);var Om=new Xt,Ho=class{constructor(e,t,n=0,s=1/0){this.ray=new yo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Om.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Om),this}intersectObject(e,t=!0,n=[]){return fd(e,this,n,t),n.sort(Bm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fd(e[s],this,n,t);return n.sort(Bm),n}};function Bm(i,e){return i.distance-e.distance}function fd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)fd(r[a],e,t,!0)}}function Od(i,e,t,n){let s=Hv(n);switch(t){case Ed:return i*e;case Ad:return i*e/s.components*s.byteLength;case Ic:return i*e/s.components*s.byteLength;case Cd:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case Td:return i*e*3/s.components*s.byteLength;case hn:return i*e*4/s.components*s.byteLength;case Lc:return i*e*4/s.components*s.byteLength;case Wo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:case Oc:return Math.max(i,16)*Math.max(e,8)/4;case Fc:case Nc:return Math.max(i,8)*Math.max(e,8)/2;case Bc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case th:case ih:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sh:case rh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ah:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hv(i){switch(i){case An:case bd:return{byteLength:1,components:1};case va:case Sd:case ba:return{byteLength:2,components:1};case Rc:case Pc:return{byteLength:2,components:4};case Ys:case Cc:case Gn:return{byteLength:4,components:1};case Md:case wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mc);function i0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vv(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<u.length;d++){let _=u[f],x=u[d];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,_=u.length;d<_;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Gv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wv=`#ifdef USE_ALPHAHASH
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
#endif`,qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$v=`#ifdef USE_AOMAP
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
#endif`,Jv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zv=`#ifdef USE_BATCHING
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
#endif`,Kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ib=`#ifdef USE_IRIDESCENCE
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
#endif`,nb=`#ifdef USE_BUMPMAP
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
#endif`,sb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ob=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ub=`#if defined( USE_COLOR_ALPHA )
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
#endif`,db=`#define PI 3.141592653589793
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
} // validated`,fb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pb=`vec3 transformedNormal = objectNormal;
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
#endif`,mb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_b=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yb="gl_FragColor = linearToOutputTexel( gl_FragColor );",vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bb=`#ifdef USE_ENVMAP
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
#endif`,Sb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mb=`#ifdef USE_ENVMAP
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
#endif`,wb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eb=`#ifdef USE_ENVMAP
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
#endif`,Tb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ab=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pb=`#ifdef USE_GRADIENTMAP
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
}`,Ib=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Db=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fb=`uniform bool receiveShadow;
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
#endif`,Ub=`#ifdef USE_ENVMAP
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
#endif`,Nb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zb=`PhysicalMaterial material;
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
#endif`,Hb=`struct PhysicalMaterial {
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
}`,Vb=`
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
#endif`,Gb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$b=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kb=`#if defined( USE_POINTS_UV )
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
#endif`,Qb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`#ifdef USE_MORPHTARGETS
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
#endif`,r1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u1=`#ifdef USE_NORMALMAP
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
#endif`,d1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A1=`float getShadowMask() {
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
}`,C1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,P1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,D1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#ifdef USE_TRANSMISSION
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`#include <common>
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
}`,$1=`#if DEPTH_PACKING == 3200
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
}`,J1=`#define DISTANCE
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
}`,Z1=`#define DISTANCE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eS=`uniform float scale;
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
}`,tS=`uniform vec3 diffuse;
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
}`,iS=`#include <common>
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
}`,nS=`uniform vec3 diffuse;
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
}`,sS=`#define LAMBERT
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
}`,rS=`#define LAMBERT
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
}`,aS=`#define MATCAP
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
}`,oS=`#define MATCAP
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
}`,lS=`#define NORMAL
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
}`,cS=`#define NORMAL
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
}`,hS=`#define PHONG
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
}`,uS=`#define PHONG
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
}`,dS=`#define STANDARD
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
}`,fS=`#define STANDARD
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
}`,pS=`#define TOON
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
}`,mS=`#define TOON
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
}`,_S=`uniform float size;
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
}`,gS=`uniform vec3 diffuse;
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
}`,xS=`#include <common>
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
}`,yS=`uniform vec3 color;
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
}`,vS=`uniform float rotation;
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
}`,bS=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Gv,alphahash_pars_fragment:Wv,alphamap_fragment:qv,alphamap_pars_fragment:Xv,alphatest_fragment:Yv,alphatest_pars_fragment:jv,aomap_fragment:$v,aomap_pars_fragment:Jv,batching_pars_vertex:Zv,batching_vertex:Kv,begin_vertex:Qv,beginnormal_vertex:eb,bsdfs:tb,iridescence_fragment:ib,bumpmap_pars_fragment:nb,clipping_planes_fragment:sb,clipping_planes_pars_fragment:rb,clipping_planes_pars_vertex:ab,clipping_planes_vertex:ob,color_fragment:lb,color_pars_fragment:cb,color_pars_vertex:hb,color_vertex:ub,common:db,cube_uv_reflection_fragment:fb,defaultnormal_vertex:pb,displacementmap_pars_vertex:mb,displacementmap_vertex:_b,emissivemap_fragment:gb,emissivemap_pars_fragment:xb,colorspace_fragment:yb,colorspace_pars_fragment:vb,envmap_fragment:bb,envmap_common_pars_fragment:Sb,envmap_pars_fragment:Mb,envmap_pars_vertex:wb,envmap_physical_pars_fragment:Ub,envmap_vertex:Eb,fog_vertex:Tb,fog_pars_vertex:Ab,fog_fragment:Cb,fog_pars_fragment:Rb,gradientmap_pars_fragment:Pb,lightmap_pars_fragment:Ib,lights_lambert_fragment:Db,lights_lambert_pars_fragment:Lb,lights_pars_begin:Fb,lights_toon_fragment:Nb,lights_toon_pars_fragment:Ob,lights_phong_fragment:Bb,lights_phong_pars_fragment:kb,lights_physical_fragment:zb,lights_physical_pars_fragment:Hb,lights_fragment_begin:Vb,lights_fragment_maps:Gb,lights_fragment_end:Wb,logdepthbuf_fragment:qb,logdepthbuf_pars_fragment:Xb,logdepthbuf_pars_vertex:Yb,logdepthbuf_vertex:jb,map_fragment:$b,map_pars_fragment:Jb,map_particle_fragment:Zb,map_particle_pars_fragment:Kb,metalnessmap_fragment:Qb,metalnessmap_pars_fragment:e1,morphinstance_vertex:t1,morphcolor_vertex:i1,morphnormal_vertex:n1,morphtarget_pars_vertex:s1,morphtarget_vertex:r1,normal_fragment_begin:a1,normal_fragment_maps:o1,normal_pars_fragment:l1,normal_pars_vertex:c1,normal_vertex:h1,normalmap_pars_fragment:u1,clearcoat_normal_fragment_begin:d1,clearcoat_normal_fragment_maps:f1,clearcoat_pars_fragment:p1,iridescence_pars_fragment:m1,opaque_fragment:_1,packing:g1,premultiplied_alpha_fragment:x1,project_vertex:y1,dithering_fragment:v1,dithering_pars_fragment:b1,roughnessmap_fragment:S1,roughnessmap_pars_fragment:M1,shadowmap_pars_fragment:w1,shadowmap_pars_vertex:E1,shadowmap_vertex:T1,shadowmask_pars_fragment:A1,skinbase_vertex:C1,skinning_pars_vertex:R1,skinning_vertex:P1,skinnormal_vertex:I1,specularmap_fragment:D1,specularmap_pars_fragment:L1,tonemapping_fragment:F1,tonemapping_pars_fragment:U1,transmission_fragment:N1,transmission_pars_fragment:O1,uv_pars_fragment:B1,uv_pars_vertex:k1,uv_vertex:z1,worldpos_vertex:H1,background_vert:V1,background_frag:G1,backgroundCube_vert:W1,backgroundCube_frag:q1,cube_vert:X1,cube_frag:Y1,depth_vert:j1,depth_frag:$1,distanceRGBA_vert:J1,distanceRGBA_frag:Z1,equirect_vert:K1,equirect_frag:Q1,linedashed_vert:eS,linedashed_frag:tS,meshbasic_vert:iS,meshbasic_frag:nS,meshlambert_vert:sS,meshlambert_frag:rS,meshmatcap_vert:aS,meshmatcap_frag:oS,meshnormal_vert:lS,meshnormal_frag:cS,meshphong_vert:hS,meshphong_frag:uS,meshphysical_vert:dS,meshphysical_frag:fS,meshtoon_vert:pS,meshtoon_frag:mS,points_vert:_S,points_frag:gS,shadow_vert:xS,shadow_frag:yS,sprite_vert:vS,sprite_frag:bS},De={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Wn={basic:{uniforms:Ri([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Ri([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new St(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Ri([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Ri([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Ri([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new St(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Ri([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Ri([De.points,De.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Ri([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Ri([De.common,De.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Ri([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Ri([De.sprite,De.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:Ri([De.common,De.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:Ri([De.lights,De.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Wn.physical={uniforms:Ri([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var lh={r:0,b:0,g:0},Tr=new Ki,SS=new Xt;function MS(i,e,t,n,s,r,a){let o=new St(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function _(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function x(w){let y=!1,R=_(w);R===null?p(o,c):R&&R.isColor&&(p(R,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,y){let R=_(y);R&&(R.isCubeTexture||R.mapping===Vo)?(h===void 0&&(h=new bi(new cn(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:Er(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Tr.copy(y.backgroundRotation),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(SS.makeRotationFromEuler(Tr)),h.material.toneMapped=Pt.getTransfer(R.colorSpace)!==Ut,(u!==R||f!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new bi(new Si(2,2),new Qi({name:"BackgroundMaterial",uniforms:Er(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(R.colorSpace)!==Ut,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,y){w.getRGB(lh,Ld(i)),n.buffers.color.setClear(lh.r,lh.g,lh.b,y,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(o,c)},render:x,addToRenderList:m,dispose:T}}function wS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(S,I,V,Y,K){let X=!1,$=u(Y,V,I);r!==$&&(r=$,l(r.object)),X=d(S,Y,V,K),X&&_(S,Y,V,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(S,I,V,Y),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,I,V){let Y=V.wireframe===!0,K=n[S.id];K===void 0&&(K={},n[S.id]=K);let X=K[I.id];X===void 0&&(X={},K[I.id]=X);let $=X[Y];return $===void 0&&($=f(c()),X[Y]=$),$}function f(S){let I=[],V=[],Y=[];for(let K=0;K<t;K++)I[K]=0,V[K]=0,Y[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:Y,object:S,attributes:{},index:null}}function d(S,I,V,Y){let K=r.attributes,X=I.attributes,$=0,ue=V.getAttributes();for(let W in ue)if(ue[W].location>=0){let Re=K[W],Fe=X[W];if(Fe===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Fe=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Fe=S.instanceColor)),Re===void 0||Re.attribute!==Fe||Fe&&Re.data!==Fe.data)return!0;$++}return r.attributesNum!==$||r.index!==Y}function _(S,I,V,Y){let K={},X=I.attributes,$=0,ue=V.getAttributes();for(let W in ue)if(ue[W].location>=0){let Re=X[W];Re===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Re=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Re=S.instanceColor));let Fe={};Fe.attribute=Re,Re&&Re.data&&(Fe.data=Re.data),K[W]=Fe,$++}r.attributes=K,r.attributesNum=$,r.index=Y}function x(){let S=r.newAttributes;for(let I=0,V=S.length;I<V;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let V=r.newAttributes,Y=r.enabledAttributes,K=r.attributeDivisors;V[S]=1,Y[S]===0&&(i.enableVertexAttribArray(S),Y[S]=1),K[S]!==I&&(i.vertexAttribDivisor(S,I),K[S]=I)}function T(){let S=r.newAttributes,I=r.enabledAttributes;for(let V=0,Y=I.length;V<Y;V++)I[V]!==S[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function w(S,I,V,Y,K,X,$){$===!0?i.vertexAttribIPointer(S,I,V,K,X):i.vertexAttribPointer(S,I,V,Y,K,X)}function y(S,I,V,Y){x();let K=Y.attributes,X=V.getAttributes(),$=I.defaultAttributeValues;for(let ue in X){let W=X[ue];if(W.location>=0){let ge=K[ue];if(ge===void 0&&(ue==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),ue==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor)),ge!==void 0){let Re=ge.normalized,Fe=ge.itemSize,$e=e.get(ge);if($e===void 0)continue;let _t=$e.buffer,yt=$e.type,nt=$e.bytesPerElement,Z=yt===i.INT||yt===i.UNSIGNED_INT||ge.gpuType===Cc;if(ge.isInterleavedBufferAttribute){let oe=ge.data,Pe=oe.stride,Ge=ge.offset;if(oe.isInstancedInterleavedBuffer){for(let We=0;We<W.locationSize;We++)p(W.location+We,oe.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let We=0;We<W.locationSize;We++)m(W.location+We);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let We=0;We<W.locationSize;We++)w(W.location+We,Fe/W.locationSize,yt,Re,Pe*nt,(Ge+Fe/W.locationSize*We)*nt,Z)}else{if(ge.isInstancedBufferAttribute){for(let oe=0;oe<W.locationSize;oe++)p(W.location+oe,ge.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let oe=0;oe<W.locationSize;oe++)m(W.location+oe);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let oe=0;oe<W.locationSize;oe++)w(W.location+oe,Fe/W.locationSize,yt,Re,Fe*nt,Fe/W.locationSize*oe*nt,Z)}}else if($!==void 0){let Re=$[ue];if(Re!==void 0)switch(Re.length){case 2:i.vertexAttrib2fv(W.location,Re);break;case 3:i.vertexAttrib3fv(W.location,Re);break;case 4:i.vertexAttrib4fv(W.location,Re);break;default:i.vertexAttrib1fv(W.location,Re)}}}}T()}function R(){N();for(let S in n){let I=n[S];for(let V in I){let Y=I[V];for(let K in Y)h(Y[K].object),delete Y[K];delete I[V]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let V in I){let Y=I[V];for(let K in Y)h(Y[K].object),delete Y[K];delete I[V]}delete n[S.id]}function P(S){for(let I in n){let V=n[I];if(V[S.id]===void 0)continue;let Y=V[S.id];for(let K in Y)h(Y[K].object),delete Y[K];delete V[S.id]}}function N(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function ES(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let _=0;_<u;_++)d+=h[_];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)a(l[_],h[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let _=0;for(let x=0;x<u;x++)_+=h[x]*f[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function TS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==hn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let N=P===ba&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==An&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Gn&&!N)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:R,maxSamples:C}}function AS(i){let e=this,t=null,n=0,s=!1,r=!1,a=new kn,o=new xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let _=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let T=r?0:n,w=T*4,y=p.clippingState||null;c.value=y,y=h(_,f,w,d);for(let R=0;R!==w;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,_){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,_!==!0||m===null){let p=d+x*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=d;w!==x;++w,y+=4)a.copy(u[w]).applyMatrix4(T,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function CS(i){let e=new WeakMap;function t(a,o){return o===Ec?a.mapping=Mr:o===Tc&&(a.mapping=wr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ec||o===Tc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new $l(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ta=4,L_=[.125,.215,.35,.446,.526,.582],Rr=20,Bd=new fc,F_=new St,kd=null,zd=0,Hd=0,Vd=!1,Cr=(1+Math.sqrt(5))/2,Ea=1/Cr,U_=[new U(-Cr,Ea,0),new U(Cr,Ea,0),new U(-Ea,0,Cr),new U(Ea,0,Cr),new U(0,Cr,-Ea),new U(0,Cr,Ea),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],RS=new U,uh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=RS}=r;kd=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Hd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,zd,Hd),this._renderer.xr.enabled=Vd,e.scissorTest=!1,ch(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Hd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gi,minFilter:Gi,generateMipmaps:!1,type:ba,format:hn,colorSpace:yr,depthBuffer:!1},s=N_(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=N_(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=PS(r)),this._blurMaterial=IS(r,e,t)}return s}_compileMaterial(e){let t=new bi(this._lodPlanes[0],e);this._renderer.compile(t,Bd)}_sceneToCubeUV(e,t,n,s,r){let c=new di(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(F_),u.toneMapping=gs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ki({name:"PMREM.Background",side:Hi,depthWrite:!1,depthTest:!1}),m=new bi(new cn,x),p=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,p=!0):(x.color.copy(F_),p=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[w],r.y,r.z)):y===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[w]));let R=this._cubeSize;ch(s,y*R,w>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Mr||e.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=B_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=O_());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new bi(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ch(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Bd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=U_[(s-r-1)%U_.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new bi(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Rr-1),x=r/_,m=isFinite(r)?1+Math.floor(h*x):Rr;m>Rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rr}`);let p=[],T=0;for(let P=0;P<Rr;++P){let N=P/x,M=Math.exp(-N*N/2);p.push(M),P===0?T+=M:P<m&&(T+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=_,f.mipInt.value=w-n;let y=this._sizeLods[s],R=3*y*(s>w-Ta?s-w+Ta:0),C=4*(this._cubeSize-y);ch(t,R,C,3*y,2*y),c.setRenderTarget(t),c.render(u,Bd)}};function PS(i){let e=[],t=[],n=[],s=i,r=i-Ta+1+L_.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ta?c=L_[a-i+Ta-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,x=3,m=2,p=1,T=new Float32Array(x*_*d),w=new Float32Array(m*_*d),y=new Float32Array(p*_*d);for(let C=0;C<d;C++){let P=C%3*2/3-1,N=C>2?0:-1,M=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];T.set(M,x*_*C),w.set(f,m*_*C);let S=[C,C,C,C,C,C];y.set(S,p*_*C)}let R=new zi;R.setAttribute("position",new Zi(T,x)),R.setAttribute("uv",new Zi(w,m)),R.setAttribute("faceIndex",new Zi(y,p)),e.push(R),s>Ta&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function N_(i,e,t){let n=new Hn(i,e,t);return n.texture.mapping=Vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ch(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function IS(i,e,t){let n=new Float32Array(Rr),s=new U(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kd(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function O_(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kd(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function B_(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Kd(){return`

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
	`}function DS(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ec||c===Tc,h=c===Mr||c===wr;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new uh(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new uh(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function LS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&sa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function FS(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,_=u.attributes.position,x=0;if(d!==null){let T=d.array;x=d.version;for(let w=0,y=T.length;w<y;w+=3){let R=T[w+0],C=T[w+1],P=T[w+2];f.push(R,C,C,P,P,R)}}else if(_!==void 0){let T=_.array;x=_.version;for(let w=0,y=T.length/3-1;w<y;w+=3){let R=w+0,C=w+1,P=w+2;f.push(R,C,C,P,P,R)}}else return;let m=new(Dd(f)?bo:vo)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function US(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,f*a,_),t.update(d,n,_))}function h(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];t.update(m,n,1)}function u(f,d,_,x){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,_);let p=0;for(let T=0;T<_;T++)p+=d[T]*x[T];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function NS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function OS(i,e,t){let n=new WeakMap,s=new Ft;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],w=0;d===!0&&(w=1),_===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*R*4*u),P=new xo(C,y,R,u);P.type=Gn,P.needsUpdate=!0;let N=w*4;for(let S=0;S<u;S++){let I=m[S],V=p[S],Y=T[S],K=y*R*4*S;for(let X=0;X<I.count;X++){let $=X*N;d===!0&&(s.fromBufferAttribute(I,X),C[K+$+0]=s.x,C[K+$+1]=s.y,C[K+$+2]=s.z,C[K+$+3]=0),_===!0&&(s.fromBufferAttribute(V,X),C[K+$+4]=s.x,C[K+$+5]=s.y,C[K+$+6]=s.z,C[K+$+7]=0),x===!0&&(s.fromBufferAttribute(Y,X),C[K+$+8]=s.x,C[K+$+9]=s.y,C[K+$+10]=s.z,C[K+$+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new Me(y,R)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let _=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function BS(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var n0=new Wi,k_=new To(1,1),s0=new xo,r0=new Yl,a0=new Mo,z_=[],H_=[],V_=new Float32Array(16),G_=new Float32Array(9),W_=new Float32Array(4);function Ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=z_[s];if(r===void 0&&(r=new Float32Array(s),z_[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function li(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ci(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fh(i,e){let t=H_[e];t===void 0&&(t=new Int32Array(e),H_[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(li(t,e))return;i.uniform2fv(this.addr,e),ci(t,e)}}function HS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(li(t,e))return;i.uniform3fv(this.addr,e),ci(t,e)}}function VS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(li(t,e))return;i.uniform4fv(this.addr,e),ci(t,e)}}function GS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(li(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ci(t,e)}else{if(li(t,n))return;W_.set(n),i.uniformMatrix2fv(this.addr,!1,W_),ci(t,n)}}function WS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(li(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ci(t,e)}else{if(li(t,n))return;G_.set(n),i.uniformMatrix3fv(this.addr,!1,G_),ci(t,n)}}function qS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(li(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ci(t,e)}else{if(li(t,n))return;V_.set(n),i.uniformMatrix4fv(this.addr,!1,V_),ci(t,n)}}function XS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function YS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(li(t,e))return;i.uniform2iv(this.addr,e),ci(t,e)}}function jS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(li(t,e))return;i.uniform3iv(this.addr,e),ci(t,e)}}function $S(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(li(t,e))return;i.uniform4iv(this.addr,e),ci(t,e)}}function JS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ZS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(li(t,e))return;i.uniform2uiv(this.addr,e),ci(t,e)}}function KS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(li(t,e))return;i.uniform3uiv(this.addr,e),ci(t,e)}}function QS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(li(t,e))return;i.uniform4uiv(this.addr,e),ci(t,e)}}function eM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(k_.compareFunction=Pd,r=k_):r=n0,t.setTexture2D(e||r,s)}function tM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||r0,s)}function iM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||a0,s)}function nM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||s0,s)}function sM(i){switch(i){case 5126:return kS;case 35664:return zS;case 35665:return HS;case 35666:return VS;case 35674:return GS;case 35675:return WS;case 35676:return qS;case 5124:case 35670:return XS;case 35667:case 35671:return YS;case 35668:case 35672:return jS;case 35669:case 35673:return $S;case 5125:return JS;case 36294:return ZS;case 36295:return KS;case 36296:return QS;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return nM}}function rM(i,e){i.uniform1fv(this.addr,e)}function aM(i,e){let t=Ca(e,this.size,2);i.uniform2fv(this.addr,t)}function oM(i,e){let t=Ca(e,this.size,3);i.uniform3fv(this.addr,t)}function lM(i,e){let t=Ca(e,this.size,4);i.uniform4fv(this.addr,t)}function cM(i,e){let t=Ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hM(i,e){let t=Ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uM(i,e){let t=Ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dM(i,e){i.uniform1iv(this.addr,e)}function fM(i,e){i.uniform2iv(this.addr,e)}function pM(i,e){i.uniform3iv(this.addr,e)}function mM(i,e){i.uniform4iv(this.addr,e)}function _M(i,e){i.uniform1uiv(this.addr,e)}function gM(i,e){i.uniform2uiv(this.addr,e)}function xM(i,e){i.uniform3uiv(this.addr,e)}function yM(i,e){i.uniform4uiv(this.addr,e)}function vM(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);li(n,r)||(i.uniform1iv(this.addr,r),ci(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||n0,r[a])}function bM(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);li(n,r)||(i.uniform1iv(this.addr,r),ci(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||r0,r[a])}function SM(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);li(n,r)||(i.uniform1iv(this.addr,r),ci(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||a0,r[a])}function MM(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);li(n,r)||(i.uniform1iv(this.addr,r),ci(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||s0,r[a])}function wM(i){switch(i){case 5126:return rM;case 35664:return aM;case 35665:return oM;case 35666:return lM;case 35674:return cM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return dM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return _M;case 36294:return gM;case 36295:return xM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return MM}}var Wd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sM(t.type)}},qd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wM(t.type)}},Xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Gd=/(\w+)(\])?(\[|\.)?/g;function q_(i,e){i.seq.push(e),i.map[e.id]=e}function EM(i,e,t){let n=i.name,s=n.length;for(Gd.lastIndex=0;;){let r=Gd.exec(n),a=Gd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){q_(t,l===void 0?new Wd(o,i,e):new qd(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Xd(o),q_(t,u)),t=u}}}var Aa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);EM(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function X_(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var TM=37297,AM=0;function CM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Y_=new xt;function RM(i){Pt._getMatrix(Y_,Pt.workingColorSpace,i);let e=`mat3( ${Y_.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case po:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function j_(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+CM(i.getShaderSource(e),o)}else return r}function PM(i,e){let t=RM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function IM(i,e){let t;switch(e){case o_:t="Linear";break;case l_:t="Reinhard";break;case c_:t="Cineon";break;case wc:t="ACESFilmic";break;case u_:t="AgX";break;case d_:t="Neutral";break;case h_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hh=new U;function DM(){Pt.getLuminanceCoefficients(hh);let i=hh.x.toFixed(4),e=hh.y.toFixed(4),t=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function FM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function UM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function jo(i){return i!==""}function $_(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function J_(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var NM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(i){return i.replace(NM,BM)}var OM=new Map;function BM(i,e){let t=vt[e];if(t===void 0){let n=OM.get(e);if(n!==void 0)t=vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yd(t)}var kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z_(i){return i.replace(kM,zM)}function zM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function K_(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function HM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===md?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_c?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function VM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mr:case wr:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function GM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case wr:e="ENVMAP_MODE_REFRACTION";break}return e}function WM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yd:e="ENVMAP_BLENDING_MULTIPLY";break;case r_:e="ENVMAP_BLENDING_MIX";break;case a_:e="ENVMAP_BLENDING_ADD";break}return e}function qM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function XM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=HM(t),l=VM(t),h=GM(t),u=WM(t),f=qM(t),d=LM(t),_=FM(r),x=s.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(jo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(jo).join(`
`),p.length>0&&(p+=`
`)):(m=[K_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),p=[K_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gs?"#define TONE_MAPPING":"",t.toneMapping!==gs?vt.tonemapping_pars_fragment:"",t.toneMapping!==gs?IM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,PM("linearToOutputTexel",t.outputColorSpace),DM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),a=Yd(a),a=$_(a,t),a=J_(a,t),o=Yd(o),o=$_(o,t),o=J_(o,t),a=Z_(a),o=Z_(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=T+m+a,y=T+p+o,R=X_(s,s.VERTEX_SHADER,w),C=X_(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(I){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(R)||"",K=s.getShaderInfoLog(C)||"",X=V.trim(),$=Y.trim(),ue=K.trim(),W=!0,ge=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,C);else{let Re=j_(s,R,"vertex"),Fe=j_(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+Re+`
`+Fe)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):($===""||ue==="")&&(ge=!1);ge&&(I.diagnostics={runnable:W,programLog:X,vertexShader:{log:$,prefix:m},fragmentShader:{log:ue,prefix:p}})}s.deleteShader(R),s.deleteShader(C),N=new Aa(s,x),M=UM(s,x)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,TM)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=C,this}var YM=0,jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $d(e),t.set(e,n)),n}},$d=class{constructor(e){this.id=YM++,this.code=e,this.usedTimes=0}};function jM(i,e,t,n,s,r,a){let o=new oa,c=new jd,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,I,V,Y){let K=V.fog,X=Y.geometry,$=M.isMeshStandardMaterial?V.environment:null,ue=(M.isMeshStandardMaterial?t:e).get(M.envMap||$),W=ue&&ue.mapping===Vo?ue.image.height:null,ge=_[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let Re=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Fe=Re!==void 0?Re.length:0,$e=0;X.morphAttributes.position!==void 0&&($e=1),X.morphAttributes.normal!==void 0&&($e=2),X.morphAttributes.color!==void 0&&($e=3);let _t,yt,nt,Z;if(ge){let ft=Wn[ge];_t=ft.vertexShader,yt=ft.fragmentShader}else _t=M.vertexShader,yt=M.fragmentShader,c.update(M),nt=c.getVertexShaderID(M),Z=c.getFragmentShaderID(M);let oe=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Ge=Y.isInstancedMesh===!0,We=Y.isBatchedMesh===!0,gt=!!M.map,Ct=!!M.matcap,A=!!ue,re=!!M.aoMap,se=!!M.lightMap,ee=!!M.bumpMap,te=!!M.normalMap,be=!!M.displacementMap,fe=!!M.emissiveMap,ve=!!M.metalnessMap,ht=!!M.roughnessMap,Ye=M.anisotropy>0,E=M.clearcoat>0,g=M.dispersion>0,k=M.iridescence>0,q=M.sheen>0,ie=M.transmission>0,J=Ye&&!!M.anisotropyMap,Te=E&&!!M.clearcoatMap,xe=E&&!!M.clearcoatNormalMap,Le=E&&!!M.clearcoatRoughnessMap,Be=k&&!!M.iridescenceMap,he=k&&!!M.iridescenceThicknessMap,Ce=q&&!!M.sheenColorMap,qe=q&&!!M.sheenRoughnessMap,Xe=!!M.specularMap,Se=!!M.specularColorMap,ut=!!M.specularIntensityMap,L=ie&&!!M.transmissionMap,pe=ie&&!!M.thicknessMap,me=!!M.gradientMap,Ue=!!M.alphaMap,de=M.alphaTest>0,ne=!!M.alphaHash,ke=!!M.extensions,Ze=gs;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let st={shaderID:ge,shaderType:M.type,shaderName:M.name,vertexShader:_t,fragmentShader:yt,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:We,batchingColor:We&&Y._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&Y.instanceColor!==null,instancingMorph:Ge&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:yr,alphaToCoverage:!!M.alphaToCoverage,map:gt,matcap:Ct,envMap:A,envMapMode:A&&ue.mapping,envMapCubeUVHeight:W,aoMap:re,lightMap:se,bumpMap:ee,normalMap:te,displacementMap:f&&be,emissiveMap:fe,normalMapObjectSpace:te&&M.normalMapType===__,normalMapTangentSpace:te&&M.normalMapType===Rd,metalnessMap:ve,roughnessMap:ht,anisotropy:Ye,anisotropyMap:J,clearcoat:E,clearcoatMap:Te,clearcoatNormalMap:xe,clearcoatRoughnessMap:Le,dispersion:g,iridescence:k,iridescenceMap:Be,iridescenceThicknessMap:he,sheen:q,sheenColorMap:Ce,sheenRoughnessMap:qe,specularMap:Xe,specularColorMap:Se,specularIntensityMap:ut,transmission:ie,transmissionMap:L,thicknessMap:pe,gradientMap:me,opaque:M.transparent===!1&&M.blending===gr&&M.alphaToCoverage===!1,alphaMap:Ue,alphaTest:de,alphaHash:ne,combine:M.combine,mapUv:gt&&x(M.map.channel),aoMapUv:re&&x(M.aoMap.channel),lightMapUv:se&&x(M.lightMap.channel),bumpMapUv:ee&&x(M.bumpMap.channel),normalMapUv:te&&x(M.normalMap.channel),displacementMapUv:be&&x(M.displacementMap.channel),emissiveMapUv:fe&&x(M.emissiveMap.channel),metalnessMapUv:ve&&x(M.metalnessMap.channel),roughnessMapUv:ht&&x(M.roughnessMap.channel),anisotropyMapUv:J&&x(M.anisotropyMap.channel),clearcoatMapUv:Te&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(M.sheenRoughnessMap.channel),specularMapUv:Xe&&x(M.specularMap.channel),specularColorMapUv:Se&&x(M.specularColorMap.channel),specularIntensityMapUv:ut&&x(M.specularIntensityMap.channel),transmissionMapUv:L&&x(M.transmissionMap.channel),thicknessMapUv:pe&&x(M.thicknessMap.channel),alphaMapUv:Ue&&x(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(te||Ye),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!X.attributes.uv&&(gt||Ue),fog:!!K,useFog:M.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pe,skinning:Y.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:$e,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:gt&&M.map.isVideoTexture===!0&&Pt.getTransfer(M.map.colorSpace)===Ut,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(M.emissiveMap.colorSpace)===Ut,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qi,flipSided:M.side===Hi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)S.push(I),S.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(T(S,M),w(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function T(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function w(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let S=_[M.type],I;if(S){let V=Wn[S];I=A_.clone(V.uniforms)}else I=M.uniforms;return I}function R(M,S){let I;for(let V=0,Y=h.length;V<Y;V++){let K=h[V];if(K.cacheKey===S){I=K,++I.usedTimes;break}}return I===void 0&&(I=new XM(i,S,M,r),h.push(I)),I}function C(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function P(M){c.remove(M)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:N}}function $M(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function JM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function e0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,_,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:_,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,f,d,_,x,m){let p=a(u,f,d,_,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,_,x,m){let p=a(u,f,d,_,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||JM),n.length>1&&n.sort(f||Q_),s.length>1&&s.sort(f||Q_)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function ZM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new e0,i.set(n,[a])):s>=r.length?(a=new e0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function KM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new St};break;case"SpotLight":t={position:new U,direction:new U,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function QM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ew=0;function tw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iw(i){let e=new KM,t=QM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Xt,a=new Xt;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,_=0,x=0,m=0,p=0,T=0,w=0,y=0,R=0,C=0,P=0;l.sort(tw);for(let M=0,S=l.length;M<S;M++){let I=l[M],V=I.color,Y=I.intensity,K=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=V.r*Y,u+=V.g*Y,f+=V.b*Y;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],Y);P++}else if(I.isDirectionalLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ue=I.shadow,W=t.get(I);W.shadowIntensity=ue.intensity,W.shadowBias=ue.bias,W.shadowNormalBias=ue.normalBias,W.shadowRadius=ue.radius,W.shadowMapSize=ue.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=I.shadow.matrix,T++}n.directional[d]=$,d++}else if(I.isSpotLight){let $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(V).multiplyScalar(Y),$.distance=K,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[x]=$;let ue=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,ue.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[x]=ue.matrix,I.castShadow){let W=t.get(I);W.shadowIntensity=ue.intensity,W.shadowBias=ue.bias,W.shadowNormalBias=ue.normalBias,W.shadowRadius=ue.radius,W.shadowMapSize=ue.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=X,y++}x++}else if(I.isRectAreaLight){let $=e.get(I);$.color.copy(V).multiplyScalar(Y),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=$,m++}else if(I.isPointLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let ue=I.shadow,W=t.get(I);W.shadowIntensity=ue.intensity,W.shadowBias=ue.bias,W.shadowNormalBias=ue.normalBias,W.shadowRadius=ue.radius,W.shadowMapSize=ue.mapSize,W.shadowCameraNear=ue.camera.near,W.shadowCameraFar=ue.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=I.shadow.matrix,w++}n.point[_]=$,_++}else if(I.isHemisphereLight){let $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(Y),$.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==d||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==T||N.numPointShadows!==w||N.numSpotShadows!==y||N.numSpotMaps!==R||N.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,N.directionalLength=d,N.pointLength=_,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=T,N.numPointShadows=w,N.numSpotShadows=y,N.numSpotMaps=R,N.numLightProbes=P,n.version=ew++)}function c(l,h){let u=0,f=0,d=0,_=0,x=0,m=h.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){let w=l[p];if(w.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(w.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function t0(i){let e=new iw(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function nw(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new t0(i),e.set(s,[o])):r>=a.length?(o=new t0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rw=`uniform sampler2D shadow_pass;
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
}`;function aw(i,e,t){let n=new ca,s=new Me,r=new Me,a=new Ft,o=new tc({depthPacking:m_}),c=new ic,l={},h=t.maxTextureSize,u={[fs]:Hi,[Hi]:fs,[qi]:qi},f=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:sw,fragmentShader:rw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new zi;_.setAttribute("position",new Zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new bi(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=md;let p=this.type;this.render=function(C,P,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),V=i.state;V.setBlending(_s),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let Y=p!==Vn&&this.type===Vn,K=p===Vn&&this.type!==Vn;for(let X=0,$=C.length;X<$;X++){let ue=C[X],W=ue.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ge=W.getFrameExtents();if(s.multiply(ge),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ge.x),s.x=r.x*ge.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ge.y),s.y=r.y*ge.y,W.mapSize.y=r.y)),W.map===null||Y===!0||K===!0){let Fe=this.type!==Vn?{minFilter:on,magFilter:on}:{};W.map!==null&&W.map.dispose(),W.map=new Hn(s.x,s.y,Fe),W.map.texture.name=ue.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let Re=W.getViewportCount();for(let Fe=0;Fe<Re;Fe++){let $e=W.getViewport(Fe);a.set(r.x*$e.x,r.y*$e.y,r.x*$e.z,r.y*$e.w),V.viewport(a),W.updateMatrices(ue,Fe),n=W.getFrustum(),y(P,N,W.camera,ue,this.type)}W.isPointLightShadow!==!0&&this.type===Vn&&T(W,N),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,I)};function T(C,P){let N=e.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Hn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,N,f,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,N,d,x,null)}function w(C,P,N,M){let S=null,I=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)S=I;else if(S=N.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let V=S.uuid,Y=P.uuid,K=l[V];K===void 0&&(K={},l[V]=K);let X=K[Y];X===void 0&&(X=S.clone(),K[Y]=X,P.addEventListener("dispose",R)),S=X}if(S.visible=P.visible,S.wireframe=P.wireframe,M===Vn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,N.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=i.properties.get(S);V.light=N}return S}function y(C,P,N,M,S){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Vn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);let Y=e.update(C),K=C.material;if(Array.isArray(K)){let X=Y.groups;for(let $=0,ue=X.length;$<ue;$++){let W=X[$],ge=K[W.materialIndex];if(ge&&ge.visible){let Re=w(C,ge,M,S);C.onBeforeShadow(i,C,P,N,Y,Re,W),i.renderBufferDirect(N,null,Y,Re,C,W),C.onAfterShadow(i,C,P,N,Y,Re,W)}}}else if(K.visible){let X=w(C,K,M,S);C.onBeforeShadow(i,C,P,N,Y,X,null),i.renderBufferDirect(N,null,Y,X,C,null),C.onAfterShadow(i,C,P,N,Y,X,null)}}let V=C.children;for(let Y=0,K=V.length;Y<K;Y++)y(V[Y],P,N,M,S)}function R(C){C.target.removeEventListener("dispose",R);for(let N in l){let M=l[N],S=C.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var ow={[gc]:xc,[yc]:Sc,[vc]:Mc,[xr]:bc,[xc]:gc,[Sc]:yc,[Mc]:vc,[bc]:xr};function lw(i,e){function t(){let L=!1,pe=new Ft,me=null,Ue=new Ft(0,0,0,0);return{setMask:function(de){me!==de&&!L&&(i.colorMask(de,de,de,de),me=de)},setLocked:function(de){L=de},setClear:function(de,ne,ke,Ze,st){st===!0&&(de*=Ze,ne*=Ze,ke*=Ze),pe.set(de,ne,ke,Ze),Ue.equals(pe)===!1&&(i.clearColor(de,ne,ke,Ze),Ue.copy(pe))},reset:function(){L=!1,me=null,Ue.set(-1,0,0,0)}}}function n(){let L=!1,pe=!1,me=null,Ue=null,de=null;return{setReversed:function(ne){if(pe!==ne){let ke=e.get("EXT_clip_control");ne?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),pe=ne;let Ze=de;de=null,this.setClear(Ze)}},getReversed:function(){return pe},setTest:function(ne){ne?oe(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(ne){me!==ne&&!L&&(i.depthMask(ne),me=ne)},setFunc:function(ne){if(pe&&(ne=ow[ne]),Ue!==ne){switch(ne){case gc:i.depthFunc(i.NEVER);break;case xc:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case bc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=ne}},setLocked:function(ne){L=ne},setClear:function(ne){de!==ne&&(pe&&(ne=1-ne),i.clearDepth(ne),de=ne)},reset:function(){L=!1,me=null,Ue=null,de=null,pe=!1}}}function s(){let L=!1,pe=null,me=null,Ue=null,de=null,ne=null,ke=null,Ze=null,st=null;return{setTest:function(ft){L||(ft?oe(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(ft){pe!==ft&&!L&&(i.stencilMask(ft),pe=ft)},setFunc:function(ft,wi,qt){(me!==ft||Ue!==wi||de!==qt)&&(i.stencilFunc(ft,wi,qt),me=ft,Ue=wi,de=qt)},setOp:function(ft,wi,qt){(ne!==ft||ke!==wi||Ze!==qt)&&(i.stencilOp(ft,wi,qt),ne=ft,ke=wi,Ze=qt)},setLocked:function(ft){L=ft},setClear:function(ft){st!==ft&&(i.clearStencil(ft),st=ft)},reset:function(){L=!1,pe=null,me=null,Ue=null,de=null,ne=null,ke=null,Ze=null,st=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],_=null,x=!1,m=null,p=null,T=null,w=null,y=null,R=null,C=null,P=new St(0,0,0),N=0,M=!1,S=null,I=null,V=null,Y=null,K=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ue=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=ue>=1):W.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=ue>=2);let ge=null,Re={},Fe=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),_t=new Ft().fromArray(Fe),yt=new Ft().fromArray($e);function nt(L,pe,me,Ue){let de=new Uint8Array(4),ne=i.createTexture();i.bindTexture(L,ne),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<me;ke++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(pe+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ne}let Z={};Z[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(xr),ee(!1),te(pd),oe(i.CULL_FACE),re(_s);function oe(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Pe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ge(L,pe){return u[L]!==pe?(i.bindFramebuffer(L,pe),u[L]=pe,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function We(L,pe){let me=d,Ue=!1;if(L){me=f.get(pe),me===void 0&&(me=[],f.set(pe,me));let de=L.textures;if(me.length!==de.length||me[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,ke=de.length;ne<ke;ne++)me[ne]=i.COLOR_ATTACHMENT0+ne;me.length=de.length,Ue=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(me)}function gt(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let Ct={[zs]:i.FUNC_ADD,[Vm]:i.FUNC_SUBTRACT,[Gm]:i.FUNC_REVERSE_SUBTRACT};Ct[Wm]=i.MIN,Ct[qm]=i.MAX;let A={[Xm]:i.ZERO,[Ym]:i.ONE,[jm]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[e_]:i.SRC_ALPHA_SATURATE,[Km]:i.DST_COLOR,[Jm]:i.DST_ALPHA,[$m]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[Qm]:i.ONE_MINUS_DST_COLOR,[Zm]:i.ONE_MINUS_DST_ALPHA,[t_]:i.CONSTANT_COLOR,[i_]:i.ONE_MINUS_CONSTANT_COLOR,[n_]:i.CONSTANT_ALPHA,[s_]:i.ONE_MINUS_CONSTANT_ALPHA};function re(L,pe,me,Ue,de,ne,ke,Ze,st,ft){if(L===_s){x===!0&&(Pe(i.BLEND),x=!1);return}if(x===!1&&(oe(i.BLEND),x=!0),L!==Hm){if(L!==m||ft!==M){if((p!==zs||y!==zs)&&(i.blendEquation(i.FUNC_ADD),p=zs,y=zs),ft)switch(L){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _d:i.blendFunc(i.ONE,i.ONE);break;case gd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _d:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,w=null,R=null,C=null,P.set(0,0,0),N=0,m=L,M=ft}return}de=de||pe,ne=ne||me,ke=ke||Ue,(pe!==p||de!==y)&&(i.blendEquationSeparate(Ct[pe],Ct[de]),p=pe,y=de),(me!==T||Ue!==w||ne!==R||ke!==C)&&(i.blendFuncSeparate(A[me],A[Ue],A[ne],A[ke]),T=me,w=Ue,R=ne,C=ke),(Ze.equals(P)===!1||st!==N)&&(i.blendColor(Ze.r,Ze.g,Ze.b,st),P.copy(Ze),N=st),m=L,M=!1}function se(L,pe){L.side===qi?Pe(i.CULL_FACE):oe(i.CULL_FACE);let me=L.side===Hi;pe&&(me=!me),ee(me),L.blending===gr&&L.transparent===!1?re(_s):re(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Ue=L.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),fe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(L){S!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),S=L)}function te(L){L!==km?(oe(i.CULL_FACE),L!==I&&(L===pd?i.cullFace(i.BACK):L===zm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),I=L}function be(L){L!==V&&($&&i.lineWidth(L),V=L)}function fe(L,pe,me){L?(oe(i.POLYGON_OFFSET_FILL),(Y!==pe||K!==me)&&(i.polygonOffset(pe,me),Y=pe,K=me)):Pe(i.POLYGON_OFFSET_FILL)}function ve(L){L?oe(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function ht(L){L===void 0&&(L=i.TEXTURE0+X-1),ge!==L&&(i.activeTexture(L),ge=L)}function Ye(L,pe,me){me===void 0&&(ge===null?me=i.TEXTURE0+X-1:me=ge);let Ue=Re[me];Ue===void 0&&(Ue={type:void 0,texture:void 0},Re[me]=Ue),(Ue.type!==L||Ue.texture!==pe)&&(ge!==me&&(i.activeTexture(me),ge=me),i.bindTexture(L,pe||Z[L]),Ue.type=L,Ue.texture=pe)}function E(){let L=Re[ge];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Be(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ce(L){_t.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),_t.copy(L))}function qe(L){yt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),yt.copy(L))}function Xe(L,pe){let me=l.get(pe);me===void 0&&(me=new WeakMap,l.set(pe,me));let Ue=me.get(L);Ue===void 0&&(Ue=i.getUniformBlockIndex(pe,L.name),me.set(L,Ue))}function Se(L,pe){let Ue=l.get(pe).get(L);c.get(pe)!==Ue&&(i.uniformBlockBinding(pe,Ue,L.__bindingPointIndex),c.set(pe,Ue))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ge=null,Re={},u={},f=new WeakMap,d=[],_=null,x=!1,m=null,p=null,T=null,w=null,y=null,R=null,C=null,P=new St(0,0,0),N=0,M=!1,S=null,I=null,V=null,Y=null,K=null,_t.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Pe,bindFramebuffer:Ge,drawBuffers:We,useProgram:gt,setBlending:re,setMaterial:se,setFlipSided:ee,setCullFace:te,setLineWidth:be,setPolygonOffset:fe,setScissorTest:ve,activeTexture:ht,bindTexture:Ye,unbindTexture:E,compressedTexImage2D:g,compressedTexImage3D:k,texImage2D:Be,texImage3D:he,updateUBOMapping:Xe,uniformBlockBinding:Se,texStorage2D:xe,texStorage3D:Le,texSubImage2D:q,texSubImage3D:ie,compressedTexSubImage2D:J,compressedTexSubImage3D:Te,scissor:Ce,viewport:qe,reset:ut}}function cw(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,g){return d?new OffscreenCanvas(E,g):go("canvas")}function x(E,g,k){let q=1,ie=Ye(E);if((ie.width>k||ie.height>k)&&(q=k/Math.max(ie.width,ie.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let J=Math.floor(q*ie.width),Te=Math.floor(q*ie.height);u===void 0&&(u=_(J,Te));let xe=g?_(J,Te):u;return xe.width=J,xe.height=Te,xe.getContext("2d").drawImage(E,0,0,J,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+J+"x"+Te+")."),xe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,g,k,q,ie=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J=g;if(g===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8)),g===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),g===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8)),g===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),g===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),g===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),g===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),g===i.RGBA){let Te=ie?po:Pt.getTransfer(q);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Te===Ut?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(E,g){let k;return E?g===null||g===Ys||g===Sa?k=i.DEPTH24_STENCIL8:g===Gn?k=i.DEPTH32F_STENCIL8:g===va&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Ys||g===Sa?k=i.DEPTH_COMPONENT24:g===Gn?k=i.DEPTH_COMPONENT32F:g===va&&(k=i.DEPTH_COMPONENT16),k}function R(E,g){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==on&&E.minFilter!==Gi?Math.log2(Math.max(g.width,g.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?g.mipmaps.length:1}function C(E){let g=E.target;g.removeEventListener("dispose",C),N(g),g.isVideoTexture&&h.delete(g)}function P(E){let g=E.target;g.removeEventListener("dispose",P),S(g)}function N(E){let g=n.get(E);if(g.__webglInit===void 0)return;let k=E.source,q=f.get(k);if(q){let ie=q[g.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(E),Object.keys(q).length===0&&f.delete(k)}n.remove(E)}function M(E){let g=n.get(E);i.deleteTexture(g.__webglTexture);let k=E.source,q=f.get(k);delete q[g.__cacheKey],a.memory.textures--}function S(E){let g=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(g.__webglFramebuffer[q]))for(let ie=0;ie<g.__webglFramebuffer[q].length;ie++)i.deleteFramebuffer(g.__webglFramebuffer[q][ie]);else i.deleteFramebuffer(g.__webglFramebuffer[q]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[q])}else{if(Array.isArray(g.__webglFramebuffer))for(let q=0;q<g.__webglFramebuffer.length;q++)i.deleteFramebuffer(g.__webglFramebuffer[q]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let q=0;q<g.__webglColorRenderbuffer.length;q++)g.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[q]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let k=E.textures;for(let q=0,ie=k.length;q<ie;q++){let J=n.get(k[q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(k[q])}n.remove(E)}let I=0;function V(){I=0}function Y(){let E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function K(E){let g=[];return g.push(E.wrapS),g.push(E.wrapT),g.push(E.wrapR||0),g.push(E.magFilter),g.push(E.minFilter),g.push(E.anisotropy),g.push(E.internalFormat),g.push(E.format),g.push(E.type),g.push(E.generateMipmaps),g.push(E.premultiplyAlpha),g.push(E.flipY),g.push(E.unpackAlignment),g.push(E.colorSpace),g.join()}function X(E,g){let k=n.get(E);if(E.isVideoTexture&&ve(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,E,g);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+g)}function $(E,g){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Z(k,E,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+g)}function ue(E,g){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Z(k,E,g);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+g)}function W(E,g){let k=n.get(E);if(E.version>0&&k.__version!==E.version){oe(k,E,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+g)}let ge={[ia]:i.REPEAT,[ks]:i.CLAMP_TO_EDGE,[Gl]:i.MIRRORED_REPEAT},Re={[on]:i.NEAREST,[f_]:i.NEAREST_MIPMAP_NEAREST,[Go]:i.NEAREST_MIPMAP_LINEAR,[Gi]:i.LINEAR,[Ac]:i.LINEAR_MIPMAP_NEAREST,[Xs]:i.LINEAR_MIPMAP_LINEAR},Fe={[g_]:i.NEVER,[M_]:i.ALWAYS,[x_]:i.LESS,[Pd]:i.LEQUAL,[y_]:i.EQUAL,[S_]:i.GEQUAL,[v_]:i.GREATER,[b_]:i.NOTEQUAL};function $e(E,g){if(g.type===Gn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===Gi||g.magFilter===Ac||g.magFilter===Go||g.magFilter===Xs||g.minFilter===Gi||g.minFilter===Ac||g.minFilter===Go||g.minFilter===Xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ge[g.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ge[g.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ge[g.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Re[g.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Re[g.minFilter]),g.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Fe[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===on||g.minFilter!==Go&&g.minFilter!==Xs||g.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function _t(E,g){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,g.addEventListener("dispose",C));let q=g.source,ie=f.get(q);ie===void 0&&(ie={},f.set(q,ie));let J=K(g);if(J!==E.__cacheKey){ie[J]===void 0&&(ie[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ie[J].usedTimes++;let Te=ie[E.__cacheKey];Te!==void 0&&(ie[E.__cacheKey].usedTimes--,Te.usedTimes===0&&M(g)),E.__cacheKey=J,E.__webglTexture=ie[J].texture}return k}function yt(E,g,k){return Math.floor(Math.floor(E/k)/g)}function nt(E,g,k,q){let J=E.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,k,q,g.data);else{J.sort((he,Ce)=>he.start-Ce.start);let Te=0;for(let he=1;he<J.length;he++){let Ce=J[Te],qe=J[he],Xe=Ce.start+Ce.count,Se=yt(qe.start,g.width,4),ut=yt(Ce.start,g.width,4);qe.start<=Xe+1&&Se===ut&&yt(qe.start+qe.count-1,g.width,4)===Se?Ce.count=Math.max(Ce.count,qe.start+qe.count-Ce.start):(++Te,J[Te]=qe)}J.length=Te+1;let xe=i.getParameter(i.UNPACK_ROW_LENGTH),Le=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let he=0,Ce=J.length;he<Ce;he++){let qe=J[he],Xe=Math.floor(qe.start/4),Se=Math.ceil(qe.count/4),ut=Xe%g.width,L=Math.floor(Xe/g.width),pe=Se,me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,ut,L,pe,me,k,q,g.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function Z(E,g,k){let q=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(q=i.TEXTURE_3D);let ie=_t(E,g),J=g.source;t.bindTexture(q,E.__webglTexture,i.TEXTURE0+k);let Te=n.get(J);if(J.version!==Te.__version||ie===!0){t.activeTexture(i.TEXTURE0+k);let xe=Pt.getPrimaries(Pt.workingColorSpace),Le=g.colorSpace===xs?null:Pt.getPrimaries(g.colorSpace),Be=g.colorSpace===xs||xe===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let he=x(g.image,!1,s.maxTextureSize);he=ht(g,he);let Ce=r.convert(g.format,g.colorSpace),qe=r.convert(g.type),Xe=w(g.internalFormat,Ce,qe,g.colorSpace,g.isVideoTexture);$e(q,g);let Se,ut=g.mipmaps,L=g.isVideoTexture!==!0,pe=Te.__version===void 0||ie===!0,me=J.dataReady,Ue=R(g,he);if(g.isDepthTexture)Xe=y(g.format===Ma,g.type),pe&&(L?t.texStorage2D(i.TEXTURE_2D,1,Xe,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Xe,he.width,he.height,0,Ce,qe,null));else if(g.isDataTexture)if(ut.length>0){L&&pe&&t.texStorage2D(i.TEXTURE_2D,Ue,Xe,ut[0].width,ut[0].height);for(let de=0,ne=ut.length;de<ne;de++)Se=ut[de],L?me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Se.width,Se.height,Ce,qe,Se.data):t.texImage2D(i.TEXTURE_2D,de,Xe,Se.width,Se.height,0,Ce,qe,Se.data);g.generateMipmaps=!1}else L?(pe&&t.texStorage2D(i.TEXTURE_2D,Ue,Xe,he.width,he.height),me&&nt(g,he,Ce,qe)):t.texImage2D(i.TEXTURE_2D,0,Xe,he.width,he.height,0,Ce,qe,he.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){L&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Xe,ut[0].width,ut[0].height,he.depth);for(let de=0,ne=ut.length;de<ne;de++)if(Se=ut[de],g.format!==hn)if(Ce!==null)if(L){if(me)if(g.layerUpdates.size>0){let ke=Od(Se.width,Se.height,g.format,g.type);for(let Ze of g.layerUpdates){let st=Se.data.subarray(Ze*ke/Se.data.BYTES_PER_ELEMENT,(Ze+1)*ke/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ze,Se.width,Se.height,1,Ce,st)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Se.width,Se.height,he.depth,Ce,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Xe,Se.width,Se.height,he.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Se.width,Se.height,he.depth,Ce,qe,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Xe,Se.width,Se.height,he.depth,0,Ce,qe,Se.data)}else{L&&pe&&t.texStorage2D(i.TEXTURE_2D,Ue,Xe,ut[0].width,ut[0].height);for(let de=0,ne=ut.length;de<ne;de++)Se=ut[de],g.format!==hn?Ce!==null?L?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Se.width,Se.height,Ce,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Xe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Se.width,Se.height,Ce,qe,Se.data):t.texImage2D(i.TEXTURE_2D,de,Xe,Se.width,Se.height,0,Ce,qe,Se.data)}else if(g.isDataArrayTexture)if(L){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Xe,he.width,he.height,he.depth),me)if(g.layerUpdates.size>0){let de=Od(he.width,he.height,g.format,g.type);for(let ne of g.layerUpdates){let ke=he.data.subarray(ne*de/he.data.BYTES_PER_ELEMENT,(ne+1)*de/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,he.width,he.height,1,Ce,qe,ke)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ce,qe,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,he.width,he.height,he.depth,0,Ce,qe,he.data);else if(g.isData3DTexture)L?(pe&&t.texStorage3D(i.TEXTURE_3D,Ue,Xe,he.width,he.height,he.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ce,qe,he.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,he.width,he.height,he.depth,0,Ce,qe,he.data);else if(g.isFramebufferTexture){if(pe)if(L)t.texStorage2D(i.TEXTURE_2D,Ue,Xe,he.width,he.height);else{let de=he.width,ne=he.height;for(let ke=0;ke<Ue;ke++)t.texImage2D(i.TEXTURE_2D,ke,Xe,de,ne,0,Ce,qe,null),de>>=1,ne>>=1}}else if(ut.length>0){if(L&&pe){let de=Ye(ut[0]);t.texStorage2D(i.TEXTURE_2D,Ue,Xe,de.width,de.height)}for(let de=0,ne=ut.length;de<ne;de++)Se=ut[de],L?me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ce,qe,Se):t.texImage2D(i.TEXTURE_2D,de,Xe,Ce,qe,Se);g.generateMipmaps=!1}else if(L){if(pe){let de=Ye(he);t.texStorage2D(i.TEXTURE_2D,Ue,Xe,de.width,de.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,qe,he)}else t.texImage2D(i.TEXTURE_2D,0,Xe,Ce,qe,he);m(g)&&p(q),Te.__version=J.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function oe(E,g,k){if(g.image.length!==6)return;let q=_t(E,g),ie=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let J=n.get(ie);if(ie.version!==J.__version||q===!0){t.activeTexture(i.TEXTURE0+k);let Te=Pt.getPrimaries(Pt.workingColorSpace),xe=g.colorSpace===xs?null:Pt.getPrimaries(g.colorSpace),Le=g.colorSpace===xs||Te===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Be=g.isCompressedTexture||g.image[0].isCompressedTexture,he=g.image[0]&&g.image[0].isDataTexture,Ce=[];for(let ne=0;ne<6;ne++)!Be&&!he?Ce[ne]=x(g.image[ne],!0,s.maxCubemapSize):Ce[ne]=he?g.image[ne].image:g.image[ne],Ce[ne]=ht(g,Ce[ne]);let qe=Ce[0],Xe=r.convert(g.format,g.colorSpace),Se=r.convert(g.type),ut=w(g.internalFormat,Xe,Se,g.colorSpace),L=g.isVideoTexture!==!0,pe=J.__version===void 0||q===!0,me=ie.dataReady,Ue=R(g,qe);$e(i.TEXTURE_CUBE_MAP,g);let de;if(Be){L&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ut,qe.width,qe.height);for(let ne=0;ne<6;ne++){de=Ce[ne].mipmaps;for(let ke=0;ke<de.length;ke++){let Ze=de[ke];g.format!==hn?Xe!==null?L?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,0,0,Ze.width,Ze.height,Xe,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,ut,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,0,0,Ze.width,Ze.height,Xe,Se,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,ut,Ze.width,Ze.height,0,Xe,Se,Ze.data)}}}else{if(de=g.mipmaps,L&&pe){de.length>0&&Ue++;let ne=Ye(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ut,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(he){L?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ce[ne].width,Ce[ne].height,Xe,Se,Ce[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ut,Ce[ne].width,Ce[ne].height,0,Xe,Se,Ce[ne].data);for(let ke=0;ke<de.length;ke++){let st=de[ke].image[ne].image;L?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,0,0,st.width,st.height,Xe,Se,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,ut,st.width,st.height,0,Xe,Se,st.data)}}else{L?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Xe,Se,Ce[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ut,Xe,Se,Ce[ne]);for(let ke=0;ke<de.length;ke++){let Ze=de[ke];L?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,0,0,Xe,Se,Ze.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,ut,Xe,Se,Ze.image[ne])}}}m(g)&&p(i.TEXTURE_CUBE_MAP),J.__version=ie.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function Pe(E,g,k,q,ie,J){let Te=r.convert(k.format,k.colorSpace),xe=r.convert(k.type),Le=w(k.internalFormat,Te,xe,k.colorSpace),Be=n.get(g),he=n.get(k);if(he.__renderTarget=g,!Be.__hasExternalTextures){let Ce=Math.max(1,g.width>>J),qe=Math.max(1,g.height>>J);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,J,Le,Ce,qe,g.depth,0,Te,xe,null):t.texImage2D(ie,J,Le,Ce,qe,0,Te,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),fe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ie,he.__webglTexture,0,be(g)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,ie,he.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(E,g,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),g.depthBuffer){let q=g.depthTexture,ie=q&&q.isDepthTexture?q.type:null,J=y(g.stencilBuffer,ie),Te=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=be(g);fe(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,J,g.width,g.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,J,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,J,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,E)}else{let q=g.textures;for(let ie=0;ie<q.length;ie++){let J=q[ie],Te=r.convert(J.format,J.colorSpace),xe=r.convert(J.type),Le=w(J.internalFormat,Te,xe,J.colorSpace),Be=be(g);k&&fe(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Le,g.width,g.height):fe(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Le,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Le,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(E,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(g.depthTexture);q.__renderTarget=g,(!q.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),X(g.depthTexture,0);let ie=q.__webglTexture,J=be(g);if(g.depthTexture.format===na)fe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(g.depthTexture.format===Ma)fe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function gt(E){let g=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==E.depthTexture){let q=E.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),q){let ie=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,q.removeEventListener("dispose",ie)};q.addEventListener("dispose",ie),g.__depthDisposeCallback=ie}g.__boundDepthTexture=q}if(E.depthTexture&&!g.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let q=E.texture.mipmaps;q&&q.length>0?We(g.__webglFramebuffer[0],E):We(g.__webglFramebuffer,E)}else if(k){g.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[q]),g.__webglDepthbuffer[q]===void 0)g.__webglDepthbuffer[q]=i.createRenderbuffer(),Ge(g.__webglDepthbuffer[q],E,!1);else{let ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=g.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,J)}}else{let q=E.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Ge(g.__webglDepthbuffer,E,!1);else{let ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(E,g,k){let q=n.get(E);g!==void 0&&Pe(q.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&gt(E)}function A(E){let g=E.texture,k=n.get(E),q=n.get(g);E.addEventListener("dispose",P);let ie=E.textures,J=E.isWebGLCubeRenderTarget===!0,Te=ie.length>1;if(Te||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=g.version,a.memory.textures++),J){k.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer[xe]=[];for(let Le=0;Le<g.mipmaps.length;Le++)k.__webglFramebuffer[xe][Le]=i.createFramebuffer()}else k.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer=[];for(let xe=0;xe<g.mipmaps.length;xe++)k.__webglFramebuffer[xe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Te)for(let xe=0,Le=ie.length;xe<Le;xe++){let Be=n.get(ie[xe]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&fe(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xe=0;xe<ie.length;xe++){let Le=ie[xe];k.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[xe]);let Be=r.convert(Le.format,Le.colorSpace),he=r.convert(Le.type),Ce=w(Le.internalFormat,Be,he,Le.colorSpace,E.isXRRenderTarget===!0),qe=be(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Ce,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,k.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),$e(i.TEXTURE_CUBE_MAP,g);for(let xe=0;xe<6;xe++)if(g.mipmaps&&g.mipmaps.length>0)for(let Le=0;Le<g.mipmaps.length;Le++)Pe(k.__webglFramebuffer[xe][Le],E,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le);else Pe(k.__webglFramebuffer[xe],E,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(g)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let xe=0,Le=ie.length;xe<Le;xe++){let Be=ie[xe],he=n.get(Be),Ce=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ce=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,he.__webglTexture),$e(Ce,Be),Pe(k.__webglFramebuffer,E,Be,i.COLOR_ATTACHMENT0+xe,Ce,0),m(Be)&&p(Ce)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,q.__webglTexture),$e(xe,g),g.mipmaps&&g.mipmaps.length>0)for(let Le=0;Le<g.mipmaps.length;Le++)Pe(k.__webglFramebuffer[Le],E,g,i.COLOR_ATTACHMENT0,xe,Le);else Pe(k.__webglFramebuffer,E,g,i.COLOR_ATTACHMENT0,xe,0);m(g)&&p(xe),t.unbindTexture()}E.depthBuffer&&gt(E)}function re(E){let g=E.textures;for(let k=0,q=g.length;k<q;k++){let ie=g[k];if(m(ie)){let J=T(E),Te=n.get(ie).__webglTexture;t.bindTexture(J,Te),p(J),t.unbindTexture()}}}let se=[],ee=[];function te(E){if(E.samples>0){if(fe(E)===!1){let g=E.textures,k=E.width,q=E.height,ie=i.COLOR_BUFFER_BIT,J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(E),xe=g.length>1;if(xe)for(let Be=0;Be<g.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Le=E.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Be=0;Be<g.length;Be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Be]);let he=n.get(g[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,k,q,0,0,k,q,ie,i.NEAREST),c===!0&&(se.length=0,ee.length=0,se.push(i.COLOR_ATTACHMENT0+Be),E.depthBuffer&&E.resolveDepthBuffer===!1&&(se.push(J),ee.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Be=0;Be<g.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Be]);let he=n.get(g[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let g=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function be(E){return Math.min(s.maxSamples,E.samples)}function fe(E){let g=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function ve(E){let g=a.render.frame;h.get(E)!==g&&(h.set(E,g),E.update())}function ht(E,g){let k=E.colorSpace,q=E.format,ie=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==yr&&k!==xs&&(Pt.getTransfer(k)===Ut?(q!==hn||ie!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),g}function Ye(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=V,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=ue,this.setTextureCube=W,this.rebindTextures=Ct,this.setupRenderTarget=A,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=fe}function hw(i,e){function t(n,s=xs){let r,a=Pt.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Md)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bd)return i.BYTE;if(n===Sd)return i.SHORT;if(n===va)return i.UNSIGNED_SHORT;if(n===Cc)return i.INT;if(n===Ys)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===ba)return i.HALF_FLOAT;if(n===Ed)return i.ALPHA;if(n===Td)return i.RGB;if(n===hn)return i.RGBA;if(n===na)return i.DEPTH_COMPONENT;if(n===Ma)return i.DEPTH_STENCIL;if(n===Ad)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===Cd)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===Wo||n===qo||n===Xo||n===Yo)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Uc||n===Nc||n===Oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===kc||n===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===kc)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===jc||n===$c||n===Jc||n===Zc||n===Kc||n===Qc||n===eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===th||n===ih||n===nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===th)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===rh||n===ah||n===oh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ah)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dw=`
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

}`,Jd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qi({vertexShader:uw,fragmentShader:dw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bi(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends ps{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,_=null,x=typeof XRWebGLBinding<"u",m=new Jd,p={},T=t.getContextAttributes(),w=null,y=null,R=[],C=[],P=new Me,N=null,M=new di;M.viewport=new Ft;let S=new di;S.viewport=new Ft;let I=[M,S],V=new pc,Y=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=R[Z];return oe===void 0&&(oe=new la,R[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=R[Z];return oe===void 0&&(oe=new la,R[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=R[Z];return oe===void 0&&(oe=new la,R[Z]=oe),oe.getHandSpace()};function X(Z){let oe=C.indexOf(Z.inputSource);if(oe===-1)return;let Pe=R[oe];Pe!==void 0&&(Pe.update(Z.inputSource,Z.frame,l||a),Pe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function $(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ue);for(let Z=0;Z<R.length;Z++){let oe=C[Z];oe!==null&&(C[Z]=null,R[Z].disconnect(oe))}Y=null,K=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(w),d=null,f=null,u=null,s=null,y=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ue),T.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ge=null,We=null;T.depth&&(We=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=T.stencil?Ma:na,Ge=T.stencil?Sa:Ys);let gt={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(gt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Hn(f.textureWidth,f.textureHeight,{format:hn,type:An,depthTexture:new To(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Pe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Hn(d.framebufferWidth,d.framebufferHeight,{format:hn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(Z){for(let oe=0;oe<Z.removed.length;oe++){let Pe=Z.removed[oe],Ge=C.indexOf(Pe);Ge>=0&&(C[Ge]=null,R[Ge].disconnect(Pe))}for(let oe=0;oe<Z.added.length;oe++){let Pe=Z.added[oe],Ge=C.indexOf(Pe);if(Ge===-1){for(let gt=0;gt<R.length;gt++)if(gt>=C.length){C.push(Pe),Ge=gt;break}else if(C[gt]===null){C[gt]=Pe,Ge=gt;break}if(Ge===-1)break}let We=R[Ge];We&&We.connect(Pe)}}let W=new U,ge=new U;function Re(Z,oe,Pe){W.setFromMatrixPosition(oe.matrixWorld),ge.setFromMatrixPosition(Pe.matrixWorld);let Ge=W.distanceTo(ge),We=oe.projectionMatrix.elements,gt=Pe.projectionMatrix.elements,Ct=We[14]/(We[10]-1),A=We[14]/(We[10]+1),re=(We[9]+1)/We[5],se=(We[9]-1)/We[5],ee=(We[8]-1)/We[0],te=(gt[8]+1)/gt[0],be=Ct*ee,fe=Ct*te,ve=Ge/(-ee+te),ht=ve*-ee;if(oe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ht),Z.translateZ(ve),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),We[10]===-1)Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ye=Ct+ve,E=A+ve,g=be-ht,k=fe+(Ge-ht),q=re*A/E*Ye,ie=se*A/E*Ye;Z.projectionMatrix.makePerspective(g,k,q,ie,Ye,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Fe(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let oe=Z.near,Pe=Z.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),V.near=S.near=M.near=oe,V.far=S.far=M.far=Pe,(Y!==V.near||K!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),Y=V.near,K=V.far),V.layers.mask=Z.layers.mask|6,M.layers.mask=V.layers.mask&3,S.layers.mask=V.layers.mask&5;let Ge=Z.parent,We=V.cameras;Fe(V,Ge);for(let gt=0;gt<We.length;gt++)Fe(We[gt],Ge);We.length===2?Re(V,M,S):V.projectionMatrix.copy(M.projectionMatrix),$e(Z,V,Ge)};function $e(Z,oe,Pe){Pe===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(Pe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=_o*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Z){return p[Z]};let _t=null;function yt(Z,oe){if(h=oe.getViewerPose(l||a),_=oe,h!==null){let Pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ge=!1;Pe.length!==V.cameras.length&&(V.cameras.length=0,Ge=!0);for(let A=0;A<Pe.length;A++){let re=Pe[A],se=null;if(d!==null)se=d.getViewport(re);else{let te=u.getViewSubImage(f,re);se=te.viewport,A===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let ee=I[A];ee===void 0&&(ee=new di,ee.layers.enable(A),ee.viewport=new Ft,I[A]=ee),ee.matrix.fromArray(re.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(re.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(se.x,se.y,se.width,se.height),A===0&&(V.matrix.copy(ee.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ge===!0&&V.cameras.push(ee)}let We=s.enabledFeatures;if(We&&We.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let A=u.getDepthInformation(Pe[0]);A&&A.isValid&&A.texture&&m.init(A,s.renderState)}if(We&&We.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let A=0;A<Pe.length;A++){let re=Pe[A].camera;if(re){let se=p[re];se||(se=new Ao,p[re]=se);let ee=u.getCameraImage(re);se.sourceTexture=ee}}}}for(let Pe=0;Pe<R.length;Pe++){let Ge=C[Pe],We=R[Pe];Ge!==null&&We!==void 0&&We.update(Ge,oe,l||a)}_t&&_t(Z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),_=null}let nt=new i0;nt.setAnimationLoop(yt),this.setAnimationLoop=function(Z){_t=Z},this.dispose=function(){}}},Ar=new Ki,fw=new Xt;function pw(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ld(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,w,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,T,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Hi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Hi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),w=T.envMap,y=T.envMapRotation;w&&(m.envMap.value=w,Ar.copy(y),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),m.envMapRotation.value.setFromMatrix4(fw.makeRotationFromEuler(Ar)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,T,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mw(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,w){let y=w.program;n.uniformBlockBinding(T,y)}function l(T,w){let y=s[T.id];y===void 0&&(_(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",m));let R=w.program;n.updateUBOMapping(T,R);let C=e.render.frame;r[T.id]!==C&&(f(T),r[T.id]=C)}function h(T){let w=u();T.__bindingPointIndex=w;let y=i.createBuffer(),R=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let w=s[T.id],y=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let C=0,P=y.length;C<P;C++){let N=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,S=N.length;M<S;M++){let I=N[M];if(d(I,C,M,R)===!0){let V=I.__offset,Y=Array.isArray(I.value)?I.value:[I.value],K=0;for(let X=0;X<Y.length;X++){let $=Y[X],ue=x($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,V+K,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,K),K+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,w,y,R){let C=T.value,P=w+"_"+y;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{let N=R[P];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return R[P]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function _(T){let w=T.uniforms,y=0,R=16;for(let P=0,N=w.length;P<N;P++){let M=Array.isArray(w[P])?w[P]:[w[P]];for(let S=0,I=M.length;S<I;S++){let V=M[S],Y=Array.isArray(V.value)?V.value:[V.value];for(let K=0,X=Y.length;K<X;K++){let $=Y[K],ue=x($),W=y%R,ge=W%ue.boundary,Re=W+ge;y+=ge,Re!==0&&R-Re<ue.storage&&(y+=R-Re),V.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=ue.storage}}}let C=y%R;return C>0&&(y+=R-C),T.__size=y,T.__cache={},this}function x(T){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=48,w.storage=48):T.isMatrix4?(w.boundary=64,w.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),w}function m(T){let w=T.target;w.removeEventListener("dispose",m);let y=a.indexOf(w.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var dh=class{constructor(e={}){let{canvas:t=w_(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,T=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=vi;let C=0,P=0,N=null,M=-1,S=null,I=new Ft,V=new Ft,Y=null,K=new St(0),X=0,$=t.width,ue=t.height,W=1,ge=null,Re=null,Fe=new Ft(0,0,$,ue),$e=new Ft(0,0,$,ue),_t=!1,yt=new ca,nt=!1,Z=!1,oe=new Xt,Pe=new U,Ge=new Ft,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Ct(){return N===null?W:1}let A=n;function re(v,B){return t.getContext(v,B)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mc}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",de,!1),A===null){let B="webgl2";if(A=re(B,v),A===null)throw re(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let se,ee,te,be,fe,ve,ht,Ye,E,g,k,q,ie,J,Te,xe,Le,Be,he,Ce,qe,Xe,Se,ut;function L(){se=new LS(A),se.init(),Xe=new hw(A,se),ee=new TS(A,se,e,Xe),te=new lw(A,se),ee.reversedDepthBuffer&&f&&te.buffers.depth.setReversed(!0),be=new NS(A),fe=new $M,ve=new cw(A,se,te,fe,ee,Xe,be),ht=new CS(y),Ye=new DS(y),E=new Vv(A),Se=new wS(A,E),g=new FS(A,E,be,Se),k=new BS(A,g,E,be),he=new OS(A,ee,ve),xe=new AS(fe),q=new jM(y,ht,Ye,se,ee,Se,xe),ie=new pw(y,fe),J=new ZM,Te=new nw(se),Be=new MS(y,ht,Ye,te,k,d,c),Le=new aw(y,k,ee),ut=new mw(A,be,ee,te),Ce=new ES(A,se,be),qe=new US(A,se,be),be.programs=q.programs,y.capabilities=ee,y.extensions=se,y.properties=fe,y.renderLists=J,y.shadowMap=Le,y.state=te,y.info=be}L();let pe=new Zd(y,A);this.xr=pe,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let v=se.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=se.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(v){v!==void 0&&(W=v,this.setSize($,ue,!1))},this.getSize=function(v){return v.set($,ue)},this.setSize=function(v,B,F=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=v,ue=B,t.width=Math.floor(v*W),t.height=Math.floor(B*W),F===!0&&(t.style.width=v+"px",t.style.height=B+"px"),this.setViewport(0,0,v,B)},this.getDrawingBufferSize=function(v){return v.set($*W,ue*W).floor()},this.setDrawingBufferSize=function(v,B,F){$=v,ue=B,W=F,t.width=Math.floor(v*F),t.height=Math.floor(B*F),this.setViewport(0,0,v,B)},this.getCurrentViewport=function(v){return v.copy(I)},this.getViewport=function(v){return v.copy(Fe)},this.setViewport=function(v,B,F,z){v.isVector4?Fe.set(v.x,v.y,v.z,v.w):Fe.set(v,B,F,z),te.viewport(I.copy(Fe).multiplyScalar(W).round())},this.getScissor=function(v){return v.copy($e)},this.setScissor=function(v,B,F,z){v.isVector4?$e.set(v.x,v.y,v.z,v.w):$e.set(v,B,F,z),te.scissor(V.copy($e).multiplyScalar(W).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(v){te.setScissorTest(_t=v)},this.setOpaqueSort=function(v){ge=v},this.setTransparentSort=function(v){Re=v},this.getClearColor=function(v){return v.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(v=!0,B=!0,F=!0){let z=0;if(v){let O=!1;if(N!==null){let ce=N.texture.format;O=ce===Lc||ce===Dc||ce===Ic}if(O){let ce=N.texture.type,Ee=ce===An||ce===Ys||ce===va||ce===Sa||ce===Rc||ce===Pc,Ve=Be.getClearColor(),Ne=Be.getClearAlpha(),lt=Ve.r,ct=Ve.g,Je=Ve.b;Ee?(_[0]=lt,_[1]=ct,_[2]=Je,_[3]=Ne,A.clearBufferuiv(A.COLOR,0,_)):(x[0]=lt,x[1]=ct,x[2]=Je,x[3]=Ne,A.clearBufferiv(A.COLOR,0,x))}else z|=A.COLOR_BUFFER_BIT}B&&(z|=A.DEPTH_BUFFER_BIT),F&&(z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Be.dispose(),J.dispose(),Te.dispose(),fe.dispose(),ht.dispose(),Ye.dispose(),k.dispose(),Se.dispose(),ut.dispose(),q.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",qt),pe.removeEventListener("sessionend",Nn),bn.stop()};function me(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let v=be.autoReset,B=Le.enabled,F=Le.autoUpdate,z=Le.needsUpdate,O=Le.type;L(),be.autoReset=v,Le.enabled=B,Le.autoUpdate=F,Le.needsUpdate=z,Le.type=O}function de(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ne(v){let B=v.target;B.removeEventListener("dispose",ne),ke(B)}function ke(v){Ze(v),fe.remove(v)}function Ze(v){let B=fe.get(v).programs;B!==void 0&&(B.forEach(function(F){q.releaseProgram(F)}),v.isShaderMaterial&&q.releaseShaderCache(v))}this.renderBufferDirect=function(v,B,F,z,O,ce){B===null&&(B=We);let Ee=O.isMesh&&O.matrixWorld.determinant()<0,Ve=H(v,B,F,z,O);te.setMaterial(z,Ee);let Ne=F.index,lt=1;if(z.wireframe===!0){if(Ne=g.getWireframeAttribute(F),Ne===void 0)return;lt=2}let ct=F.drawRange,Je=F.attributes.position,mt=ct.start*lt,Tt=(ct.start+ct.count)*lt;ce!==null&&(mt=Math.max(mt,ce.start*lt),Tt=Math.min(Tt,(ce.start+ce.count)*lt)),Ne!==null?(mt=Math.max(mt,0),Tt=Math.min(Tt,Ne.count)):Je!=null&&(mt=Math.max(mt,0),Tt=Math.min(Tt,Je.count));let zt=Tt-mt;if(zt<0||zt===1/0)return;Se.setup(O,z,Ve,F,Ne);let Nt,Dt=Ce;if(Ne!==null&&(Nt=E.get(Ne),Dt=qe,Dt.setIndex(Nt)),O.isMesh)z.wireframe===!0?(te.setLineWidth(z.wireframeLinewidth*Ct()),Dt.setMode(A.LINES)):Dt.setMode(A.TRIANGLES);else if(O.isLine){let it=z.linewidth;it===void 0&&(it=1),te.setLineWidth(it*Ct()),O.isLineSegments?Dt.setMode(A.LINES):O.isLineLoop?Dt.setMode(A.LINE_LOOP):Dt.setMode(A.LINE_STRIP)}else O.isPoints?Dt.setMode(A.POINTS):O.isSprite&&Dt.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)sa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Dt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let it=O._multiDrawStarts,At=O._multiDrawCounts,Oe=O._multiDrawCount,Ei=Ne?E.get(Ne).bytesPerElement:1,as=fe.get(z).currentProgram.getUniforms();for(let ii=0;ii<Oe;ii++)as.setValue(A,"_gl_DrawID",ii),Dt.render(it[ii]/Ei,At[ii])}else if(O.isInstancedMesh)Dt.renderInstances(mt,zt,O.count);else if(F.isInstancedBufferGeometry){let it=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,At=Math.min(F.instanceCount,it);Dt.renderInstances(mt,zt,At)}else Dt.render(mt,zt)};function st(v,B,F){v.transparent===!0&&v.side===qi&&v.forceSinglePass===!1?(v.side=Hi,v.needsUpdate=!0,Sn(v,B,F),v.side=fs,v.needsUpdate=!0,Sn(v,B,F),v.side=qi):Sn(v,B,F)}this.compile=function(v,B,F=null){F===null&&(F=v),p=Te.get(F),p.init(B),w.push(p),F.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),v!==F&&v.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let z=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ce=O.material;if(ce)if(Array.isArray(ce))for(let Ee=0;Ee<ce.length;Ee++){let Ve=ce[Ee];st(Ve,F,O),z.add(Ve)}else st(ce,F,O),z.add(ce)}),p=w.pop(),z},this.compileAsync=function(v,B,F=null){let z=this.compile(v,B,F);return new Promise(O=>{function ce(){if(z.forEach(function(Ee){fe.get(Ee).currentProgram.isReady()&&z.delete(Ee)}),z.size===0){O(v);return}setTimeout(ce,10)}se.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let ft=null;function wi(v){ft&&ft(v)}function qt(){bn.stop()}function Nn(){bn.start()}let bn=new i0;bn.setAnimationLoop(wi),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(v){ft=v,pe.setAnimationLoop(v),v===null?bn.stop():bn.start()},pe.addEventListener("sessionstart",qt),pe.addEventListener("sessionend",Nn),this.render=function(v,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(B),B=pe.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,B,N),p=Te.get(v,w.length),p.init(B),w.push(p),oe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),yt.setFromProjectionMatrix(oe,Tn,B.reversedDepth),Z=this.localClippingEnabled,nt=xe.init(this.clippingPlanes,Z),m=J.get(v,T.length),m.init(),T.push(m),pe.enabled===!0&&pe.isPresenting===!0){let ce=y.xr.getDepthSensingMesh();ce!==null&&hr(ce,B,-1/0,y.sortObjects)}hr(v,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ge,Re),gt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,gt&&Be.addToRenderList(m,v),this.info.render.frame++,nt===!0&&xe.beginShadows();let F=p.state.shadowsArray;Le.render(F,v,B),nt===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,O=m.transmissive;if(p.setupLights(),B.isArrayCamera){let ce=B.cameras;if(O.length>0)for(let Ee=0,Ve=ce.length;Ee<Ve;Ee++){let Ne=ce[Ee];On(z,O,v,Ne)}gt&&Be.render(v);for(let Ee=0,Ve=ce.length;Ee<Ve;Ee++){let Ne=ce[Ee];ur(m,v,Ne,Ne.viewport)}}else O.length>0&&On(z,O,v,B),gt&&Be.render(v),ur(m,v,B);N!==null&&P===0&&(ve.updateMultisampleRenderTarget(N),ve.updateRenderTargetMipmap(N)),v.isScene===!0&&v.onAfterRender(y,v,B),Se.resetDefaultState(),M=-1,S=null,w.pop(),w.length>0?(p=w[w.length-1],nt===!0&&xe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function hr(v,B,F,z){if(v.visible===!1)return;if(v.layers.test(B.layers)){if(v.isGroup)F=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(B);else if(v.isLight)p.pushLight(v),v.castShadow&&p.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||yt.intersectsSprite(v)){z&&Ge.setFromMatrixPosition(v.matrixWorld).applyMatrix4(oe);let Ee=k.update(v),Ve=v.material;Ve.visible&&m.push(v,Ee,Ve,F,Ge.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||yt.intersectsObject(v))){let Ee=k.update(v),Ve=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ge.copy(v.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ge.copy(Ee.boundingSphere.center)),Ge.applyMatrix4(v.matrixWorld).applyMatrix4(oe)),Array.isArray(Ve)){let Ne=Ee.groups;for(let lt=0,ct=Ne.length;lt<ct;lt++){let Je=Ne[lt],mt=Ve[Je.materialIndex];mt&&mt.visible&&m.push(v,Ee,mt,F,Ge.z,Je)}}else Ve.visible&&m.push(v,Ee,Ve,F,Ge.z,null)}}let ce=v.children;for(let Ee=0,Ve=ce.length;Ee<Ve;Ee++)hr(ce[Ee],B,F,z)}function ur(v,B,F,z){let O=v.opaque,ce=v.transmissive,Ee=v.transparent;p.setupLightsView(F),nt===!0&&xe.setGlobalState(y.clippingPlanes,F),z&&te.viewport(I.copy(z)),O.length>0&&Bn(O,B,F),ce.length>0&&Bn(ce,B,F),Ee.length>0&&Bn(Ee,B,F),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function On(v,B,F,z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new Hn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ba:An,minFilter:Xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let ce=p.state.transmissionRenderTarget[z.id],Ee=z.viewport||I;ce.setSize(Ee.z*y.transmissionResolutionScale,Ee.w*y.transmissionResolutionScale);let Ve=y.getRenderTarget(),Ne=y.getActiveCubeFace(),lt=y.getActiveMipmapLevel();y.setRenderTarget(ce),y.getClearColor(K),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),gt&&Be.render(F);let ct=y.toneMapping;y.toneMapping=gs;let Je=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),nt===!0&&xe.setGlobalState(y.clippingPlanes,z),Bn(v,F,z),ve.updateMultisampleRenderTarget(ce),ve.updateRenderTargetMipmap(ce),se.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Tt=0,zt=B.length;Tt<zt;Tt++){let Nt=B[Tt],Dt=Nt.object,it=Nt.geometry,At=Nt.material,Oe=Nt.group;if(At.side===qi&&Dt.layers.test(z.layers)){let Ei=At.side;At.side=Hi,At.needsUpdate=!0,Vr(Dt,F,z,it,At,Oe),At.side=Ei,At.needsUpdate=!0,mt=!0}}mt===!0&&(ve.updateMultisampleRenderTarget(ce),ve.updateRenderTargetMipmap(ce))}y.setRenderTarget(Ve,Ne,lt),y.setClearColor(K,X),Je!==void 0&&(z.viewport=Je),y.toneMapping=ct}function Bn(v,B,F){let z=B.isScene===!0?B.overrideMaterial:null;for(let O=0,ce=v.length;O<ce;O++){let Ee=v[O],Ve=Ee.object,Ne=Ee.geometry,lt=Ee.group,ct=Ee.material;ct.allowOverride===!0&&z!==null&&(ct=z),Ve.layers.test(F.layers)&&Vr(Ve,B,F,Ne,ct,lt)}}function Vr(v,B,F,z,O,ce){v.onBeforeRender(y,B,F,z,O,ce),v.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(y,B,F,z,v,ce),O.transparent===!0&&O.side===qi&&O.forceSinglePass===!1?(O.side=Hi,O.needsUpdate=!0,y.renderBufferDirect(F,B,z,O,v,ce),O.side=fs,O.needsUpdate=!0,y.renderBufferDirect(F,B,z,O,v,ce),O.side=qi):y.renderBufferDirect(F,B,z,O,v,ce),v.onAfterRender(y,B,F,z,O,ce)}function Sn(v,B,F){B.isScene!==!0&&(B=We);let z=fe.get(v),O=p.state.lights,ce=p.state.shadowsArray,Ee=O.state.version,Ve=q.getParameters(v,O.state,ce,B,F),Ne=q.getProgramCacheKey(Ve),lt=z.programs;z.environment=v.isMeshStandardMaterial?B.environment:null,z.fog=B.fog,z.envMap=(v.isMeshStandardMaterial?Ye:ht).get(v.envMap||z.environment),z.envMapRotation=z.environment!==null&&v.envMap===null?B.environmentRotation:v.envMapRotation,lt===void 0&&(v.addEventListener("dispose",ne),lt=new Map,z.programs=lt);let ct=lt.get(Ne);if(ct!==void 0){if(z.currentProgram===ct&&z.lightsStateVersion===Ee)return b(v,Ve),ct}else Ve.uniforms=q.getUniforms(v),v.onBeforeCompile(Ve,y),ct=q.acquireProgram(Ve,Ne),lt.set(Ne,ct),z.uniforms=Ve.uniforms;let Je=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Je.clippingPlanes=xe.uniform),b(v,Ve),z.needsLights=ze(v),z.lightsStateVersion=Ee,z.needsLights&&(Je.ambientLightColor.value=O.state.ambient,Je.lightProbe.value=O.state.probe,Je.directionalLights.value=O.state.directional,Je.directionalLightShadows.value=O.state.directionalShadow,Je.spotLights.value=O.state.spot,Je.spotLightShadows.value=O.state.spotShadow,Je.rectAreaLights.value=O.state.rectArea,Je.ltc_1.value=O.state.rectAreaLTC1,Je.ltc_2.value=O.state.rectAreaLTC2,Je.pointLights.value=O.state.point,Je.pointLightShadows.value=O.state.pointShadow,Je.hemisphereLights.value=O.state.hemi,Je.directionalShadowMap.value=O.state.directionalShadowMap,Je.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Je.spotShadowMap.value=O.state.spotShadowMap,Je.spotLightMatrix.value=O.state.spotLightMatrix,Je.spotLightMap.value=O.state.spotLightMap,Je.pointShadowMap.value=O.state.pointShadowMap,Je.pointShadowMatrix.value=O.state.pointShadowMatrix),z.currentProgram=ct,z.uniformsList=null,ct}function rs(v){if(v.uniformsList===null){let B=v.currentProgram.getUniforms();v.uniformsList=Aa.seqWithValue(B.seq,v.uniforms)}return v.uniformsList}function b(v,B){let F=fe.get(v);F.outputColorSpace=B.outputColorSpace,F.batching=B.batching,F.batchingColor=B.batchingColor,F.instancing=B.instancing,F.instancingColor=B.instancingColor,F.instancingMorph=B.instancingMorph,F.skinning=B.skinning,F.morphTargets=B.morphTargets,F.morphNormals=B.morphNormals,F.morphColors=B.morphColors,F.morphTargetsCount=B.morphTargetsCount,F.numClippingPlanes=B.numClippingPlanes,F.numIntersection=B.numClipIntersection,F.vertexAlphas=B.vertexAlphas,F.vertexTangents=B.vertexTangents,F.toneMapping=B.toneMapping}function H(v,B,F,z,O){B.isScene!==!0&&(B=We),ve.resetTextureUnits();let ce=B.fog,Ee=z.isMeshStandardMaterial?B.environment:null,Ve=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:yr,Ne=(z.isMeshStandardMaterial?Ye:ht).get(z.envMap||Ee),lt=z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,ct=!!F.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Je=!!F.morphAttributes.position,mt=!!F.morphAttributes.normal,Tt=!!F.morphAttributes.color,zt=gs;z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(zt=y.toneMapping);let Nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Dt=Nt!==void 0?Nt.length:0,it=fe.get(z),At=p.state.lights;if(nt===!0&&(Z===!0||v!==S)){let D=v===S&&z.id===M;xe.setState(z,v,D)}let Oe=!1;z.version===it.__version?(it.needsLights&&it.lightsStateVersion!==At.state.version||it.outputColorSpace!==Ve||O.isBatchedMesh&&it.batching===!1||!O.isBatchedMesh&&it.batching===!0||O.isBatchedMesh&&it.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&it.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&it.instancing===!1||!O.isInstancedMesh&&it.instancing===!0||O.isSkinnedMesh&&it.skinning===!1||!O.isSkinnedMesh&&it.skinning===!0||O.isInstancedMesh&&it.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&it.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&it.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&it.instancingMorph===!1&&O.morphTexture!==null||it.envMap!==Ne||z.fog===!0&&it.fog!==ce||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==xe.numPlanes||it.numIntersection!==xe.numIntersection)||it.vertexAlphas!==lt||it.vertexTangents!==ct||it.morphTargets!==Je||it.morphNormals!==mt||it.morphColors!==Tt||it.toneMapping!==zt||it.morphTargetsCount!==Dt)&&(Oe=!0):(Oe=!0,it.__version=z.version);let Ei=it.currentProgram;Oe===!0&&(Ei=Sn(z,B,O));let as=!1,ii=!1,Is=!1,Ht=Ei.getUniforms(),yi=it.uniforms;if(te.useProgram(Ei.program)&&(as=!0,ii=!0,Is=!0),z.id!==M&&(M=z.id,ii=!0),as||S!==v){te.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Ht.setValue(A,"projectionMatrix",v.projectionMatrix),Ht.setValue(A,"viewMatrix",v.matrixWorldInverse);let G=Ht.map.cameraPosition;G!==void 0&&G.setValue(A,Pe.setFromMatrixPosition(v.matrixWorld)),ee.logarithmicDepthBuffer&&Ht.setValue(A,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Ht.setValue(A,"isOrthographic",v.isOrthographicCamera===!0),S!==v&&(S=v,ii=!0,Is=!0)}if(O.isSkinnedMesh){Ht.setOptional(A,O,"bindMatrix"),Ht.setOptional(A,O,"bindMatrixInverse");let D=O.skeleton;D&&(D.boneTexture===null&&D.computeBoneTexture(),Ht.setValue(A,"boneTexture",D.boneTexture,ve))}O.isBatchedMesh&&(Ht.setOptional(A,O,"batchingTexture"),Ht.setValue(A,"batchingTexture",O._matricesTexture,ve),Ht.setOptional(A,O,"batchingIdTexture"),Ht.setValue(A,"batchingIdTexture",O._indirectTexture,ve),Ht.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null&&Ht.setValue(A,"batchingColorTexture",O._colorsTexture,ve));let Rt=F.morphAttributes;if((Rt.position!==void 0||Rt.normal!==void 0||Rt.color!==void 0)&&he.update(O,F,Ei),(ii||it.receiveShadow!==O.receiveShadow)&&(it.receiveShadow=O.receiveShadow,Ht.setValue(A,"receiveShadow",O.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(yi.envMap.value=Ne,yi.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&B.environment!==null&&(yi.envMapIntensity.value=B.environmentIntensity),ii&&(Ht.setValue(A,"toneMappingExposure",y.toneMappingExposure),it.needsLights&&j(yi,Is),ce&&z.fog===!0&&ie.refreshFogUniforms(yi,ce),ie.refreshMaterialUniforms(yi,z,W,ue,p.state.transmissionRenderTarget[v.id]),Aa.upload(A,rs(it),yi,ve)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Aa.upload(A,rs(it),yi,ve),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Ht.setValue(A,"center",O.center),Ht.setValue(A,"modelViewMatrix",O.modelViewMatrix),Ht.setValue(A,"normalMatrix",O.normalMatrix),Ht.setValue(A,"modelMatrix",O.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let D=z.uniformsGroups;for(let G=0,le=D.length;G<le;G++){let Ie=D[G];ut.update(Ie,Ei),ut.bind(Ie,Ei)}}return Ei}function j(v,B){v.ambientLightColor.needsUpdate=B,v.lightProbe.needsUpdate=B,v.directionalLights.needsUpdate=B,v.directionalLightShadows.needsUpdate=B,v.pointLights.needsUpdate=B,v.pointLightShadows.needsUpdate=B,v.spotLights.needsUpdate=B,v.spotLightShadows.needsUpdate=B,v.rectAreaLights.needsUpdate=B,v.hemisphereLights.needsUpdate=B}function ze(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(v,B,F){let z=fe.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),fe.get(v.texture).__webglTexture=B,fe.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:F,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,B){let F=fe.get(v);F.__webglFramebuffer=B,F.__useDefaultFramebuffer=B===void 0};let He=A.createFramebuffer();this.setRenderTarget=function(v,B=0,F=0){N=v,C=B,P=F;let z=!0,O=null,ce=!1,Ee=!1;if(v){let Ne=fe.get(v);if(Ne.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(Ne.__webglFramebuffer===void 0)ve.setupRenderTarget(v);else if(Ne.__hasExternalTextures)ve.rebindTextures(v,fe.get(v.texture).__webglTexture,fe.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Je=v.depthTexture;if(Ne.__boundDepthTexture!==Je){if(Je!==null&&fe.has(Je)&&(v.width!==Je.image.width||v.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(v)}}let lt=v.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Ee=!0);let ct=fe.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(ct[B])?O=ct[B][F]:O=ct[B],ce=!0):v.samples>0&&ve.useMultisampledRTT(v)===!1?O=fe.get(v).__webglMultisampledFramebuffer:Array.isArray(ct)?O=ct[F]:O=ct,I.copy(v.viewport),V.copy(v.scissor),Y=v.scissorTest}else I.copy(Fe).multiplyScalar(W).floor(),V.copy($e).multiplyScalar(W).floor(),Y=_t;if(F!==0&&(O=He),te.bindFramebuffer(A.FRAMEBUFFER,O)&&z&&te.drawBuffers(v,O),te.viewport(I),te.scissor(V),te.setScissorTest(Y),ce){let Ne=fe.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ne.__webglTexture,F)}else if(Ee){let Ne=B;for(let lt=0;lt<v.textures.length;lt++){let ct=fe.get(v.textures[lt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+lt,ct.__webglTexture,F,Ne)}}else if(v!==null&&F!==0){let Ne=fe.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ne.__webglTexture,F)}M=-1},this.readRenderTargetPixels=function(v,B,F,z,O,ce,Ee,Ve=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=fe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ne=Ne[Ee]),Ne){te.bindFramebuffer(A.FRAMEBUFFER,Ne);try{let lt=v.textures[Ve],ct=lt.format,Je=lt.type;if(!ee.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=v.width-z&&F>=0&&F<=v.height-O&&(v.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ve),A.readPixels(B,F,z,O,Xe.convert(ct),Xe.convert(Je),ce))}finally{let lt=N!==null?fe.get(N).__webglFramebuffer:null;te.bindFramebuffer(A.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(v,B,F,z,O,ce,Ee,Ve=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=fe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ne=Ne[Ee]),Ne)if(B>=0&&B<=v.width-z&&F>=0&&F<=v.height-O){te.bindFramebuffer(A.FRAMEBUFFER,Ne);let lt=v.textures[Ve],ct=lt.format,Je=lt.type;if(!ee.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,mt),A.bufferData(A.PIXEL_PACK_BUFFER,ce.byteLength,A.STREAM_READ),v.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ve),A.readPixels(B,F,z,O,Xe.convert(ct),Xe.convert(Je),0);let Tt=N!==null?fe.get(N).__webglFramebuffer:null;te.bindFramebuffer(A.FRAMEBUFFER,Tt);let zt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await E_(A,zt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,mt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ce),A.deleteBuffer(mt),A.deleteSync(zt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,B=null,F=0){let z=Math.pow(2,-F),O=Math.floor(v.image.width*z),ce=Math.floor(v.image.height*z),Ee=B!==null?B.x:0,Ve=B!==null?B.y:0;ve.setTexture2D(v,0),A.copyTexSubImage2D(A.TEXTURE_2D,F,0,0,Ee,Ve,O,ce),te.unbindTexture()};let dt=A.createFramebuffer(),kt=A.createFramebuffer();this.copyTextureToTexture=function(v,B,F=null,z=null,O=0,ce=null){ce===null&&(O!==0?(sa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=O,O=0):ce=0);let Ee,Ve,Ne,lt,ct,Je,mt,Tt,zt,Nt=v.isCompressedTexture?v.mipmaps[ce]:v.image;if(F!==null)Ee=F.max.x-F.min.x,Ve=F.max.y-F.min.y,Ne=F.isBox3?F.max.z-F.min.z:1,lt=F.min.x,ct=F.min.y,Je=F.isBox3?F.min.z:0;else{let Rt=Math.pow(2,-O);Ee=Math.floor(Nt.width*Rt),Ve=Math.floor(Nt.height*Rt),v.isDataArrayTexture?Ne=Nt.depth:v.isData3DTexture?Ne=Math.floor(Nt.depth*Rt):Ne=1,lt=0,ct=0,Je=0}z!==null?(mt=z.x,Tt=z.y,zt=z.z):(mt=0,Tt=0,zt=0);let Dt=Xe.convert(B.format),it=Xe.convert(B.type),At;B.isData3DTexture?(ve.setTexture3D(B,0),At=A.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ve.setTexture2DArray(B,0),At=A.TEXTURE_2D_ARRAY):(ve.setTexture2D(B,0),At=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,B.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,B.unpackAlignment);let Oe=A.getParameter(A.UNPACK_ROW_LENGTH),Ei=A.getParameter(A.UNPACK_IMAGE_HEIGHT),as=A.getParameter(A.UNPACK_SKIP_PIXELS),ii=A.getParameter(A.UNPACK_SKIP_ROWS),Is=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Nt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Nt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,lt),A.pixelStorei(A.UNPACK_SKIP_ROWS,ct),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Je);let Ht=v.isDataArrayTexture||v.isData3DTexture,yi=B.isDataArrayTexture||B.isData3DTexture;if(v.isDepthTexture){let Rt=fe.get(v),D=fe.get(B),G=fe.get(Rt.__renderTarget),le=fe.get(D.__renderTarget);te.bindFramebuffer(A.READ_FRAMEBUFFER,G.__webglFramebuffer),te.bindFramebuffer(A.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Ie=0;Ie<Ne;Ie++)Ht&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,fe.get(v).__webglTexture,O,Je+Ie),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,fe.get(B).__webglTexture,ce,zt+Ie)),A.blitFramebuffer(lt,ct,Ee,Ve,mt,Tt,Ee,Ve,A.DEPTH_BUFFER_BIT,A.NEAREST);te.bindFramebuffer(A.READ_FRAMEBUFFER,null),te.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||fe.has(v)){let Rt=fe.get(v),D=fe.get(B);te.bindFramebuffer(A.READ_FRAMEBUFFER,dt),te.bindFramebuffer(A.DRAW_FRAMEBUFFER,kt);for(let G=0;G<Ne;G++)Ht?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Rt.__webglTexture,O,Je+G):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Rt.__webglTexture,O),yi?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,D.__webglTexture,ce,zt+G):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,D.__webglTexture,ce),O!==0?A.blitFramebuffer(lt,ct,Ee,Ve,mt,Tt,Ee,Ve,A.COLOR_BUFFER_BIT,A.NEAREST):yi?A.copyTexSubImage3D(At,ce,mt,Tt,zt+G,lt,ct,Ee,Ve):A.copyTexSubImage2D(At,ce,mt,Tt,lt,ct,Ee,Ve);te.bindFramebuffer(A.READ_FRAMEBUFFER,null),te.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else yi?v.isDataTexture||v.isData3DTexture?A.texSubImage3D(At,ce,mt,Tt,zt,Ee,Ve,Ne,Dt,it,Nt.data):B.isCompressedArrayTexture?A.compressedTexSubImage3D(At,ce,mt,Tt,zt,Ee,Ve,Ne,Dt,Nt.data):A.texSubImage3D(At,ce,mt,Tt,zt,Ee,Ve,Ne,Dt,it,Nt):v.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ce,mt,Tt,Ee,Ve,Dt,it,Nt.data):v.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ce,mt,Tt,Nt.width,Nt.height,Dt,Nt.data):A.texSubImage2D(A.TEXTURE_2D,ce,mt,Tt,Ee,Ve,Dt,it,Nt);A.pixelStorei(A.UNPACK_ROW_LENGTH,Oe),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ei),A.pixelStorei(A.UNPACK_SKIP_PIXELS,as),A.pixelStorei(A.UNPACK_SKIP_ROWS,ii),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Is),ce===0&&B.generateMipmaps&&A.generateMipmap(At),te.unbindTexture()},this.initRenderTarget=function(v){fe.get(v).__webglFramebuffer===void 0&&ve.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ve.setTextureCube(v,0):v.isData3DTexture?ve.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ve.setTexture2DArray(v,0):ve.setTexture2D(v,0),te.unbindTexture()},this.resetState=function(){C=0,P=0,N=null,te.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var fi=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]};function si(i,e=0,t=e){let n=new Eo(i);return n.colorSpace=vi,n.anisotropy=8,e&&(n.wrapS=n.wrapT=ia,n.repeat.set(e,t)),n}var l0=7,un=()=>(l0=l0*16807%2147483647)/2147483647;function c0(){let[i,e]=fi(256,256);e.fillStyle="#76552c",e.fillRect(0,0,256,256);let t=(n,s)=>{for(let[r,a]of[[62,"#40281a"],[50,"#94642e"],[36,"#b39763"],[22,"#6a3a20"],[9,"#b39763"]])e.fillStyle=a,e.beginPath(),e.roundRect(n-r,s-r,r*2,r*2,r*.82),e.fill()};for(let[n,s]of[[64,64],[192,192],[64,320],[64,192],[192,64]])t(n,s);return i}function $o(i="#7a4a26",e="#4d2a12",t=0){let[n,s]=fi(512,512);s.fillStyle=i,s.fillRect(0,0,512,512),s.strokeStyle=e;for(let r=0;r<150;r++){let a=un()*512,o=un()*14;s.globalAlpha=.05+un()*.2,s.lineWidth=.6+un()*2.4,s.beginPath(),s.moveTo(0,a),s.bezierCurveTo(170,a+o,340,a-o,512,a),s.stroke()}s.globalAlpha=.75,s.fillStyle="#1c0d05";for(let r=0;r<t;r++)s.fillRect(0,r*512/t,512,4);return n}function h0(){let[i,e]=fi(512,512);e.fillStyle="#7c3f17",e.fillRect(0,0,512,512);let t=["#a9581f","#c6752b","#5d2c10","#8d4a1c","#d08a3e"];e.lineWidth=2;for(let n=0;n<9e3;n++){let s=un()*512,r=un()*512,a=un()*6.3;e.strokeStyle=t[n%5],e.globalAlpha=.55,e.beginPath(),e.moveTo(s,r),e.lineTo(s+Math.cos(a)*8,r+Math.sin(a)*8),e.stroke()}return i}function u0(){let[i,e]=fi(512,512);[[256,"#3a1d0e"],[236,"#d9812a"],[196,"#f0d9a8"],[160,"#8e3b16"],[118,"#e3a63f"],[74,"#3a1d0e"],[36,"#d9812a"]].forEach(([t,n])=>{e.fillStyle=n,e.beginPath(),e.arc(256,256,t,0,7),e.fill()}),e.globalAlpha=.12;for(let t=0;t<5e3;t++)e.fillStyle=t%2?"#000":"#fff",e.fillRect(un()*512,un()*512,2,5);return i}function d0(i){let[e,t]=fi(256,320),n=t.createLinearGradient(0,0,0,320),s=i<5||i>=20?["#050a1c","#16244a"]:i<7?["#33406e","#f0a26a"]:i<17?["#4b93d1","#c9e4f2"]:i<19?["#46558f","#f28a4a"]:["#141c40","#7a4a62"];if(n.addColorStop(0,s[0]),n.addColorStop(1,s[1]),t.fillStyle=n,t.fillRect(0,0,256,320),i<5||i>=19)for(let r=0;r<60;r++)t.fillStyle=`rgba(255,255,255,${.3+un()*.7})`,t.fillRect(un()*256,un()*210,1.6,1.6);t.fillStyle=i<6||i>=19?"#04070f":"#2f4a2c",t.beginPath(),t.moveTo(0,320);for(let r=0;r<=256;r+=8)t.lineTo(r,262+Math.sin(r/17)*9+Math.sin(r/7)*5);return t.lineTo(256,320),t.fill(),e}function f0(i,e){let[t,n]=fi(380,500);n.fillStyle="#f0e4c4",n.fillRect(0,0,380,500),n.textAlign="center",n.fillStyle="#2c1a0f";let s=50;do n.font=`800 ${--s}px "Avenir Next Condensed", Arial, sans-serif`;while(s>20&&n.measureText(i.name.toUpperCase()).width>340);return n.fillText(i.name.toUpperCase(),190,70,340),Qd.forEach((r,a)=>{n.fillStyle=r,n.fillRect(0,96+a*8,380,6)}),e&&!i.own?n.drawImage(e,i.at%6*360,Math.floor(i.at/6)*270,360,270,20,146,340,255):(n.fillStyle="#c8452b",n.fillRect(20,146,340,255)),n.fillStyle="#2c1a0f",n.font='700 32px "Avenir Next Condensed", Arial, sans-serif',n.fillText(i.manual?"GAME MANUAL":"CONTROLS",190,458),t}function p0(i,e){let[t,n]=fi(256,256);n.textAlign="center",n.textBaseline="middle";for(let{n:s,label:r,turn:a}of i){let o=128-Math.sin(a)*104,c=128-Math.cos(a)*104;s===e&&(n.fillStyle="#ffb43c",n.beginPath(),n.arc(o,c,23,0,7),n.fill()),n.fillStyle=s===e?"#241006":"#f3e6c8",n.font=`800 ${r?25:34}px "Avenir Next", Arial, sans-serif`,n.fillText(r??s,o,c+1)}return t}function m0(){let[i,e]=fi(360,480);e.fillStyle="#c8452b",e.fillRect(0,0,360,480),e.textAlign="center",e.fillStyle="#fff1cf",e.font='900 78px "Avenir Next Condensed", Arial, sans-serif',e.fillText("WHAT'S ON",180,92,325),e.fillStyle="#17120f",e.beginPath(),e.roundRect(50,140,260,200,34),e.fill(),e.fillStyle="#b9d9cf",e.beginPath(),e.roundRect(68,158,176,164,28),e.fill(),e.fillStyle="#ffb43c";for(let t of[190,235])e.beginPath(),e.arc(277,t,15,0,7),e.fill();return e.fillStyle="#17120f",e.font="800 70px Georgia, serif",e.fillText("4-8",156,264),e.fillStyle="#fff1cf",e.font='700 34px "Avenir Next Condensed", Arial, sans-serif',e.fillText("FILMS AND CHANNELS",180,415,325),i}function _0(i,e,t){let[n,s]=fi(360,480),r=t?'900 74px "Avenir Next Condensed", Arial, sans-serif':"700 60px Georgia, serif";if(s.fillStyle=t?"#1f6f6a":"#e6dcc0",s.fillRect(0,0,360,480),s.textAlign="center",s.fillStyle=t?"#ffd891":"#221a14",s.font=r,s.fillText(i,180,78,330),t)["#c8452b","#e38b2c","#f0c04a"].forEach((a,o)=>{s.fillStyle=a,s.beginPath(),s.arc(180,320,130-o*34,0,7),s.fill()}),s.fillStyle="#17120f",s.fillRect(166,215,28,120),s.beginPath(),s.roundRect(100,325,160,80,12),s.fill(),s.fillStyle="#d6301a",s.beginPath(),s.arc(128,350,14,0,7),s.fill(),s.fillStyle="#ffd891",s.font='700 24px "Avenir Next Condensed", Arial, sans-serif',s.fillText(e,180,455,330);else{s.fillRect(20,100,320,3),s.font="700 36px Georgia, serif",s.fillText("WHO TAPS ON",180,148,320),s.fillText("A DEAD WIRE?",180,188,320),s.fillStyle="#8b8068",s.fillRect(20,210,205,130);for(let a=0;a<22;a++)for(let[o,c,l]of[[20,97,12],[128,97,12],[238,102,0]])a>=l&&s.fillRect(o,216+a*11,c-a*13%17,4)}return n}var Qd=["#c8452b","#e38b2c","#f0c04a","#3f8f86"];function ef(i,e){let[t,n]=fi(360,384);n.fillStyle="#14100d",n.fillRect(0,0,360,384),n.fillStyle="#f3e6c8";let s=38,r=i.name.toUpperCase();do n.font=`800 ${--s}px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif`;while(s>17&&n.measureText(r).width>332);return n.textBaseline="middle",n.fillText(r,14,42,332),Qd.forEach((a,o)=>{n.fillStyle=a,n.fillRect(0,78+o*7,360,5)}),e?n.drawImage(e,i.at%6*360,Math.floor(i.at/6)*270,360,270,0,110,360,270):(n.fillStyle="#e9d9b4",n.fillRect(0,110,360,270),Qd.forEach((a,o)=>{n.strokeStyle=a,n.lineWidth=17,n.beginPath(),n.arc(180,390,190-o*24,Math.PI,0),n.stroke()}),n.fillStyle="#4a2a14",n.font='700 24px "Avenir Next Condensed", Arial, sans-serif',n.textAlign="center",n.fillText("YOUR OWN CARTRIDGE",180,150)),t}var qn=matchMedia("(prefers-reduced-motion: reduce)"),Mt=(i,e,t)=>new U(i,e,t),g0=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,tf={couch:{at:Mt(.26,.93,0),wide:3.6,high:2.12,from:Mt(0,.2,1),tall:{at:Mt(0,.95,0),wide:1.5,high:1.9}},tv:{at:Mt(-.07,.905,.1),wide:1,high:.8,from:Mt(0,0,1),still:!0,tall:{at:Mt(-.09,.905,.1),wide:.86,high:.7}},full:{at:Mt(-.1,.905,.06),wide:.75,high:.59,from:Mt(0,0,1),still:!0},radio:{at:Mt(-.04,1.44,.05),wide:.95,high:.52,from:Mt(0,.05,1)},shelf:{at:Mt(1.7,1.12,-.3),wide:1.42,high:1.56,from:Mt(-.06,.02,1)},console:{at:Mt(0,.6,.75),wide:1.25,high:.95,from:Mt(0,.55,1),tall:{wide:.95}}},Ra=6,Pi={w:.185,h:.205,d:.036};function x0(i,e,t,n){n.forEach((D,G)=>{D.turn=2.2-G*4.4/(n.length-1)});let s=new dh({canvas:i,antialias:!0,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=_c,s.toneMapping=wc,s.toneMappingExposure=1.15;let r=new wo;r.background=new St("#0d0705");let a=new di(34,1,.05,20),o=[],c=[],l=D=>new ga({roughness:.75,...D}),h=(D,G,le,Ie,Ke,ae=r)=>{let rt=new bi(D,G);return rt.position.set(le,Ie,Ke),rt.castShadow=rt.receiveShadow=!0,ae.add(rt),rt},u=(D,G,le,Ie,Ke,ae,rt,bt)=>h(new cn(D,G,le),Ie,Ke,ae,rt,bt),f=(D,G,le,Ie,Ke,ae,rt,bt=D)=>h(new ua(D,bt,G,24),le,Ie,Ke,ae,rt),d=(D,G,le,Ie,Ke,ae,rt,bt,Ot=r)=>{let It=new ms,oi=D/2,ji=G/2;It.moveTo(-oi+Ie,-ji),It.lineTo(oi-Ie,-ji),It.quadraticCurveTo(oi,-ji,oi,-ji+Ie),It.lineTo(oi,ji-Ie),It.quadraticCurveTo(oi,ji,oi-Ie,ji),It.lineTo(-oi+Ie,ji),It.quadraticCurveTo(-oi,ji,-oi,ji-Ie),It.lineTo(-oi,-ji+Ie),It.quadraticCurveTo(-oi,-ji,-oi+Ie,-ji);let hm=new ma(It,{depth:le-.02,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:3});return hm.translate(0,0,-(le-.02)/2),h(hm,Ke,ae,rt,bt,Ot)},_=(D,G,le,Ie,Ke,ae,rt,bt,Ot=r)=>{let It=new bi(new cn(le,Ie,Ke),new ki({visible:!1}));return It.position.set(ae,rt,bt),It.userData={act:D,name:G},Ot.add(It),c.push(It),It},x=si($o()),m=l({map:x,roughness:.5}),p=l({color:"#17120f",roughness:.55}),T=l({color:"#d9ccb0",roughness:.6}),w=l({color:"#c9c4bb",roughness:.28,metalness:.85}),y=l({map:si($o("#5a3217","#2c1406",8),1,1)});h(new Si(9,3.4),l({map:si(c0(),15,5.7),roughness:.95}),0,1.7,-.55);let R=u(9,.62,.03,l({map:si($o("#5a3217","#2c1406",0),5,1),roughness:.6}),0,.31,-.53);R.castShadow=!1,u(9,.035,.06,m,0,.635,-.52);let C=h(new Si(9,6),l({map:si(h0(),7,5),roughness:1}),0,0,2.3);C.rotation.x=-Math.PI/2;let P=h(new ha(1.15,60),l({map:si(u0()),roughness:1}),0,.006,1.1);P.rotation.x=-Math.PI/2;let N=new ki;h(new Si(.72,.9),N,-1.72,1.55,-.535).castShadow=!1;for(let[D,G,le,Ie]of[[.8,.05,0,.46],[.8,.05,0,-.46],[.05,.96,-.38,0],[.05,.96,.38,0],[.03,.9,0,0],[.72,.03,0,.08]])u(D,G,.05,T,-1.72+le,1.55+Ie,-.52);let M=l({color:"#c2621d",roughness:1,side:qi}),S=[];for(let D of[-1,1]){let G=new Si(.34,1.3,40,1),le=G.attributes.position;for(let Ke=0;Ke<le.count;Ke++)le.setZ(Ke,Math.sin(le.getX(Ke)*95)*.022);G.computeVertexNormals();let Ie=h(G,M,-1.72+D*.52,1.46,-.46);Ie.userData.s=D,S.push(Ie)}_("curtains","The curtains",1.4,1.3,.04,-1.72,1.46,-.44);let I=new qs("#cfe2ff",0,3.2,1.5);I.position.set(-1.72,1.5,.1),r.add(I);let V=0,Y=1;f(.012,1.5,w,-1.72,2.12,-.45).rotation.z=Math.PI/2;let K=()=>{let D=(Date.now()/36e5+8)%24,G=si(d0(D));Y=D>=6&&D<18.5?1:.06,N.map?.dispose(),N.map=G,N.needsUpdate=!0};K(),setInterval(K,6e5),u(2.3,.4,.5,m,0,.3,-.24);for(let D of[-.75,0,.75])u(.7,.3,.02,y,D,.3,.015),f(.014,.03,w,D+.28,.3,.035).rotation.x=Math.PI/2;for(let D of[-1,1])for(let G of[-.4,-.06])f(.022,.12,p,D,.05,G,r,.013);let X=new Vt;X.position.set(0,.905,-.2),r.add(X),d(1.12,.76,.46,.05,m,0,0,0,X),d(.82,.66,.03,.06,p,-.1,0,.235,X),d(.2,.64,.03,.02,l({color:"#2a211b",roughness:.4}),.425,0,.235,X);for(let D of[-.4,.4])f(.02,.05,p,D,-.39,.1,X);let $=[.205,.035].map((D,G)=>{let le=new Vt;return le.position.set(.425,D,.27),X.add(le),f(.047,.04,T,0,0,0,le).rotation.x=Math.PI/2,u(.014,.082,.02,w,0,0,.026,le),u(.012,.02,.006,l({color:"#d6301a"}),0,.029,.037,le),_(G?"louder":"channel",G?"Volume":"Next channel",.09,.09,.1,0,0,0,le),le}),ue=new ki({transparent:!0}),W=h(new Si(.19,.19),ue,.425,.205,.262,X);W.castShadow=W.receiveShadow=!1;for(let D of n)_("tune:"+D.n,`Channel ${D.label??D.n}: ${D.name}`,.044,.044,.03,.425-Math.sin(D.turn)*.077,.205+Math.cos(D.turn)*.077,.27,X);let ge=0;for(let D=0;D<8;D++)u(.14,.007,.01,p,.425,-.075-D*.02,.255,X);let Re=(D,G,le,Ie,Ke,ae,rt)=>{let[bt,Ot]=fi(64,64);Ot.fillStyle="#ffd891",Ot.beginPath(),Ot.arc(32,32,31,0,7),Ot.fill(),Ot.fillStyle="#241006",Ot.font="italic 800 50px Georgia, serif",Ot.textAlign="center",Ot.textBaseline="middle",Ot.fillText("i",30,34);let It=h(new ha(le,32),new ki({map:si(bt),transparent:!0}),Ie,Ke,ae,rt);It.castShadow=!1,_(D,G,le*2.6,le*2.6,.03,Ie,Ke,ae,rt)};Re("info:tv","About what is on",.03,.425,-.27,.262,X);let Fe=new Si(.76,.6,32,24),$e=Fe.attributes.position;for(let D=0;D<$e.count;D++){let G=$e.getX(D)/.38,le=$e.getY(D)/.3;$e.setZ(D,.022*(1-(G*G+le*le)/2))}let _t=si(e);_t.generateMipmaps=!1,_t.minFilter=Gi;let yt=new Qi({uniforms:{map:{value:_t},power:{value:0},snow:{value:0},time:{value:0},bar:{value:0},noise:{value:0}},vertexShader:"varying vec2 at; void main(){ at=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
    uniform sampler2D map; uniform float power, snow, time, bar, noise; varying vec2 at; float grit(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){ vec2 c=at*2.-1.; vec2 q=abs(c); float edge=1.-smoothstep(.93,1.,pow(pow(q.x,7.)+pow(q.y,7.),1./7.));
      float tall=smoothstep(.35,1.,power), wide=smoothstep(0.,.4,power); vec2 p=vec2(c.x/max(wide,.004), c.y/max(tall,.008)); vec3 col=vec3(0.);
      if(power>.001 && abs(p.x)<1. && abs(p.y)<1.){ vec2 uv=p*.5+.5; float beat=floor(time*24.), tear=smoothstep(.06,0.,abs(fract(at.y*.9+time*.21)-.5));
        uv.x+=noise*((grit(vec2(floor(at.y*240.),beat))-.5)*.007+tear*.014*sin(at.y*90.+time*31.)); col=texture2D(map,uv).rgb;
        col=mix(col,col*.72+texture2D(map,uv-vec2(.022,0.)).rgb*.3,noise); col=mix(col,vec3(grit(floor(at*vec2(320.,240.))+beat*1.7)),noise*.11); col=mix(col,vec3(1.),(1.-tall)*.85); float n=grit(floor(at*vec2(220.,170.))+floor(time*24.)); col=mix(col,vec3(n*n*.7),snow); }
      float roll=fract(at.y+time*.11); col*=1.-bar*.5*smoothstep(0.,.1,roll)*(1.-smoothstep(.26,.4,roll)); col+=bar*.05*smoothstep(.03,0.,abs(roll-.42))*step(.99,tall);
      col*=1.-.13*(1.-smoothstep(.12,.3,fwidth(at.y)*240.))*(.5-.5*sin(at.y*480.*3.1416)); col*=1.-.32*dot(c,c)*.5; vec3 g=vec3(.012,.014,.013)+.05*smoothstep(.7,0.,length(c-vec2(-.55,.62)));
      gl_FragColor=vec4((col*1.25+g)*edge,1.);
      #include <colorspace_fragment>
    }`});h(Fe,yt,-.1,0,.253,X).castShadow=!1,_("screen","The television",.76,.6,.03,-.1,0,.26,X);let nt=new qs("#fff",0,5,1.6);nt.position.set(-.1,.9,.55),r.add(nt);let Z=new Vt;Z.position.set(-.05,1.415,-.2),r.add(Z),d(.66,.24,.2,.035,l({color:"#a8431c",roughness:.38}),0,0,0,Z),d(.6,.19,.01,.02,T,0,0,.1,Z);for(let D of[-.24,.24])f(.012,.025,p,D,-.12,0,Z);let oe=si(t);oe.generateMipmaps=!1,oe.minFilter=Gi;let Pe=new ki({map:oe,toneMapped:!1});h(new Si(.42,.158),Pe,-.075,0,.1165,Z).castShadow=!1,u(.436,.172,.008,p,-.075,0,.111,Z);let Ge=new Vt;Ge.position.set(.22,.035,.125),Z.add(Ge),f(.042,.03,p,0,0,0,Ge).rotation.x=Math.PI/2,u(.008,.035,.01,T,0,.018,.016,Ge);for(let D=0;D<5;D++)u(.1,.006,.008,p,.22,-.035-D*.012,.113,Z);Re("info:radio","About this song",.015,.277,.073,.118,Z);let We=f(.004,.5,w,.24,.33,-.06,Z);We.rotation.z=-.4,We.position.x=.35,h(new br(.011),w,.448,.56,-.06,Z),_("radio","The radio",.66,.24,.24,0,0,0,Z);let gt=[0,1,2].flatMap(D=>[-1,1].map(G=>{let le=new bi(new _a(.4+D*.1,.005,8,40,.75),new ki({color:"#ffc45a",transparent:!0,opacity:0,toneMapped:!1}));return le.rotation.z=(G<0?Math.PI:0)-.375,le.position.z=.02,le.userData.i=D,Z.add(le),le})),Ct=new qs("#ffae4a",0,1.6,1.8);Ct.position.set(0,.05,.35),Z.add(Ct);let A=new Vt;A.position.set(0,.36,1.02),r.add(A),d(2.14,.045,.62,.02,m,-.02,0,0,A);for(let D of[-.98,.94])for(let G of[-.24,.24])f(.022,.36,m,D,-.18,G,A,.014);let re=new Vt;re.position.set(-.04,.03,-.02),A.add(re);let se=new ms;[[-.19,0],[.2,0],[.2,.055],[.05,.075],[-.04,.125],[-.19,.125]].forEach(([D,G],le)=>le?se.lineTo(D,G):se.moveTo(D,G));let ee=new ma(se,{depth:.68,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2});ee.translate(0,0,-.34),ee.rotateY(-Math.PI/2),h(ee,p,0,0,0,re),u(.68,.045,.012,l({map:si($o("#9a5f30","#542c10"),2,.3),roughness:.4}),0,.03,.208,re);for(let D=0;D<9;D++)u(.66,.004,.006,l({color:"#2b2420"}),0,.077-D*.0019,.065+D*.0145,re);u(.24,.006,.06,l({color:"#050403"}),0,.13,-.085,re);let te=["power","color","left","right","select","reset"],be={power:"Power",color:"Colour or black and white",left:"Left difficulty",right:"Right difficulty",select:"Game select",reset:"Game reset"},fe=["POWER","COLOUR","LEFT","RIGHT","SELECT","RESET"],ve={};te.forEach((D,G)=>{let le=[-.29,-.23,-.165,.165,.23,.29][G],Ie=new Vt;Ie.position.set(le,.128,-.105),re.add(Ie),f(.016,.008,w,0,0,0,Ie);let Ke=new Vt;Ie.add(Ke),f(.0065,.05,w,0,.026,0,Ke,.0045),Ke.rotation.x=-.42,ve[D]={lever:Ke,to:-.42},_("switch:"+D,be[D],.06,.09,.13,0,.03,.02,Ie);let[ae,rt]=fi(128,32);rt.fillStyle="#e8dcc0",rt.font="700 23px Arial",rt.textAlign="center",rt.fillText(fe[G],64,24);let bt=h(new Si(.058,.0145),new ki({map:si(ae),transparent:!0}),le,.1275,-.062,re);bt.rotation.x=-Math.PI/2,bt.castShadow=!1});let ht=h(new br(.006),new ki({color:"#3a0a06",toneMapped:!1}),-.29,.13,-.15,re);_("console","The console",.68,.1,.25,0,.05,.11,re);let Ye=new Vt;Ye.position.set(-.56,.03,.08),A.add(Ye),d(.17,.17,.05,.012,p,0,.025,0,Ye).rotation.x=-Math.PI/2,h(new _a(.055,.005,8,32),l({color:"#b5371d"}),0,.052,.005,Ye).rotation.x=Math.PI/2;let E=f(.017,.016,l({color:"#d6301a",roughness:.35}),-.06,.056,-.06,Ye),g=new Vt;g.position.y=.05,Ye.add(g),f(.012,.14,p,0,.07,0,g,.019),h(new br(.014),p,0,.14,0,g);for(let[D,G,le,Ie,Ke,ae,rt,bt]of[["up","Push forward",.05,.14,.05,0,.13,0],["up","Push forward",.08,.05,.07,0,.06,-.085],["left","Left",.075,.06,.12,-.072,.045,.022],["right","Right",.075,.06,.16,.072,.045,0],["down","Pull back",.08,.075,.08,0,.035,.08],["fire","Fire",.056,.05,.056,-.062,.062,-.062]])_("joy:"+D,G,le,Ie,Ke,ae,rt,bt,Ye);let k=[["up",0,-1,0],["down",0,1,Math.PI],["left",-1,0,Math.PI/2],["right",1,0,-Math.PI/2]].map(([D,G,le,Ie])=>{let Ke=new ms;Ke.moveTo(0,.024),Ke.lineTo(.022,-.012),Ke.lineTo(-.022,-.012);let ae=new bi(new Oo(Ke),new ki({color:"#ffd891",transparent:!0,opacity:0,toneMapped:!1}));return ae.rotation.set(-Math.PI/2,0,Ie),ae.position.set(G*.118,le<0?.075:.03,le*.118),ae.userData.id=D,Ye.add(ae),ae}),q={x:0,z:0,vx:0,vz:0},ie=new Vt;ie.position.set(-.84,.095,.03),ie.rotation.set(-1,.1,.06),ie.visible=!1,A.add(ie);let J=l({roughness:.5}),Te=l({color:"#e9dfc4"});h(new cn(.19,.25,.008),[Te,Te,Te,Te,J,Te],0,0,0,ie),_("manual","Read the manual",.2,.26,.03,0,0,0,ie);let xe=null,Le=new Vt;Le.position.set(.87,.085,.05),Le.rotation.set(-1.05,-.08,-.08),A.add(Le),h(new cn(.17,.227,.008),[Te,Te,Te,Te,l({map:si(m0()),roughness:.4}),Te],0,0,0,Le),_("guide","The TV guide",.18,.24,.03,0,0,0,Le);let Be=(...D)=>h(new Bo(new fa(D),40,.006,6),p,0,0,0);Be(Mt(-.5,.41,1.02),Mt(-.42,.395,.86),Mt(-.3,.39,.8),Mt(-.22,.42,.82)),Be(Mt(.2,.44,.82),Mt(.3,.4,.74),Mt(.42,.392,.8),Mt(.52,.41,.95)),Be(Mt(.6,.41,.95),Mt(.66,.39,.74),Mt(.72,.1,.62),Mt(.8,.02,.4),Mt(.98,.06,.1),Mt(1,.5,-.3));let he=new Vt;he.position.set(.555,.05,.05),he.rotation.x=.25,A.add(he),d(.3,.17,.05,.015,T,0,.012,0,he).rotation.x=-Math.PI/2;let[Ce,qe]=fi(512,256);qe.fillStyle="#d9ccb0",qe.fillRect(0,0,512,256),qe.fillStyle="#241a14",qe.font='800 50px "Avenir Next Condensed", Arial, sans-serif',qe.textAlign="center",["RADIO","TV","GAMES"].forEach((D,G)=>qe.fillText(D,92+G*164,50,150)),qe.font="700 24px Arial",qe.fillText("SWITCHBOX",256,234),qe.beginPath(),qe.roundRect(50,126,412,44,14),qe.fill();let Xe=h(new Si(.28,.14),l({map:si(Ce)}),0,.0385,0,he);Xe.rotation.x=-Math.PI/2;let Se=u(.03,.03,.034,l({color:"#d6301a",roughness:.35}),0,.05,.012,he),ut={radio:-.09,tv:0,games:.09};for(let[D,G]of Object.entries(ut))_("turn:"+D,{radio:"Turn the switch to Radio",tv:"Turn the switch to TV",games:"Turn the switch to Games"}[D],.09,.07,.16,G,.04,0,he);let L=new Vt;L.position.set(-1.12,0,.12),r.add(L),f(.15,.03,w,0,.015,0,L),f(.012,1.3,w,0,.65,0,L);let pe=l({color:"#e0892f",emissive:"#e07a1e",emissiveIntensity:.9,side:qi});h(new ua(.13,.22,.27,40,1,!0),pe,0,1.36,0,L).castShadow=!1,_("lamp","The lamp",.36,.28,.3,0,1.36,0,L);let me=new ya("#ffd3a0",9,7,1.15,.8,1.4);me.position.set(-1,2.25,1.5),me.target.position.set(.35,.5,-.1),me.castShadow=!0,me.shadow.mapSize.set(2048,2048),me.shadow.bias=-4e-4,me.shadow.normalBias=.02,r.add(me,me.target);let Ue=new qs("#ffb970",1.6,3,1.7);Ue.position.set(-1.12,1.4,.2),r.add(Ue);let de=new zo("#ffd9a8","#3a1c0c",.55);r.add(de);let ne=new Vt;ne.position.set(.86,.5,-.2),r.add(ne),f(.075,.13,l({color:"#d98a2b"}),0,.065,0,ne,.055);let ke=l({color:"#3f6b2c",side:qi,roughness:.9});for(let D=0;D<15;D++){let G=new Si(.035,.32,1,8),le=G.attributes.position;for(let Ke=0;Ke<le.count;Ke++){let ae=(le.getY(Ke)+.16)/.32;le.setX(Ke,le.getX(Ke)*Math.sin(ae*2.7+.35)),le.setZ(Ke,ae*ae*.15),le.setY(Ke,ae*.3)}G.computeVertexNormals();let Ie=h(G,ke,0,.12,0,ne);Ie.rotation.y=D*2.4,Ie.scale.setScalar(.5+D*7%5*.11)}[["paper","The Daily Switch","All the news from every year at once",.3,.4,-.84,-.4],["magazine","Fire Button","MAKE YOUR OWN ATARI THINGS",.22,.293,-.76,-.1]].forEach(([D,G,le,Ie,Ke,ae,rt],bt)=>{let Ot=new Vt;Ot.position.set(ae,.5+Ke/2,rt),Ot.rotation.set(-.2,.12-bt*.05,0),r.add(Ot);let It=l({map:si(_0(G,le,!!bt)),roughness:bt?.4:.95}),oi=l({color:"#cfc4a6"});h(new cn(Ie,Ke,bt?.006:.014),[oi,oi,oi,oi,It,oi],0,0,0,Ot),_("read:"+D,G,Ie,Ke,.03,0,0,0,Ot)});let Ze=new Vt;Ze.position.set(1.7,1.12,-.42),r.add(Ze);let st=new ya("#ffe2b4",7,4,.75,.9,1.5);st.position.set(1.7,2.35,1.25),st.target=Ze,r.add(st);let ft=new Map,wi=l({color:"#1d1916",roughness:.6}),qt=0,Nn=[];function bn(D){Nn.forEach(Ie=>Ze.remove(Ie)),Nn=[],qt=Math.ceil(D/Ra);let G=Ra*(Pi.w+.025)+.05,le=qt*(Pi.h+.036)+.03;for(let Ie of[-1,1])Nn.push(u(.025,le,.17,m,Ie*G/2,0,0,Ze));for(let Ie=0;Ie<=qt;Ie++)Nn.push(u(G,.018,.17,m,0,le/2-Ie*(Pi.h+.036)-.008,0,Ze));return Nn.push(u(G,le,.01,y,0,0,-.08,Ze)),le}let hr=(D,G)=>Mt((D%Ra-(Ra-1)/2)*(Pi.w+.025),G/2-.02-(Math.floor(D/Ra)+1)*(Pi.h+.036)+.018+Pi.h/2,.015);function ur(D){let G=new Vt,le=ft.size;r.add(G),d(Pi.w-.02,Pi.h-.02,Pi.d,.008,wi,0,0,0,G);let Ie=new ga({map:si(ef(D)),roughness:.45,emissive:"#ffffff",emissiveIntensity:.1});Ie.emissiveMap=Ie.map;let Ke=h(new Si(Pi.w-.022,Pi.h-.03),Ie,0,0,Pi.d/2+.0012,G);Ke.castShadow=!1;let ae=_("cart:"+D.id,D.name,Pi.w,Pi.h,Pi.d+.02,0,0,0,G);ft.set(D.id,{cart:D,g:G,art:Ie,i:le,hit:ae,state:"shelf",from:null,t:1,match:!0,up:0});let rt=Math.ceil(ft.size/Ra)!==qt?bn(ft.size):qt*(Pi.h+.036)+.03;for(let bt of ft.values())bt.home=hr(bt.i,rt).add(Ze.position),bt.state==="shelf"&&bt.g.position.copy(bt.home)}let On=Mt(-.04,.36+.03+.18,1.02-.02-.085),Bn=On.clone().add(Mt(0,.3,0)),Vr=new ln,Sn=new ln().setFromEuler(new Ki(-.12,0,0));function rs(D,G){let le=ft.get(D);!le||le.state===G||(le.path=[le.g.position.clone(),...G==="slot"?[Bn,On]:le.state==="slot"?[Bn,null]:[null]],le.turned=le.g.quaternion.clone(),le.state=G,le.t=qn.matches?1:0)}let b=D=>D.state==="held"?H():D.state==="slot"?On:D.home,H=()=>{let D=Ve("shelf");return D.eye.clone().lerp(D.at,.5)},j=1,ze=1,He=0,dt=0,kt="couch",v=null,B=null,F=1,z=Mt(0,0,0),O=Mt(0,0,0),ce=Mt(0,1,4),Ee=Mt(0,1,0);function Ve(D){let G=(j-dt)/Math.max(1,ze-He),le={...tf[D],...G<.95?tf[D].tall:{}},Ie=Math.tan(a.fov*Math.PI/360),Ke=Math.max(le.high/2/Ie,le.wide/2/(Ie*G));return{at:le.at,eye:le.at.clone().add(le.from.clone().normalize().multiplyScalar(Ke)),still:le.still}}function Ne(){let D=He,G=innerWidth,le=innerHeight;j=G,ze=le,s.setPixelRatio(Math.min(devicePixelRatio,2)),s.setSize(G,le,!1);let Ie=Math.max(120,le-D);if(a.aspect=(G-dt)/Ie,a.setViewOffset(G-dt,Ie,0,0,G,le),F>=1){let Ke=Ve(kt);ce.copy(Ke.eye),Ee.copy(Ke.at)}}function lt(D){D!==kt&&(kt=D,v={eye:ce.clone(),aim:Ee.clone()},F=qn.matches?1:0)}addEventListener("resize",Ne),Ne();let ct=new Ho,Je=new Me,mt=null,Tt=()=>{},zt=()=>{},Nt=D=>(Je.set(D.clientX/innerWidth*2-1,1-D.clientY/innerHeight*2),ct.setFromCamera(Je,a),ct.intersectObjects(c,!1)[0]?.object.userData??null);i.addEventListener("pointermove",D=>{z.set(D.clientX/innerWidth*2-1,1-D.clientY/innerHeight*2,0),D.pointerType==="mouse"&&(mt=Nt(D),i.style.cursor=mt?"pointer":"",zt(mt,D.clientX,D.clientY))}),i.addEventListener("pointerleave",()=>{mt=null,zt(null)});let Dt=D=>/^(switch|joy):/.test(D?.act??""),it=()=>{let D=Ye.localToWorld(Mt(0,.07,0)).project(a);return[(D.x+1)/2*innerWidth,(1-D.y)/2*innerHeight]};addEventListener("pointermove",D=>{let G=At?.hit?.act??"";if(!G.startsWith("joy:")||G==="joy:fire"||Math.hypot(D.clientX-At.x,D.clientY-At.y)<14)return;let[le,Ie]=it(),Ke=D.clientX-le,ae=D.clientY-Ie,rt="joy:"+(Math.abs(Ke)>Math.abs(ae)?Ke<0?"left":"right":ae<0?"up":"down");rt!==G&&(Tt(G,!1),At.hit={act:rt},Tt(rt,!0))}),addEventListener("pointercancel",()=>{Dt(At?.hit)&&Tt(At.hit.act,!1),At=null});let At=null;i.addEventListener("pointerdown",D=>{At={x:D.clientX,y:D.clientY,hit:Nt(D)},Dt(At.hit)&&Tt(At.hit.act,!0)}),addEventListener("pointerup",D=>{let G=At;At=null,G?.hit&&(Dt(G.hit)?Tt(G.hit.act,!1):Math.hypot(D.clientX-G.x,D.clientY-G.y)<12&&Tt(G.hit.act))});let Oe={on:"tv",channel:4,volume:.7,power:0,wanted:1,snow:0,sound:0,night:!1,play:!1,joy:{x:0,y:0,fire:!1}},Ei=fi(4,3)[0].getContext("2d",{willReadFrequently:!0}),as=new St("#888"),ii=new St,Is=performance.now(),Ht=0,yi=.4,Rt=(D,G,le)=>D+(G-D)*Math.min(1,le);return s.setAnimationLoop(D=>{let G=Math.min(.1,(D-Is)/1e3);Is=D;for(let ae of o)ae(G);if(Oe.power=qn.matches?Oe.wanted:Oe.wanted>Oe.power?Math.min(1,Oe.power+G*2.2):Math.max(0,Oe.power-G*2.4),Oe.snow=Math.max(0,Oe.snow-G*1.6),yt.uniforms.power.value=Oe.power,yt.uniforms.snow.value=qn.matches?0:Math.min(1,Oe.snow),yt.uniforms.time.value=D/1e3%100,yt.uniforms.bar.value=Rt(yt.uniforms.bar.value,Oe.bar?1:0,G*4),yt.uniforms.noise.value=Rt(yt.uniforms.noise.value,Oe.noise?1:0,G*4),Oe.power>0&&(_t.needsUpdate=!0),oe.needsUpdate=!0,D-Ht>90&&Oe.power>0){Ht=D,Ei.drawImage(e,0,0,4,3);let ae=Ei.getImageData(0,0,4,3).data,rt=0,bt=0,Ot=0;for(let It=0;It<48;It+=4)rt+=ae[It],bt+=ae[It+1],Ot+=ae[It+2];ii.setRGB(rt/3060,bt/3060,Ot/3060,vi),yi=Math.max(ii.r,ii.g,ii.b),yi>.001&&ii.multiplyScalar(1/yi)}as.lerp(ii,Math.min(1,G*5)),nt.color.copy(as),nt.intensity=Rt(nt.intensity,Oe.power*(.35+Math.sqrt(yi)*(Oe.night?4.6:3)),G*5);let le=Oe.night?.05:1;me.intensity=Rt(me.intensity,9*le,G*4),st.intensity=Rt(st.intensity,kt==="shelf"?9:5*le,G*4),Ue.intensity=Rt(Ue.intensity,1.6*(Oe.night?0:1),G*4),de.intensity=Rt(de.intensity,Oe.night?.13:.55,G*4),pe.emissiveIntensity=Rt(pe.emissiveIntensity,Oe.night?.02:.9,G*5);let Ie=Oe.on==="radio";Ct.intensity=Rt(Ct.intensity,Ie?.7+Oe.sound*1.4:.05,G*6),Ge.rotation.z=Rt(Ge.rotation.z,Ie?-1.2:.9,G*5),Oe.channel!==ge&&(ge=Oe.channel,ue.map?.dispose(),ue.map=si(p0(n,ge)),ue.needsUpdate=!0),$[0].rotation.z=Rt($[0].rotation.z,n.find(ae=>ae.n===ge)?.turn??0,G*10),$[1].rotation.z=Rt($[1].rotation.z,2.2-Oe.volume*4.4,G*10),Se.position.x=Rt(Se.position.x,ut[Oe.on],G*14);for(let ae of gt){let rt=(D/1500+ae.userData.i/3)%1;ae.scale.setScalar(.85+rt*.35),ae.material.opacity=Oe.play&&Ie&&!qn.matches?Math.sin(rt*Math.PI)*(.3+Math.min(.7,Oe.sound*3)):0}for(let ae of Object.values(ve))ae.lever.rotation.x=Rt(ae.lever.rotation.x,ae.to,G*25);let Ke={z:-Oe.joy.x*.34,x:-Oe.joy.y*.34};for(let ae of["x","z"]){if(qn.matches)q[ae]=Ke[ae];else for(let rt=0;rt<4;rt++)q["v"+ae]+=((Ke[ae]-q[ae])*900-q["v"+ae]*(Ke[ae]?30:9))*(G/4),q[ae]+=q["v"+ae]*(G/4);q[ae]=Math.max(-.5,Math.min(.5,q[ae])),g.rotation[ae]=q[ae]}E.position.y=Oe.joy.fire?.049:.056;for(let ae of k){let{x:rt,y:bt}=Oe.joy,Ot={up:bt>0,down:bt<0,left:rt<0,right:rt>0}[ae.userData.id],It=mt?.act.startsWith("joy:");ae.material.opacity=Rt(ae.material.opacity,Ot||mt?.act==="joy:"+ae.userData.id?1:It?.45:0,G*14),ae.material.color.set(Ot?"#ff6a3c":"#ffd891")}V=qn.matches?+!!Oe.shut:Rt(V,Oe.shut?1:0,G*3.2);for(let ae of S){let rt=ae.userData.s,bt=.34+V*.37;ae.scale.x=bt/.34,ae.position.x=-1.72+rt*(.69-bt/2)}I.intensity=Rt(I.intensity,Y*(1-V)*(Oe.night?1.5:.7),G*4),ie.visible&&ie.scale.setScalar(Rt(ie.scale.x,1,G*5));for(let ae of ft.values()){let rt=b(ae);if(ae.t<1){ae.t=Math.min(1,ae.t+G/(ae.path.length>2?1.5:.65));let bt=ae.path.length-1,Ot=ae.t*bt,It=Math.min(bt-1,Math.floor(Ot));ae.g.position.lerpVectors(ae.path[It]??rt,ae.path[It+1]??rt,g0(Ot-It))}else{let bt=ae.state==="shelf"&&(mt?.act==="cart:"+ae.cart.id||ae.pick)?.09:0;ae.up=Rt(ae.up,bt,G*12),ae.g.position.copy(rt),ae.g.position.z+=ae.up}ae.state==="held"&&!qn.matches?ae.g.rotation.y=Math.sin(D/1100)*.13:ae.g.quaternion.slerp(ae.state==="slot"?Sn:Vr,Math.min(1,G*8)),ae.dim=Rt(ae.dim??1,ae.match||ae.state!=="shelf"?1:.13,G*8),ae.art.color.setScalar(ae.dim),ae.art.emissiveIntensity=Rt(ae.art.emissiveIntensity,ae.state==="held"?.6:.1*ae.dim,G*6)}if(F<1){F=Math.min(1,F+G/1.1);let ae=Ve(kt),rt=g0(F);ce.lerpVectors(v.eye,ae.eye,rt),Ee.lerpVectors(v.aim,ae.at,rt)}else{let ae=Ve(kt);ce.copy(ae.eye),Ee.copy(ae.at)}O.lerp(qn.matches||tf[kt].still?Mt(0,0,0):z,Math.min(1,G*3)),a.position.copy(ce),a.position.x+=O.x*.1,a.position.y+=O.y*.05,a.lookAt(Ee),s.render(r,a)}),{state:Oe,look:lt,addCart:ur,send:rs,get view(){return kt},act:D=>Tt=D,over:D=>zt=D,foot:D=>{Math.abs(D-He)>2&&(He=D,Ne())},every:D=>o.push(D),flip:(D,G)=>ve[D].to=G?.42:-.42,power:D=>ht.material.color.set(D?"#ff3b22":"#3a0a06"),side:D=>{D!==dt&&(dt=D,v={eye:ce.clone(),aim:Ee.clone()},Ne(),F=qn.matches?1:.35)},booklet:D=>{ie.visible=!!D,D&&(J.map?.dispose(),J.map=si(f0(D,xe)),J.needsUpdate=!0,ie.scale.setScalar(.01))},dress:D=>{xe=D;for(let{cart:G,art:le}of ft.values())G.own||(le.map.dispose(),le.map=le.emissiveMap=si(ef(G,D)),le.needsUpdate=!0)},show:D=>{for(let[G,le]of ft)le.match=!D||D.has(G)},point:D=>{for(let[G,le]of ft)le.pick=G===D},where:D=>{let G=c.find(Ie=>Ie.userData.act===D),le=G.getWorldPosition(Mt(0,0,0)).project(a);return[(le.x+1)/2*innerWidth,(1-le.y)/2*innerHeight]},info:()=>s.info.render}}var Jo=(i,e,t,n,s,r)=>{let a=n+s+t*i/8;return{wide:i,lines:e,tall:t,paper:n,inks:s,half:r,row:a,size:a*e/t}},y0={blocks:Jo(40,192,1,1,1,!1),"two-tone":Jo(96,116,2,1,1,!0),edges:Jo(96,116,2,1,1,!0),"colour-cells":Jo(96,116,2,0,4,!0),moviecart:Jo(80,96,1,0,10,!0)},nf=3579545/3/152;function v0(i,e,t,n,s){let r=t+Math.floor(s/i.tall)*i.row,a=s%i.tall*i.wide+n,o=i.paper?e[r]>>1:0;if(!(e[r+i.paper+i.inks+(a>>3)]>>7-(a&7)&1))return o*129;let c=e[r+i.paper+(n>>3)%i.inks]>>1;return c*128+(i.half?o:c)}var Zo=864e5,Ko=36e5;function ph({rate:i,zone:e,sessions:t,films:n},s){let r=((s+e*Ko)%Zo+Zo)%Zo,a=t.length-1;t.forEach((d,_)=>{r>=d.from*Ko&&(a=_)}),r<t[0].from*Ko&&(a=t.length-1);let o=t[a],c=(r-o.from*Ko+Zo)%Zo,l=s-c+((t[(a+1)%t.length].from-o.from+24)%24||24)*Ko,h=o.films.reduce((d,_)=>d+n[_].pictures,0),u=Math.floor(c/1e3*i),f=u%h;for(let d=0;d<o.films.length;d++){let _=o.films[d];if(f<n[_].pictures)return{film:_,picture:f,place:d,session:a,ends:l,next:o.films[(d+1)%o.films.length],turn:`${a}:${u-f}`};f-=n[_].pictures}}var sf=[[0,0,0],[74,74,74],[111,111,111],[142,142,142],[170,170,170],[192,192,192],[214,214,214],[236,236,236],[72,72,0],[105,105,15],[134,134,29],[162,162,42],[187,187,53],[210,210,64],[232,232,74],[252,252,84],[124,44,0],[144,72,17],[162,98,33],[180,122,48],[195,144,61],[210,164,74],[223,183,85],[236,200,96],[144,28,0],[163,57,21],[181,83,40],[198,108,58],[213,130,74],[227,151,89],[240,170,103],[252,188,116],[148,0,0],[167,26,26],[184,50,50],[200,72,72],[214,92,92],[228,111,111],[240,128,128],[252,144,144],[132,0,100],[151,25,122],[168,48,143],[184,70,162],[198,89,179],[212,108,195],[224,124,210],[236,140,224],[80,0,132],[104,25,154],[125,48,173],[146,70,192],[164,89,208],[181,108,224],[197,124,238],[212,140,252],[20,0,144],[51,26,163],[78,50,181],[104,72,198],[127,92,213],[149,111,227],[169,128,240],[188,144,252],[0,0,148],[24,26,167],[45,50,184],[66,72,200],[84,92,214],[101,111,228],[117,128,240],[132,144,252],[0,28,136],[24,59,157],[45,87,176],[66,114,194],[84,138,210],[101,160,225],[117,181,239],[132,200,252],[0,48,100],[24,80,128],[45,109,152],[66,136,176],[84,160,197],[101,183,217],[117,204,235],[132,224,252],[0,64,48],[24,98,78],[45,129,105],[66,158,130],[84,184,153],[101,209,174],[117,231,194],[132,252,212],[0,68,0],[26,102,26],[50,132,50],[72,160,72],[92,186,92],[111,210,111],[128,232,128],[144,252,144],[20,60,0],[53,95,24],[82,126,45],[110,156,66],[135,183,84],[158,208,101],[180,231,117],[200,252,132],[48,56,0],[80,89,22],[109,118,43],[136,146,62],[160,171,79],[183,194,95],[204,216,110],[224,236,124],[72,44,0],[105,77,20],[134,106,38],[162,134,56],[187,159,71],[210,182,86],[232,204,99],[252,224,112]];var xh="https://picture-house.retroverse.studio",Xn=[{n:3,label:"2/3",name:"Games"},{n:4,look:"two-tone",name:"Two-tone"},{n:5,look:"blocks",name:"Blocks"},{n:6,look:"edges",name:"Edges"},{n:7,look:"colour-cells",name:"Colour cells"},{n:8,look:"moviecart",name:"MovieCart"},{n:9,look:"test-card",name:"Test card"}],mh=new Image;mh.src="testcard.png";var Dr=()=>Ia==="test-card",Ia="two-tone",lf=i=>{Ia=i},w0=()=>Ia,E0=i=>i==="test-card"?"Colour bars, greys and a circle, for setting up your television. Drawn by an Atari 2600.":Jt?.screens?.find(e=>e.id===i)?.about??"",of=4,T0=240,b0=i=>(i/255)**2.2,_w=[],gw=i=>_w[i]??=sf[i>>7].map((e,t)=>Math.round(255*((b0(e)+b0(sf[i&127][t]))/2)**(1/2.2))),Jt=null,A0=0,$s=null,_h=null,rf="",Pr=null,js=new Map,Pa=document.createElement("canvas"),S0=Pa.getContext("2d"),Ir=new Map,gh=()=>Date.now()+A0;async function C0(){let i=async s=>{let r=await fetch(xh+s,{cache:"no-store"});if(!r.ok)throw new Error(s+" "+r.status);return r.json()},e=Date.now(),t=await i("/now"),n=Date.now();if(A0=t.time-(e+n)/2,_h!==t.version){let s=await i("/programme.json");Jt={...s,zone:s.zone.hours},_h=t.version,Ir.clear(),js.clear(),Da()}}function R0(i){if(!js.has(i)){let e={data:null};js.set(i,e),js.size>10&&js.delete(js.keys().next().value),fetch(xh+i).then(t=>{if(!t.ok)throw 0;return t.arrayBuffer()}).then(t=>{e.data=new Uint8Array(t)}).catch(()=>setTimeout(()=>js.delete(i),3e3))}return js.get(i).data}var af=(i,e)=>R0(`/reels/${Ia}/${i.id}.reel?from=${e-e%T0}&v=${_h}`),M0=i=>R0(`/reels/sound/${i.id}.snd?v=${_h}`),yh=i=>i.title+(i.year&&!i.guide?`, ${i.year}`:"");function La(){if(!Jt)return null;let i=ph(Jt,gh()),e=Jt.films[i.film];return{film:e,next:Jt.films[i.next],picture:i.picture,left:(e.pictures-i.picture)/Jt.rate,show:Jt.sessions[i.session].name}}function P0(i=14){if(!Jt)return[];let e=[],t=gh();for(let n=0;n<i*3&&e.length<i;n++){let s=ph(Jt,t),r=Jt.films[s.film],a=t-s.picture/Jt.rate*1e3,o=Math.min(s.ends,a+r.pictures/Jt.rate*1e3);(!r.guide||!e.length)&&e.push({film:r,starts:a,stops:o,show:Jt.sessions[s.session].name}),t=o+40}return e}function I0(i,e,t){if(Dr())return!mh.complete||!mh.naturalWidth?!1:(i.imageSmoothingEnabled=!1,i.fillStyle="#000",i.fillRect(0,0,e,t),i.drawImage(mh,0,t*.045,e,t*.91),!0);let n=La(),s=y0[Ia];if(!n)return!1;let r=af(n.film,n.picture),a=n.picture+8*Jt.rate;a<n.film.pictures?af(n.film,a):af(n.next,0);let o=Ia+n.film.id+":"+n.picture;if(r&&o!==rf){rf=o,(!Pr||Pa.width!==s.wide||Pa.height!==s.lines)&&(Pa.width=s.wide,Pa.height=s.lines,Pr=S0.createImageData(s.wide,s.lines));for(let c=0,l=0;c<s.lines;c++)for(let h=0;h<s.wide;h++,l+=4){let u=gw(v0(s,r,n.picture%T0*s.size,h,c));Pr.data[l]=u[0],Pr.data[l+1]=u[1],Pr.data[l+2]=u[2],Pr.data[l+3]=255}S0.putImageData(Pr,0,0)}return rf?(i.imageSmoothingEnabled=!1,i.drawImage(Pa,0,0,e,t),!0):!1}function Da(){$s&&($s.node.stop(),$s=null)}function xw(i,e,t){if(Ir.has(e))return Ir.get(e);let n=Math.floor((e.pictures/Jt.rate-of)*nf),s=nf/i.sampleRate,r=i.createBuffer(1,Math.floor(n/s),i.sampleRate),a=r.getChannelData(0);for(let o=0;o<a.length;o++){let c=Math.floor(o*s);a[o]=((t[c>>1]>>(c&1?0:4)&15)-7.5)/7.5}return Ir.size>3&&Ir.delete(Ir.keys().next().value),Ir.set(e,r),r}function D0(i,e){if(!Jt||i?.state!=="running")return Da();let t=ph(Jt,gh()),n=Jt.films[t.film],s=Jt.films[t.next];s.sound&&M0(s);let r=(t.picture+gh()%864e5/1e3*Jt.rate%1)/Jt.rate-of;$s&&($s.film!==n||Math.abs(i.currentTime-$s.from-r)>.12)&&Da();let a=n.sound&&M0(n);if($s||!a||r>n.pictures/Jt.rate-of-.1)return;let o=i.createBufferSource();o.buffer=xw(i,n,a),o.connect(e),o.start(i.currentTime+Math.max(0,-r),Math.max(0,r)),$s={film:n,from:i.currentTime-r,node:o}}var F0="https://radio.retroverse.studio",U0="https://switchbox-radio.retroverse.studio/",vw=[[2,"Test Pattern"],[6,"Breakfast"],[10,"Music"],[12,"Afternoon"],[18,"Cartridge Classics"],[21,"Late Night"]],cf=36e5,nn=new Audio;nn.crossOrigin="anonymous";nn.preload="none";var Cn=null,Fa=null,Ua=null,el=0,tl=!1;async function N0(){try{let i=await fetch(F0+"/np/now-playing.json",{cache:"no-store"});if(!i.ok)throw 0;let e=await i.json();Cn=e.now&&Date.now()/1e3-e.now.started<1200?e:null}catch{Cn=null}return Cn}function uf(i,e){return Fa||(Fa=i.createAnalyser(),Fa.fftSize=1024,Ua=new Uint8Array(Fa.fftSize),i.createMediaElementSource(nn).connect(Fa).connect(e)),tl=!0,nn.src=F0+"/live",nn.play().catch(()=>{tl=!1})}function vh(){tl=!1,nn.src&&(nn.pause(),nn.removeAttribute("src"),nn.load())}var Lr=()=>tl&&!nn.paused&&nn.readyState>2,df=()=>tl&&!Lr(),ff=()=>el;function O0(){let i=Math.floor((Date.now()+8*cf)/864e5)*864e5-8*cf,e=[0,1].flatMap(n=>vw.map(([s,r])=>({name:r,starts:i+(n*24+s)*cf}))),t=e.findIndex(n=>n.starts>Date.now());return e.slice(t,t+3)}var L0='"Avenir Next Condensed", "Arial Narrow", Arial, sans-serif',Qo=0,hf=1.5;function B0(i,e,t,n,s){if(i.fillStyle=s?"#1b0d02":"#0b0602",i.fillRect(0,0,e,t),i.textBaseline="middle",i.fillStyle=s?"#ffb43c":"#5b3510",i.font=`700 25px ${L0}`,i.fillText("SWITCHBOX RADIO",18,26),i.textAlign="right",i.fillText(s?Lr()?(Cn?.show??"ON AIR").toUpperCase():df()?"TUNING IN":"READY":"OFF",e-18,26),i.textAlign="left",!s){el=0;return}let r=Cn?.now,a=r?[r.title,r.game].filter(Boolean).join("   \xB7   "):"The station is not answering";i.font=`800 42px ${L0}`,i.fillStyle="#ffd891";let o=i.measureText(a).width,c=e-36;i.save(),i.beginPath(),i.rect(18,44,c,56),i.clip(),o<=c?(Qo=0,i.fillText(a,18,73)):(Qo=(Qo+n*42)%(o+90),i.fillText(a,18-Qo,73),i.fillText(a,18-Qo+o+90,73)),i.restore(),i.strokeStyle="rgba(255,180,60,.16)",i.lineWidth=1,i.beginPath();for(let u=18;u<e;u+=43)i.moveTo(u,106),i.lineTo(u,t-10);for(let u of[106,142,t-14])i.moveTo(18,u),i.lineTo(e-18,u);i.stroke();let l=142,h=0;if(i.strokeStyle="#ffb43c",i.shadowColor="#ff8a1c",i.shadowBlur=9,i.lineWidth=3,i.beginPath(),Lr()){Fa.getByteTimeDomainData(Ua);let u=0;for(let _=1;_<400;_++)if(Ua[_-1]<128&&Ua[_]>=128){u=_;break}let f=560,d=.02;for(let _ of Ua)d=Math.max(d,Math.abs(_-128)/128);hf+=(Math.min(9,.85/d)-hf)*.06;for(let _=0;_<f;_++){let x=(Ua[u+_]-128)/128;h+=x*x;let m=18+_/(f-1)*c,p=l-Math.max(-1,Math.min(1,x*hf))*33;_?i.lineTo(m,p):i.moveTo(m,p)}el=Math.max(Math.sqrt(h/f),el*.9)}else el=0,i.moveTo(18,l),i.lineTo(e-18,l);i.stroke(),i.shadowBlur=0}var lm={};Au(lm,{flip:()=>gl,isRunning:()=>sm,pause:()=>io,press:()=>rm,resume:()=>_l,screen:()=>nm,start:()=>am,stop:()=>ml,volume:()=>om});var YR=Ny(Cy(),1),jR=i=>{let e=i;for(;e&&typeof e!="function";)e=e.Stellerator??e.default;return e},$R=jR(YR),fl=document.getElementById("tube"),JR=fl.getContext.bind(fl);fl.getContext=(i,e)=>JR(i,{...e,preserveDrawingBuffer:!0});var Py=new EventTarget,ZR={left:37,right:39,up:38,down:40,fire:32,left2:74,right2:76,up2:73,down2:75,fire2:66},is=null,pl=!1,Ry=Promise.resolve(),Tu=i=>Ry=Ry.catch(()=>{}).then(i),nm=fl,sm=()=>pl,rm=(i,e)=>{let t=new Event(e?"keydown":"keyup");Object.assign(t,{keyCode:ZR[i],shiftKey:!1,ctrlKey:!1,altKey:!1}),Py.dispatchEvent(t)},am=(i,e,t,n,s="ntsc",r=!1)=>Tu(async()=>{if(is??=new $R(fl,"emulator-worker.js",{keyboardTarget:Py,fullscreenViaKeyboard:!1,pauseViaKeyboard:!1,resetViaKeyboard:!1,enableGamepad:!0,enableTouch:!1,tvEmulation:"composite",scalingMode:"qis",phosphorLevel:.5,scanlineLevel:0}),is.setVolume(t),await is.run(i,s,{...e&&{cartridgeType:e},...r&&s!=="ntsc"&&{frameStart:20}})==="error")throw is.lastError()??new Error("The cartridge would not start.");pl=!0,is.resize();for(let o of["color","left","right"])gl(o,n[o])}),ml=()=>Tu(async()=>{pl=!1,await is?.stop()}),io=()=>Tu(()=>pl&&is.pause()),_l=()=>Tu(()=>pl&&is.resume()),om=i=>is?.setVolume(i);function gl(i,e){let t=is?.getControlPanel();t&&{color:()=>t.color().toggle(!e),left:()=>t.difficultyPlayer1().toggle(!e),right:()=>t.difficultyPlayer2().toggle(!e),select:()=>t.select().toggle(e),reset:()=>t.reset().toggle(e)}[i]?.()}var je=i=>document.getElementById(i),ye=(i,e="",t={},...n)=>{let s=Object.assign(document.createElement(i),{textContent:e},t);return n.length&&s.append(...n),s},ns=i=>/^https:\/\//.test(i??"")?i:null,Bi=(i,e)=>ye("a",i,{href:e,target:"_blank",rel:"noopener"}),Et=(i,e,t)=>ye("button",i,{type:"button",onclick:e,className:t?"main":""}),cm=i=>new Date(i).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),[KR,hi]=fi(640,480),[QR,e2]=fi(512,192),ss=je("stage"),Ae;try{Ae=x0(ss,KR,QR,Xn)}catch(i){console.warn(i),document.body.classList.add("plain"),je("flat").hidden=!1}Ae&&t2();function t2(){let i="tv",e=!1,t=.7,n=null,s=null,r=[],a=null,o=null,c=!1,l="",h=0,u=!1,f=!0,d=null,_="couch",x={color:!0,left:!1,right:!1};function m(){if(!n){n=new AudioContext,s={tv:n.createGain(),radio:n.createGain()};let b=n.createBiquadFilter();b.frequency.value=5e3,s.tv.connect(b).connect(n.destination),s.radio.connect(n.destination),p()}n.resume()}function p(){Ae.state.volume=t,s&&(s.tv.gain.value=e?t*.6:0,s.radio.gain.value=t),om(t*.7)}let T=null;function w(b){if(b&&!T){m();let H=n.createOscillator(),j=n.createGain();H.type="square",H.frequency.value=3579545/114/32,j.gain.value=.08,H.connect(j).connect(s.radio),H.start(),T=H}else!b&&T&&(T.stop(),T=null)}setInterval(()=>{T&&!(i==="tv"&&Dr()&&f)&&(w(!1),P()),i==="tv"&&e&&f&&!Dr()?D0(n,s?.tv):Da()},200);function y(b,H,j){je("title").textContent!==b&&(je("title").textContent=b),je("about").textContent!==H&&(je("about").textContent=H);let ze=j.map(dt=>dt.textContent+(dt.href??"")).join("|");if(je("do").dataset.key===ze)return;let He=[...je("do").children].indexOf(document.activeElement);je("do").dataset.key=ze,je("do").replaceChildren(...j),He>=0&&je("do").children[Math.min(He,j.length-1)]?.focus()}let R=()=>["tv","radio","console"].includes(Ae.view)?Et("Sit back",()=>W("couch")):Et("Move closer",()=>W(i==="radio"?"radio":"tv")),C=b=>{let H=j=>(j??"").replace(/[?#].*$/,"").replace(/\/$/,"");return r.find(j=>j.name===b?.game)??r.find(j=>j.page&&H(j.page)===H(b?.link))};function P(){d==="info"&&Ze()!==me&&wi(),document.body.dataset.on=i,document.body.dataset.view=Ae.view,je("finder").hidden=!u||!!a,je("now").hidden=je("do").hidden=u&&!a,je("switches").hidden=!(i==="games"&&o&&!u),je("volume").hidden=u,je("channels").hidden=i!=="tv"||u||!!a;for(let b of je("channels").children)b.setAttribute("aria-pressed",+b.dataset.n===Ae.state.channel);if(je("pad").hidden=!(i==="games"&&o&&!u&&f&&!d&&matchMedia("(pointer: coarse)").matches),a)return y(a.name,a.line,[Et("Plug it in",()=>gt(a),!0),Et(a.manual?"Read the manual":"Controls",()=>st(a.manual?"manual":"controls")),...a.page?[Bi("The game\u2019s page",a.page)]:[],Et("Put it back",Ge)]);if(!u){if(i==="radio"){let b=Cn?.now,H=C(b),j=Lr()||df();return y(b?.title??"Switchbox Radio",b?[`${Cn.show}.`,b.about].filter(Boolean).join(" "):"The station is not answering just now.",[Et(j?"Radio off":"Radio on",()=>{j?vh():(m(),uf(n,s.radio)),P()},!j),...b?[Et("About this song",()=>st("info"))]:[],Et("What\u2019s on",()=>st("radio")),...H?[Et(`Play ${H.name}`,()=>Pe(H.id))]:[],R()])}if(i==="tv"&&f&&Dr())return y("Test card","Channel 9. Colour bars, greys and a circle, drawn by an Atari 2600.",[Et(T?"Tone off":"Tone on",()=>{w(!T),P()}),Et("About this card",()=>st("info")),Et("TV guide",()=>st("tv")),Et("Picture",()=>st("picture")),Et("Full screen",V),R()]);if(i==="tv"){let b=f&&La();if(!b)return y(f?"Switchbox TV":"The television is off",l||(f?"Warming up\u2026":""),f?[]:[Et("Turn it on",()=>oe(!0),!0)]);let H=Math.ceil(b.left);return y(yh(b.film),`Channel ${$e().n}, ${$e().name}. ${b.show}. Next: ${b.next.title}, in ${Math.floor(H/60)}:${String(H%60).padStart(2,"0")}`,[Et(e?"Sound off":"Sound on",()=>{m(),e=!e,p(),P()},!e),...b.film.guide?[]:[Et("About this film",()=>st("info"))],Et("TV guide",()=>st("tv")),Et("Picture",()=>st("picture")),Et("Full screen",V),...ns(b.film.page)?[Bi("Watch the original",b.film.page)]:[],R()])}if(!o)return y("No cartridge",l||"Take one off the shelf.",[Et("Find a cartridge",()=>ge(),!0)]);y(o.name,l||(f?c?"Loading\u2026":matchMedia("(pointer: coarse)").matches?o.line:"Arrow keys move, Space fires. "+o.line:"The console is off."),[Et("Another cartridge",()=>ge(),!!l),...o.manual?[Et("Manual",()=>st("manual"))]:[],Et("Controls",()=>st("controls")),Et("Picture",()=>st("picture")),Et("Full screen",V),...Ae.view==="console"?[]:[Et("See the console",()=>W("console"))],R(),Et("Take it out",We),...o.page?[Bi("The game\u2019s page",o.page)]:[]])}}let N=!1,M=!1,S=0;function I(b){N&&b!=="full"&&(N=!1,document.body.classList.remove("full"),document.fullscreenElement&&document.exitFullscreen(),M=!1),Ae.look(b)}async function V(){Se(),N=!0,I("full"),document.body.classList.add("full"),Y(),P(),ss.focus({preventScroll:!0});try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),M=!0,N||document.exitFullscreen()}catch{M=!1}}document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&M&&N&&W("tv")});function Y(){document.body.classList.remove("idle"),clearTimeout(S),N&&(S=setTimeout(()=>N&&document.body.classList.add("idle"),2500))}addEventListener("pointermove",Y),addEventListener("pointerdown",Y),je("leave").onclick=()=>W("tv");let K={ntsc:["NTSC","America and Japan. Our games are made for it."],pal:["PAL","Australia and most of Europe. The same game in other colours."],secam:["SECAM","France. The console could show only eight colours."]},X="ntsc";try{let b=JSON.parse(localStorage.getItem("picture")??"{}");Ae.state.bar=!!b.bar,Ae.state.noise=!!b.noise,K[b.standard]&&(X=b.standard)}catch{}function $(){try{localStorage.setItem("picture",JSON.stringify({bar:Ae.state.bar,noise:Ae.state.noise,standard:X}))}catch{}}function ue(){let b=(j,ze,He)=>{let dt=ye("input","",{type:"checkbox",checked:!!Ae.state[j],onchange:()=>{Ae.state[j]=dt.checked,$()}});return ye("label","",{className:"pick"},dt,ye("span","",{},ye("b",ze),ye("small",He)))},H=([j,[ze,He]])=>{let dt=ye("input","",{type:"radio",name:"standard",checked:X===j,onchange:()=>{X=j,$(),i==="games"&&o&&f&&(Ae.state.snow=1.2,A(o))}});return ye("label","",{className:"pick"},dt,ye("span","",{},ye("b",ze),ye("small",He)))};return[b("bar","Rolling bar","The dark band you see when a camera films an old television."),b("noise","Noisy picture","Snow, ghosts and wobble, as from a poor aerial."),ye("h3","The kind of television, for games"),...Object.entries(K).map(H),ye("p","Changing this starts the game again. If a ROM of your own has odd colours, try PAL.",{className:"note"}),ye("p","",{className:"links"},Et("Full screen",V))]}function W(b){I(b),b!=="shelf"&&(_=b),P()}function ge(b=!0){u=!0,Se(),I("shelf"),P(),ve(),b&&matchMedia("(pointer: fine)").matches&&je("find").focus({preventScroll:!0})}function Re(){u=!1,a&&(Ae.send(a.id,"shelf"),a=null),Ae.point(null),W(i==="radio"?"couch":_)}function Fe(b){if(b===3){i!=="games"&&nt("games",!0);return}let H=Xn.find(j=>j.n===b);if(lf(H.look),Ae.state.channel=b,i!=="tv")return nt("tv",!0);m(),f||oe(!0),Ae.state.snow=1.2,h=performance.now(),_t(),d==="tv"&&wi(),P()}let $e=()=>Xn.find(b=>b.look===w0()),_t=()=>history.replaceState(null,"",i==="tv"&&$e().n!==4?"#tv/"+$e().look:"#"+i),yt=b=>{let H=Xn.findIndex(ze=>ze.n===(i==="games"?3:$e().n)),j=Xn.length;Fe(i==="radio"?$e().n:Xn[(H+b+j)%j].n)};je("channels").append(...Xn.map(b=>{let H=Et("",()=>Fe(b.n));return H.dataset.n=b.n,H.append(ye("b",b.label??String(b.n))," "+b.name),H}));function nt(b,H){H&&(m(),b==="tv"&&(e=!0)),(a||u)&&(a&&Ae.send(a.id,"shelf"),a=null,u=!1,Ae.point(null)),i=b,f=!0,l="",Ae.state.on=b,document.querySelector(`input[value=${b}]`).checked=!0,Ae.state.wanted=b==="radio"?0:1,Ae.state.snow=1.5,h=performance.now(),d!=="help"&&Se(),b==="radio"?(Z("radio"),H&&uf(n,s.radio)):vh(),b==="games"?(Ae.power(!!o),o&&_l()):(io(),Ae.power(!1)),b==="tv"&&Z("tv"),p(),b==="games"&&!o?ge(!1):W(b==="radio"?H?"radio":"couch":b==="games"||Ae.view==="tv"?"tv":"couch"),b!=="radio"&&(Ae.state.channel=b==="games"?3:$e().n),_t(),P()}async function Z(b){if(b==="radio")await N0();else try{await C0(),l=""}catch{!La()&&i==="tv"&&(l="No signal. The picture house is not answering just now.")}P()}function oe(b){f=b,Ae.state.wanted=b?1:0,i==="games"&&(Ae.power(b&&!!o),b&&o?A(o):ml()),P()}function Pe(b){let H=r.find(j=>j.id===b);if(H){if(H===o){u=!1,i!=="games"?nt("games",!0):W("tv");return}a&&a!==H&&Ae.send(a.id,"shelf"),a=H,u=!0,Se(),Ae.point(null),I("shelf"),Ae.send(b,"held"),P(),je("do").querySelector("button")?.focus({preventScroll:!0})}}function Ge(){Ae.send(a.id,"shelf"),a=null,P(),ve()}function We(){ml(),Ae.power(!1),Ae.send(o.id,"shelf"),Ae.booklet(null),o=null,l="",ge(!1)}async function gt(b){m(),a=null,u=!1,o&&o!==b&&Ae.send(o.id,"shelf"),i==="tv"&&Da(),vh(),ml(),Se(),Ae.booklet(null),i="games",Ae.state.on="games",Ae.state.channel=3,document.querySelector("input[value=games]").checked=!0,Ae.state.wanted=0,Ae.power(!1),o=b,f=!0,c=!0,l="",Ae.send(b.id,"slot"),W("console"),b.own||history.replaceState(null,"","#play/"+b.id),ss.focus({preventScroll:!0}),await Promise.all([Ct(b).catch(()=>{}),new Promise(H=>setTimeout(H,1650))]),!(o!==b||i!=="games")&&(Ae.power(!0),Ae.booklet(b),Ae.state.wanted=1,Ae.state.snow=1.3,await A(b),o===b&&i==="games"&&!u&&(await new Promise(H=>setTimeout(H,500)),o===b&&i==="games"&&!u&&W("tv")))}async function Ct(b){if(b.bytes)return b.bytes;let H=await fetch(b.rom);if(!H.ok)throw new Error(`${b.rom} ${H.status}`);return b.bytes=new Uint8Array(await H.arrayBuffer())}async function A(b){c=!0,l="",P();try{let H=await Ct(b);if(o!==b)return;await am(H,b.type,t*.7,x,X,!b.own),i!=="games"&&io()}catch(H){console.warn(b.id,H),o===b&&(l=b.own?"The console could not run this file. Is it an Atari 2600 ROM?":"This cartridge would not start here. Try the game\u2019s page.")}o===b&&(c=!1),P()}let re=0;async function se(b){if(!b)return;if(b.size>1<<20||b.size<1024){ge(!1),y("That is not a cartridge","",[]),je("own").firstChild.textContent="An Atari 2600 ROM is 2K to 512K";return}let H=b.name.replace(/\.[^.]*$/,"").replace(/[_]+/g," ").replace(/\s*[([].*$/,"").trim().slice(0,40)||"My cartridge",j={id:"own-"+ ++re,name:H,line:"Your own cartridge. It stays in this browser.",own:!0,genre:[],players:"12",tags:"",bytes:new Uint8Array(await b.arrayBuffer())};r.push(j),Ae.addCart(j),ht(),Se(),gt(j)}let ee=(b,...H)=>H.some(j=>b.genre.includes(j)),te=[["Something quick",b=>ee(b,"arcade")],["Somewhere to go",b=>ee(b,"adventure","open-world")],["Something to build",b=>ee(b,"building","management","strategy")],["Something to work out",b=>ee(b,"puzzle","lab","life")],["Two players",b=>/2/.test(b.players)]],be=new Set;function fe(){let b=je("find").value.toLowerCase().split(/\s+/).filter(Boolean);return r.filter(H=>{let j=`${H.name} ${H.line} ${H.tags} ${H.genre.join(" ")}`.toLowerCase(),ze=[...be].filter(He=>He!==4);return b.every(He=>j.includes(He))&&(!ze.length||ze.some(He=>te[He][1](H)))&&(!be.has(4)||te[4][1](H))})}function ve(){let b=fe(),H=new Set(b.map(j=>j.id));Ae.show(H.size===r.length||!u?null:H);for(let j of je("names").children)j.hidden=!H.has(j.dataset.id);je("names").dataset.none=b.length?"":"Nothing on the shelf matches that.",je("lucky").disabled=!b.length}function ht(){je("names").replaceChildren(...r.map(b=>{let H=Et(b.name,()=>Pe(b.id));H.onpointerenter=H.onfocus=()=>Ae.point(b.id),H.onpointerleave=H.onblur=()=>Ae.point(null);let j=ye("li","",{},H);return j.dataset.id=b.id,j})),ve()}je("moods").append(...te.map(([b],H)=>{let j=Et(b,()=>{be.has(H)?be.delete(H):be.add(H),j.setAttribute("aria-pressed",be.has(H)),ve()});return j.setAttribute("aria-pressed","false"),j}));let Ye=null;je("lucky").onclick=async()=>{let b=fe().filter(ze=>ze!==Ye&&ze!==o),H=b.length?b:fe(),j=H[Math.floor(Math.random()*H.length)];if(j){if(Ye=j,je("lucky").disabled=!0,!matchMedia("(prefers-reduced-motion: reduce)").matches)for(let ze=0;ze<9&&(Ae.point(H[Math.floor(Math.random()*H.length)].id),await new Promise(He=>setTimeout(He,60+ze*14)),!(!u||a));ze++);je("lucky").disabled=!1,u&&!a&&Pe(j.id)}},je("find").oninput=ve,je("finder").onsubmit=b=>{b.preventDefault();let H=fe();H.length&&Pe(H[0].id)};let E=je("own").querySelector("input");E.onchange=()=>{se(E.files[0]),E.value=""},addEventListener("dragover",b=>{b.preventDefault(),document.body.classList.add("drop")}),addEventListener("dragleave",b=>{b.relatedTarget||document.body.classList.remove("drop")}),addEventListener("drop",b=>{b.preventDefault(),document.body.classList.remove("drop"),se(b.dataTransfer.files[0])});let g={};function k(b,H){if(b==="power"){if(H){if(i!=="games")return nt("games",!0);if(!o)return ge();oe(!f)}}else if(b==="select"||b==="reset"){Ae.flip(b,H),gl(b,H);return}else H&&(x[b]=!x[b],gl(b,x[b]));q()}function q(){Ae.flip("power",i==="games"&&f&&!!o);for(let b of["color","left","right"])Ae.flip(b,x[b]);g.power&&(g.power.textContent=f?"Power on":"Power off",g.color.textContent=x.color?"Colour":"Black and white",g.left.textContent="Left "+(x.left?"A":"B"),g.right.textContent="Right "+(x.right?"A":"B"))}for(let b of["power","color","left","right","select","reset"]){let H=g[b]=ye("button",{select:"Select",reset:"Reset"}[b]??"",{type:"button"});(b==="left"||b==="right")&&(H.title="Difficulty: A is harder"),b==="select"||b==="reset"?(H.onpointerdown=()=>k(b,!0),H.onpointerup=H.onpointerleave=H.onpointercancel=()=>k(b,!1),H.onclick=j=>{j.detail?ss.focus({preventScroll:!0}):(k(b,!0),setTimeout(()=>k(b,!1),120))}):H.onclick=j=>{k(b,!0),j.detail&&ss.focus({preventScroll:!0})},je("switches").append(H)}q();let ie={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",Space:"fire",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",KeyJ:"left2",KeyL:"right2",KeyI:"up2",KeyK:"down2",KeyB:"fire2"},J=Ae.state.joy,Te={};function xe(b,H){for(let j of document.querySelectorAll(`#panel [data-k="${b}"]`))j.classList.toggle("down",H)}function Le(b,H){Te[b]=H,xe(b,H),J.x=(Te.right?1:0)-(Te.left?1:0),J.y=(Te.up?1:0)-(Te.down?1:0),J.fire=!!Te.fire,rm(b,H)}let Be=()=>i==="games"&&o&&!u&&(!d||ne(d))&&[ss,document.body].includes(document.activeElement);addEventListener("keydown",b=>{if(b.key==="Escape"){d?Se():a?Ge():u?Re():W(N?"tv":"couch");return}if(b.code==="KeyF"&&i!=="radio"&&!u&&!b.metaKey&&!b.ctrlKey&&!b.altKey&&[ss,document.body].includes(document.activeElement))return N?W("tv"):V();if(i!=="radio"&&/^Digit[2-9]$/.test(b.code)&&[ss,document.body].includes(document.activeElement)&&!u&&!b.metaKey&&!b.ctrlKey&&!b.altKey)return Fe(Math.max(3,+b.code[5]));if(!Be()||b.metaKey||b.ctrlKey||b.altKey)return;let H={F1:"select",F2:"reset"}[b.code];(H||ie[b.code])&&b.preventDefault(),!b.repeat&&(H?(k(H,!0),xe(H,!0)):ie[b.code]&&Le(ie[b.code],!0))}),addEventListener("keyup",b=>{let H={F1:"select",F2:"reset"}[b.code];H?(xe(H,!1),k(H,!1)):Te[ie[b.code]]&&Le(ie[b.code],!1)}),addEventListener("blur",()=>{for(let b in Te)Te[b]&&Le(b,!1)});let he=je("pad"),Ce=new Map,qe=b=>document.elementFromPoint(b.clientX,b.clientY)?.closest("[data-key]")?.dataset.key,Xe=(b,H)=>{let j=Ce.get(b.pointerId);j!==H&&(j&&Le(j,!1),H?(Ce.set(b.pointerId,H),Le(H,!0)):Ce.delete(b.pointerId))};he.addEventListener("pointerdown",b=>{b.preventDefault(),b.target.releasePointerCapture?.(b.pointerId),Xe(b,qe(b))}),he.addEventListener("pointermove",b=>{if(Ce.has(b.pointerId)){let H=qe(b);H&&Xe(b,H)}});for(let b of["pointerup","pointercancel"])addEventListener(b,H=>Ce.has(H.pointerId)&&Xe(H,null));he.addEventListener("contextmenu",b=>b.preventDefault());function Se(){d&&(L&&_l(),L=!1,d=null,Ae.side(0),je("panel").className="",je("panel").hidden=!0,P())}let ut=null,L=!1,pe=null,me="",Ue=b=>b==="paper"||b==="magazine",de=new Map,ne=b=>innerWidth>1e3&&!Ue(b),ke=()=>a??o,Ze=()=>i==="radio"?"song:"+Cn?.now?.title:Dr()?"card":"film:"+La()?.film.id;function st(b){if(d===b)return Se();d&&Se(),b==="info"&&i==="games"&&(b=ke()?.manual?"manual":"controls"),d=b,je("panel").className=Ue(b)?"read "+b:b,Ae.side(ne(b)?b==="manual"?560:430:0),!ne(b)&&i==="games"&&o&&f&&(L=!0,io()),je("panel").hidden=!1,wi(),ne(b)&&i==="games"&&o&&!u&&b==="controls"?ss.focus({preventScroll:!0}):je("panel-name").focus({preventScroll:!0}),je("panel").scrollTop=0,P()}let ft=(b,H,j,ze=[],He="")=>ye("li","",{className:He},ye("time",b),ye("div","",{},ye("b",H),...j?[ye("p",j)]:[],...ze.length?[ye("p","",{className:"links"},...ze)]:[]));function wi(){let b=je("panel-body"),H=j=>je("panel-name").textContent=j;if(Ue(d)&&hr(d,b,H),d==="picture"&&(H("Picture"),b.replaceChildren(...ue())),d==="info"&&bn(b,H),d==="manual"){let j=ke();if(!j?.manual)return Se();H(j.name);let ze=ye("iframe","",{src:j.manual,title:`${j.name}: the manual`,sandbox:"allow-popups"+(j.manual.startsWith("https:")?" allow-scripts allow-same-origin":"")});b.replaceChildren(ze)}if(d==="controls"){let j=ke();H("Controls"),b.replaceChildren(...Nn(j))}if(d==="help"&&(H("About Switchbox"),b.replaceChildren(je("help-text").content.cloneNode(!0))),d==="tv"){H("TV guide");let j="",ze=ye("ul","",{className:"chans"},...Xn.map(dt=>{let kt=Et("",()=>Fe(dt.n));return kt.append(ye("b",dt.label??String(dt.n)),ye("span",dt.name)),kt.setAttribute("aria-pressed",dt.n===Ae.state.channel&&i!=="radio"),ye("li","",{},kt,ye("p",dt.look?E0(dt.look):"The console. Put a cartridge in and play."))})),He=P0().flatMap((dt,kt)=>{let v=dt.show!==j?[ye("li",dt.show,{className:"show"})]:[];return j=dt.show,[...v,ft(kt?cm(dt.starts):"Now",yh(dt.film),dt.film.by??"",ns(dt.film.page)?[Bi("Watch the original",dt.film.page)]:[],kt?"":"live")]});b.replaceChildren(ye("h3","Channels"),ye("p","Channels 4 to 8 show the same film at the same moment, on five different screens. Channel 9 is a test card."),ze,ye("h3","What\u2019s on"),ye("p","Switchbox TV, showing The All-Day Picture House. Times are yours."),ye("ol","",{className:"list"},...He),ye("p","",{},Bi("The whole programme, and five ways to see it",xh)))}if(d==="radio"){H("Switchbox Radio");let j=Cn,ze=(He,dt)=>{let kt=C(He);return ft(dt?"Now":cm(He.started*1e3),He.title,[He.game,He.about].filter(Boolean).join(". "),[...kt?[Et("Play the game",()=>Pe(kt.id))]:[],...ns(He.link)?[Bi(kt?"Its page":"More about it",He.link)]:[],...ns(He.lyrics)?[Bi("Lyrics",He.lyrics)]:[]],dt?"live":"")};b.replaceChildren(ye("ol","",{className:"list"},...j?[ze(j.now,!0)]:[],ye("li","Coming up",{className:"show"}),...O0().map(He=>ft(cm(He.starts),He.name,"")),ye("li","Just played",{className:"show"}),...(j?.played??[]).map(He=>ze(He))),ye("p","",{},Bi("The station\u2019s page",U0)))}}let qt=(b,H,j="")=>{let ze=ye("kbd",H,{className:"cap "+j});return ze.dataset.k=b,ze};function Nn(b){let H=j=>ye("div","",{className:"keys"},ye("div","",{className:"dirs"},qt("up"+j,j?"I":"\u25B2\uFE0E","u"),qt("left"+j,j?"J":"\u25C0\uFE0E","l"),qt("down"+j,j?"K":"\u25BC\uFE0E","d"),qt("right"+j,j?"L":"\u25B6\uFE0E","r")),ye("div","",{className:"fires"},qt("fire"+j,j?"B":"Space",j?"":"wide"),ye("span","Fire")));return[ye("p","The joystick",{className:"kind"}),H(""),...b&&/2/.test(b.players)?[ye("p","Second player",{className:"kind"}),H("2")]:[],ye("div","",{className:"keys sw"},qt("select","F1"),ye("span","Select"),qt("reset","F2"),ye("span","Reset"),ye("kbd","Esc",{className:"cap"}),ye("span","Sit back")),ye("p","W A S D and a gamepad work too. On a Mac laptop, hold Fn for F1 and F2.",{className:"note"}),...b?.keys?.length?[ye("h3",b.name),ye("dl","",{className:"does"},...b.keys.flatMap(([j,ze])=>[ye("dt",j),ye("dd",ze)]))]:[],...b?.id==="spell-caster"?[ye("p","You can also speak your spells, on the game\u2019s own page.")]:[],ye("p","",{className:"links"},...b?.manual?[Et("Read the manual",()=>st("manual"))]:[],...b?.page?[Bi("The game\u2019s page",b.page)]:[])]}async function bn(b,H){me=Ze();let j=me,ze=()=>d==="info"&&me===j;if(i==="tv"&&Dr()){H("Test card");let F=(z,O)=>[ye("h3",z),ye("p",O)];return b.replaceChildren(ye("p","Television stations showed a card like this when there was nothing on, so that people could set up their televisions. This one is a real Atari 2600 cartridge. The console has no memory for a picture, so it draws every line as the beam goes past."),...F("The colour bars and the greys","The background, changed as the beam crosses. From the left: white, yellow, cyan, green, magenta, red, blue and black. Below them are all eight of the console\u2019s greys, black included."),...F("The grid and the edge blocks","The playfield, 40 blocks across. The grid shows whether the picture is straight, and the edges whether any of it is lost."),...F("The circle","The two missiles, one for each side, moved a little on every line. If it looks like an egg, the picture is stretched."),...F("The centre line","The ball."),...F("The name and the stripes","The two players, each shown three times and changed in the middle of the line. A poor television runs the finest stripes together."),...F("The tone","About 1,000 beats a second. On the cartridge, the fire button turns it on and off."),ye("p","",{className:"links"},ye("a","Download the cartridge",{href:"testcard.bin",download:"switchbox-test-card.bin"}),Bi("How it is made","https://github.com/retroverse-studios/switchbox/tree/main/testcard")))}if(i==="tv"){let F=La()?.film;if(!F)return H("Nothing is on");if(H(yh(F)),F.guide)return b.replaceChildren(ye("p","This is the picture house telling you what is coming up."));try{pe??=await(await fetch("films.json")).json()}catch{pe={}}if(!ze())return;let z=pe[F.id]??{story:F.about};b.replaceChildren(ye("p",F.by?"By "+F.by:"",{className:"by"}),...[["",z.story],["The story behind it",z.back],["What we show",z.here]].flatMap(([O,ce])=>ce?[...O?[ye("h3",O)]:[],ye("p",ce)]:[]),...F.sound?[ye("p",`The sound: ${F.sound}.`,{className:"note"})]:[],ye("p","",{className:"links"},...ns(F.page)?[Bi("Watch the original",F.page)]:[],...(z.more??[]).filter(O=>ns(O[1])).map(O=>Bi(O[0],O[1]))));return}let He=Cn?.now;if(!He)return H("Nothing is on"),b.replaceChildren();let dt=C(He);H(He.title);let kt=[...ns(He.image)?[ye("img","",{src:He.image,alt:He.game?`A picture from ${He.game}`:"",className:"art"})]:[],ye("p",[He.game,He.about].filter(Boolean).join(". ")),ye("p","",{className:"links"},...dt?[Et(`Play ${dt.name}`,()=>Pe(dt.id))]:[],...ns(He.link)?[Bi(dt?"The game\u2019s page":"More about it",He.link)]:[])];if(b.replaceChildren(...kt),!ns(He.lyrics))return;if(!de.has(He.lyrics))try{let F=new DOMParser().parseFromString(await(await fetch(He.lyrics)).text(),"text/html");for(let z of F.querySelectorAll("br"))z.replaceWith(`
`);de.set(He.lyrics,[...F.querySelectorAll(".doc p")].map(z=>({head:!!z.querySelector("strong")&&z.textContent===z.querySelector("strong").textContent,text:z.textContent.replace(/ *\n+ */g,`
`).trim()})).filter(z=>z.text&&!/^Listen, or download/.test(z.text)))}catch{de.set(He.lyrics,[])}if(!ze())return;let v=de.get(He.lyrics),B=v.findIndex(F=>F.head);b.replaceChildren(...kt,...B>0?v.slice(0,B).map(F=>ye("p",F.text)):[],...B>=0?[ye("h3","The words"),...v.slice(B).map(F=>ye("p",F.text,{className:F.head?"kind":"verse"}))]:[],ye("p","",{className:"links"},Bi("The song\u2019s page",He.lyrics)))}async function hr(b,H,j){try{ut??=await(await fetch("papers.json")).json()}catch{j("It has not been delivered"),H.replaceChildren();return}if(d!==b)return;let ze=ut[b],He=F=>r.find(z=>z.id===F);j(ze.name);let dt=F=>{let z=He(F.cart);return ye("p","",{className:"links"},...z?[Et(`Play ${z.name}`,()=>Pe(z.id))]:[],...ns(F.link)?[Bi(F.go,F.link)]:z?.page?[Bi("The game\u2019s page",z.page)]:[])},kt=(F,z)=>{let O=He(F.cart),ce=O&&ye("div","",{className:"pic"});return ce&&(ce.style.backgroundPosition=`${O.at%6*20}% ${Math.floor(O.at/6)*20}%`),ye("article","",{className:z?"":"lead"},ye("p",F.kind,{className:"kind"}),ye("h3",F.title),...F.by?[ye("p",F.by,{className:"by"})]:[],...ce?[ce]:[],...F.text.map(Ee=>ye("p",Ee)),dt(F))},v=F=>ye("aside","",{className:"ad"},ye("h3",F.title),ye("p",F.text),dt(F)),B=ze.stories.map(kt);(ze.ads??[]).forEach((F,z)=>B.splice(2+z*2+z,0,v(F))),H.replaceChildren(ye("p",[ze.line,ze.issue,ze.price].filter(Boolean).join("  \xB7  "),{className:"mast"}),ye("div","",{className:"pages"},...B),ye("p",ze.small,{className:"small"}))}for(let b of["paper","magazine"])je(b).onclick=()=>st(b);je("help").onclick=()=>st("help"),je("panel").querySelector(".shut").onclick=Se,Ae.act((b,H)=>{let[j,ze]=b.split(":");if(j==="switch")return k(ze,H);if(j==="joy")return Le(ze,H);if(j==="read")return st(ze);if(j==="manual")return st(o?.manual?"manual":"controls");if(j==="curtains"){Ae.state.shut=!Ae.state.shut;return}if(j==="info")return ze==="radio"&&i!=="radio"?nt("radio",!0):ze==="tv"&&i==="radio"&&nt("tv",!0),st("info");if(j==="cart")return a?.id===ze?gt(a):Pe(ze);if(u)return Re();if(j==="turn")return nt(ze,!0);if(j==="channel")return yt(1);if(j==="tune")return Fe(+ze);if(j==="guide")return st("tv");if(j==="lamp"){Ae.state.night=!Ae.state.night;return}if(j==="louder"){m(),ur(t>.95?0:Math.min(1,t+.2));return}if(j==="radio")return i==="radio"?W(Ae.view==="radio"?"couch":"radio"):nt("radio",!0);if(j==="screen")return i==="radio"?nt("tv",!0):N?void 0:Ae.view==="tv"?i==="games"&&o?void 0:W("couch"):W("tv");if(j==="console")return i==="games"&&o?W(Ae.view==="console"?"tv":"console"):nt("games",!0)}),Ae.over((b,H,j)=>{let ze=je("tip"),He=b?.act.split(":")[0],dt=b?He==="screen"?i==="radio"?"Turn the television on":Ae.view==="tv"?"Sit back":"Move closer":He==="curtains"?Ae.state.shut?"Open the curtains":"Close the curtains":b.name:"";ze.textContent=dt,ze.classList.toggle("up",!!dt&&!(He==="screen"&&["tv","full"].includes(Ae.view))),dt&&(ze.style.transform=`translate(${Math.min(H+14,innerWidth-ze.offsetWidth-10)}px, ${j+18}px)`)}),ss.addEventListener("pointerdown",()=>je("tip").classList.remove("up"));function ur(b){t=b,je("volume").querySelector("input").value=Math.round(b*100),p()}je("volume").querySelector("input").oninput=b=>{m(),ur(b.target.value/100)};for(let b of document.querySelectorAll("input[name=on]"))b.addEventListener("change",()=>nt(b.value,!0));for(let b of["playing","pause","error","waiting"])nn.addEventListener(b,P);let On=(b,H)=>{hi.fillStyle="#11235e",hi.fillRect(0,0,640,480),hi.textAlign="center",hi.fillStyle="#f3e6c8",hi.font='800 46px "Avenir Next Condensed", Arial, sans-serif',hi.fillText(b,320,230,560),hi.font='600 27px "Avenir Next Condensed", Arial, sans-serif',hi.fillText(H,320,282,560)},Bn=0;Ae.every(b=>{if(Ae.state.play=Lr(),Ae.state.sound=ff(),B0(e2,512,192,b,i==="radio"),i==="tv"){I0(hi,640,480)||On("SWITCHBOX TV",l?"NO SIGNAL":"WARMING UP");let H=performance.now()-h;if(H<4200){hi.globalAlpha=Math.min(1,(4200-H)/500),hi.textAlign="left",hi.font="800 34px Menlo, monospace",hi.fillStyle="#000";let j=`${$e().n}  ${$e().name.toUpperCase()}`;hi.fillText(j,43,65),hi.fillStyle="#6dff7c",hi.fillText(j,40,62),hi.globalAlpha=1}}else i==="games"&&(o&&sm()&&!c?(hi.imageSmoothingEnabled=!0,hi.drawImage(nm,0,0,640,480)):o?On(o.name.toUpperCase(),l?"WILL NOT START":"LOADING"):On("NO CARTRIDGE","TAKE ONE OFF THE SHELF"));(Bn+=b)>.5&&(Bn=0,P())}),setInterval(()=>{i==="radio"&&Z("radio"),d==="tv"&&wi()},1e4),setInterval(()=>{i==="tv"&&Z("tv")},6e4),document.addEventListener("visibilitychange",()=>{i==="games"&&o&&f&&(document.hidden?io():_l())}),new ResizeObserver(()=>{Ae.foot(je("bar").offsetHeight),document.body.style.setProperty("--foot",je("bar").offsetHeight+"px")}).observe(je("bar")),window.switchbox={room:Ae,play:lm,state:()=>({on:i,view:Ae.view,inserted:o?.id,held:a?.id,starting:c,trouble:l,loud:e,full:N,standard:X,powered:f,volume:t,shelf:u,sound:ff(),radio:Lr()})};let Vr=location.hash.slice(1),[Sn,rs]=Vr.split("/");Sn==="tv"&&Xn.some(b=>b.look===rs)&&lf(rs),p(),nt(["radio","games"].includes(Sn)?Sn:"tv",!1),fetch("games.json").then(b=>b.json()).then(b=>{r=b.map((j,ze)=>({...j,at:ze})),r.forEach(j=>Ae.addCart(j)),ht();let H=new Image;H.onload=()=>Ae.dress(H),H.src="labels.jpg",Sn==="play"&&r.some(j=>j.id===rs)&&Pe(rs)}).catch(b=>{console.warn(b),je("names").dataset.none="The shelf would not load."})}})();
/*! For license information please see app.js.LEGAL.txt */
